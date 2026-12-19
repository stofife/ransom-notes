import Peer, { DataConnection } from 'peerjs';
import {
  ClientGameState,
  ClientToHostMessage,
  GamePhase,
  GameSettings,
  HostToClientMessage,
  PlacedMagnet,
  PlayerPublic,
  PromptCard,
  RoundRecord,
  RoundWinnerSummary,
  SubmissionPublic,
  WordTile,
} from '../types/game';
import { buildPromptDeck } from '../data/prompts';
import { dealWordPool, refillWords } from '../data/words';
import {
  formatPlayerDisplayName,
  generateRoomCode,
  getPeerOptions,
  PLAYER_COLORS,
  roomCodeToPeerId,
} from './peerConfig';

interface InternalPlayer {
  id: string;
  name: string;
  color: string;
  score: number;
  isHost: boolean;
  connected: boolean;
  hasLockedIn: boolean;
  hasUsedReroll: boolean;
  pool: WordTile[];
  tray: PlacedMagnet[];
  conn: DataConnection | null;
}

interface InternalSubmission {
  submissionId: string;
  playerId: string;
  magnets: PlacedMagnet[];
  revealed: boolean;
  isWinner: boolean;
}

export interface HostCallbacks {
  onStateChange: (state: ClientGameState) => void;
  onStatusChange: (status: 'connecting' | 'open' | 'error' | 'closed', message?: string) => void;
}

const DEFAULT_SETTINGS: GameSettings = {
  pack: 'standard',
  judgingMode: 'rotating-judge',
  roundSeconds: 90,
  pointsToWin: 5,
  poolSize: 70,
  allowReroll: true,
};

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export class HostEngine {
  private peer: Peer | null = null;
  private roomCode = '';
  private hostPlayerId: string;
  private callbacks: HostCallbacks;

  private phase: GamePhase = 'LOBBY';
  private settings: GameSettings = { ...DEFAULT_SETTINGS };
  private players: InternalPlayer[] = [];
  private deck: PromptCard[] = [];
  private roundNumber = 0;
  private judgeIndex = -1;
  private judgeId: string | null = null;
  private currentPrompt: PromptCard | null = null;
  private roundEndsAt: number | null = null;
  private submissions: InternalSubmission[] = [];
  private focusedSubmissionId: string | null = null;
  /** Map of voter playerId -> voted submissionId (used in group-vote mode) */
  private votes: Map<string, string> = new Map();
  private roundWinnerIds: string[] = [];
  private championIds: string[] = [];
  private history: RoundRecord[] = [];

  private buildTimer: ReturnType<typeof setTimeout> | null = null;
  private lockFinishTimer: ReturnType<typeof setTimeout> | null = null;
  private voteFinishTimer: ReturnType<typeof setTimeout> | null = null;
  private destroyed = false;

  constructor(
    hostPlayerId: string,
    hostName: string,
    callbacks: HostCallbacks,
    preferredColor?: string | null
  ) {
    this.hostPlayerId = hostPlayerId;
    this.callbacks = callbacks;

    const initialColor =
      preferredColor && PLAYER_COLORS.includes(preferredColor)
        ? preferredColor
        : PLAYER_COLORS[0];

    this.players.push({
      id: hostPlayerId,
      name: hostName.trim() || 'Host',
      color: initialColor,
      score: 0,
      isHost: true,
      connected: true,
      hasLockedIn: false,
      hasUsedReroll: false,
      pool: [],
      tray: [],
      conn: null,
    });
  }

  public start(attempt = 0): void {
    if (this.destroyed) return;
    this.callbacks.onStatusChange('connecting', 'Opening WebRTC room...');
    this.roomCode = generateRoomCode(4);
    const peerId = roomCodeToPeerId(this.roomCode);

    const peer = new Peer(peerId, getPeerOptions());
    this.peer = peer;

    peer.on('open', () => {
      if (this.destroyed) return;
      this.callbacks.onStatusChange('open');
      this.broadcastAll();
    });

    peer.on('connection', (conn) => {
      this.handleIncomingConnection(conn);
    });

    peer.on('error', (err) => {
      if (this.destroyed) return;
      if (err.type === 'unavailable-id' && attempt < 5) {
        peer.destroy();
        this.start(attempt + 1);
        return;
      }
      this.callbacks.onStatusChange(
        'error',
        `Connection error (${err.type}): ${err.message || 'Check your internet connection.'}`
      );
    });

    peer.on('disconnected', () => {
      if (this.destroyed) return;
      if (!peer.destroyed) {
        peer.reconnect();
      }
    });
  }

  public destroy(): void {
    this.destroyed = true;
    this.clearTimers();
    for (const p of this.players) {
      if (p.conn) {
        try {
          p.conn.close();
        } catch {
          // ignore
        }
      }
    }
    if (this.peer) {
      try {
        this.peer.destroy();
      } catch {
        // ignore
      }
      this.peer = null;
    }
  }

  private clearTimers(): void {
    if (this.buildTimer) {
      clearTimeout(this.buildTimer);
      this.buildTimer = null;
    }
    if (this.lockFinishTimer) {
      clearTimeout(this.lockFinishTimer);
      this.lockFinishTimer = null;
    }
    if (this.voteFinishTimer) {
      clearTimeout(this.voteFinishTimer);
      this.voteFinishTimer = null;
    }
  }

  private handleIncomingConnection(conn: DataConnection): void {
    conn.on('data', (raw) => {
      const msg = raw as ClientToHostMessage;
      if (!msg || typeof msg !== 'object' || !('type' in msg)) return;
      this.handleGuestMessage(conn, msg);
    });

    conn.on('close', () => {
      this.handleDisconnect(conn);
    });

    conn.on('error', () => {
      this.handleDisconnect(conn);
    });
  }

  private handleDisconnect(conn: DataConnection): void {
    const player = this.players.find((p) => p.conn === conn);
    if (!player) return;

    player.conn = null;
    if (this.phase === 'LOBBY') {
      this.players = this.players.filter((p) => p.id !== player.id);
    } else {
      player.connected = false;
      if (this.phase === 'BUILD') {
        this.checkAllLockedIn();
      } else if (this.phase === 'VOTE') {
        this.checkAllVoted();
      }
    }
    this.broadcastAll();
  }

  private handleGuestMessage(conn: DataConnection, msg: ClientToHostMessage): void {
    switch (msg.type) {
      case 'PING':
        this.sendToConn(conn, { type: 'PONG', sentAt: msg.sentAt });
        return;
      case 'JOIN':
        this.handleJoin(conn, msg.playerId, msg.name, msg.color);
        return;
      case 'SET_COLOR':
        this.setPlayerColor(msg.playerId, msg.color);
        return;
      case 'UPDATE_TRAY':
        this.updateTray(msg.playerId, msg.magnets);
        return;
      case 'LOCK_IN':
        this.setLockIn(msg.playerId, msg.locked, msg.magnets);
        return;
      case 'REROLL_POOL':
        this.rerollPool(msg.playerId);
        return;
      case 'CAST_VOTE':
        this.castVote(msg.playerId, msg.submissionId);
        return;
      case 'JUDGE_REVEAL':
        this.judgeReveal(msg.playerId, msg.submissionId);
        return;
      case 'JUDGE_REVEAL_ALL':
        this.judgeRevealAll(msg.playerId);
        return;
      case 'JUDGE_FOCUS':
        this.judgeFocus(msg.playerId, msg.submissionId);
        return;
      case 'JUDGE_PICK_WINNER':
        this.judgePickWinner(msg.playerId, msg.submissionId);
        return;
      case 'JUDGE_REDRAW_PROMPT':
        this.redrawPrompt(msg.playerId);
        return;
      case 'JUDGE_END_TIMER':
        this.endTimer(msg.playerId);
        return;
      case 'NEXT_ROUND':
        this.nextRound(msg.playerId);
        return;
    }
  }

  private handleJoin(
    conn: DataConnection,
    playerId: string,
    rawName: string,
    preferredColor?: string
  ): void {
    const cleanName = rawName.trim().slice(0, 18) || 'Player';
    const existing = this.players.find((p) => p.id === playerId);

    if (existing) {
      if (existing.conn && existing.conn !== conn) {
        try {
          existing.conn.close();
        } catch {
          // ignore
        }
      }
      existing.conn = conn;
      existing.connected = true;
      if (this.phase === 'LOBBY') {
        existing.name = cleanName;
        if (preferredColor && PLAYER_COLORS.includes(preferredColor)) {
          existing.color = preferredColor;
        }
      }
      this.broadcastAll();
      return;
    }

    if (this.players.length >= 10) {
      this.sendToConn(conn, { type: 'ERROR', message: 'Room is full (max 10 players).' });
      setTimeout(() => conn.close(), 300);
      return;
    }

    const usedColors = new Set(this.players.map((p) => p.color));
    const color =
      preferredColor && PLAYER_COLORS.includes(preferredColor) && !usedColors.has(preferredColor)
        ? preferredColor
        : PLAYER_COLORS.find((c) => !usedColors.has(c)) ||
          PLAYER_COLORS[this.players.length % PLAYER_COLORS.length];

    const includeNsfw = this.settings.pack !== 'standard';
    const newPlayer: InternalPlayer = {
      id: playerId,
      name: cleanName,
      color,
      score: 0,
      isHost: false,
      connected: true,
      hasLockedIn: false,
      hasUsedReroll: false,
      pool: this.phase === 'LOBBY' ? [] : dealWordPool(this.settings.poolSize, includeNsfw),
      tray: [],
      conn,
    };

    this.players.push(newPlayer);
    this.broadcastAll();
  }

  // ---- Host-only Lobby & Match Controls ----

  public updateSettings(partial: Partial<GameSettings>): void {
    if (this.phase !== 'LOBBY') return;
    this.settings = { ...this.settings, ...partial };
    this.broadcastAll();
  }

  public kickPlayer(targetPlayerId: string): void {
    if (targetPlayerId === this.hostPlayerId) return;
    const target = this.players.find((p) => p.id === targetPlayerId);
    if (!target) return;
    if (target.conn) {
      this.sendToConn(target.conn, { type: 'KICKED', reason: 'Removed by the host.' });
      setTimeout(() => target.conn?.close(), 150);
    }
    this.players = this.players.filter((p) => p.id !== targetPlayerId);
    this.votes.delete(targetPlayerId);
    if (this.phase === 'BUILD') {
      this.checkAllLockedIn();
    } else if (this.phase === 'VOTE') {
      this.checkAllVoted();
    }
    this.broadcastAll();
  }

  public startGame(): void {
    if (this.players.length < 2) return;
    this.clearTimers();

    const includeNsfw = this.settings.pack !== 'standard';
    this.deck = buildPromptDeck(this.settings.pack);
    this.roundNumber = 0;
    this.judgeIndex = -1;
    this.judgeId = null;
    this.history = [];
    this.championIds = [];
    this.roundWinnerIds = [];
    this.votes.clear();
    this.focusedSubmissionId = null;

    for (const p of this.players) {
      p.score = 0;
      p.hasUsedReroll = false;
      p.hasLockedIn = false;
      p.tray = [];
      p.pool = dealWordPool(this.settings.poolSize, includeNsfw);
    }

    this.startNewRound();
  }

  public returnToLobby(): void {
    this.clearTimers();
    this.phase = 'LOBBY';
    this.roundNumber = 0;
    this.judgeIndex = -1;
    this.judgeId = null;
    this.currentPrompt = null;
    this.roundEndsAt = null;
    this.submissions = [];
    this.focusedSubmissionId = null;
    this.votes.clear();
    this.roundWinnerIds = [];
    this.championIds = [];
    this.history = [];
    this.players = this.players.filter((p) => p.isHost || p.connected);
    for (const p of this.players) {
      p.score = 0;
      p.hasLockedIn = false;
      p.hasUsedReroll = false;
      p.tray = [];
      p.pool = [];
    }
    this.broadcastAll();
  }

  public hostEndVoting(): void {
    if (this.phase !== 'VOTE') return;
    this.finishVotePhase();
  }

  // ---- Shared Player & Judge Actions ----

  private canActAsJudge(playerId: string): boolean {
    if (this.settings.judgingMode !== 'rotating-judge') {
      return playerId === this.hostPlayerId;
    }
    if (playerId === this.judgeId) return true;
    const judge = this.players.find((p) => p.id === this.judgeId);
    if (playerId === this.hostPlayerId && (!judge || !judge.connected)) {
      return true;
    }
    return false;
  }

  private getDisplayName(player: InternalPlayer): string {
    return formatPlayerDisplayName(player.name, player.color);
  }

  public setPlayerColor(playerId: string, color: string): void {
    if (!PLAYER_COLORS.includes(color)) return;
    const player = this.players.find((p) => p.id === playerId);
    if (!player) return;
    player.color = color;
    this.broadcastAll();
  }

  public updateTray(playerId: string, magnets: PlacedMagnet[]): void {
    if (this.phase !== 'BUILD') return;
    if (this.settings.judgingMode === 'rotating-judge' && playerId === this.judgeId) return;
    const player = this.players.find((p) => p.id === playerId);
    if (!player || player.hasLockedIn) return;

    const validIds = new Set(player.pool.map((t) => t.id));
    const seen = new Set<string>();
    const sanitized: PlacedMagnet[] = [];
    for (const m of magnets) {
      if (validIds.has(m.tileId) && !seen.has(m.tileId)) {
        seen.add(m.tileId);
        sanitized.push({
          ...m,
          x: Math.max(0, Math.min(96, m.x)),
          y: Math.max(0, Math.min(94, m.y)),
        });
      }
    }
    player.tray = sanitized;
    this.broadcastAll();
  }

  public setLockIn(playerId: string, locked: boolean, magnets: PlacedMagnet[]): void {
    if (this.phase !== 'BUILD') return;
    if (this.settings.judgingMode === 'rotating-judge' && playerId === this.judgeId) return;
    const player = this.players.find((p) => p.id === playerId);
    if (!player) return;

    const validIds = new Set(player.pool.map((t) => t.id));
    const seen = new Set<string>();
    player.tray = magnets.filter((m) => {
      if (!validIds.has(m.tileId) || seen.has(m.tileId)) return false;
      seen.add(m.tileId);
      return true;
    });
    player.hasLockedIn = locked;

    this.broadcastAll();
    this.checkAllLockedIn();
  }

  public rerollPool(playerId: string): void {
    if (!this.settings.allowReroll) return;
    if (this.phase !== 'BUILD') return;
    if (this.settings.judgingMode === 'rotating-judge' && playerId === this.judgeId) return;
    const player = this.players.find((p) => p.id === playerId);
    if (!player || player.hasUsedReroll || player.hasLockedIn) return;

    const includeNsfw = this.settings.pack !== 'standard';
    player.hasUsedReroll = true;
    player.tray = [];
    player.pool = dealWordPool(this.settings.poolSize, includeNsfw);
    this.broadcastAll();
  }

  public redrawPrompt(playerId: string): void {
    if (this.phase !== 'BUILD') return;
    if (!this.canActAsJudge(playerId) && playerId !== this.hostPlayerId) return;
    if (this.players.some((p) => p.hasLockedIn)) return;

    this.currentPrompt = this.drawNextPrompt();
    if (this.settings.roundSeconds > 0) {
      this.startBuildTimer();
    }
    this.broadcastAll();
  }

  public endTimer(playerId: string): void {
    if (this.phase !== 'BUILD') return;
    if (!this.canActAsJudge(playerId) && playerId !== this.hostPlayerId) return;
    this.finishBuildPhase();
  }

  // ---- Rotating Judge Actions ----

  public judgeReveal(playerId: string, submissionId: string): void {
    if (this.phase !== 'REVEAL_AND_JUDGE' && this.phase !== 'VOTE') return;
    if (this.phase === 'REVEAL_AND_JUDGE' && !this.canActAsJudge(playerId)) return;
    if (this.phase === 'VOTE' && !this.players.some((p) => p.id === playerId)) return;

    const sub = this.submissions.find((s) => s.submissionId === submissionId);
    if (!sub) return;
    sub.revealed = true;
    if (this.phase === 'REVEAL_AND_JUDGE') {
      this.focusedSubmissionId = submissionId;
    }
    this.broadcastAll();
  }

  public judgeRevealAll(playerId: string): void {
    if (this.phase !== 'REVEAL_AND_JUDGE' && this.phase !== 'VOTE') return;
    if (this.phase === 'REVEAL_AND_JUDGE' && !this.canActAsJudge(playerId)) return;
    if (this.phase === 'VOTE' && !this.players.some((p) => p.id === playerId)) return;

    for (const s of this.submissions) {
      s.revealed = true;
    }
    this.broadcastAll();
  }

  public judgeFocus(playerId: string, submissionId: string | null): void {
    if (this.phase !== 'REVEAL_AND_JUDGE') return;
    if (!this.canActAsJudge(playerId)) return;
    this.focusedSubmissionId = submissionId;
    this.broadcastAll();
  }

  public judgePickWinner(playerId: string, submissionId: string): void {
    if (this.phase !== 'REVEAL_AND_JUDGE') return;
    if (!this.canActAsJudge(playerId)) return;

    const winningSub = this.submissions.find((s) => s.submissionId === submissionId);
    if (!winningSub) return;

    for (const s of this.submissions) {
      s.revealed = true;
      s.isWinner = s.submissionId === submissionId;
    }

    const winner = this.players.find((p) => p.id === winningSub.playerId);
    const judge = this.players.find((p) => p.id === this.judgeId);
    this.roundWinnerIds = [];

    if (winner) {
      winner.score += 1;
      this.roundWinnerIds = [winner.id];
      if (this.currentPrompt) {
        this.history.push({
          roundNumber: this.roundNumber,
          prompt: this.currentPrompt,
          judgeName: judge ? this.getDisplayName(judge) : 'Judge',
          winners: [
            {
              winnerId: winner.id,
              winnerName: this.getDisplayName(winner),
              winnerColor: winner.color,
              voteCount: null,
              winningMagnets: [...winningSub.magnets],
            },
          ],
        });
      }
      if (winner.score >= this.settings.pointsToWin) {
        this.championIds = [winner.id];
      }
    }

    this.refillSubmittedWords();
    this.focusedSubmissionId = submissionId;
    this.phase = 'ROUND_RESULT';
    this.broadcastAll();
  }

  // ---- Group Vote Action ----

  public castVote(playerId: string, submissionId: string): void {
    if (this.phase !== 'VOTE') return;
    const voter = this.players.find((p) => p.id === playerId);
    if (!voter) return;

    const sub = this.submissions.find((s) => s.submissionId === submissionId);
    if (!sub || !sub.revealed || sub.playerId === playerId) return;

    this.votes.set(playerId, submissionId);
    this.broadcastAll();
    this.checkAllVoted();
  }

  public nextRound(playerId: string): void {
    if (this.phase !== 'ROUND_RESULT') return;
    if (!this.canActAsJudge(playerId) && playerId !== this.hostPlayerId) return;

    if (this.championIds.length > 0) {
      this.phase = 'GAME_OVER';
      this.broadcastAll();
      return;
    }
    this.startNewRound();
  }

  // ---- Internal Round Lifecycle ----

  private drawNextPrompt(): PromptCard {
    if (this.deck.length === 0) {
      this.deck = buildPromptDeck(this.settings.pack);
    }
    return this.deck.pop()!;
  }

  private startNewRound(): void {
    this.clearTimers();
    this.roundNumber += 1;

    if (this.settings.judgingMode === 'rotating-judge') {
      const total = this.players.length;
      for (let step = 1; step <= total; step++) {
        const candidateIdx = (this.judgeIndex + step) % total;
        if (this.players[candidateIdx].connected) {
          this.judgeIndex = candidateIdx;
          break;
        }
      }
      if (this.judgeIndex < 0 || this.judgeIndex >= total) {
        this.judgeIndex = 0;
      }
      this.judgeId = this.players[this.judgeIndex].id;
    } else {
      this.judgeId = null;
    }

    this.currentPrompt = this.drawNextPrompt();
    this.submissions = [];
    this.focusedSubmissionId = null;
    this.votes.clear();
    this.roundWinnerIds = [];

    for (const p of this.players) {
      p.tray = [];
      p.hasLockedIn = false;
    }

    this.phase = 'BUILD';
    if (this.settings.roundSeconds > 0) {
      this.startBuildTimer();
    } else {
      this.roundEndsAt = null;
    }
    this.broadcastAll();
  }

  private startBuildTimer(): void {
    if (this.buildTimer) {
      clearTimeout(this.buildTimer);
      this.buildTimer = null;
    }
    const ms = this.settings.roundSeconds * 1000;
    this.roundEndsAt = Date.now() + ms;
    this.buildTimer = setTimeout(() => {
      if (this.phase === 'BUILD') {
        this.finishBuildPhase();
      }
    }, ms + 150);
  }

  private getActiveWriters(): InternalPlayer[] {
    if (this.settings.judgingMode === 'rotating-judge') {
      return this.players.filter((p) => p.connected && p.id !== this.judgeId);
    }
    return this.players.filter((p) => p.connected);
  }

  private checkAllLockedIn(): void {
    if (this.phase !== 'BUILD') return;
    const writers = this.getActiveWriters();
    if (writers.length === 0) return;

    const allLocked = writers.every((p) => p.hasLockedIn);
    if (allLocked) {
      if (this.lockFinishTimer) clearTimeout(this.lockFinishTimer);
      this.lockFinishTimer = setTimeout(() => {
        if (this.phase === 'BUILD') {
          const stillAllLocked = this.getActiveWriters().every((p) => p.hasLockedIn);
          if (stillAllLocked) {
            this.finishBuildPhase();
          }
        }
      }, 650);
    } else if (this.lockFinishTimer) {
      clearTimeout(this.lockFinishTimer);
      this.lockFinishTimer = null;
    }
  }

  private finishBuildPhase(): void {
    this.clearTimers();
    this.roundEndsAt = null;
    this.votes.clear();
    this.focusedSubmissionId = null;

    const isRotating = this.settings.judgingMode === 'rotating-judge';
    const participants = this.players.filter((p) => {
      if (isRotating && p.id === this.judgeId) return false;
      return p.connected || p.tray.length > 0;
    });

    const rawSubmissions: InternalSubmission[] = participants.map((p, idx) => ({
      submissionId: `sub-${this.roundNumber}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      playerId: p.id,
      magnets: [...p.tray],
      revealed: false, // Start face-down in both modes so trays can be flipped one by one
      isWinner: false,
    }));

    this.submissions = shuffleArray(rawSubmissions);
    this.phase = isRotating ? 'REVEAL_AND_JUDGE' : 'VOTE';
    this.broadcastAll();
  }

  private getEligibleVoters(): InternalPlayer[] {
    return this.players.filter(
      (p) => p.connected && this.submissions.some((s) => s.playerId !== p.id)
    );
  }

  private checkAllVoted(): void {
    if (this.phase !== 'VOTE') return;
    const eligible = this.getEligibleVoters();
    if (eligible.length === 0) return;

    const allVoted = eligible.every((p) => this.votes.has(p.id));
    if (allVoted) {
      if (this.voteFinishTimer) clearTimeout(this.voteFinishTimer);
      this.voteFinishTimer = setTimeout(() => {
        if (this.phase === 'VOTE') {
          const stillAllVoted = this.getEligibleVoters().every((p) => this.votes.has(p.id));
          if (stillAllVoted) {
            this.finishVotePhase();
          }
        }
      }, 650);
    }
  }

  private finishVotePhase(): void {
    this.clearTimers();

    for (const s of this.submissions) {
      s.revealed = true;
    }

    const voteCounts = new Map<string, number>();
    for (const sub of this.submissions) {
      voteCounts.set(sub.submissionId, 0);
    }
    for (const votedSubId of this.votes.values()) {
      if (voteCounts.has(votedSubId)) {
        voteCounts.set(votedSubId, (voteCounts.get(votedSubId) || 0) + 1);
      }
    }

    let maxVotes = 0;
    for (const count of voteCounts.values()) {
      if (count > maxVotes) maxVotes = count;
    }

    const winners: RoundWinnerSummary[] = [];
    this.roundWinnerIds = [];

    if (maxVotes > 0) {
      for (const sub of this.submissions) {
        const count = voteCounts.get(sub.submissionId) || 0;
        if (count === maxVotes) {
          sub.isWinner = true;
          const author = this.players.find((p) => p.id === sub.playerId);
          if (author) {
            author.score += 1;
            this.roundWinnerIds.push(author.id);
            winners.push({
              winnerId: author.id,
              winnerName: this.getDisplayName(author),
              winnerColor: author.color,
              voteCount: count,
              winningMagnets: [...sub.magnets],
            });
          }
        }
      }
    }

    if (this.currentPrompt && winners.length > 0) {
      this.history.push({
        roundNumber: this.roundNumber,
        prompt: this.currentPrompt,
        judgeName: null,
        winners,
      });
    }

    const topScore = this.players.reduce((acc, p) => Math.max(acc, p.score), 0);
    if (topScore >= this.settings.pointsToWin) {
      this.championIds = this.players
        .filter((p) => p.score === topScore)
        .map((p) => p.id);
    }

    this.refillSubmittedWords();
    this.phase = 'ROUND_RESULT';
    this.broadcastAll();
  }

  private refillSubmittedWords(): void {
    const includeNsfw = this.settings.pack !== 'standard';
    for (const sub of this.submissions) {
      const p = this.players.find((pl) => pl.id === sub.playerId);
      if (!p) continue;
      const usedIds = new Set(sub.magnets.map((m) => m.tileId));
      if (usedIds.size > 0) {
        p.pool = refillWords(p.pool, usedIds, this.settings.poolSize, includeNsfw);
      }
    }
  }

  // ---- State Sanitization & Broadcast ----

  private buildStateForPlayer(player: InternalPlayer): ClientGameState {
    const publicPlayers: PlayerPublic[] = this.players.map((p) => ({
      id: p.id,
      name: this.getDisplayName(p),
      color: p.color,
      score: p.score,
      isHost: p.isHost,
      connected: p.connected,
      hasLockedIn: p.hasLockedIn,
      hasVoted: this.votes.has(p.id),
      hasUsedReroll: p.hasUsedReroll,
      magnetCount: p.tray.length,
    }));

    const showResults = this.phase === 'ROUND_RESULT' || this.phase === 'GAME_OVER';
    const publicSubmissions: SubmissionPublic[] = this.submissions.map((sub) => {
      const author = this.players.find((p) => p.id === sub.playerId);
      const votersForSub: string[] = [];
      if (showResults && this.settings.judgingMode === 'group-vote') {
        for (const [voterId, subId] of this.votes.entries()) {
          if (subId === sub.submissionId) {
            const voter = this.players.find((p) => p.id === voterId);
            if (voter) votersForSub.push(this.getDisplayName(voter));
          }
        }
      }

      const isRevealed = sub.revealed || showResults;

      return {
        submissionId: sub.submissionId,
        isMine: sub.playerId === player.id,
        playerId: showResults ? sub.playerId : null,
        playerName: showResults ? (author ? this.getDisplayName(author) : 'Player') : null,
        playerColor: showResults ? author?.color ?? '#888' : null,
        magnets: isRevealed ? sub.magnets : [],
        revealed: isRevealed,
        voteCount: showResults ? votersForSub.length : 0,
        voterNames: votersForSub,
        isWinner: sub.isWinner,
      };
    });

    return {
      roomCode: this.roomCode,
      phase: this.phase,
      settings: { ...this.settings },
      players: publicPlayers,
      roundNumber: this.roundNumber,
      judgeId: this.judgeId,
      currentPrompt: this.currentPrompt,
      roundEndsAt: this.roundEndsAt,
      hostNow: Date.now(),
      myPool: player.pool,
      myTray: player.tray,
      myVoteSubmissionId: this.votes.get(player.id) ?? null,
      submissions: publicSubmissions,
      focusedSubmissionId: this.focusedSubmissionId,
      canRedrawPrompt: this.phase === 'BUILD' && !this.players.some((p) => p.hasLockedIn),
      roundWinnerIds: this.roundWinnerIds,
      championIds: this.championIds,
      history: this.history,
    };
  }

  private sendToConn(conn: DataConnection, msg: HostToClientMessage): void {
    try {
      if (conn.open) {
        conn.send(msg);
      }
    } catch {
      // ignore send errors on closing channel
    }
  }

  private broadcastAll(): void {
    for (const p of this.players) {
      const state = this.buildStateForPlayer(p);
      if (p.isHost) {
        this.callbacks.onStateChange(state);
      } else if (p.conn && p.conn.open) {
        this.sendToConn(p.conn, { type: 'STATE_SYNC', state });
      }
    }
  }
}

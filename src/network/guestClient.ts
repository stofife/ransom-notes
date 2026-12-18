import Peer, { DataConnection } from 'peerjs';
import {
  ClientGameState,
  ClientToHostMessage,
  HostToClientMessage,
  PlacedMagnet,
} from '../types/game';
import { getPeerOptions, roomCodeToPeerId } from './peerConfig';

export interface GuestCallbacks {
  onStateChange: (state: ClientGameState) => void;
  onStatusChange: (
    status: 'connecting' | 'open' | 'error' | 'closed' | 'kicked',
    message?: string
  ) => void;
}

export class GuestClient {
  private peer: Peer | null = null;
  private conn: DataConnection | null = null;
  private playerId: string;
  private playerName: string;
  private preferredColor?: string;
  private roomCode: string;
  private callbacks: GuestCallbacks;
  private pingInterval: ReturnType<typeof setInterval> | null = null;
  private connectTimeout: ReturnType<typeof setTimeout> | null = null;
  private destroyed = false;

  constructor(
    playerId: string,
    playerName: string,
    roomCode: string,
    callbacks: GuestCallbacks,
    preferredColor?: string | null
  ) {
    this.playerId = playerId;
    this.playerName = playerName.trim() || 'Player';
    this.preferredColor = preferredColor || undefined;
    this.roomCode = roomCode.trim().toUpperCase();
    this.callbacks = callbacks;
  }

  public connect(): void {
    if (this.destroyed) return;
    this.callbacks.onStatusChange('connecting', `Joining room ${this.roomCode}...`);

    const peer = new Peer(getPeerOptions());
    this.peer = peer;

    this.connectTimeout = setTimeout(() => {
      if (!this.conn?.open && !this.destroyed) {
        this.callbacks.onStatusChange(
          'error',
          `Could not reach room "${this.roomCode}". Check the code or make sure the host's tab is open.`
        );
      }
    }, 12000);

    peer.on('open', () => {
      if (this.destroyed) return;
      const targetId = roomCodeToPeerId(this.roomCode);
      const conn = peer.connect(targetId, { reliable: true });
      this.conn = conn;

      conn.on('open', () => {
        if (this.destroyed) return;
        if (this.connectTimeout) {
          clearTimeout(this.connectTimeout);
          this.connectTimeout = null;
        }
        this.callbacks.onStatusChange('open');
        this.send({
          type: 'JOIN',
          playerId: this.playerId,
          name: this.playerName,
          color: this.preferredColor,
        });

        this.pingInterval = setInterval(() => {
          this.send({ type: 'PING', playerId: this.playerId, sentAt: Date.now() });
        }, 8000);
      });

      conn.on('data', (raw) => {
        const msg = raw as HostToClientMessage;
        if (!msg || typeof msg !== 'object' || !('type' in msg)) return;
        this.handleHostMessage(msg);
      });

      conn.on('close', () => {
        if (this.destroyed) return;
        this.callbacks.onStatusChange('closed', 'Disconnected from host.');
      });

      conn.on('error', (err) => {
        if (this.destroyed) return;
        this.callbacks.onStatusChange('error', `Connection error: ${err.message}`);
      });
    });

    peer.on('error', (err) => {
      if (this.destroyed) return;
      if (this.connectTimeout) {
        clearTimeout(this.connectTimeout);
        this.connectTimeout = null;
      }
      if (err.type === 'peer-unavailable') {
        this.callbacks.onStatusChange(
          'error',
          `Room "${this.roomCode}" was not found. Double-check the 4-letter code.`
        );
      } else {
        this.callbacks.onStatusChange(
          'error',
          `WebRTC error (${err.type}): ${err.message || 'Unable to connect.'}`
        );
      }
    });
  }

  private handleHostMessage(msg: HostToClientMessage): void {
    switch (msg.type) {
      case 'STATE_SYNC':
        this.callbacks.onStateChange(msg.state);
        break;
      case 'ERROR':
        this.callbacks.onStatusChange('error', msg.message);
        break;
      case 'KICKED':
        this.callbacks.onStatusChange('kicked', msg.reason);
        this.destroy();
        break;
      case 'PONG':
        break;
    }
  }

  public send(msg: ClientToHostMessage): void {
    if (this.conn && this.conn.open) {
      this.conn.send(msg);
    }
  }

  public setColor(color: string): void {
    this.send({ type: 'SET_COLOR', playerId: this.playerId, color });
  }

  public updateTray(magnets: PlacedMagnet[]): void {
    this.send({ type: 'UPDATE_TRAY', playerId: this.playerId, magnets });
  }

  public setLockIn(locked: boolean, magnets: PlacedMagnet[]): void {
    this.send({ type: 'LOCK_IN', playerId: this.playerId, locked, magnets });
  }

  public rerollPool(): void {
    this.send({ type: 'REROLL_POOL', playerId: this.playerId });
  }

  public castVote(submissionId: string): void {
    this.send({ type: 'CAST_VOTE', playerId: this.playerId, submissionId });
  }

  public judgeReveal(submissionId: string): void {
    this.send({ type: 'JUDGE_REVEAL', playerId: this.playerId, submissionId });
  }

  public judgeRevealAll(): void {
    this.send({ type: 'JUDGE_REVEAL_ALL', playerId: this.playerId });
  }

  public judgeFocus(submissionId: string | null): void {
    this.send({ type: 'JUDGE_FOCUS', playerId: this.playerId, submissionId });
  }

  public judgePickWinner(submissionId: string): void {
    this.send({ type: 'JUDGE_PICK_WINNER', playerId: this.playerId, submissionId });
  }

  public judgeRedrawPrompt(): void {
    this.send({ type: 'JUDGE_REDRAW_PROMPT', playerId: this.playerId });
  }

  public judgeEndTimer(): void {
    this.send({ type: 'JUDGE_END_TIMER', playerId: this.playerId });
  }

  public nextRound(): void {
    this.send({ type: 'NEXT_ROUND', playerId: this.playerId });
  }

  public destroy(): void {
    this.destroyed = true;
    if (this.pingInterval) {
      clearInterval(this.pingInterval);
      this.pingInterval = null;
    }
    if (this.connectTimeout) {
      clearTimeout(this.connectTimeout);
      this.connectTimeout = null;
    }
    if (this.conn) {
      try {
        this.conn.close();
      } catch {
        // ignore
      }
      this.conn = null;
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
}

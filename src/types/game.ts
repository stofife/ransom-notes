export type PromptPack = 'standard' | 'nsfw' | 'mixed';

export type JudgingMode = 'rotating-judge' | 'group-vote';

export type GamePhase =
  | 'LOBBY'
  | 'BUILD'
  | 'REVEAL_AND_JUDGE'
  | 'VOTE'
  | 'ROUND_RESULT'
  | 'GAME_OVER';

export interface WordTile {
  id: string;
  text: string;
  category: 'glue' | 'suffix' | 'verb' | 'noun' | 'adj' | 'meth' | 'punct';
}

export interface PlacedMagnet {
  tileId: string;
  text: string;
  category: WordTile['category'];
  /** Percentage from left edge of the black metal tray (0-100) */
  x: number;
  /** Percentage from top edge of the black metal tray (0-100) */
  y: number;
  /** Slight tactile rotation in degrees (-3 to +3) */
  rotation: number;
  /** Stacking order so recently touched magnets stay on top */
  zIndex: number;
}

export interface PromptCard {
  id: string;
  text: string;
  nsfw: boolean;
}

export interface GameSettings {
  pack: PromptPack;
  judgingMode: JudgingMode;
  roundSeconds: number; // 0 means unlimited
  pointsToWin: number;
  poolSize: number;
  allowReroll: boolean;
}

export interface PlayerPublic {
  id: string;
  name: string;
  color: string;
  score: number;
  isHost: boolean;
  connected: boolean;
  hasLockedIn: boolean;
  hasVoted: boolean;
  hasUsedReroll: boolean;
  magnetCount: number;
}

export interface SubmissionPublic {
  submissionId: string;
  /** True only for the receiving player's own submission */
  isMine: boolean;
  /** Hidden (null) during judging/voting for anonymity, revealed on ROUND_RESULT */
  playerId: string | null;
  playerName: string | null;
  playerColor: string | null;
  magnets: PlacedMagnet[];
  /** Used in rotating-judge mode for dramatic flip reveal */
  revealed: boolean;
  /** Used in group-vote mode (revealed on ROUND_RESULT) */
  voteCount: number;
  voterNames: string[];
  isWinner: boolean;
}

export interface RoundWinnerSummary {
  winnerId: string;
  winnerName: string;
  winnerColor: string;
  voteCount: number | null; // null in rotating-judge mode
  winningMagnets: PlacedMagnet[];
}

export interface RoundRecord {
  roundNumber: number;
  prompt: PromptCard;
  judgeName: string | null;
  winners: RoundWinnerSummary[];
}

/**
 * Sanitized per-player state snapshot broadcast by the Host.
 */
export interface ClientGameState {
  roomCode: string;
  phase: GamePhase;
  settings: GameSettings;
  players: PlayerPublic[];
  roundNumber: number;
  /** Active judge player ID in rotating-judge mode (null in group-vote mode) */
  judgeId: string | null;
  currentPrompt: PromptCard | null;
  /** Host timestamp in ms when the BUILD phase ends (null if unlimited or not in BUILD) */
  roundEndsAt: number | null;
  /** Host current timestamp in ms at time of broadcast, to compute clock offset */
  hostNow: number;
  /** Only this player's own word pool */
  myPool: WordTile[];
  /** Only this player's own current tray during BUILD */
  myTray: PlacedMagnet[];
  /** Which submission ID this player currently voted for during VOTE */
  myVoteSubmissionId: string | null;
  /** Submitted trays during REVEAL_AND_JUDGE, VOTE, and ROUND_RESULT */
  submissions: SubmissionPublic[];
  /** Highlighted submission ID controlled by the Judge in rotating-judge mode */
  focusedSubmissionId: string | null;
  /** Whether prompt can still be redrawn (before anyone locks in) */
  canRedrawPrompt: boolean;
  /** Winner player IDs of the current round (set in ROUND_RESULT) */
  roundWinnerIds: string[];
  /** Overall champion player IDs (set in GAME_OVER) */
  championIds: string[];
  /** History of winning trays across the match */
  history: RoundRecord[];
}

/**
 * Messages sent from Guest -> Host over PeerJS DataConnection
 */
export type ClientToHostMessage =
  | { type: 'JOIN'; playerId: string; name: string; color?: string }
  | { type: 'SET_COLOR'; playerId: string; color: string }
  | { type: 'UPDATE_TRAY'; playerId: string; magnets: PlacedMagnet[] }
  | { type: 'LOCK_IN'; playerId: string; locked: boolean; magnets: PlacedMagnet[] }
  | { type: 'REROLL_POOL'; playerId: string }
  | { type: 'CAST_VOTE'; playerId: string; submissionId: string }
  | { type: 'JUDGE_REVEAL'; playerId: string; submissionId: string }
  | { type: 'JUDGE_REVEAL_ALL'; playerId: string }
  | { type: 'JUDGE_FOCUS'; playerId: string; submissionId: string | null }
  | { type: 'JUDGE_PICK_WINNER'; playerId: string; submissionId: string }
  | { type: 'JUDGE_REDRAW_PROMPT'; playerId: string }
  | { type: 'JUDGE_END_TIMER'; playerId: string }
  | { type: 'NEXT_ROUND'; playerId: string }
  | { type: 'PING'; playerId: string; sentAt: number };

/**
 * Messages sent from Host -> Guest over PeerJS DataConnection
 */
export type HostToClientMessage =
  | { type: 'STATE_SYNC'; state: ClientGameState }
  | { type: 'ERROR'; message: string }
  | { type: 'KICKED'; reason: string }
  | { type: 'PONG'; sentAt: number };

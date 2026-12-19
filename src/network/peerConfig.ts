import type { PeerOptions } from 'peerjs';

export const PEER_PREFIX = 'ransom-notes-v1-';

const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function generateRoomCode(length = 4): string {
  let code = '';
  for (let i = 0; i < length; i++) {
    code += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
  }
  return code;
}

export function roomCodeToPeerId(code: string): string {
  return `${PEER_PREFIX}${code.trim().toUpperCase()}`;
}

export function getPeerOptions(): PeerOptions {
  return {
    debug: 1,
    config: {
      iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' },
        { urls: 'stun:stun2.l.google.com:19302' },
        { urls: 'stun:stun.cloudflare.com:3478' },
      ],
    },
  };
}

export const WHITE_PLAYER_COLOR = '#ffffff';
export const WHITE_COLOR_NAME_PREFIX = '[racist] ';

export const PLAYER_COLORS = [
  '#e05a47', // terracotta red
  '#ef4444', // crimson
  '#f97316', // tangerine
  '#f59e0b', // amber gold
  '#84cc16', // lime
  '#10b981', // emerald
  '#14b8a6', // teal
  '#06b6d4', // cyan
  '#3b82f6', // cobalt blue
  '#6366f1', // indigo
  '#a855f7', // violet
  '#ec4899', // hot pink
  '#9a5b32', // brown
  WHITE_PLAYER_COLOR, // white
];

export function formatPlayerDisplayName(name: string, color: string): string {
  if (color.toLowerCase() === WHITE_PLAYER_COLOR) {
    return name.startsWith(WHITE_COLOR_NAME_PREFIX)
      ? name
      : `${WHITE_COLOR_NAME_PREFIX}${name}`;
  }
  return name;
}

export function getSavedPlayerColor(): string | null {
  try {
    const saved = localStorage.getItem('rn_player_color');
    return saved && PLAYER_COLORS.includes(saved) ? saved : null;
  } catch {
    return null;
  }
}

export function savePlayerColor(color: string): void {
  try {
    localStorage.setItem('rn_player_color', color);
  } catch {
    // ignore
  }
}

export function getOrCreatePlayerId(): string {
  try {
    const existing = sessionStorage.getItem('rn_player_id');
    if (existing) return existing;
    const fresh = `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    sessionStorage.setItem('rn_player_id', fresh);
    return fresh;
  } catch {
    return `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  }
}

export function getSavedPlayerName(): string {
  try {
    return localStorage.getItem('rn_player_name') || '';
  } catch {
    return '';
  }
}

export function savePlayerName(name: string): void {
  try {
    localStorage.setItem('rn_player_name', name);
  } catch {
    // ignore
  }
}

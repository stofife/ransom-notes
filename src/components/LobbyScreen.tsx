import React, { useState } from 'react';
import {
  Check,
  Copy,
  Crown,
  Flame,
  Gavel,
  Link as LinkIcon,
  Palette,
  Play,
  Settings,
  UserX,
  Users,
  Vote,
} from 'lucide-react';
import { ClientGameState, GameSettings, JudgingMode, PromptPack } from '../types/game';
import { PLAYER_COLORS, WHITE_PLAYER_COLOR } from '../network/peerConfig';

interface LobbyScreenProps {
  state: ClientGameState;
  myPlayerId: string;
  isHost: boolean;
  onUpdateSettings: (partial: Partial<GameSettings>) => void;
  onStartGame: () => void;
  onKickPlayer: (playerId: string) => void;
  onChangeColor: (color: string) => void;
}

export const LobbyScreen: React.FC<LobbyScreenProps> = ({
  state,
  myPlayerId,
  isHost,
  onUpdateSettings,
  onStartGame,
  onKickPlayer,
  onChangeColor,
}) => {
  const me = state.players.find((p) => p.id === myPlayerId);
  const takenByOthers = new Set(
    state.players.filter((p) => p.id !== myPlayerId).map((p) => p.color)
  );
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const inviteUrl = `${window.location.origin}${window.location.pathname}?room=${state.roomCode}`;

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(state.roomCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // ignore
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // ignore
    }
  };

  const packOptions: { value: PromptPack; label: string; desc: string }[] = [
    { value: 'standard', label: 'Standard', desc: '220+ hilariously awkward prompts' },
    { value: 'nsfw', label: '18+ NSFW', desc: '180+ spicy & raunchy adult prompts + words' },
    { value: 'mixed', label: 'Mixed Chaos', desc: 'All 400+ Standard & NSFW prompts shuffled' },
  ];

  const canStart = state.players.length >= 2;

  return (
    <div
      className="page-container"
      style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', maxWidth: '940px' }}
    >
      {/* Room Invite Header */}
      <div
        className="table-panel"
        style={{
          padding: '1.3rem 1.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <div>
          <div
            style={{
              fontSize: '0.76rem',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'rgba(244,234,210,0.6)',
              fontWeight: 700,
              marginBottom: '0.25rem',
            }}
          >
            Room Code — Share With Friends
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span
              style={{
                fontFamily: 'var(--font-typewriter)',
                fontSize: '2.2rem',
                letterSpacing: '0.18em',
                color: '#f7ecd2',
                background: 'rgba(0,0,0,0.4)',
                border: '1px solid rgba(244,234,210,0.22)',
                padding: '0.2rem 0.75rem 0.08rem',
                borderRadius: '10px',
              }}
            >
              {state.roomCode}
            </span>
            <button type="button" className="btn btn-ghost btn-sm" onClick={copyCode}>
              {copiedCode ? <Check size={15} /> : <Copy size={15} />}
              {copiedCode ? 'Copied' : 'Copy Code'}
            </button>
          </div>
        </div>

        <button type="button" className="btn btn-primary" onClick={copyLink}>
          {copiedLink ? <Check size={17} /> : <LinkIcon size={17} />}
          {copiedLink ? 'Invite Link Copied!' : 'Copy Invite Link'}
        </button>
      </div>

      {/* Main 2-column Lobby Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.25rem',
          alignItems: 'start',
        }}
      >
        {/* Players List */}
        <div className="table-panel" style={{ padding: '1.25rem 1.35rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '0.9rem',
            }}
          >
            <h2
              style={{
                margin: 0,
                fontSize: '1.05rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <Users size={18} /> Players ({state.players.length}/10)
            </h2>
            <span style={{ fontSize: '0.78rem', color: 'rgba(244,234,210,0.55)' }}>
              {state.settings.judgingMode === 'rotating-judge' ? 'Rotating Judge' : 'Group Voting'}
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            {state.players.map((p) => (
              <div
                key={p.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.62rem 0.85rem',
                  borderRadius: '10px',
                  background:
                    p.id === myPlayerId
                      ? 'rgba(244, 234, 210, 0.12)'
                      : 'rgba(255, 255, 255, 0.04)',
                  border:
                    p.id === myPlayerId
                      ? '1px solid rgba(244, 234, 210, 0.28)'
                      : '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span className="player-dot" style={{ background: p.color, width: 12, height: 12 }} />
                  <span style={{ fontWeight: 600 }}>{p.name}</span>
                  {p.id === myPlayerId && (
                    <span
                      style={{
                        fontSize: '0.7rem',
                        background: 'rgba(244,234,210,0.18)',
                        padding: '0.12rem 0.42rem',
                        borderRadius: '999px',
                        color: '#f4ead2',
                      }}
                    >
                      You
                    </span>
                  )}
                  {p.isHost && (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.2rem',
                        fontSize: '0.72rem',
                        color: '#fcd34d',
                        fontWeight: 700,
                      }}
                    >
                      <Crown size={13} /> Host
                    </span>
                  )}
                </div>

                {isHost && !p.isHost && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => onKickPlayer(p.id)}
                    title="Remove player"
                    style={{ padding: '0.28rem 0.45rem', color: '#fca5a5' }}
                  >
                    <UserX size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Player Color Picker */}
          {me && (
            <div
              style={{
                marginTop: '1rem',
                paddingTop: '0.9rem',
                borderTop: '1px solid rgba(244, 234, 210, 0.12)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: 'rgba(244, 234, 210, 0.72)',
                  marginBottom: '0.55rem',
                }}
              >
                <Palette size={14} /> Your Color
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {PLAYER_COLORS.map((color) => {
                  const isMine = me.color === color;
                  const taken = takenByOthers.has(color);
                  const isWhite = color.toLowerCase() === WHITE_PLAYER_COLOR;
                  return (
                    <button
                      key={color}
                      type="button"
                      onClick={() => onChangeColor(color)}
                      aria-label={`Select color ${color}`}
                      title={taken ? 'In use by another player (still selectable)' : 'Pick color'}
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        background: color,
                        border: isMine
                          ? isWhite
                            ? '2.5px solid #151412'
                            : '2.5px solid #faf2dc'
                          : '2px solid rgba(0, 0, 0, 0.4)',
                        boxShadow: isMine
                          ? `0 0 0 2px ${color}, 0 3px 8px rgba(0,0,0,0.45)`
                          : '0 2px 5px rgba(0,0,0,0.35)',
                        opacity: taken && !isMine ? 0.45 : 1,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: 0,
                        transition: 'transform 0.12s ease, opacity 0.12s ease',
                        transform: isMine ? 'scale(1.1)' : 'scale(1)',
                      }}
                    >
                      {isMine && (
                        <Check size={14} color={isWhite ? '#151412' : '#fff'} strokeWidth={3} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {state.players.length < 3 && (
            <p
              style={{
                marginTop: '0.9rem',
                marginBottom: 0,
                fontSize: '0.82rem',
                color: 'rgba(251, 191, 36, 0.85)',
                lineHeight: 1.45,
              }}
            >
              {state.players.length === 1
                ? 'Share the Room Code or Invite Link so friends can join (2+ players needed to start, 3+ recommended).'
                : 'You can start with 2 players, though 3+ players is recommended so everyone gets multiple notes to vote between!'}
            </p>
          )}
        </div>

        {/* Game Settings Panel */}
        <div className="table-panel" style={{ padding: '1.25rem 1.35rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h2
              style={{
                margin: 0,
                fontSize: '1.05rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <Settings size={18} /> Game Settings
            </h2>
            {!isHost && (
              <span style={{ fontSize: '0.75rem', color: 'rgba(244,234,210,0.5)' }}>
                Host controls
              </span>
            )}
          </div>

          {/* Judging Mode */}
          <div>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'rgba(244,234,210,0.72)', marginBottom: '0.4rem' }}>
              Judging Mode
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.45rem' }}>
              {(
                [
                  {
                    value: 'rotating-judge' as JudgingMode,
                    label: 'Rotating Judge',
                    desc: 'Classic rules — 1 Judge picks winner',
                    icon: Gavel,
                  },
                  {
                    value: 'group-vote' as JudgingMode,
                    label: 'Group Voting',
                    desc: 'Everyone plays & votes each round',
                    icon: Vote,
                  },
                ]
              ).map((opt) => {
                const active = state.settings.judgingMode === opt.value;
                const Icon = opt.icon;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    disabled={!isHost}
                    onClick={() => onUpdateSettings({ judgingMode: opt.value })}
                    style={{
                      textAlign: 'left',
                      padding: '0.58rem 0.72rem',
                      borderRadius: '10px',
                      border: active
                        ? '1.5px solid #f4ead2'
                        : '1px solid rgba(255,255,255,0.12)',
                      background: active
                        ? 'rgba(244, 234, 210, 0.14)'
                        : 'rgba(255,255,255,0.03)',
                      color: '#fff',
                      opacity: !isHost && !active ? 0.55 : 1,
                      cursor: isHost ? 'pointer' : 'default',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 700, fontSize: '0.86rem' }}>
                      <Icon size={14} color={active ? '#fcd34d' : undefined} />
                      {opt.label}
                    </div>
                    <div style={{ fontSize: '0.73rem', color: 'rgba(244,234,210,0.62)', marginTop: '0.15rem' }}>
                      {opt.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Prompt Pack */}
          <div>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'rgba(244,234,210,0.72)', marginBottom: '0.45rem' }}>
              Prompt Deck
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {packOptions.map((opt) => {
                const active = state.settings.pack === opt.value;
                const isNsfwOpt = opt.value !== 'standard';
                return (
                  <button
                    key={opt.value}
                    type="button"
                    disabled={!isHost}
                    onClick={() => onUpdateSettings({ pack: opt.value })}
                    style={{
                      textAlign: 'left',
                      padding: '0.62rem 0.82rem',
                      borderRadius: '10px',
                      border: active
                        ? isNsfwOpt
                          ? '1.5px solid #ef4444'
                          : '1.5px solid #f4ead2'
                        : '1px solid rgba(255,255,255,0.12)',
                      background: active
                        ? isNsfwOpt
                          ? 'rgba(220, 38, 38, 0.2)'
                          : 'rgba(244, 234, 210, 0.14)'
                        : 'rgba(255,255,255,0.03)',
                      color: '#fff',
                      opacity: !isHost && !active ? 0.55 : 1,
                      cursor: isHost ? 'pointer' : 'default',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '0.9rem' }}>
                      {isNsfwOpt && <Flame size={14} color="#f87171" />}
                      {opt.label}
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'rgba(244,234,210,0.65)', marginTop: '0.15rem' }}>
                      {opt.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Round Timer */}
          <div>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'rgba(244,234,210,0.72)', marginBottom: '0.4rem' }}>
              Round Timer
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.4rem' }}>
              {[
                { label: '60s', val: 60 },
                { label: '90s', val: 90 },
                { label: '120s', val: 120 },
                { label: 'None', val: 0 },
              ].map((t) => (
                <button
                  key={t.val}
                  type="button"
                  disabled={!isHost}
                  onClick={() => onUpdateSettings({ roundSeconds: t.val })}
                  className={`category-chip ${state.settings.roundSeconds === t.val ? 'active' : ''}`}
                  style={{ padding: '0.45rem', textAlign: 'center', borderRadius: '8px' }}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Target Score & Pool Size */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'rgba(244,234,210,0.72)', marginBottom: '0.4rem' }}>
                Points to Win
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.32rem' }}>
                {[3, 5, 7, 10].map((pts) => (
                  <button
                    key={pts}
                    type="button"
                    disabled={!isHost}
                    onClick={() => onUpdateSettings({ pointsToWin: pts })}
                    className={`category-chip ${state.settings.pointsToWin === pts ? 'active' : ''}`}
                    style={{ padding: '0.4rem 0', textAlign: 'center', borderRadius: '8px' }}
                  >
                    {pts}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'rgba(244,234,210,0.72)', marginBottom: '0.4rem' }}>
                Words per Player
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.32rem' }}>
                {[55, 70, 85].map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    disabled={!isHost}
                    onClick={() => onUpdateSettings({ poolSize: sz })}
                    className={`category-chip ${state.settings.poolSize === sz ? 'active' : ''}`}
                    style={{ padding: '0.4rem 0', textAlign: 'center', borderRadius: '8px' }}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Allow 1x Reroll */}
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.55rem 0.75rem',
              borderRadius: '10px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              cursor: isHost ? 'pointer' : 'default',
            }}
          >
            <div>
              <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>Allow 1× Word Dump</div>
              <div style={{ fontSize: '0.75rem', color: 'rgba(244,234,210,0.58)' }}>
                Each player can swap their entire word pile once per match
              </div>
            </div>
            <input
              type="checkbox"
              checked={state.settings.allowReroll}
              disabled={!isHost}
              onChange={(e) => onUpdateSettings({ allowReroll: e.target.checked })}
              style={{ width: 18, height: 18, accentColor: '#eab308' }}
            />
          </label>

          {/* Start Game CTA */}
          {isHost ? (
            <button
              type="button"
              className="btn btn-success"
              style={{ width: '100%', padding: '0.88rem', fontSize: '1rem', marginTop: '0.2rem' }}
              disabled={!canStart}
              onClick={onStartGame}
            >
              <Play size={18} /> Start Game
            </button>
          ) : (
            <div
              style={{
                textAlign: 'center',
                padding: '0.75rem',
                borderRadius: '10px',
                background: 'rgba(244, 234, 210, 0.08)',
                color: 'rgba(244, 234, 210, 0.8)',
                fontSize: '0.9rem',
                fontWeight: 600,
              }}
            >
              Waiting for the Host to deal the word magnets...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

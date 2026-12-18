import React, { useState } from 'react';
import { Flame, LogIn, PlusCircle, Sparkles, Users } from 'lucide-react';
import { RansomLogo } from './RansomLogo';

interface LandingScreenProps {
  initialName: string;
  initialRoomCode: string;
  connecting: boolean;
  errorMessage: string | null;
  onHostRoom: (name: string) => void;
  onJoinRoom: (name: string, roomCode: string) => void;
  onStartSandbox: () => void;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({
  initialName,
  initialRoomCode,
  connecting,
  errorMessage,
  onHostRoom,
  onJoinRoom,
  onStartSandbox,
}) => {
  const [name, setName] = useState(initialName);
  const [roomCode, setRoomCode] = useState(initialRoomCode);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleHost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setValidationError('Enter your player name first.');
      return;
    }
    setValidationError(null);
    onHostRoom(name.trim());
  };

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setValidationError('Enter your player name first.');
      return;
    }
    const cleanCode = roomCode.trim().toUpperCase();
    if (cleanCode.length < 4) {
      setValidationError('Enter the 4-letter Room Code from your host.');
      return;
    }
    setValidationError(null);
    onJoinRoom(name.trim(), cleanCode);
  };

  return (
    <div
      className="page-container"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1.85rem',
        paddingTop: '2.2rem',
        paddingBottom: '3rem',
      }}
    >
      <RansomLogo />

      <div
        className="table-panel"
        style={{
          width: '100%',
          maxWidth: '520px',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.15rem',
        }}
      >
        <div>
          <label
            htmlFor="player-name"
            style={{
              display: 'block',
              fontSize: '0.82rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              color: 'rgba(244, 234, 210, 0.72)',
              marginBottom: '0.4rem',
            }}
          >
            Your Display Name
          </label>
          <input
            id="player-name"
            type="text"
            className="input-field"
            maxLength={18}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Chaos Goblin"
            disabled={connecting}
          />
        </div>

        {(validationError || errorMessage) && (
          <div
            style={{
              background: 'rgba(220, 38, 38, 0.16)',
              border: '1px solid rgba(239, 68, 68, 0.45)',
              color: '#fecaca',
              borderRadius: '10px',
              padding: '0.68rem 0.9rem',
              fontSize: '0.88rem',
            }}
          >
            {validationError || errorMessage}
          </div>
        )}

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '0.85rem',
          }}
        >
          <form onSubmit={handleHost}>
            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.82rem' }}
              disabled={connecting}
            >
              <PlusCircle size={18} />
              {connecting && !roomCode ? 'Creating Room...' : 'Host a New Game'}
            </button>
          </form>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              opacity: 0.45,
              fontSize: '0.78rem',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
            }}
          >
            <span style={{ flex: 1, height: '1px', background: 'rgba(244,234,210,0.3)' }} />
            or join friends
            <span style={{ flex: 1, height: '1px', background: 'rgba(244,234,210,0.3)' }} />
          </div>

          <form
            onSubmit={handleJoin}
            style={{ display: 'flex', gap: '0.55rem', alignItems: 'stretch' }}
          >
            <input
              type="text"
              className="input-field"
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6))}
              placeholder="ROOM CODE"
              disabled={connecting}
              style={{
                flex: 1,
                fontFamily: 'var(--font-typewriter)',
                letterSpacing: '0.2em',
                textAlign: 'center',
                fontSize: '1.1rem',
                textTransform: 'uppercase',
              }}
            />
            <button
              type="submit"
              className="btn btn-accent"
              disabled={connecting}
              style={{ minWidth: '126px' }}
            >
              <LogIn size={17} />
              {connecting && roomCode ? 'Joining...' : 'Join Room'}
            </button>
          </form>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(244, 234, 210, 0.12)',
            paddingTop: '0.9rem',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <button
            type="button"
            className="btn btn-ghost"
            style={{ width: '100%', padding: '0.82rem', fontSize: '0.98rem' }}
            onClick={onStartSandbox}
            disabled={connecting}
          >
            <Sparkles size={18} /> Solo Sandbox
          </button>
        </div>
      </div>

      {/* How to play mini cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '0.9rem',
          width: '100%',
          maxWidth: '780px',
        }}
      >
        <div className="table-panel" style={{ padding: '1rem 1.1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#f4ead2', fontWeight: 700, marginBottom: '0.35rem' }}>
            <Users size={16} /> 1. Grab Your Magnets
          </div>
          <p style={{ margin: 0, fontSize: '0.84rem', color: 'rgba(244,234,210,0.68)', lineHeight: 1.45 }}>
            Everyone gets a personal pile of 70 absurd word magnets &amp; suffixes (like <code>-s</code>, <code>-ed</code>, <code>-ing</code>).
          </p>
        </div>

        <div className="table-panel" style={{ padding: '1rem 1.1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#fcd34d', fontWeight: 700, marginBottom: '0.35rem' }}>
            <Sparkles size={16} /> 2. Beat the 90s Clock
          </div>
          <p style={{ margin: 0, fontSize: '0.84rem', color: 'rgba(244,234,210,0.68)', lineHeight: 1.45 }}>
            A prompt card flips! Frantically slap magnets onto your metal tray to craft the funniest possible answer.
          </p>
        </div>

        <div className="table-panel" style={{ padding: '1rem 1.1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#f87171', fontWeight: 700, marginBottom: '0.35rem' }}>
            <Flame size={16} /> 3. Judge Crowns Winner
          </div>
          <p style={{ margin: 0, fontSize: '0.84rem', color: 'rgba(244,234,210,0.68)', lineHeight: 1.45 }}>
            Trays are revealed anonymously! Play with a Rotating Judge or switch to Whole-Group Voting in the lobby.
          </p>
        </div>
      </div>
    </div>
  );
};

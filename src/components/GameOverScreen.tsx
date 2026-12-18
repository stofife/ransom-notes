import React from 'react';
import { Award, Crown, RotateCcw, Settings, ThumbsUp, Trophy } from 'lucide-react';
import { ClientGameState } from '../types/game';
import { PromptCardView } from './PromptCard';
import { MagnetTray } from './MagnetTray';

interface GameOverScreenProps {
  state: ClientGameState;
  isHost: boolean;
  onPlayAgain: () => void;
  onBackToLobby: () => void;
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({
  state,
  isHost,
  onPlayAgain,
  onBackToLobby,
}) => {
  const sorted = [...state.players].sort((a, b) => b.score - a.score);
  const topScore = sorted[0]?.score ?? 0;
  const champions = sorted.filter((p) => p.score === topScore);
  const championTitle =
    champions.length === 1
      ? `${champions[0].name} Wins!`
      : `${champions.map((c) => c.name).join(' & ')} Tie for First!`;

  return (
    <div
      className="page-container"
      style={{ display: 'flex', flexDirection: 'column', gap: '1.6rem', alignItems: 'center' }}
    >
      {/* Champion Banner */}
      <div
        className="table-panel"
        style={{
          width: '100%',
          maxWidth: '720px',
          padding: '1.8rem 1.5rem',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem',
          borderColor: 'rgba(251, 191, 36, 0.45)',
        }}
      >
        <div
          style={{
            width: 60,
            height: 60,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #fcd34d 0%, #d97706 100%)',
            color: '#1c1205',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(245, 158, 11, 0.45)',
          }}
        >
          <Trophy size={30} />
        </div>

        <div>
          <div
            style={{
              fontSize: '0.8rem',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: '#fcd34d',
              fontWeight: 800,
              marginBottom: '0.25rem',
            }}
          >
            Master of Ridiculous Magnets
          </div>
          <h1
            style={{
              margin: 0,
              fontFamily: 'var(--font-typewriter)',
              fontSize: 'clamp(1.8rem, 4.5vw, 2.6rem)',
              color: '#faf2dc',
            }}
          >
            {championTitle}
          </h1>
        </div>

        {/* Final Standings */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.6rem',
            width: '100%',
          }}
        >
          {sorted.map((p) => {
            const isChamp = p.score === topScore;
            return (
              <div
                key={p.id}
                className="player-chip"
                style={{
                  padding: '0.45rem 0.9rem',
                  borderColor: isChamp ? '#fbbf24' : undefined,
                  background: isChamp ? 'rgba(251, 191, 36, 0.16)' : undefined,
                }}
              >
                {isChamp && <Crown size={14} color="#fcd34d" />}
                <span className="player-dot" style={{ background: p.color }} />
                <span style={{ fontWeight: 700 }}>{p.name}</span>
                <span style={{ opacity: 0.75 }}>
                  — {p.score} pt{p.score === 1 ? '' : 's'}
                </span>
              </div>
            );
          })}
        </div>

        {isHost ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem', marginTop: '0.35rem' }}>
            <button type="button" className="btn btn-gold" onClick={onPlayAgain}>
              <RotateCcw size={17} /> Play Again
            </button>
            <button type="button" className="btn btn-ghost" onClick={onBackToLobby}>
              <Settings size={17} /> Back to Lobby
            </button>
          </div>
        ) : (
          <span style={{ fontSize: '0.86rem', color: 'rgba(244,234,210,0.62)' }}>
            Waiting for the Host to start a rematch or return to Lobby...
          </span>
        )}
      </div>

      {/* Hall of Fame Gallery */}
      {state.history.length > 0 && (
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2
            style={{
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              fontFamily: 'var(--font-typewriter)',
              fontSize: '1.35rem',
              color: '#f4ead2',
            }}
          >
            <Award size={20} color="#fcd34d" /> Match Hall of Fame
          </h2>

          <div className="trays-grid">
            {state.history.flatMap((rec) =>
              rec.winners.map((win) => (
                <div
                  key={`${rec.roundNumber}-${win.winnerId}`}
                  className="table-panel"
                  style={{
                    padding: '1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.8rem',
                    alignItems: 'center',
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '0.8rem',
                      color: 'rgba(244,234,210,0.65)',
                    }}
                  >
                    <span>Round {rec.roundNumber}</span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        color: '#fcd34d',
                        fontWeight: 700,
                      }}
                    >
                      <span className="player-dot" style={{ background: win.winnerColor }} />
                      {win.winnerName}
                      {win.voteCount !== null && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem', opacity: 0.8 }}>
                          • <ThumbsUp size={11} /> {win.voteCount}
                        </span>
                      )}
                    </span>
                  </div>

                  <PromptCardView card={rec.prompt} compact />
                  <MagnetTray magnets={win.winningMagnets} editable={false} isWinner />
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

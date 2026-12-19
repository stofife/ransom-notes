import React from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  FastForward,
  Gavel,
  Sparkles,
  ThumbsUp,
  Trophy,
  Vote,
} from 'lucide-react';
import { ClientGameState } from '../types/game';
import { PromptCardView } from './PromptCard';
import { MagnetTray } from './MagnetTray';
import { sfx } from '../utils/sounds';

interface JudgeScreenProps {
  state: ClientGameState;
  myPlayerId: string;
  isHost: boolean;
  onCastVote: (submissionId: string) => void;
  onHostEndVoting: () => void;
  onReveal: (submissionId: string) => void;
  onRevealAll: () => void;
  onFocus: (submissionId: string | null) => void;
  onPickWinner: (submissionId: string) => void;
  onNextRound: () => void;
}

export const JudgeScreen: React.FC<JudgeScreenProps> = ({
  state,
  myPlayerId,
  isHost,
  onCastVote,
  onHostEndVoting,
  onReveal,
  onRevealAll,
  onFocus,
  onPickWinner,
  onNextRound,
}) => {
  const isResult = state.phase === 'ROUND_RESULT';
  const isRotating = state.settings.judgingMode === 'rotating-judge';
  const judge = isRotating ? state.players.find((p) => p.id === state.judgeId) : null;
  const isJudge = isRotating && state.judgeId === myPlayerId;
  const judgeDisconnected = isRotating && (!judge || !judge.connected);
  const canJudgeControl = isRotating ? isJudge || (isHost && judgeDisconnected) : isHost;
  const hasUnrevealed = state.submissions.some((s) => !s.revealed);

  const connectedPlayers = state.players.filter((p) => p.connected);
  const votedCount = connectedPlayers.filter((p) => p.hasVoted).length;

  const winners = state.players.filter((p) => state.roundWinnerIds.includes(p.id));
  const winnerHeadline =
    winners.length === 0
      ? `Round ${state.roundNumber} Complete`
      : winners.length === 1
      ? `${winners[0].name} wins Round ${state.roundNumber}!`
      : `Tie! ${winners.map((w) => w.name).join(' & ')} split Round ${state.roundNumber}!`;

  return (
    <div
      className="page-container"
      style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem', alignItems: 'center' }}
    >
      {/* Top Prompt + Judging/Voting Status Banner */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1.25rem',
          width: '100%',
        }}
      >
        {state.currentPrompt && <PromptCardView card={state.currentPrompt} />}

        <div
          className="table-panel"
          style={{
            padding: '1.15rem 1.35rem',
            maxWidth: '400px',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
          }}
        >
          {isResult ? (
            <>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: '#fcd34d',
                  fontWeight: 800,
                  fontSize: '1.12rem',
                }}
              >
                <Trophy size={20} /> {winnerHeadline}
              </div>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'rgba(244,234,210,0.72)' }}>
                {state.championIds.length > 0
                  ? `Target score of ${state.settings.pointsToWin} reached!`
                  : 'All authors are revealed below. Used magnets have been replaced with fresh words.'}
              </p>

              {(canJudgeControl || isHost) ? (
                <button
                  type="button"
                  className={state.championIds.length > 0 ? 'btn btn-gold' : 'btn btn-primary'}
                  onClick={() => {
                    sfx.playCardFlip();
                    onNextRound();
                  }}
                >
                  {state.championIds.length > 0 ? (
                    <>
                      <Trophy size={17} /> See Final Results
                    </>
                  ) : (
                    <>
                      Next Round <ArrowRight size={17} />
                    </>
                  )}
                </button>
              ) : (
                <div style={{ fontSize: '0.84rem', color: 'rgba(244,234,210,0.6)' }}>
                  Waiting for {isRotating ? judge?.name || 'Judge' : 'the Host'} to start the next round...
                </div>
              )}
            </>
          ) : isRotating ? (
            /* ROTATING JUDGE BANNER */
            <>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: '#fcd34d',
                  fontWeight: 800,
                  fontSize: '1.08rem',
                }}
              >
                <Gavel size={19} />
                {canJudgeControl ? 'Your Turn to Judge!' : `${judge?.name || 'Judge'} is Judging`}
              </div>

              <p style={{ margin: 0, fontSize: '0.88rem', color: 'rgba(244,234,210,0.72)', lineHeight: 1.45 }}>
                {canJudgeControl
                  ? 'Flip each metal tray one by one, read it aloud, click a tray to highlight it for everyone, and pick the funniest note!'
                  : 'All trays are shuffled anonymously! Read along as the Judge flips and highlights each Ransom Note.'}
              </p>

              {canJudgeControl && hasUnrevealed && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    sfx.playCardFlip();
                    onRevealAll();
                  }}
                >
                  <Eye size={15} /> Reveal All Trays
                </button>
              )}
            </>
          ) : (
            /* GROUP VOTING BANNER */
            <>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: '#fcd34d',
                  fontWeight: 800,
                  fontSize: '1.1rem',
                }}
              >
                <Vote size={19} /> Vote for the Funniest Note!
              </div>

              <p style={{ margin: 0, fontSize: '0.88rem', color: 'rgba(244,234,210,0.74)', lineHeight: 1.45 }}>
                Flip trays one by one to reveal them for everyone, read them aloud, and vote for your favorite (you can&apos;t vote for your own).
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  flexWrap: 'wrap',
                  paddingTop: '0.2rem',
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: '0.84rem',
                    color: '#6ee7b7',
                    fontWeight: 600,
                  }}
                >
                  <CheckCircle2 size={15} />
                  Votes cast: {votedCount} / {connectedPlayers.length}
                </span>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  {hasUnrevealed && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => {
                        sfx.playCardFlip();
                        onRevealAll();
                      }}
                    >
                      <Eye size={13} /> Reveal All
                    </button>
                  )}
                  {isHost && (
                    <button
                      type="button"
                      className="btn btn-gold btn-sm"
                      onClick={onHostEndVoting}
                    >
                      <FastForward size={13} /> End Voting
                    </button>
                  )}
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {connectedPlayers.map((p) => (
                  <span
                    key={p.id}
                    className="player-chip"
                    style={{
                      padding: '0.2rem 0.55rem',
                      fontSize: '0.76rem',
                      borderColor: p.hasVoted ? 'rgba(16, 185, 129, 0.5)' : undefined,
                      background: p.hasVoted ? 'rgba(16, 185, 129, 0.14)' : undefined,
                    }}
                  >
                    <span className="player-dot" style={{ background: p.color, width: 8, height: 8 }} />
                    {p.name}
                    {p.hasVoted && <Check size={12} color="#34d399" />}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Trays Grid */}
      <div className="trays-grid">
        {state.submissions.map((sub, idx) => {
          const isFocused = isRotating && !isResult && state.focusedSubmissionId === sub.submissionId;
          const isMyVote = !isRotating && !isResult && state.myVoteSubmissionId === sub.submissionId;
          const canVoteThis = !isRotating && !isResult && sub.revealed && !sub.isMine;
          const canRevealThis = !isResult && (isRotating ? canJudgeControl : true);

          return (
            <div
              key={sub.submissionId}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.55rem',
              }}
            >
              <MagnetTray
                magnets={sub.magnets}
                editable={false}
                revealed={sub.revealed}
                canReveal={canRevealThis}
                onRevealClick={() => onReveal(sub.submissionId)}
                focused={isFocused}
                selected={isMyVote}
                isWinner={sub.isWinner}
                emptyHint="(blank stare — zero magnets placed)"
                onTrayClick={
                  isRotating && canJudgeControl && sub.revealed && !isResult
                    ? () => onFocus(isFocused ? null : sub.submissionId)
                    : canVoteThis
                    ? () => {
                        sfx.playMagnetSnap();
                        onCastVote(sub.submissionId);
                      }
                    : undefined
                }
              />

              {/* Footer bar under each metal tray */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  padding: '0 0.35rem',
                  minHeight: '36px',
                  flexWrap: 'wrap',
                }}
              >
                {isResult && sub.playerName ? (
                  <>
                    <div
                      className="player-chip"
                      style={{ borderColor: sub.isWinner ? '#fbbf24' : undefined }}
                    >
                      <span
                        className="player-dot"
                        style={{ background: sub.playerColor || '#999' }}
                      />
                      <span style={{ fontWeight: 700 }}>{sub.playerName}</span>
                      {sub.playerId === myPlayerId && (
                        <span style={{ opacity: 0.65, fontSize: '0.75rem' }}>(You)</span>
                      )}
                    </div>

                    {!isRotating && (
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          fontSize: '0.82rem',
                          color: sub.isWinner ? '#fcd34d' : 'rgba(244,234,210,0.7)',
                          fontWeight: 700,
                        }}
                        title={
                          sub.voterNames.length > 0
                            ? `Voted by: ${sub.voterNames.join(', ')}`
                            : 'No votes'
                        }
                      >
                        <ThumbsUp size={13} />
                        <span>
                          {sub.voteCount} vote{sub.voteCount === 1 ? '' : 's'}
                        </span>
                        {sub.voterNames.length > 0 && (
                          <span style={{ fontWeight: 400, opacity: 0.72, fontSize: '0.76rem' }}>
                            ({sub.voterNames.join(', ')})
                          </span>
                        )}
                      </div>
                    )}
                  </>
                ) : isRotating ? (
                  <>
                    <span
                      style={{
                        fontSize: '0.82rem',
                        color: isFocused ? '#fcd34d' : 'rgba(244,234,210,0.55)',
                        fontWeight: isFocused ? 700 : 500,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                      }}
                    >
                      {isFocused && <Sparkles size={13} />}
                      Note #{idx + 1}
                      {sub.revealed && canJudgeControl ? ' • Click tray to highlight' : ''}
                    </span>

                    {canJudgeControl && sub.revealed && (
                      <button
                        type="button"
                        className="btn btn-gold btn-sm"
                        onClick={() => {
                          sfx.playWinnerFanfare();
                          onPickWinner(sub.submissionId);
                        }}
                      >
                        <Trophy size={14} /> Pick Winner
                      </button>
                    )}
                  </>
                ) : (
                  <>
                    <span
                      style={{
                        fontSize: '0.82rem',
                        color:
                          sub.revealed && sub.isMine
                            ? 'rgba(244,234,210,0.52)'
                            : isMyVote
                            ? '#6ee7b7'
                            : 'rgba(244,234,210,0.68)',
                        fontWeight: isMyVote || (sub.revealed && sub.isMine) ? 700 : 500,
                      }}
                    >
                      {sub.revealed && sub.isMine
                        ? 'Your Note (can’t self-vote)'
                        : `Note #${idx + 1}`}
                    </span>

                    {canVoteThis && (
                      <button
                        type="button"
                        className={isMyVote ? 'btn btn-success btn-sm' : 'btn btn-gold btn-sm'}
                        onClick={() => {
                          sfx.playMagnetSnap();
                          onCastVote(sub.submissionId);
                        }}
                      >
                        {isMyVote ? (
                          <>
                            <Check size={14} /> Voted
                          </>
                        ) : (
                          <>
                            <ThumbsUp size={14} /> Vote Funniest
                          </>
                        )}
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

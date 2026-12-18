import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  FastForward,
  Gavel,
  Lock,
  RefreshCcw,
  Trash2,
  Unlock,
} from 'lucide-react';
import { ClientGameState, PlacedMagnet, WordTile } from '../types/game';
import { PromptCardView } from './PromptCard';
import { computeNextMagnetPosition, MagnetTray } from './MagnetTray';
import { WordPool } from './WordPool';
import { TimerBar } from './TimerBar';
import { usePoolMagnetDrag } from '../hooks/usePoolMagnetDrag';
import { sfx } from '../utils/sounds';

interface BuildScreenProps {
  state: ClientGameState;
  myPlayerId: string;
  isHost: boolean;
  clockOffsetMs: number;
  onUpdateTray: (magnets: PlacedMagnet[]) => void;
  onLockIn: (locked: boolean, magnets: PlacedMagnet[]) => void;
  onRerollPool: () => void;
  onRedrawPrompt: () => void;
  onEndTimer: () => void;
}

export const BuildScreen: React.FC<BuildScreenProps> = ({
  state,
  myPlayerId,
  isHost,
  clockOffsetMs,
  onUpdateTray,
  onLockIn,
  onRerollPool,
  onRedrawPrompt,
  onEndTimer,
}) => {
  const me = state.players.find((p) => p.id === myPlayerId);
  const isRotating = state.settings.judgingMode === 'rotating-judge';
  const judge = isRotating ? state.players.find((p) => p.id === state.judgeId) : null;
  const isJudge = isRotating && state.judgeId === myPlayerId;
  const judgeDisconnected = isRotating && (!judge || !judge.connected);
  const canControlTimer = isJudge || isHost || judgeDisconnected;

  const trayRef = useRef<HTMLDivElement | null>(null);

  const [localTray, setLocalTray] = useState<PlacedMagnet[]>(state.myTray);
  const localTrayRef = useRef<PlacedMagnet[]>(localTray);
  localTrayRef.current = localTray;

  const syncTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastRoundRef = useRef<number>(state.roundNumber);

  useEffect(() => {
    if (lastRoundRef.current !== state.roundNumber) {
      lastRoundRef.current = state.roundNumber;
      setLocalTray(state.myTray);
    }
  }, [state.roundNumber, state.myTray]);

  useEffect(() => {
    const validIds = new Set(state.myPool.map((t) => t.id));
    setLocalTray((prev) => {
      const filtered = prev.filter((m) => validIds.has(m.tileId));
      return filtered.length === prev.length ? prev : filtered;
    });
  }, [state.myPool]);

  useEffect(() => {
    return () => {
      if (syncTimeoutRef.current) clearTimeout(syncTimeoutRef.current);
    };
  }, []);

  const usedTileIds = useMemo(
    () => new Set(localTray.map((m) => m.tileId)),
    [localTray]
  );

  const pushTrayUpdate = useCallback(
    (next: PlacedMagnet[], immediate = false) => {
      setLocalTray(next);
      if (syncTimeoutRef.current) clearTimeout(syncTimeoutRef.current);
      if (immediate) {
        onUpdateTray(next);
      } else {
        syncTimeoutRef.current = setTimeout(() => {
          onUpdateTray(next);
        }, 140);
      }
    },
    [onUpdateTray]
  );

  const handleSelectTile = useCallback(
    (tile: WordTile) => {
      if (me?.hasLockedIn || isJudge) return;
      const current = localTrayRef.current;
      if (current.some((m) => m.tileId === tile.id)) return;
      const pos = computeNextMagnetPosition(current, tile.text, tile.category);
      const next: PlacedMagnet[] = [
        ...current,
        {
          tileId: tile.id,
          text: tile.text,
          category: tile.category,
          ...pos,
        },
      ];
      pushTrayUpdate(next, true);
    },
    [isJudge, me?.hasLockedIn, pushTrayUpdate]
  );

  const handleDropTileOnTray = useCallback(
    (tile: WordTile, xPct: number, yPct: number) => {
      if (me?.hasLockedIn || isJudge) return;
      const current = localTrayRef.current;
      if (current.some((m) => m.tileId === tile.id)) return;
      const maxZ = current.reduce((acc, m) => Math.max(acc, m.zIndex), 0);
      const rotation = Number(((Math.random() - 0.5) * 3.2).toFixed(2));
      const next: PlacedMagnet[] = [
        ...current,
        {
          tileId: tile.id,
          text: tile.text,
          category: tile.category,
          x: xPct,
          y: yPct,
          rotation,
          zIndex: maxZ + 1,
        },
      ];
      pushTrayUpdate(next, true);
    },
    [isJudge, me?.hasLockedIn, pushTrayUpdate]
  );

  const poolDrag = usePoolMagnetDrag({
    trayRef,
    disabled: Boolean(me?.hasLockedIn) || isJudge,
    onTapTile: handleSelectTile,
    onDropOnTray: handleDropTileOnTray,
  });

  const handleRemoveMagnet = (tileId: string) => {
    if (me?.hasLockedIn) return;
    const next = localTray.filter((m) => m.tileId !== tileId);
    pushTrayUpdate(next, true);
  };

  const handleClearTray = () => {
    if (me?.hasLockedIn || localTray.length === 0) return;
    sfx.playMagnetRemove();
    pushTrayUpdate([], true);
  };

  const handleToggleLock = () => {
    if (!me) return;
    const nextLocked = !me.hasLockedIn;
    if (nextLocked) {
      sfx.playCardFlip();
    }
    onLockIn(nextLocked, localTray);
  };

  const writers = state.players.filter((p) => (isRotating ? p.id !== state.judgeId : true));
  const activeWriters = writers.filter((p) => p.connected);
  const lockedCount = activeWriters.filter((p) => p.hasLockedIn).length;

  return (
    <div
      className="page-container"
      style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}
    >
      {/* Top Prompt + Timer Strip */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1.25rem',
        }}
      >
        {state.currentPrompt && <PromptCardView card={state.currentPrompt} compact={!isJudge} />}

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.55rem',
            minWidth: '220px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <span
              style={{
                fontSize: '0.78rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'rgba(244,234,210,0.65)',
                fontWeight: 700,
              }}
            >
              Round {state.roundNumber}
            </span>
            <TimerBar
              roundEndsAt={state.roundEndsAt}
              clockOffsetMs={clockOffsetMs}
              totalSeconds={state.settings.roundSeconds}
            />
          </div>

          {isRotating && (
            <div className="player-chip">
              <Gavel size={14} color="#fcd34d" />
              <span>
                Judge: <strong>{judge?.name || '—'}</strong>
                {isJudge ? ' (You)' : ''}
              </span>
            </div>
          )}

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              flexWrap: 'wrap',
              justifyContent: 'center',
              fontSize: '0.82rem',
              color: 'rgba(244,234,210,0.72)',
            }}
          >
            <CheckCircle2 size={14} color="#34d399" />
            <span>
              Locked in: <strong>{lockedCount}</strong> / {activeWriters.length}
            </span>
          </div>

          {!isJudge && canControlTimer && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              {state.canRedrawPrompt && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    sfx.playCardFlip();
                    onRedrawPrompt();
                  }}
                >
                  <RefreshCcw size={13} /> Redraw Prompt
                </button>
              )}
              <button type="button" className="btn btn-gold btn-sm" onClick={onEndTimer}>
                <FastForward size={13} /> End Timer
              </button>
            </div>
          )}
        </div>
      </div>

      {isJudge ? (
        /* ROTATING JUDGE WAITING VIEW */
        <div
          className="table-panel"
          style={{
            maxWidth: '680px',
            width: '100%',
            margin: '0.5rem auto',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.15rem',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                color: '#fcd34d',
                fontWeight: 800,
                fontSize: '1.15rem',
                marginBottom: '0.35rem',
              }}
            >
              <Gavel size={20} /> You&apos;re the Judge This Round!
            </div>
            <p style={{ margin: 0, color: 'rgba(244,234,210,0.72)', fontSize: '0.92rem' }}>
              Sit back while everyone panics and slaps magnets onto their trays. You&apos;ll flip them aloud and pick the funniest one!
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
              gap: '0.65rem',
              width: '100%',
            }}
          >
            {writers.map((w) => (
              <div
                key={w.id}
                style={{
                  padding: '0.75rem 0.9rem',
                  borderRadius: '12px',
                  background: w.hasLockedIn
                    ? 'rgba(16, 185, 129, 0.14)'
                    : 'rgba(255, 255, 255, 0.04)',
                  border: w.hasLockedIn
                    ? '1px solid rgba(16, 185, 129, 0.45)'
                    : '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.3rem',
                  alignItems: 'flex-start',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', width: '100%', justifyContent: 'space-between' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '0.9rem' }}>
                    <span className="player-dot" style={{ background: w.color }} />
                    {w.name}
                  </span>
                  {w.hasLockedIn && <CheckCircle2 size={16} color="#34d399" />}
                </div>
                <span style={{ fontSize: '0.78rem', color: 'rgba(244,234,210,0.62)' }}>
                  {!w.connected
                    ? 'Disconnected'
                    : w.hasLockedIn
                    ? `Locked in (${w.magnetCount} magnets)`
                    : w.magnetCount > 0
                    ? `Building... (${w.magnetCount} magnets placed)`
                    : 'Scanning word pile...'}
                </span>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', justifyContent: 'center' }}>
            {state.canRedrawPrompt && (
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => {
                  sfx.playCardFlip();
                  onRedrawPrompt();
                }}
              >
                <RefreshCcw size={16} /> Redraw Prompt
              </button>
            )}
            <button type="button" className="btn btn-gold" onClick={onEndTimer}>
              <FastForward size={16} /> End Timer &amp; Judge Now
            </button>
          </div>
        </div>
      ) : (
        /* WRITER BUILD VIEW */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '900px', width: '100%', margin: '0 auto' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <div style={{ maxWidth: '680px', width: '100%', margin: '0 auto' }}>
              <MagnetTray
                containerRef={trayRef}
                magnets={localTray}
                editable={true}
                locked={Boolean(me?.hasLockedIn)}
                isDragOver={poolDrag.isOverTray}
                onChangeMagnets={(next) => pushTrayUpdate(next, false)}
                onRemoveMagnet={handleRemoveMagnet}
              />
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.6rem',
                maxWidth: '680px',
                width: '100%',
                margin: '0 auto',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  disabled={Boolean(me?.hasLockedIn) || localTray.length === 0}
                  onClick={handleClearTray}
                >
                  <Trash2 size={14} /> Clear Tray
                </button>
                <span style={{ fontSize: '0.8rem', color: 'rgba(244,234,210,0.58)' }}>
                  {localTray.length} magnet{localTray.length === 1 ? '' : 's'} • Drag onto mat or tap words
                </span>
              </div>

              <button
                type="button"
                className={me?.hasLockedIn ? 'btn btn-ghost' : 'btn btn-success'}
                onClick={handleToggleLock}
              >
                {me?.hasLockedIn ? (
                  <>
                    <Unlock size={16} /> Locked In — Click to Edit
                  </>
                ) : (
                  <>
                    <Lock size={16} /> Lock In Note
                  </>
                )}
              </button>
            </div>
          </div>

          <WordPool
            pool={state.myPool}
            usedTileIds={usedTileIds}
            disabled={Boolean(me?.hasLockedIn)}
            canReroll={state.settings.allowReroll && !me?.hasUsedReroll}
            activeDrag={poolDrag.activeDrag}
            ghostRef={poolDrag.ghostRef}
            tilePointerHandlers={poolDrag.tilePointerHandlers}
            onSelectTile={handleSelectTile}
            onReroll={() => {
              setLocalTray([]);
              onRerollPool();
            }}
          />
        </div>
      )}
    </div>
  );
};

import React, { useCallback, useMemo, useRef, useState } from 'react';
import { Flame, RefreshCw, Timer, Trash2 } from 'lucide-react';
import { PlacedMagnet, PromptCard, PromptPack, WordTile } from '../types/game';
import { buildPromptDeck } from '../data/prompts';
import { dealWordPool, refillWords } from '../data/words';
import { PromptCardView } from './PromptCard';
import { computeNextMagnetPosition, MagnetTray } from './MagnetTray';
import { WordPool } from './WordPool';
import { TimerBar } from './TimerBar';
import { usePoolMagnetDrag } from '../hooks/usePoolMagnetDrag';
import { sfx } from '../utils/sounds';

export const SoloSandbox: React.FC = () => {
  const trayRef = useRef<HTMLDivElement | null>(null);
  const [pack, setPack] = useState<PromptPack>('standard');
  const [deck, setDeck] = useState<PromptCard[]>(() => buildPromptDeck('standard'));
  const [currentPrompt, setCurrentPrompt] = useState<PromptCard>(() => buildPromptDeck('standard')[0]);
  const [pool, setPool] = useState<WordTile[]>(() => dealWordPool(70, false));
  const [tray, setTray] = useState<PlacedMagnet[]>([]);
  const [roundEndsAt, setRoundEndsAt] = useState<number | null>(null);

  const usedIds = useMemo(() => new Set(tray.map((m) => m.tileId)), [tray]);

  const handlePackChange = (nextPack: PromptPack) => {
    setPack(nextPack);
    const nextDeck = buildPromptDeck(nextPack);
    setDeck(nextDeck.slice(1));
    setCurrentPrompt(nextDeck[0]);
    setTray([]);
    setPool(dealWordPool(70, nextPack !== 'standard'));
    sfx.playCardFlip();
  };

  const handleNextPrompt = () => {
    sfx.playCardFlip();
    if (tray.length > 0) {
      setPool((prev) => refillWords(prev, usedIds, 70, pack !== 'standard'));
      setTray([]);
    }
    if (deck.length === 0) {
      const fresh = buildPromptDeck(pack);
      setCurrentPrompt(fresh[0]);
      setDeck(fresh.slice(1));
    } else {
      setCurrentPrompt(deck[0]);
      setDeck(deck.slice(1));
    }
    if (roundEndsAt) {
      setRoundEndsAt(Date.now() + 90_000);
    }
  };

  const handleSelectTile = useCallback((tile: WordTile) => {
    setTray((prev) => {
      if (prev.some((m) => m.tileId === tile.id)) return prev;
      const pos = computeNextMagnetPosition(prev, tile.text, tile.category);
      return [...prev, { tileId: tile.id, text: tile.text, category: tile.category, ...pos }];
    });
  }, []);

  const handleDropTileOnTray = useCallback((tile: WordTile, xPct: number, yPct: number) => {
    setTray((prev) => {
      if (prev.some((m) => m.tileId === tile.id)) return prev;
      const maxZ = prev.reduce((acc, m) => Math.max(acc, m.zIndex), 0);
      const rotation = Number(((Math.random() - 0.5) * 3.2).toFixed(2));
      return [
        ...prev,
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
    });
  }, []);

  const poolDrag = usePoolMagnetDrag({
    trayRef,
    onTapTile: handleSelectTile,
    onDropOnTray: handleDropTileOnTray,
  });

  return (
    <div
      className="page-container wide-workspace"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
      }}
    >
      {/* Sandbox Controls */}
      <div
        className="table-panel"
        style={{
          padding: '0.72rem 1rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.7rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'rgba(244,234,210,0.65)', marginRight: '0.2rem' }}>
            Deck:
          </span>
          {(['standard', 'nsfw', 'mixed'] as PromptPack[]).map((p) => (
            <button
              key={p}
              type="button"
              className={`category-chip ${pack === p ? 'active' : ''}`}
              onClick={() => handlePackChange(p)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                borderColor: p !== 'standard' && pack === p ? '#ef4444' : undefined,
                background: p !== 'standard' && pack === p ? '#dc2626' : undefined,
                color: p !== 'standard' && pack === p ? '#fff' : undefined,
              }}
            >
              {p !== 'standard' && <Flame size={12} />}
              {p === 'standard' ? 'Standard' : p === 'nsfw' ? '18+ NSFW' : 'Mixed'}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <TimerBar roundEndsAt={roundEndsAt} clockOffsetMs={0} totalSeconds={roundEndsAt ? 90 : 0} />
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() =>
              setRoundEndsAt((prev) => (prev ? null : Date.now() + 90_000))
            }
          >
            <Timer size={14} /> {roundEndsAt ? 'Stop 90s' : 'Start 90s'}
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={handleNextPrompt}>
            <RefreshCw size={14} /> Flip Next Prompt
          </button>
        </div>
      </div>

      {/* Side-by-side workspace on landscape desktop, stacked on mobile */}
      <div className="build-workspace">
        <div className="build-stage">
          <div className="build-prompt-row" style={{ justifyContent: 'center' }}>
            <PromptCardView card={currentPrompt} compact />
          </div>

          <div className="build-tray-wrap">
            <MagnetTray
              containerRef={trayRef}
              magnets={tray}
              editable={true}
              isDragOver={poolDrag.isOverTray}
              onChangeMagnets={setTray}
              onRemoveMagnet={(id) => setTray((prev) => prev.filter((m) => m.tileId !== id))}
            />
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.5rem',
                flexWrap: 'wrap',
              }}
            >
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                disabled={tray.length === 0}
                onClick={() => {
                  sfx.playMagnetRemove();
                  setTray([]);
                }}
              >
                <Trash2 size={14} /> Clear Tray
              </button>
              <span style={{ fontSize: '0.8rem', color: 'rgba(244,234,210,0.58)' }}>
                Drag magnets onto the mat or tap to place
              </span>
            </div>
          </div>
        </div>

        <div className="build-pool-col">
          <WordPool
            pool={pool}
            usedTileIds={usedIds}
            canReroll={true}
            activeDrag={poolDrag.activeDrag}
            ghostRef={poolDrag.ghostRef}
            tilePointerHandlers={poolDrag.tilePointerHandlers}
            onSelectTile={handleSelectTile}
            onReroll={() => {
              setTray([]);
              setPool(dealWordPool(70, pack !== 'standard'));
            }}
          />
        </div>
      </div>
    </div>
  );
};

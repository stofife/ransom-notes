import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { RefreshCw, Search, Shuffle, X } from 'lucide-react';
import { WordTile } from '../types/game';
import { ActivePoolDrag } from '../hooks/usePoolMagnetDrag';
import { sfx } from '../utils/sounds';

interface WordPoolProps {
  pool: WordTile[];
  usedTileIds: Set<string>;
  disabled?: boolean;
  canReroll?: boolean;
  activeDrag?: ActivePoolDrag | null;
  ghostRef?: React.RefObject<HTMLDivElement>;
  tilePointerHandlers?: {
    onPointerDown: (e: React.PointerEvent<HTMLButtonElement>, tile: WordTile) => void;
    onPointerMove: (e: React.PointerEvent<HTMLButtonElement>) => void;
    onPointerUp: (e: React.PointerEvent<HTMLButtonElement>) => void;
    onPointerCancel: (e: React.PointerEvent<HTMLButtonElement>) => void;
  };
  onSelectTile: (tile: WordTile) => void;
  onReroll?: () => void;
}

type CategoryFilter = 'all' | WordTile['category'];

const CATEGORY_LABELS: { key: CategoryFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'glue', label: 'Glue' },
  { key: 'suffix', label: 'Suffixes' },
  { key: 'punct', label: 'Punct' },
  { key: 'verb', label: 'Verbs' },
  { key: 'noun', label: 'Nouns' },
  { key: 'adj', label: 'Adj' },
  { key: 'meth', label: 'Meth' },
];

export const WordPool: React.FC<WordPoolProps> = ({
  pool,
  usedTileIds,
  disabled = false,
  canReroll = false,
  activeDrag = null,
  ghostRef,
  tilePointerHandlers,
  onSelectTile,
  onReroll,
}) => {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const visibleTiles = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = pool;

    if (filter !== 'all') {
      list = list.filter((t) => t.category === filter);
    }
    if (q) {
      list = list.filter((t) => t.text.toLowerCase().includes(q));
    }

    if (shuffleSeed > 0) {
      const copy = [...list];
      let s = shuffleSeed * 9301 + 49297;
      for (let i = copy.length - 1; i > 0; i--) {
        s = (s * 9301 + 49297) % 233280;
        const j = s % (i + 1);
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    return list;
  }, [pool, filter, query, shuffleSeed]);

  const quickSuffixes = useMemo(
    () => pool.filter((t) => t.category === 'suffix'),
    [pool]
  );

  const quickPunct = useMemo(
    () => pool.filter((t) => t.category === 'punct'),
    [pool]
  );

  const renderTileButton = (tile: WordTile) => {
    const isUsed = usedTileIds.has(tile.id);
    const isBeingDragged = activeDrag?.tile.id === tile.id;
    const isTileDisabled = disabled || isUsed;
    return (
      <button
        key={tile.id}
        type="button"
        className={[
          'pool-magnet',
          tile.category === 'suffix' ? 'is-suffix' : '',
          tile.category === 'punct' ? 'is-punct' : '',
          isUsed ? 'is-used' : '',
          isBeingDragged ? 'is-drag-source' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        disabled={isTileDisabled}
        aria-pressed={isUsed}
        title={isUsed ? 'Played on tray' : undefined}
        onPointerDown={
          tilePointerHandlers && !isTileDisabled
            ? (e) => tilePointerHandlers.onPointerDown(e, tile)
            : undefined
        }
        onPointerMove={tilePointerHandlers?.onPointerMove}
        onPointerUp={tilePointerHandlers?.onPointerUp}
        onPointerCancel={tilePointerHandlers?.onPointerCancel}
        onClick={
          tilePointerHandlers || isTileDisabled
            ? undefined
            : () => {
                sfx.playMagnetSnap();
                onSelectTile(tile);
              }
        }
        onKeyDown={(e) => {
          if (isTileDisabled) return;
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            sfx.playMagnetSnap();
            onSelectTile(tile);
          }
        }}
      >
        {tile.text}
      </button>
    );
  };

  return (
    <div className="table-panel" style={{ padding: '0.9rem 1rem' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.6rem',
          marginBottom: '0.7rem',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.35rem' }}>
          {CATEGORY_LABELS.map((cat) => (
            <button
              key={cat.key}
              type="button"
              className={`category-chip ${filter === cat.key ? 'active' : ''}`}
              onClick={() => setFilter(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', width: '165px' }}>
            <Search
              size={14}
              style={{
                position: 'absolute',
                left: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                opacity: 0.5,
                pointerEvents: 'none',
              }}
            />
            <input
              type="text"
              className="input-field"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search words..."
              style={{ padding: '0.36rem 1.7rem 0.36rem 1.9rem', fontSize: '0.82rem' }}
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery('')}
                style={{
                  position: 'absolute',
                  right: '6px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  color: 'rgba(255,255,255,0.55)',
                  padding: '2px',
                  display: 'flex',
                }}
              >
                <X size={13} />
              </button>
            )}
          </div>

          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setShuffleSeed((s) => s + 1)}
            title="Shuffle magnet order"
          >
            <Shuffle size={13} /> Shuffle
          </button>

          {canReroll && onReroll && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              disabled={disabled}
              onClick={() => {
                sfx.playCardFlip();
                onReroll();
              }}
              title="Once per game: dump your entire pool for fresh words!"
              style={{ borderColor: 'rgba(251, 191, 36, 0.38)', color: '#fcd34d' }}
            >
              <RefreshCw size={13} /> New Words (1×)
            </button>
          )}
        </div>
      </div>

      {filter === 'all' && !query && (quickSuffixes.length > 0 || quickPunct.length > 0) && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.38rem',
            flexWrap: 'wrap',
            paddingBottom: '0.55rem',
            marginBottom: '0.55rem',
            borderBottom: '1px solid rgba(244, 234, 210, 0.1)',
          }}
        >
          {quickSuffixes.length > 0 && (
            <>
              <span
                style={{
                  fontSize: '0.72rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                  color: 'rgba(254, 240, 138, 0.72)',
                  marginRight: '0.15rem',
                  fontWeight: 700,
                }}
              >
                Suffixes:
              </span>
              {quickSuffixes.map(renderTileButton)}
            </>
          )}
          {quickPunct.length > 0 && (
            <>
              <span
                style={{
                  fontSize: '0.72rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                  color: 'rgba(191, 219, 254, 0.8)',
                  marginLeft: quickSuffixes.length > 0 ? '0.45rem' : 0,
                  marginRight: '0.15rem',
                  fontWeight: 700,
                }}
              >
                Punct:
              </span>
              {quickPunct.map(renderTileButton)}
            </>
          )}
        </div>
      )}

      <div className="word-pool-grid">
        {visibleTiles.length === 0 ? (
          <div
            style={{
              width: '100%',
              padding: '1.2rem',
              textAlign: 'center',
              color: 'rgba(244, 234, 210, 0.45)',
              fontSize: '0.88rem',
            }}
          >
            No matching magnets left in your pile.
          </div>
        ) : (
          visibleTiles
            .filter(
              (t) => !(filter === 'all' && !query && (t.category === 'suffix' || t.category === 'punct'))
            )
            .map(renderTileButton)
        )}
      </div>

      {/* Floating Magnet Drag Ghost portaled to body so backdrop-filter ancestors never offset fixed coords */}
      {activeDrag &&
        createPortal(
          <div
            ref={ghostRef}
            className={[
              'drag-ghost-magnet',
              activeDrag.tile.category === 'suffix' || activeDrag.tile.category === 'punct'
                ? 'is-suffix'
                : '',
              activeDrag.isOverTray ? 'is-over-tray' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            style={{
              left: `${activeDrag.clientX}px`,
              top: `${activeDrag.clientY}px`,
              fontSize: `${activeDrag.previewFontSizePx}px`,
            }}
          >
            {activeDrag.tile.text}
          </div>,
          document.body
        )}
    </div>
  );
};

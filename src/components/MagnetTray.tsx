import React, { useRef, useState } from 'react';
import { Check, Eye, Trophy } from 'lucide-react';
import { PlacedMagnet } from '../types/game';
import { sfx } from '../utils/sounds';

interface MagnetTrayProps {
  magnets: PlacedMagnet[];
  containerRef?: React.RefObject<HTMLDivElement>;
  editable?: boolean;
  locked?: boolean;
  isDragOver?: boolean;
  revealed?: boolean;
  canReveal?: boolean;
  onRevealClick?: () => void;
  focused?: boolean;
  selected?: boolean;
  isWinner?: boolean;
  emptyHint?: string;
  onChangeMagnets?: (next: PlacedMagnet[]) => void;
  onRemoveMagnet?: (tileId: string) => void;
  onTrayClick?: () => void;
}

export const MagnetTray: React.FC<MagnetTrayProps> = ({
  magnets,
  containerRef,
  editable = false,
  locked = false,
  isDragOver = false,
  revealed = true,
  canReveal = false,
  onRevealClick,
  focused = false,
  selected = false,
  isWinner = false,
  emptyHint = 'Drag word magnets here — or tap any word below',
  onChangeMagnets,
  onRemoveMagnet,
  onTrayClick,
}) => {
  const internalRef = useRef<HTMLDivElement | null>(null);
  const trayRef = containerRef ?? internalRef;

  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [draggingOutside, setDraggingOutside] = useState<boolean>(false);

  const dragStateRef = useRef<{
    tileId: string;
    pointerId: number;
    offsetX: number;
    offsetY: number;
    trayRect: DOMRect;
    magnetWidthPct: number;
    magnetHeightPct: number;
    moved: boolean;
  } | null>(null);

  const handleMagnetPointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    magnet: PlacedMagnet
  ) => {
    if (!editable || locked) return;
    if ((e.target as HTMLElement).closest('button')) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    const tray = trayRef.current;
    if (!tray) return;

    e.preventDefault();
    e.stopPropagation();

    const trayRect = tray.getBoundingClientRect();
    const magnetRect = e.currentTarget.getBoundingClientRect();

    const offsetX = e.clientX - magnetRect.left;
    const offsetY = e.clientY - magnetRect.top;
    const magnetWidthPct = (magnetRect.width / trayRect.width) * 100;
    const magnetHeightPct = (magnetRect.height / trayRect.height) * 100;

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    setDraggingId(magnet.tileId);
    setDraggingOutside(false);

    const maxZ = magnets.reduce((acc, m) => Math.max(acc, m.zIndex), 1);
    if (onChangeMagnets && magnet.zIndex <= maxZ) {
      onChangeMagnets(
        magnets.map((m) =>
          m.tileId === magnet.tileId ? { ...m, zIndex: maxZ + 1 } : m
        )
      );
    }

    dragStateRef.current = {
      tileId: magnet.tileId,
      pointerId: e.pointerId,
      offsetX,
      offsetY,
      trayRect,
      magnetWidthPct,
      magnetHeightPct,
      moved: false,
    };
  };

  const handleMagnetPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== e.pointerId || !onChangeMagnets) return;

    e.preventDefault();
    const { trayRect, offsetX, offsetY, tileId } = drag;
    drag.moved = true;

    const rawX = ((e.clientX - offsetX - trayRect.left) / trayRect.width) * 100;
    const rawY = ((e.clientY - offsetY - trayRect.top) / trayRect.height) * 100;

    const outside =
      e.clientX < trayRect.left - 14 ||
      e.clientX > trayRect.right + 14 ||
      e.clientY < trayRect.top - 14 ||
      e.clientY > trayRect.bottom + 14;
    setDraggingOutside(outside);

    const clampedX = Math.max(-10, Math.min(96, rawX));
    const clampedY = Math.max(-10, Math.min(94, rawY));

    onChangeMagnets(
      magnets.map((m) =>
        m.tileId === tileId ? { ...m, x: clampedX, y: clampedY } : m
      )
    );
  };

  const handleMagnetPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const { trayRect, tileId, moved, magnetWidthPct, magnetHeightPct } = drag;
    dragStateRef.current = null;
    setDraggingId(null);
    setDraggingOutside(false);

    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    const outside =
      e.clientX < trayRect.left - 14 ||
      e.clientX > trayRect.right + 14 ||
      e.clientY < trayRect.top - 14 ||
      e.clientY > trayRect.bottom + 14;

    if (outside && onRemoveMagnet) {
      sfx.playMagnetRemove();
      onRemoveMagnet(tileId);
      return;
    }

    if (moved && onChangeMagnets) {
      const maxX = Math.max(3, 97 - magnetWidthPct);
      const maxY = Math.max(5, 95 - magnetHeightPct);
      onChangeMagnets(
        magnets.map((m) =>
          m.tileId === tileId
            ? {
                ...m,
                x: Number(Math.max(3, Math.min(maxX, m.x)).toFixed(1)),
                y: Number(Math.max(5, Math.min(maxY, m.y)).toFixed(1)),
              }
            : m
        )
      );
      sfx.playMagnetSnap();
    }
  };

  const classes = [
    'magnet-tray',
    isDragOver ? 'is-drag-over' : '',
    (focused || selected) && !isWinner ? 'is-focused' : '',
    isWinner ? 'is-winner' : '',
    locked ? 'is-locked' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={trayRef}
      className={classes}
      onClick={onTrayClick}
      style={{ cursor: onTrayClick ? 'pointer' : undefined }}
    >
      {isWinner && (
        <div className="winner-stamp">
          <Trophy size={13} /> WINNER
        </div>
      )}

      {selected && !isWinner && (
        <div
          className="winner-stamp"
          style={{
            background: 'linear-gradient(135deg, #34d399 0%, #059669 100%)',
            color: '#fff',
          }}
        >
          <Check size={13} /> YOUR VOTE
        </div>
      )}

      {!revealed ? (
        <div className="tray-facedown">
          <div
            style={{
              fontFamily: 'var(--font-typewriter)',
              fontSize: '1.08rem',
              opacity: 0.72,
              letterSpacing: '0.04em',
            }}
          >
            [ TOP SECRET NOTE ]
          </div>
          {canReveal && onRevealClick ? (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={(e) => {
                e.stopPropagation();
                sfx.playCardFlip();
                onRevealClick();
              }}
            >
              <Eye size={15} /> Flip &amp; Read
            </button>
          ) : (
            <span style={{ fontSize: '0.82rem', opacity: 0.5 }}>
              Waiting for the Judge to reveal...
            </span>
          )}
        </div>
      ) : (
        <>
          {magnets.length === 0 && (
            <div className="tray-empty-hint">
              <span>{isDragOver ? 'Release to snap magnet here!' : emptyHint}</span>
            </div>
          )}

          {magnets.map((m) => {
            const isDragging = draggingId === m.tileId;
            const isRemoving = isDragging && draggingOutside;
            return (
              <div
                key={m.tileId}
                className={[
                  'tray-magnet',
                  m.category === 'suffix' || m.category === 'punct' ? 'is-suffix' : '',
                  editable && !locked ? 'interactive' : '',
                  isDragging ? 'is-dragging' : '',
                  isRemoving ? 'is-removing' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                style={{
                  left: `${m.x}%`,
                  top: `${m.y}%`,
                  zIndex: m.zIndex,
                  transform: `rotate(${isDragging ? 0 : m.rotation}deg) scale(${isDragging ? 1.07 : 1})`,
                }}
                onPointerDown={(e) => handleMagnetPointerDown(e, m)}
                onPointerMove={handleMagnetPointerMove}
                onPointerUp={handleMagnetPointerUp}
                onPointerCancel={handleMagnetPointerUp}
                onContextMenu={(e) => {
                  if (editable && !locked && onRemoveMagnet) {
                    e.preventDefault();
                    sfx.playMagnetRemove();
                    onRemoveMagnet(m.tileId);
                  }
                }}
                title={
                  editable && !locked
                    ? 'Drag to move • Drag off tray or right-click to remove'
                    : undefined
                }
              >
                <span>{m.text}</span>
                {editable && !locked && onRemoveMagnet && (
                  <button
                    type="button"
                    className="tray-magnet-remove"
                    aria-label={`Remove ${m.text}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      sfx.playMagnetRemove();
                      onRemoveMagnet(m.tileId);
                    }}
                  >
                    ×
                  </button>
                )}
              </div>
            );
          })}
        </>
      )}
    </div>
  );
};

function estimateMagnetWidthPct(wordText: string, category: PlacedMagnet['category']): number {
  const pad = category === 'suffix' || category === 'punct' ? 4.4 : 6.8;
  return Math.max(7.5, Math.min(48, wordText.length * 3.4 + pad));
}

/**
 * Computes a clean next position on the black metal tray when a player taps/clicks a word magnet
 * from their pool, snuggling suffix tiles right next to the previous word automatically.
 */
export function computeNextMagnetPosition(
  existing: PlacedMagnet[],
  wordText: string,
  category: PlacedMagnet['category']
): { x: number; y: number; rotation: number; zIndex: number } {
  const maxZ = existing.reduce((acc, m) => Math.max(acc, m.zIndex), 0);
  const rotation = Number(((Math.random() - 0.5) * 3.2).toFixed(2));
  const estWidth = estimateMagnetWidthPct(wordText, category);

  if (existing.length === 0) {
    return { x: 6, y: 10, rotation, zIndex: maxZ + 1 };
  }

  const last = [...existing].sort((a, b) => b.zIndex - a.zIndex)[0];
  const lastWidth = estimateMagnetWidthPct(last.text, last.category);

  const gap = category === 'suffix' || category === 'punct' ? 0.4 : 2.6;
  let nextX = last.x + lastWidth + gap;
  let nextY = last.y;

  if (nextX + estWidth > 94) {
    nextX = 5.5 + Math.random() * 2.5;
    nextY = last.y + 21.5;
  }

  if (nextY > 78) {
    nextY = 10 + (existing.length % 4) * 20;
    nextX = 7 + (existing.length % 3) * 14;
  }

  return {
    x: Number(Math.min(Math.max(4, 95 - estWidth), Math.max(4, nextX)).toFixed(1)),
    y: Number(Math.min(78, Math.max(6, nextY)).toFixed(1)),
    rotation,
    zIndex: maxZ + 1,
  };
}

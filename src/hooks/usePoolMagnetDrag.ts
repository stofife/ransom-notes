import React, { useCallback, useEffect, useRef, useState } from 'react';
import { WordTile } from '../types/game';
import { sfx } from '../utils/sounds';

export interface ActivePoolDrag {
  tile: WordTile;
  clientX: number;
  clientY: number;
  isTouch: boolean;
  isOverTray: boolean;
  /** Font size in px matching the target metal tray so the ghost previews exact drop size */
  previewFontSizePx: number;
}

interface UsePoolMagnetDragOptions {
  trayRef: React.RefObject<HTMLDivElement>;
  disabled?: boolean;
  onTapTile: (tile: WordTile) => void;
  onDropOnTray: (tile: WordTile, xPct: number, yPct: number) => void;
}

const DRAG_THRESHOLD_PX = 6;
const TOUCH_LIFT_OFFSET_Y = 48; // Lifts magnet above thumb so finger never hides the word
const TRAY_DROP_MARGIN_PX = 20;

export function usePoolMagnetDrag({
  trayRef,
  disabled = false,
  onTapTile,
  onDropOnTray,
}: UsePoolMagnetDragOptions) {
  const [activeDrag, setActiveDrag] = useState<ActivePoolDrag | null>(null);
  const ghostRef = useRef<HTMLDivElement | null>(null);

  const sessionRef = useRef<{
    tile: WordTile;
    pointerId: number;
    isTouch: boolean;
    startX: number;
    startY: number;
    dragging: boolean;
    previewFontSizePx: number;
  } | null>(null);

  const autoScrollRafRef = useRef<number | null>(null);
  const lastClientYRef = useRef<number>(0);

  const stopAutoScroll = useCallback(() => {
    if (autoScrollRafRef.current !== null) {
      cancelAnimationFrame(autoScrollRafRef.current);
      autoScrollRafRef.current = null;
    }
  }, []);

  const startAutoScrollLoop = useCallback(() => {
    if (autoScrollRafRef.current !== null) return;
    const step = () => {
      const s = sessionRef.current;
      if (!s || !s.dragging) {
        autoScrollRafRef.current = null;
        return;
      }
      const y = lastClientYRef.current;
      const edgeZone = 84;
      if (y < edgeZone && window.scrollY > 0) {
        const speed = Math.ceil(((edgeZone - y) / edgeZone) * 14);
        window.scrollBy(0, -speed);
      } else if (y > window.innerHeight - edgeZone) {
        const speed = Math.ceil(((y - (window.innerHeight - edgeZone)) / edgeZone) * 14);
        window.scrollBy(0, speed);
      }
      autoScrollRafRef.current = requestAnimationFrame(step);
    };
    autoScrollRafRef.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    return () => stopAutoScroll();
  }, [stopAutoScroll]);

  const computeDropPoint = (clientX: number, clientY: number, isTouch: boolean) => {
    return {
      dropX: clientX,
      dropY: isTouch ? clientY - TOUCH_LIFT_OFFSET_Y : clientY,
    };
  };

  const checkOverTray = useCallback(
    (dropX: number, dropY: number): boolean => {
      const tray = trayRef.current;
      if (!tray) return false;
      const rect = tray.getBoundingClientRect();
      return (
        dropX >= rect.left - TRAY_DROP_MARGIN_PX &&
        dropX <= rect.right + TRAY_DROP_MARGIN_PX &&
        dropY >= rect.top - TRAY_DROP_MARGIN_PX &&
        dropY <= rect.bottom + TRAY_DROP_MARGIN_PX
      );
    },
    [trayRef]
  );

  const handleTilePointerDown = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>, tile: WordTile) => {
      if (disabled) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      const isTouch = e.pointerType === 'touch';
      // Compute tray's current cqw magnet font size (5.45cqw clamped 13..46px)
      const trayWidth = trayRef.current?.getBoundingClientRect().width ?? 500;
      const previewFontSizePx = Math.max(13, Math.min(46, trayWidth * 0.0545));

      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // ignore if capture unavailable
      }

      sessionRef.current = {
        tile,
        pointerId: e.pointerId,
        isTouch,
        startX: e.clientX,
        startY: e.clientY,
        dragging: false,
        previewFontSizePx,
      };
      lastClientYRef.current = e.clientY;
    },
    [disabled, trayRef]
  );

  const handleTilePointerMove = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      const s = sessionRef.current;
      if (!s || s.pointerId !== e.pointerId) return;

      lastClientYRef.current = e.clientY;
      const dx = e.clientX - s.startX;
      const dy = e.clientY - s.startY;

      if (!s.dragging) {
        if (Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;
        s.dragging = true;
        if (s.isTouch && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
          try {
            navigator.vibrate(10);
          } catch {
            // ignore
          }
        }
        startAutoScrollLoop();
      }

      e.preventDefault();
      const { dropX, dropY } = computeDropPoint(e.clientX, e.clientY, s.isTouch);
      const isOverTray = checkOverTray(dropX, dropY);

      setActiveDrag({
        tile: s.tile,
        clientX: dropX,
        clientY: dropY,
        isTouch: s.isTouch,
        isOverTray,
        previewFontSizePx: s.previewFontSizePx,
      });
    },
    [checkOverTray, startAutoScrollLoop]
  );

  const finishDrag = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>, cancelled: boolean) => {
      const s = sessionRef.current;
      if (!s || s.pointerId !== e.pointerId) return;

      sessionRef.current = null;
      stopAutoScroll();

      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }

      if (cancelled) {
        setActiveDrag(null);
        return;
      }

      if (!s.dragging) {
        // Clean tap/click without dragging -> instant snap onto next open tray slot
        setActiveDrag(null);
        sfx.playMagnetSnap();
        onTapTile(s.tile);
        return;
      }

      const { dropX, dropY } = computeDropPoint(e.clientX, e.clientY, s.isTouch);
      const tray = trayRef.current;
      const ghostRect = ghostRef.current?.getBoundingClientRect();

      setActiveDrag(null);

      if (tray && checkOverTray(dropX, dropY)) {
        const trayRect = tray.getBoundingClientRect();
        const ghostW = ghostRect?.width ?? s.tile.text.length * s.previewFontSizePx * 0.62 + 24;
        const ghostH = ghostRect?.height ?? s.previewFontSizePx * 1.6;

        // Place magnet centered on the drop point
        const leftPx = dropX - ghostW / 2 - trayRect.left;
        const topPx = dropY - ghostH / 2 - trayRect.top;

        const widthPct = (ghostW / trayRect.width) * 100;
        const heightPct = (ghostH / trayRect.height) * 100;

        const maxX = Math.max(3, 97 - widthPct);
        const maxY = Math.max(5, 95 - heightPct);

        const xPct = Number(Math.max(3, Math.min(maxX, (leftPx / trayRect.width) * 100)).toFixed(1));
        const yPct = Number(Math.max(5, Math.min(maxY, (topPx / trayRect.height) * 100)).toFixed(1));

        sfx.playMagnetSnap();
        onDropOnTray(s.tile, xPct, yPct);
      }
    },
    [checkOverTray, onDropOnTray, onTapTile, stopAutoScroll, trayRef]
  );

  const handleTilePointerUp = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => finishDrag(e, false),
    [finishDrag]
  );

  const handleTilePointerCancel = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => finishDrag(e, true),
    [finishDrag]
  );

  return {
    activeDrag,
    ghostRef,
    isOverTray: Boolean(activeDrag?.isOverTray),
    tilePointerHandlers: {
      onPointerDown: handleTilePointerDown,
      onPointerMove: handleTilePointerMove,
      onPointerUp: handleTilePointerUp,
      onPointerCancel: handleTilePointerCancel,
    },
  };
}

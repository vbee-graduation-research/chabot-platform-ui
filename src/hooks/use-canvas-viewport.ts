import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { INITIAL_VIEWPORT, zoomAt } from '@/utils/canvas-viewport';

export function useCanvasViewport() {
  const surfaceRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const [viewport, setViewport] = useState(INITIAL_VIEWPORT);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const surface = surfaceRef.current;
    if (!surface) return;

    function handleWheel(event: WheelEvent) {
      if (!event.cancelable || !surface) return;
      event.preventDefault();
      const unit =
        event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? surface.clientHeight
            : 1;
      const dx = event.deltaX * unit;
      const dy = event.deltaY * unit;
      if (event.ctrlKey || event.metaKey) {
        const rect = surface.getBoundingClientRect();
        setViewport((current) =>
          zoomAt(current, current.zoom * Math.exp(-dy * 0.002), {
            x: event.clientX - rect.left,
            y: event.clientY - rect.top,
          }),
        );
      } else {
        setViewport((current) => ({
          ...current,
          x: current.x - dx,
          y: current.y - dy,
        }));
      }
    }

    // React wheel handlers are passive; cancel scrolling only inside the canvas.
    surface.addEventListener('wheel', handleWheel, { passive: false });
    return () => surface.removeEventListener('wheel', handleWheel);
  }, []);

  function zoomBy(delta: number) {
    const surface = surfaceRef.current;
    if (!surface) return;
    setViewport((current) =>
      zoomAt(current, current.zoom + delta, {
        x: surface.clientWidth / 2,
        y: surface.clientHeight / 2,
      }),
    );
  }

  function startPan(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || (event.button !== 0 && event.button !== 1)) return;
    if (
      event.target instanceof Element &&
      event.target.closest('[data-canvas-node]')
    )
      return;
    event.preventDefault();
    event.currentTarget.focus({ preventScroll: true });
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    setIsDragging(true);
  }

  function movePan(event: PointerEvent<HTMLDivElement>) {
    const previous = drag.current;
    if (!previous || previous.id !== event.pointerId) return;
    const dx = event.clientX - previous.x;
    const dy = event.clientY - previous.y;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    setViewport((current) => ({
      ...current,
      x: current.x + dx,
      y: current.y + dy,
    }));
  }

  function stopPan(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    setIsDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const step = event.shiftKey ? 100 : 40;
    switch (event.key) {
      case 'ArrowLeft':
        setViewport((current) => ({ ...current, x: current.x + step }));
        break;
      case 'ArrowRight':
        setViewport((current) => ({ ...current, x: current.x - step }));
        break;
      case 'ArrowUp':
        setViewport((current) => ({ ...current, y: current.y + step }));
        break;
      case 'ArrowDown':
        setViewport((current) => ({ ...current, y: current.y - step }));
        break;
      case '+':
      case '=':
        zoomBy(0.1);
        break;
      case '-':
        zoomBy(-0.1);
        break;
      case '0':
        setViewport(INITIAL_VIEWPORT);
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  const revealNode = useCallback((id: string) => {
    const surface = surfaceRef.current;
    const node = surface?.querySelector(
      `[data-canvas-node="${CSS.escape(id)}"]`,
    );
    if (!surface || !node) return;

    const controls = surface.getBoundingClientRect();
    const bounds = node.getBoundingClientRect();
    const dx =
      bounds.left < controls.left
        ? controls.left - bounds.left
        : Math.min(0, controls.right - bounds.right);
    const dy =
      bounds.top < controls.top
        ? controls.top - bounds.top
        : Math.min(0, controls.bottom - bounds.bottom);
    if (dx || dy)
      setViewport((current) => ({
        ...current,
        x: current.x + dx,
        y: current.y + dy,
      }));
  }, []);

  return {
    surfaceRef,
    viewport,
    isDragging,
    zoomBy,
    startPan,
    movePan,
    stopPan,
    handleKeyDown,
    revealNode,
    reset: () => setViewport(INITIAL_VIEWPORT),
  };
}

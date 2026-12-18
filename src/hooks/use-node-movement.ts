import { useRef, type PointerEvent } from 'react';

export function useNodeMovement(
  zoom: number,
  onMove: (id: string, delta: { x: number; y: number }) => void,
) {
  const drag = useRef<{
    id: string;
    pointerId: number;
    x: number;
    y: number;
  } | null>(null);

  function startMove(event: PointerEvent<HTMLDivElement>, id: string) {
    if (drag.current || !event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      id,
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    };
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const previous = drag.current;
    if (!previous || previous.pointerId !== event.pointerId) return;
    event.stopPropagation();
    const delta = {
      x: (event.clientX - previous.x) / zoom,
      y: (event.clientY - previous.y) / zoom,
    };
    drag.current = { ...previous, x: event.clientX, y: event.clientY };
    onMove(previous.id, delta);
  }

  function stopMove(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.pointerId !== event.pointerId) return;
    event.stopPropagation();
    drag.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  return { startMove, move, stopMove };
}

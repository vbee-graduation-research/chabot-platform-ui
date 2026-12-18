import { useRef, type ReactNode } from 'react';
import type { useNodeMovement } from '@/hooks/use-node-movement';

type CanvasNodeProps = {
  id: string;
  x: number;
  y: number;
  label: string;
  selected: boolean;
  movement: ReturnType<typeof useNodeMovement>;
  onSelect?: (id: string, trigger: HTMLDivElement) => void;
  children: ReactNode;
};

export default function CanvasNode({
  id,
  x,
  y,
  label,
  selected,
  movement,
  onSelect,
  children,
}: CanvasNodeProps) {
  const gesture = useRef({ x: 0, y: 0, moved: false });

  return (
    <div
      role={onSelect ? 'button' : 'group'}
      tabIndex={onSelect ? 0 : undefined}
      aria-label={label}
      aria-expanded={onSelect ? selected : undefined}
      aria-controls={onSelect && selected ? 'node-config-panel' : undefined}
      className="pointer-events-auto absolute cursor-grab touch-none rounded-cp-md select-none active:cursor-grabbing data-[selected=true]:ring-2 data-[selected=true]:ring-cp-focus"
      data-selected={selected}
      data-canvas-node
      style={{ left: x, top: y }}
      onPointerDown={(event) => {
        if (event.isPrimary && event.button === 0) {
          gesture.current = {
            x: event.clientX,
            y: event.clientY,
            moved: false,
          };
        }
        movement.startMove(event, id);
      }}
      onPointerMove={(event) => {
        if (
          event.isPrimary &&
          event.buttons === 1 &&
          Math.hypot(
            event.clientX - gesture.current.x,
            event.clientY - gesture.current.y,
          ) > 4
        ) {
          gesture.current.moved = true;
        }
        movement.move(event);
      }}
      onPointerUp={(event) => {
        const activate =
          event.currentTarget.hasPointerCapture(event.pointerId) &&
          event.isPrimary &&
          event.button === 0 &&
          !gesture.current.moved;
        movement.stopMove(event);
        if (activate) onSelect?.(id, event.currentTarget);
      }}
      onPointerCancel={(event) => {
        gesture.current.moved = true;
        movement.stopMove(event);
      }}
      onLostPointerCapture={movement.stopMove}
      onDragStart={(event) => event.preventDefault()}
      onClick={(event) => {
        if (event.detail === 0) onSelect?.(id, event.currentTarget);
      }}
      onKeyDown={(event) => {
        if (!onSelect || (event.key !== 'Enter' && event.key !== ' ')) return;
        event.preventDefault();
        event.stopPropagation();
        onSelect(id, event.currentTarget);
      }}
    >
      {children}
    </div>
  );
}

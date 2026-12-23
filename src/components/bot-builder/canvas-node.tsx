import { useRef, type ReactNode } from 'react';
import type { useNodeMovement } from '@/hooks/use-node-movement';
import type { useNodeConnections } from '@/hooks/use-node-connections';
import NodePorts from './node-ports';

type CanvasNodeProps = {
  id: string;
  name: string;
  x: number;
  y: number;
  label: string;
  selected: boolean;
  hasInput?: boolean;
  hasOutput?: boolean;
  movement: ReturnType<typeof useNodeMovement>;
  connections: ReturnType<typeof useNodeConnections>;
  portTypes?: React.ComponentProps<typeof NodePorts>['portTypes'];
  onSelect?: (id: string, trigger: HTMLDivElement) => void;
  children: ReactNode;
};

export default function CanvasNode({
  id,
  name,
  x,
  y,
  label,
  selected,
  hasInput = true,
  hasOutput = true,
  movement,
  connections,
  portTypes,
  onSelect,
  children,
}: CanvasNodeProps) {
  const gesture = useRef({ x: 0, y: 0, moved: false });
  const canReceiveConnection = hasInput && Boolean(connections.draft);
  function activate(trigger: HTMLDivElement) {
    if (connections.draft) {
      if (hasInput) connections.connectTo(id);
    } else onSelect?.(id, trigger);
  }

  return (
    <div
      className="pointer-events-auto absolute rounded-cp-md select-none data-[connection-target=true]:ring-2 data-[connection-target=true]:ring-cp-accent data-[selected=true]:ring-2 data-[selected=true]:ring-cp-focus [&_[data-port-visual]]:invisible"
      data-selected={selected}
      data-connection-target={connections.draft?.target === id}
      data-canvas-node
      data-node-id={id}
      style={{ left: x, top: y }}
    >
      <div
        role={onSelect || canReceiveConnection ? 'button' : 'group'}
        tabIndex={onSelect || canReceiveConnection ? 0 : undefined}
        aria-label={
          canReceiveConnection
            ? `Nối đến: ${name.trim() || 'Chưa đặt tên'}`
            : label
        }
        aria-expanded={onSelect ? selected : undefined}
        aria-controls={onSelect && selected ? 'node-config-panel' : undefined}
        className="cursor-grab touch-none rounded-cp-md active:cursor-grabbing"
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
          const shouldActivate =
            event.currentTarget.hasPointerCapture(event.pointerId) &&
            event.isPrimary &&
            event.button === 0 &&
            !gesture.current.moved;
          movement.stopMove(event);
          if (shouldActivate) activate(event.currentTarget);
        }}
        onPointerCancel={(event) => {
          gesture.current.moved = true;
          movement.stopMove(event);
        }}
        onLostPointerCapture={movement.stopMove}
        onDragStart={(event) => event.preventDefault()}
        onClick={(event) => {
          if (event.detail === 0) activate(event.currentTarget);
        }}
        onKeyDown={(event) => {
          if (
            (!onSelect && !canReceiveConnection) ||
            (event.key !== 'Enter' && event.key !== ' ')
          )
            return;
          event.preventDefault();
          event.stopPropagation();
          activate(event.currentTarget);
        }}
      >
        {children}
      </div>
      <NodePorts
        id={id}
        name={name}
        hasInput={hasInput}
        hasOutput={hasOutput}
        connections={connections}
        portTypes={portTypes}
      />
    </div>
  );
}

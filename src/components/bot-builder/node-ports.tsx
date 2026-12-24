import Image from 'next/image';
import type { useNodeConnections } from '@/hooks/use-node-connections';
import { getPortTypes, portColors } from '@/utils/flow-graph';

type NodePortsProps = {
  id: string;
  name: string;
  hasInput?: boolean;
  hasOutput?: boolean;
  connections: ReturnType<typeof useNodeConnections>;
  portTypes?: ReturnType<typeof getPortTypes>;
};

export default function NodePorts({
  id,
  name,
  hasInput = true,
  hasOutput = true,
  connections,
  portTypes,
}: NodePortsProps) {
  const ports = [
    ...(hasInput ? (['input'] as const) : []),
    ...(hasOutput ? (['output'] as const) : []),
  ];
  return ports.map((port) => {
    const types =
      portTypes &&
      (port === 'input' ? portTypes.inputTypes : [portTypes.outputType]);
    const label = `Cổng ${port === 'input' ? 'vào' : 'ra'}: ${name.trim() || 'Chưa đặt tên'}${types ? ` (${types.join(' / ').toUpperCase()})` : ''}`;
    const color =
      types &&
      (types.length > 1
        ? `conic-gradient(${portColors.object} 0% 50%, ${portColors.array} 50% 100%)`
        : portColors[types[0]]);
    return (
      <button
        key={port}
        type="button"
        data-node-port={port}
        data-node-id={id}
        data-target={port === 'input' && connections.draft?.target === id}
        aria-label={label}
        title={types ? label : undefined}
        className={`group absolute top-1/2 z-10 flex size-7 -translate-y-1/2 cursor-crosshair touch-none items-center justify-center rounded-full hover:ring-2 hover:ring-cp-accent data-[target=true]:ring-2 data-[target=true]:ring-cp-accent ${port === 'input' ? '-left-[14px]' : '-right-[14px]'}`}
        onPointerDown={(event) => {
          event.stopPropagation();
          if (port === 'output') connections.start(event, id);
        }}
        onPointerMove={connections.move}
        onPointerUp={connections.stop}
        onPointerCancel={connections.cancel}
        onLostPointerCapture={connections.cancel}
        onClick={(event) => {
          event.stopPropagation();
          if (event.detail !== 0) return;
          if (port === 'input') connections.connectTo(id);
          else connections.startFromKeyboard(id, event.currentTarget);
        }}
        onKeyDown={(event) => {
          if (event.key !== 'Escape') event.stopPropagation();
        }}
        onDragStart={(event) => event.preventDefault()}
      >
        {color ? (
          <span
            aria-hidden="true"
            className="flex size-3.5 items-center justify-center rounded-full p-[3px] ring-2 ring-cp-surface"
            style={{ background: color }}
          >
            {port === 'input' && (
              <span className="size-full rounded-full bg-cp-surface" />
            )}
          </span>
        ) : port === 'input' ? (
          <span
            aria-hidden="true"
            className="size-3.5 rounded-full border-2 border-cp-border-strong bg-cp-surface transition-colors group-hover:border-cp-accent group-focus-visible:border-cp-accent group-data-[target=true]:border-cp-accent group-data-[target=true]:bg-cp-accent-soft"
          />
        ) : (
          <Image
            src="/icons/bot-builder/node-output.svg"
            width={14}
            height={14}
            alt=""
            loading="eager"
          />
        )}
      </button>
    );
  });
}

'use client';

import { useRef } from 'react';
import { NODE_DRAG_TYPE } from '@/utils/node-drag';
import { NODE_REGISTRY, nodeKindByLabel } from './node-registry';

type NodeLibraryItemProps = {
  name: string;
};

export default function NodeLibraryItem({ name }: NodeLibraryItemProps) {
  const dragImageRef = useRef<HTMLDivElement>(null);
  const kind = nodeKindByLabel(name);
  if (!kind) {
    return (
      <button
        type="button"
        disabled
        className="min-h-10 w-full cursor-not-allowed rounded-cp-sm px-cp-3 text-left text-body-s text-cp-muted"
      >
        {name}
      </button>
    );
  }
  const definition = NODE_REGISTRY[kind];

  return (
    <>
      <button
        type="button"
        draggable
        title={`Kéo vào canvas để thêm node ${definition.label}`}
        onDragStart={(event) => {
          event.dataTransfer.setData(NODE_DRAG_TYPE, kind);
          event.dataTransfer.effectAllowed = 'copy';
          const image = dragImageRef.current;
          if (image) {
            // Keep the card visible while the browser captures the drag bitmap.
            image.style.left = '0px';
            event.dataTransfer.setDragImage(image, 8, 8);
            requestAnimationFrame(() => {
              image.style.left = '-10000px';
            });
          }
        }}
        className="min-h-10 w-full cursor-grab rounded-cp-sm px-cp-3 text-left text-body-s text-cp-text hover:bg-cp-surface-alt active:cursor-grabbing"
      >
        {definition.label}
      </button>
      <div
        ref={dragImageRef}
        aria-hidden="true"
        inert
        className="pointer-events-none fixed top-0 -left-[10000px] p-cp-2"
      >
        {definition.renderNode(definition.defaultName)}
      </div>
    </>
  );
}

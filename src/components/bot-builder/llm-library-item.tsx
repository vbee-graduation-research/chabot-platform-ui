'use client';

import { useRef } from 'react';
import { NODE_DRAG_TYPE } from '@/utils/node-drag';
import LlmNode from './llm-node';

export default function LlmLibraryItem() {
  const dragImageRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <button
        type="button"
        draggable
        title="Kéo vào canvas để thêm node LLM"
        onDragStart={(event) => {
          event.dataTransfer.setData(NODE_DRAG_TYPE, 'llm');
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
        LLM
      </button>
      <div
        ref={dragImageRef}
        aria-hidden="true"
        inert
        className="pointer-events-none fixed top-0 -left-[10000px] p-cp-2"
      >
        <LlmNode />
      </div>
    </>
  );
}

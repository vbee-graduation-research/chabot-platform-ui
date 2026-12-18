'use client';

import { MAX_ZOOM, MIN_ZOOM } from '@/utils/canvas-viewport';
import { useCanvasViewport } from '@/hooks/use-canvas-viewport';

const zoomControlClassName =
  'size-[var(--cp-control-height)] cursor-pointer rounded-cp-sm enabled:hover:bg-cp-surface-alt disabled:cursor-not-allowed disabled:text-cp-subtle disabled:opacity-50';

export default function FlowCanvas() {
  const {
    surfaceRef,
    viewport,
    isDragging,
    zoomBy,
    reset,
    startPan,
    movePan,
    stopPan,
    handleKeyDown,
  } = useCanvasViewport();

  return (
    <section
      aria-labelledby="flow-heading"
      className="relative flex min-h-[400px] min-w-0 flex-col gap-cp-4 overflow-hidden bg-cp-bg p-cp-6"
    >
      <div
        ref={surfaceRef}
        role="region"
        aria-label="Canvas hội thoại"
        aria-describedby="canvas-instructions"
        tabIndex={0}
        className="absolute inset-0 cursor-grab touch-pinch-zoom overflow-hidden bg-[radial-gradient(var(--cp-border)_1px,transparent_1px)] select-none focus-visible:outline-offset-[calc(-1*var(--cp-focus-width))] data-[panning=true]:cursor-grabbing"
        data-panning={isDragging}
        style={{
          backgroundPosition: `${viewport.x}px ${viewport.y}px`,
          backgroundSize: `${24 * viewport.zoom}px ${24 * viewport.zoom}px`,
        }}
        onPointerDown={startPan}
        onPointerMove={movePan}
        onPointerUp={stopPan}
        onPointerCancel={stopPan}
        onLostPointerCapture={stopPan}
        onKeyDown={handleKeyDown}
      >
        {/* TODO: Render real flow nodes in this transformed layer in feat/builder-start-node. */}
        <div
          className="pointer-events-none absolute inset-0 origin-top-left"
          style={{
            transform: `translate(${viewport.x}px, ${viewport.y}px) scale(${viewport.zoom})`,
          }}
        />
      </div>
      <div className="pointer-events-none relative flex flex-wrap items-center gap-cp-3">
        <h2 id="flow-heading" className="text-label-m">
          Luồng chính
        </h2>
        <span className="text-meta-s text-cp-muted">0 bước</span>
      </div>
      <div className="pointer-events-none relative mt-auto flex flex-wrap items-end justify-between gap-cp-3">
        <div
          role="group"
          aria-label="Điều khiển góc nhìn canvas"
          className="pointer-events-auto flex items-center gap-cp-1 rounded-cp-sm border border-cp-border bg-cp-surface p-cp-1"
        >
          <button
            type="button"
            aria-label="Thu nhỏ"
            disabled={viewport.zoom <= MIN_ZOOM}
            onClick={() => zoomBy(-0.1)}
            className={zoomControlClassName}
          >
            −
          </button>
          <output
            aria-label="Mức thu phóng"
            className="min-w-12 text-center text-meta-s"
          >
            {Math.round(viewport.zoom * 100)}%
          </output>
          <button
            type="button"
            aria-label="Phóng to"
            disabled={viewport.zoom >= MAX_ZOOM}
            onClick={() => zoomBy(0.1)}
            className={zoomControlClassName}
          >
            +
          </button>
          <button
            type="button"
            aria-label="Đặt lại góc nhìn"
            onClick={reset}
            className="h-10 cursor-pointer rounded-cp-sm px-cp-3 text-label-m hover:bg-cp-surface-alt"
          >
            Đặt lại
          </button>
        </div>
        <p
          id="canvas-instructions"
          className="max-w-72 rounded-cp-sm bg-cp-bg p-cp-2 text-meta-s text-cp-muted"
        >
          Kéo nền hoặc cuộn để di chuyển. Ctrl/⌘ + cuộn để zoom. Khi chọn
          canvas: phím mũi tên để di chuyển, +/− để zoom, 0 để đặt lại.
        </p>
      </div>
    </section>
  );
}

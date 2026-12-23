'use client';

import { useEffect, useRef, useState, type DragEvent } from 'react';
import type { FlowNode, NodeConfigMap, NodeKind } from '@/types/bot-builder';
import { MAX_ZOOM, MIN_ZOOM, screenToCanvas } from '@/utils/canvas-viewport';
import { NODE_DRAG_TYPE } from '@/utils/node-drag';
import { useCanvasViewport } from '@/hooks/use-canvas-viewport';
import { useNodeMovement } from '@/hooks/use-node-movement';
import { useNodeConnections } from '@/hooks/use-node-connections';
import { getPortTypes, validateTypedConnection } from '@/utils/flow-graph';
import { outputPosition } from '@/utils/node-connections';
import { isNodeType } from './node-configuration/node-definitions';
import ConnectionLayer from './connection-layer';
import CanvasNode from './canvas-node';
import NodeConfigPanel from './node-config-panel';
import {
  NODE_REGISTRY,
  isNodeKind,
  renderNodeCard,
  renderNodeConfig,
} from './node-registry';

const zoomControlClassName =
  'size-[var(--cp-control-height)] cursor-pointer rounded-cp-sm enabled:hover:bg-cp-surface-alt disabled:cursor-not-allowed disabled:text-cp-subtle disabled:opacity-50';

export default function FlowCanvas() {
  const [nodes, setNodes] = useState<FlowNode[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedNode = nodes.find((node) => node.id === selectedId);
  const selectedDefinition = selectedNode && NODE_REGISTRY[selectedNode.kind];
  const selectedTrigger = useRef<HTMLDivElement | null>(null);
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
    revealNode,
  } = useCanvasViewport();
  const connections = useNodeConnections(
    surfaceRef,
    viewport,
    (edges, sourceId, targetId) => {
      const source = nodes.find((node) => node.id === sourceId);
      const target = nodes.find((node) => node.id === targetId);
      return source &&
        target &&
        isNodeType(source.kind) &&
        isNodeType(target.kind)
        ? validateTypedConnection(source, target, edges)
        : {};
    },
  );
  function constrain(position: { x: number; y: number }) {
    const surface = surfaceRef.current;
    if (!surface) return position;
    const min = screenToCanvas({ x: 0, y: 0 }, viewport);
    const max = screenToCanvas(
      { x: surface.clientWidth, y: surface.clientHeight },
      viewport,
    );
    const rightCenter = outputPosition({ x: 0, y: 0 });
    return {
      x: Math.max(min.x, Math.min(position.x, max.x - rightCenter.x)),
      y: Math.max(min.y, Math.min(position.y, max.y - rightCenter.y * 2)),
    };
  }

  const movement = useNodeMovement(viewport.zoom, (id, delta) => {
    setNodes((current) =>
      current.map((node) =>
        node.id === id
          ? {
              ...node,
              ...(isNodeType(node.kind)
                ? constrain({ x: node.x + delta.x, y: node.y + delta.y })
                : { x: node.x + delta.x, y: node.y + delta.y }),
            }
          : node,
      ),
    );
  });

  function closePanel(restoreFocus = true) {
    setSelectedId(null);
    if (restoreFocus) selectedTrigger.current?.focus({ preventScroll: true });
  }

  function deleteNode(id: string) {
    connections.removeNodeEdges(id);
    setNodes((current) => current.filter((node) => node.id !== id));
    setSelectedId(null);
  }

  function updateNodeConfig(
    id: string,
    patch: Partial<NodeConfigMap[NodeKind]>,
  ) {
    setNodes((current) =>
      current.map((node) =>
        node.id === id && node.config !== null
          ? { ...node, config: { ...node.config, ...patch } }
          : node,
      ),
    );
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    const kind = event.dataTransfer.getData(NODE_DRAG_TYPE);
    if (!isNodeKind(kind)) return;
    event.preventDefault();
    const rect = event.currentTarget.getBoundingClientRect();
    const position = screenToCanvas(
      { x: event.clientX - rect.left, y: event.clientY - rect.top },
      viewport,
    );
    const { defaultName, defaultConfig } = NODE_REGISTRY[kind];
    const node: FlowNode = {
      id: crypto.randomUUID(),
      kind,
      name: defaultName,
      ...(isNodeType(kind) ? constrain(position) : position),
      config: structuredClone(defaultConfig),
    };
    setNodes((current) => [...current, node]);
    if (isNodeType(kind)) {
      selectedTrigger.current = null;
      setSelectedId(node.id);
    }
  }

  const newestNode = nodes.at(-1);
  const newestNodeId =
    newestNode && isNodeType(newestNode.kind) ? newestNode.id : undefined;
  useEffect(() => {
    if (!newestNodeId || newestNodeId !== selectedId) return;
    const frame = requestAnimationFrame(() => revealNode(newestNodeId));
    return () => cancelAnimationFrame(frame);
  }, [newestNodeId, revealNode, selectedId]);

  return (
    <section
      aria-labelledby="flow-heading"
      data-panel-open={!!selectedNode}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && connections.draft) {
          event.preventDefault();
          event.stopPropagation();
          connections.cancel();
        } else if (event.key === 'Escape' && selectedId !== null) {
          event.preventDefault();
          event.stopPropagation();
          closePanel();
        }
      }}
      className="group/canvas relative flex min-h-[400px] min-w-0 flex-col gap-cp-4 overflow-hidden bg-cp-bg p-cp-6 lg:data-[panel-open=true]:pr-[460px]"
    >
      <div
        ref={surfaceRef}
        role="region"
        aria-label="Canvas hội thoại"
        aria-describedby="canvas-instructions"
        tabIndex={0}
        className="absolute inset-0 cursor-grab touch-pinch-zoom overflow-hidden bg-[radial-gradient(var(--cp-border)_1px,transparent_1px)] select-none focus-visible:outline-offset-[calc(-1*var(--cp-focus-width))] data-[panning=true]:cursor-grabbing lg:group-data-[panel-open=true]/canvas:right-[436px]"
        data-panning={isDragging}
        style={{
          backgroundPosition: `${viewport.x}px ${viewport.y}px`,
          backgroundSize: `${24 * viewport.zoom}px ${24 * viewport.zoom}px`,
        }}
        onPointerDown={(event) => {
          if (connections.draft) connections.cancel();
          startPan(event);
        }}
        onPointerMove={movePan}
        onPointerUp={stopPan}
        onPointerCancel={stopPan}
        onLostPointerCapture={stopPan}
        onKeyDown={handleKeyDown}
        onDragOver={(event) => {
          if (!event.dataTransfer.types.includes(NODE_DRAG_TYPE)) return;
          event.preventDefault();
          event.dataTransfer.dropEffect = 'copy';
        }}
        onDrop={handleDrop}
      >
        <div
          className="pointer-events-none absolute inset-0 origin-top-left"
          style={{
            transform: `translate(${viewport.x}px, ${viewport.y}px) scale(${viewport.zoom})`,
          }}
        >
          <ConnectionLayer
            nodes={nodes}
            edges={connections.edges}
            draft={connections.draft}
            onRemove={connections.removeEdge}
          />
          {nodes.map((node) => (
            <CanvasNode
              key={node.id}
              {...node}
              label={`${NODE_REGISTRY[node.kind].renderConfig ? 'Mở cấu hình ' : ''}${NODE_REGISTRY[node.kind].label}: ${node.name.trim() || 'Chưa đặt tên'}`}
              selected={selectedId === node.id}
              hasInput={NODE_REGISTRY[node.kind].hasInput}
              hasOutput={NODE_REGISTRY[node.kind].hasOutput}
              movement={movement}
              connections={connections}
              portTypes={
                isNodeType(node.kind)
                  ? getPortTypes(node, connections.edges)
                  : undefined
              }
              onSelect={
                NODE_REGISTRY[node.kind].renderConfig
                  ? (id, trigger) => {
                      selectedTrigger.current = trigger;
                      setSelectedId(id);
                    }
                  : undefined
              }
            >
              {renderNodeCard(node)}
            </CanvasNode>
          ))}
        </div>
      </div>
      <div className="pointer-events-none relative flex flex-wrap items-center gap-cp-3">
        <h2 id="flow-heading" className="text-label-m">
          Luồng chính
        </h2>
        <span className="text-meta-s text-cp-muted">
          {nodes.length} bước · {connections.edges.length} kết nối
        </span>
      </div>
      {connections.message && (
        <p
          role="status"
          className="pointer-events-none relative w-fit rounded-cp-sm border border-cp-critical bg-cp-critical-soft px-cp-3 py-cp-2 text-body-s text-cp-critical"
        >
          {connections.message}
        </p>
      )}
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
          role="status"
          className="max-w-72 rounded-cp-sm bg-cp-bg p-cp-2 text-meta-s text-cp-muted"
        >
          {connections.draft
            ? 'Thả vào node đích để nối. Escape để hủy.'
            : 'Kéo từ cổng ra đến node khác để nối. Kéo nền để di chuyển, Ctrl/⌘ + cuộn để zoom.'}
        </p>
      </div>
      {selectedNode && selectedDefinition?.renderConfig && (
        <NodeConfigPanel
          key={selectedNode.id}
          name={selectedNode.name}
          typeLabel={selectedDefinition.typeLabel}
          typeIcon={selectedDefinition.typeIcon}
          onNameChange={(name) =>
            setNodes((current) =>
              current.map((node) =>
                node.id === selectedNode.id ? { ...node, name } : node,
              ),
            )
          }
          onClose={closePanel}
        >
          {renderNodeConfig(
            selectedNode,
            (patch) => updateNodeConfig(selectedNode.id, patch),
            () => deleteNode(selectedNode.id),
          )}
        </NodeConfigPanel>
      )}
    </section>
  );
}

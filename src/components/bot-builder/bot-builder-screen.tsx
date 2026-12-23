'use client';

import { useState } from 'react';
import Button from '@/components/ui/button';
import type { FlowConnection, FlowNode, Point } from '@/types/flow';
import type { NodeConfiguration, NodeType } from '@/types/node-configuration';
import { getConnection } from '@/utils/flow-graph';
import { createNodeConfiguration } from '@/utils/node-configuration';
import FlowCanvas from './flow-canvas';
import NodeLibrary from './node-library';
import NodeInspector from './node-configuration/node-inspector';
import { nodeDefinitions } from './node-configuration/node-definitions';

export default function BotBuilderScreen() {
  const [nodes, setNodes] = useState<FlowNode[]>([]);
  const [connections, setConnections] = useState<FlowConnection[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedNode = nodes.find((node) => node.id === selectedId);

  function addNode(
    type: NodeType,
    position: Point = { x: 32 + nodes.length * 48, y: 64 + nodes.length * 48 },
  ) {
    const node = {
      id: crypto.randomUUID(),
      type,
      position,
      configuration: createNodeConfiguration(type, nodeDefinitions[type]),
      configured: false,
    };
    setNodes((current) => [...current, node]);
    setSelectedId(node.id);
  }

  function moveNode(id: string, position: Point) {
    setNodes((current) =>
      current.map((node) => (node.id === id ? { ...node, position } : node)),
    );
  }

  function saveNode(id: string, configuration: NodeConfiguration) {
    setNodes((current) =>
      current.map((node) =>
        node.id === id ? { ...node, configuration, configured: true } : node,
      ),
    );
  }

  function deleteNode(id: string) {
    setNodes((current) => current.filter((node) => node.id !== id));
    setConnections((current) =>
      current.filter((edge) => edge.sourceId !== id && edge.targetId !== id),
    );
    setSelectedId((current) => (current === id ? null : current));
  }

  function connectNodes(sourceId: string, targetId: string) {
    const result = getConnection(nodes, connections, sourceId, targetId);
    if (typeof result === 'string') return result;
    setConnections((current) => [...current, result]);
  }

  return (
    <main className="flex min-h-dvh flex-col bg-cp-surface text-cp-text lg:h-dvh">
      <header className="flex flex-wrap items-center gap-cp-3 border-b border-cp-border bg-cp-surface px-cp-6 py-cp-3">
        <h1 className="text-label-l">Bot chưa đặt tên</h1>
        <span className="rounded-cp-sm border border-cp-border bg-cp-surface-alt px-cp-2 py-cp-1 text-meta-s text-cp-muted">
          Bản nháp
        </span>
        <div className="ml-auto flex flex-wrap items-center gap-cp-3">
          <Button size="default" disabled>
            Chạy thử
          </Button>
          <Button size="default" variant="primary" disabled>
            Lưu bản nháp
          </Button>
        </div>
      </header>

      <div
        className={`grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[276px_minmax(0,1fr)] ${selectedNode ? 'lg:grid-cols-[240px_minmax(0,1fr)_360px] xl:grid-cols-[276px_minmax(0,1fr)_436px]' : ''}`}
      >
        <NodeLibrary onAdd={addNode} />
        <FlowCanvas
          nodes={nodes}
          connections={connections}
          selectedId={selectedId}
          onAdd={addNode}
          onMove={moveNode}
          onSelect={setSelectedId}
          onConnect={connectNodes}
          onRemoveConnection={(edge) =>
            setConnections((current) =>
              current.filter((connection) => connection !== edge),
            )
          }
        />
        {selectedNode && (
          <div className="min-h-0 overflow-y-auto bg-cp-bg md:col-span-2 lg:col-span-1">
            <NodeInspector
              key={selectedNode.id}
              type={selectedNode.type}
              initial={selectedNode.configuration}
              onSave={(configuration) =>
                saveNode(selectedNode.id, configuration)
              }
              onDelete={() => deleteNode(selectedNode.id)}
            />
          </div>
        )}
      </div>
    </main>
  );
}

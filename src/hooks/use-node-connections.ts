import { useRef, useState, type PointerEvent, type RefObject } from 'react';
import type {
  ConnectionDraft,
  FlowDataType,
  FlowEdge,
} from '@/types/bot-builder';
import { screenToCanvas, type Viewport } from '@/utils/canvas-viewport';
import { canConnect } from '@/utils/node-connections';

export function useNodeConnections(
  surfaceRef: RefObject<HTMLDivElement | null>,
  viewport: Viewport,
  validateConnection?: (
    edges: FlowEdge[],
    source: string,
    target: string,
  ) => { dataType?: FlowDataType; error?: string },
) {
  const [edges, setEdges] = useState<FlowEdge[]>([]);
  const [draft, setDraft] = useState<ConnectionDraft | null>(null);
  const [message, setMessage] = useState('');
  const drag = useRef<{
    source: string;
    pointerId: number;
    element: HTMLButtonElement;
  } | null>(null);

  function pointAt(x: number, y: number) {
    const rect = surfaceRef.current!.getBoundingClientRect();
    return screenToCanvas({ x: x - rect.left, y: y - rect.top }, viewport);
  }

  function targetAt(event: PointerEvent<HTMLButtonElement>, source: string) {
    const surface = surfaceRef.current;
    const hit = document.elementFromPoint(event.clientX, event.clientY);
    if (!surface || !hit || !surface.contains(hit)) return null;
    const node = hit.closest<HTMLElement>('[data-canvas-node]');
    if (node) {
      if (!node.querySelector('[data-node-port="input"]')) return null;
      const target = node.dataset.nodeId;
      return target && canConnect(edges, source, target) ? target : null;
    }
    // n8n uses a 60px connection radius; node bodies also remain drop targets.
    let nearest: string | null = null;
    let distance = 60;
    for (const candidate of surface.querySelectorAll<HTMLElement>(
      '[data-canvas-node]',
    )) {
      if (!candidate.querySelector('[data-node-port="input"]')) continue;
      const id = candidate.dataset.nodeId;
      if (!id || !canConnect(edges, source, id)) continue;
      const rect = candidate.getBoundingClientRect();
      const delta = Math.hypot(
        event.clientX - rect.left,
        event.clientY - (rect.top + rect.height / 2),
      );
      if (delta < distance) {
        nearest = id;
        distance = delta;
      }
    }
    return nearest;
  }

  function connect(source: string, target: string) {
    if (!canConnect(edges, source, target)) return;
    const result = validateConnection?.(edges, source, target);
    setMessage(result?.error ?? '');
    if (result?.error) return;
    const dataType = result?.dataType;
    setEdges((current) =>
      canConnect(current, source, target)
        ? [...current, { id: crypto.randomUUID(), source, target, dataType }]
        : current,
    );
  }

  function removeEdge(id: string) {
    setEdges((current) => current.filter((edge) => edge.id !== id));
  }

  function removeNodeEdges(id: string) {
    setEdges((current) =>
      current.filter((edge) => edge.source !== id && edge.target !== id),
    );
  }

  function cancel() {
    const previous = drag.current;
    drag.current = null;
    setDraft(null);
    if (previous?.element.hasPointerCapture(previous.pointerId))
      previous.element.releasePointerCapture(previous.pointerId);
  }

  function start(event: PointerEvent<HTMLButtonElement>, source: string) {
    if (
      !event.isPrimary ||
      event.button !== 0 ||
      drag.current ||
      !surfaceRef.current
    )
      return;
    event.preventDefault();
    event.stopPropagation();
    setMessage('');
    event.currentTarget.focus({ preventScroll: true });
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      source,
      pointerId: event.pointerId,
      element: event.currentTarget,
    };
    setDraft({
      source,
      target: null,
      point: pointAt(event.clientX, event.clientY),
    });
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const previous = drag.current;
    if (!previous || previous.pointerId !== event.pointerId) return;
    event.stopPropagation();
    setDraft({
      source: previous.source,
      target: targetAt(event, previous.source),
      point: pointAt(event.clientX, event.clientY),
    });
  }

  function stop(event: PointerEvent<HTMLButtonElement>) {
    const previous = drag.current;
    if (!previous || previous.pointerId !== event.pointerId) return;
    event.stopPropagation();
    const target = targetAt(event, previous.source);
    if (target) connect(previous.source, target);
    cancel();
  }

  function startFromKeyboard(id: string, element: HTMLButtonElement) {
    if (drag.current || !surfaceRef.current) return;
    setMessage('');
    const rect = element.getBoundingClientRect();
    setDraft({
      source: id,
      target: null,
      point: pointAt(rect.x + rect.width / 2, rect.y + rect.height / 2),
    });
  }

  function connectTo(id: string) {
    if (draft) {
      connect(draft.source, id);
      cancel();
    }
  }

  return {
    edges,
    draft,
    message,
    removeEdge,
    removeNodeEdges,
    start,
    move,
    stop,
    cancel,
    startFromKeyboard,
    connectTo,
  };
}

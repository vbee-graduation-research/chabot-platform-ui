export type Viewport = { x: number; y: number; zoom: number };

export const INITIAL_VIEWPORT: Viewport = { x: 0, y: 0, zoom: 1 };
export const MIN_ZOOM = 0.25;
export const MAX_ZOOM = 2;

export function screenToCanvas(
  point: { x: number; y: number },
  viewport: Viewport,
) {
  return {
    x: (point.x - viewport.x) / viewport.zoom,
    y: (point.y - viewport.y) / viewport.zoom,
  };
}

export function zoomAt(
  viewport: Viewport,
  requestedZoom: number,
  anchor: { x: number; y: number },
): Viewport {
  const zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, requestedZoom));
  const ratio = zoom / viewport.zoom;

  // Preserve the canvas point beneath the cursor (or viewport center).
  return {
    x: anchor.x - (anchor.x - viewport.x) * ratio,
    y: anchor.y - (anchor.y - viewport.y) * ratio,
    zoom,
  };
}

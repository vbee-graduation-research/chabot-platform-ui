import assert from 'node:assert/strict';
import test from 'node:test';
import { screenToCanvas, zoomAt } from '../src/utils/canvas-viewport.ts';

test('drop coordinates account for pan and zoom, including negative world positions', () => {
  assert.deepEqual(
    screenToCanvas({ x: 300, y: 200 }, { x: 0, y: 0, zoom: 1 }),
    { x: 300, y: 200 },
  );
  assert.deepEqual(
    screenToCanvas({ x: 300, y: 200 }, { x: 120, y: -80, zoom: 0.5 }),
    { x: 360, y: 560 },
  );
  assert.deepEqual(
    screenToCanvas({ x: 40, y: 20 }, { x: 120, y: 80, zoom: 2 }),
    { x: -40, y: -30 },
  );
});

test('zoom preserves the world point under its anchor after panning', () => {
  const before = { x: 120, y: -80, zoom: 0.5 };
  const anchor = { x: 400, y: 300 };
  const after = zoomAt(before, 1.5, anchor);

  assert.equal(
    (anchor.x - before.x) / before.zoom,
    (anchor.x - after.x) / after.zoom,
  );
  assert.equal(
    (anchor.y - before.y) / before.zoom,
    (anchor.y - after.y) / after.zoom,
  );
  assert.deepEqual(before, { x: 120, y: -80, zoom: 0.5 });
});

test('zoom stops at 25% and 200% without shifting the anchor', () => {
  const initial = { x: 0, y: 0, zoom: 1 };
  const anchor = { x: 300, y: 200 };
  assert.deepEqual(zoomAt(initial, 10, anchor), { x: -300, y: -200, zoom: 2 });
  assert.deepEqual(zoomAt(initial, 0, anchor), { x: 225, y: 150, zoom: 0.25 });
  const maximum = zoomAt(initial, 2, anchor);
  assert.deepEqual(zoomAt(maximum, 3, anchor), maximum);
});

test('zooming in and back out restores the previous viewport', () => {
  const initial = { x: -120, y: 80, zoom: 1 };
  const anchor = { x: 320, y: 240 };
  assert.deepEqual(zoomAt(zoomAt(initial, 2, anchor), 1, anchor), initial);
});

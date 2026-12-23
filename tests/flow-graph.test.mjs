import assert from 'node:assert/strict';
import test from 'node:test';
import {
  constrainNodePosition,
  getConnection,
  getPortTypes,
  toCanvasPoint,
} from '../src/utils/flow-graph.ts';

const approval = { id: 'approval', type: 'human-approval' };
const memory = { id: 'memory', type: 'memory' };
const transform = { id: 'transform', type: 'data-transform' };
const nodes = [approval, memory, transform];

test('ports accept matching payload types and reject incompatible ones', () => {
  assert.deepEqual(getConnection(nodes, [], 'approval', 'memory'), {
    sourceId: 'approval',
    targetId: 'memory',
    dataType: 'object',
  });
  assert.match(getConnection(nodes, [], 'memory', 'approval'), /không khớp/);
  assert.deepEqual(getPortTypes(transform, []).inputTypes, ['object', 'array']);
});

test('Data Transform matches the connected payload and preserves typed downstream edges', () => {
  const incoming = getConnection(nodes, [], 'memory', 'transform');
  assert.deepEqual(getPortTypes(transform, [incoming]), {
    inputTypes: ['array'],
    outputType: 'array',
  });
  assert.match(
    getConnection(nodes, [incoming], 'transform', 'approval'),
    /không khớp/,
  );
  assert.match(
    getConnection(nodes, [incoming], 'approval', 'transform'),
    /không khớp/,
  );
  const outgoing = getConnection(nodes, [], 'transform', 'approval');
  assert.match(
    getConnection(nodes, [outgoing], 'memory', 'transform'),
    /không khớp/,
  );
});

test('graph rejects self-links, duplicate edges and cycles', () => {
  const edge = getConnection(nodes, [], 'approval', 'transform');
  assert.match(getConnection(nodes, [], 'approval', 'approval'), /chính nó/);
  assert.match(
    getConnection(nodes, [edge], 'approval', 'transform'),
    /đã được nối/,
  );
  assert.match(
    getConnection(nodes, [edge], 'transform', 'approval'),
    /vòng lặp/,
  );
});

test('drop and movement coordinates account for viewport pan and zoom', () => {
  const viewport = { x: 80, y: -40, zoom: 0.5 };
  assert.deepEqual(toCanvasPoint({ x: 180, y: 160 }, viewport), {
    x: 200,
    y: 400,
  });
  assert.deepEqual(
    constrainNodePosition({ x: 9999, y: -9999 }, viewport, 600, 500),
    { x: 724, y: 80 },
  );
});

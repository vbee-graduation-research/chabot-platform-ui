import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getPortTypes,
  validateTypedConnection,
  wouldCreateCycle,
} from '../src/utils/flow-graph.ts';
import { canConnect } from '../src/utils/node-connections.ts';

const approval = { id: 'approval', kind: 'human-approval' };
const memory = { id: 'memory', kind: 'memory' };
const transform = { id: 'transform', kind: 'data-transform' };

test('ports accept matching payload types and reject incompatible ones', () => {
  assert.deepEqual(validateTypedConnection(approval, memory, []), {
    dataType: 'object',
  });
  assert.match(
    validateTypedConnection(memory, approval, []).error,
    /không khớp/,
  );
  assert.deepEqual(getPortTypes(transform, []).inputTypes, ['object', 'array']);
});

test('Data Transform matches the connected payload and preserves typed downstream edges', () => {
  const incoming = {
    source: memory.id,
    target: transform.id,
    dataType: 'array',
  };
  assert.deepEqual(getPortTypes(transform, [incoming]), {
    inputTypes: ['array'],
    outputType: 'array',
  });
  assert.match(
    validateTypedConnection(transform, approval, [incoming]).error,
    /không khớp/,
  );
  assert.match(
    validateTypedConnection(approval, transform, [incoming]).error,
    /không khớp/,
  );
  const outgoing = {
    source: transform.id,
    target: approval.id,
    dataType: 'object',
  };
  assert.match(
    validateTypedConnection(memory, transform, [outgoing]).error,
    /không khớp/,
  );
});

test('graph rejects self-links, duplicate edges and cycles', () => {
  const edge = {
    source: approval.id,
    target: transform.id,
    dataType: 'object',
  };
  assert.equal(canConnect([], approval.id, approval.id), false);
  assert.equal(canConnect([edge], approval.id, transform.id), false);
  const mixed = [edge, { source: transform.id, target: 'llm' }];
  assert.equal(wouldCreateCycle('llm', approval.id, mixed), true);
  assert.equal(wouldCreateCycle(transform.id, approval.id, [edge]), true);
  assert.equal(wouldCreateCycle(approval.id, 'llm', mixed), false);
});

test('untyped edges do not hide the payload of a later typed edge', () => {
  const legacy = { source: 'start', target: transform.id };
  const typed = { source: memory.id, target: transform.id, dataType: 'array' };
  assert.deepEqual(getPortTypes(transform, [legacy, typed]), {
    inputTypes: ['array'],
    outputType: 'array',
  });
});

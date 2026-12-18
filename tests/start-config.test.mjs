import assert from 'node:assert/strict';
import test from 'node:test';
import {
  START_MESSAGE_INPUT,
  createStartInput,
  startInputError,
} from '../src/utils/start-config.ts';

test('new inputs skip existing names and have stable independent IDs', () => {
  const inputs = [
    START_MESSAGE_INPUT,
    { id: 'a', name: 'input_1', required: true },
    { id: 'b', name: 'input_3', required: false },
  ];
  const before = structuredClone(inputs);
  const next = createStartInput(inputs);
  assert.equal(next.name, 'input_2');
  assert.equal(next.required, false);
  assert.notEqual(next.id, createStartInput(inputs).id);
  assert.deepEqual(inputs, before);
});

test('JSON field names reject empty, invalid and duplicate names', () => {
  const field = { id: 'custom', name: 'grade', required: false };
  for (const name of [
    '',
    '   ',
    'first name',
    '1grade',
    '.grade',
    'user..name',
  ])
    assert.ok(startInputError({ ...field, name }, [START_MESSAGE_INPUT]));
  assert.ok(
    startInputError({ ...field, name: 'user.message' }, [START_MESSAGE_INPUT]),
  );
  assert.equal(startInputError(field, [START_MESSAGE_INPUT, field]), undefined);
  assert.equal(
    startInputError(START_MESSAGE_INPUT, [
      START_MESSAGE_INPUT,
      { ...field, name: 'user.message' },
    ]),
    undefined,
  );
  assert.equal(
    startInputError({ ...field, name: 'user.name' }, [START_MESSAGE_INPUT]),
    undefined,
  );
});

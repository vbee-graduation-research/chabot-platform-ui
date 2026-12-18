import type { StartInput } from '@/types/bot-builder';

export const START_MESSAGE_INPUT: StartInput = {
  id: 'user-message',
  name: 'user.message',
  required: true,
};

export function createStartInput(inputs: readonly StartInput[]): StartInput {
  let index = 1;
  while (inputs.some((input) => input.name.trim() === `input_${index}`)) {
    index++;
  }
  return { id: crypto.randomUUID(), name: `input_${index}`, required: false };
}

export function startInputError(
  input: StartInput,
  inputs: readonly StartInput[],
) {
  if (input.id === START_MESSAGE_INPUT.id) return;
  if (!input.name.trim()) return 'Tên trường không được để trống.';
  if (!/^[A-Za-z_][A-Za-z0-9_]*(\.[A-Za-z_][A-Za-z0-9_]*)*$/.test(input.name))
    return 'Dùng tên như grade hoặc user.name, không chứa khoảng trắng.';
  if (
    inputs.some((other) => other.id !== input.id && other.name === input.name)
  )
    return 'Tên trường đã tồn tại.';
}

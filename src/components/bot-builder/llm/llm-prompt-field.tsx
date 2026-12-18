'use client';

import ConfigTextarea from '../config-textarea';

type LlmPromptFieldProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function LlmPromptField({
  value,
  onChange,
}: LlmPromptFieldProps) {
  return (
    <ConfigTextarea
      label="Prompt hệ thống"
      hint="Mô tả vai trò và nguyên tắc trả lời."
      required
      value={value}
      onChange={onChange}
    />
  );
}

import type { StartConfig } from '@/types/bot-builder';
import ConfigSelectField from '../config-select-field';
import StartInputsField from './start-inputs-field';

const historyOptions = [0, 5, 10, 20, 50].map((count) => ({
  value: String(count),
  label: count === 0 ? '0 — Không lấy lịch sử' : String(count),
}));

export default function StartNodeConfig({
  config,
  onChange,
}: {
  config: StartConfig;
  onChange: (patch: Partial<StartConfig>) => void;
}) {
  return (
    <>
      <StartInputsField
        inputs={config.inputs}
        onChange={(inputs) => onChange({ inputs })}
      />
      <ConfigSelectField
        label="Lịch sử của hội thoại"
        hint="Chọn số lượng tin nhắn gần nhất."
        value={String(config.historyLimit)}
        options={historyOptions}
        onChange={(value) => onChange({ historyLimit: Number(value) })}
      />
    </>
  );
}

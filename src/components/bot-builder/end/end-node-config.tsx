import { Checkbox } from '@base-ui/react/checkbox';
import Image from 'next/image';
import type { EndConfig } from '@/types/bot-builder';
import ConfigTextarea from '../config-textarea';

type EndToggleFieldProps = {
  label: string;
  hint: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

function EndToggleField({
  label,
  hint,
  checked,
  onChange,
}: EndToggleFieldProps) {
  return (
    <label className="flex cursor-pointer items-start gap-cp-3">
      <span className="min-w-0 flex-1">
        <span className="block text-label-m">{label}</span>
        <span className="mt-cp-1 block text-body-s text-cp-subtle">{hint}</span>
      </span>
      <Checkbox.Root
        checked={checked}
        onCheckedChange={onChange}
        className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-cp-border-strong bg-cp-surface data-checked:border-cp-accent data-checked:bg-cp-accent"
      >
        <Checkbox.Indicator>
          <Image
            src="/icons/bot-builder/check.svg"
            width={18}
            height={18}
            alt=""
          />
        </Checkbox.Indicator>
      </Checkbox.Root>
    </label>
  );
}

type EndNodeConfigProps = {
  config: EndConfig;
  onChange: (patch: Partial<EndConfig>) => void;
};

export default function EndNodeConfig({
  config,
  onChange,
}: EndNodeConfigProps) {
  return (
    <>
      <ConfigTextarea
        label="Nội dung phản hồi"
        hint="Nội dung cuối cùng gửi đến người dùng."
        value={config.responseContent}
        onChange={(responseContent) => onChange({ responseContent })}
      />
      <EndToggleField
        label="Trả phản hồi dạng streaming"
        hint="Gửi nội dung theo từng phần thay vì chờ toàn bộ phản hồi."
        checked={config.streaming}
        onChange={(streaming) => onChange({ streaming })}
      />
      <EndToggleField
        label="Hiển thị trích dẫn"
        hint="Đính kèm trích dẫn nguồn trong phản hồi khi có."
        checked={config.showCitations}
        onChange={(showCitations) => onChange({ showCitations })}
      />
      <ConfigTextarea
        label="Tin nhắn dự phòng"
        hint="Nội dung thay thế nếu không tạo được phản hồi."
        value={config.fallbackMessage}
        onChange={(fallbackMessage) => onChange({ fallbackMessage })}
      />
    </>
  );
}

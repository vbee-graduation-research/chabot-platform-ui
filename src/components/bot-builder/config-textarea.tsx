import { useId } from 'react';

type ConfigTextareaProps = {
  label: string;
  hint: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
};

export default function ConfigTextarea({
  label,
  hint,
  value,
  onChange,
  required,
}: ConfigTextareaProps) {
  const id = useId();
  return (
    <div className="flex flex-col gap-cp-2">
      <label htmlFor={id} className="text-label-m">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <textarea
        id={id}
        aria-describedby={`${id}-hint`}
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-28 w-full resize-y rounded-cp-sm border border-cp-border-strong bg-cp-surface px-cp-3 py-[10px] text-body-m text-cp-text"
      />
      <p id={`${id}-hint`} className="text-body-s text-cp-subtle">
        {hint}
      </p>
    </div>
  );
}

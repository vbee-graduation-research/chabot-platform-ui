import { useId, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

export type SelectOption = { value: string; label: string };

type FormFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  helper?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  options?: SelectOption[];
  multiline?: boolean;
  numeric?: boolean;
  controlAction?: ReactNode;
  trailingAction?: ReactNode;
};

export default function FormField({
  label,
  value,
  onChange,
  helper,
  error,
  required,
  disabled,
  placeholder,
  options,
  multiline,
  numeric,
  controlAction,
  trailingAction,
}: FormFieldProps) {
  const id = useId();
  const controlClassName = `w-full min-w-0 rounded-cp-sm border bg-cp-surface px-cp-3 text-body-m placeholder:text-cp-subtle disabled:border-cp-border disabled:bg-cp-surface-alt disabled:text-cp-muted ${error ? 'border-2 border-cp-critical' : 'border-cp-border-strong'} ${controlAction ? 'pr-10' : ''}`;
  const controlProps = {
    id,
    value,
    disabled,
    placeholder,
    required,
    'aria-invalid': Boolean(error),
    'aria-describedby': `${id}-help`,
  };

  return (
    <div className="flex min-w-0 flex-col gap-cp-2">
      <label htmlFor={id} className="text-label-m">
        {label}
        {required && ' *'}
      </label>
      <div className="flex items-start gap-cp-2">
        <div className="relative min-w-0 flex-1">
          {options ? (
            <>
              <select
                {...controlProps}
                onChange={(event) => onChange(event.target.value)}
                className={`${controlClassName} h-9 appearance-none pr-8 ${controlAction ? 'pr-16' : ''} ${value === '' ? 'text-cp-subtle' : ''}`}
              >
                <option value="" disabled>
                  {placeholder ?? 'Chọn giá trị'}
                </option>
                {options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 right-3 text-cp-muted"
              />
            </>
          ) : multiline ? (
            <textarea
              {...controlProps}
              onChange={(event) => onChange(event.target.value)}
              className={`${controlClassName} block h-28 resize-none py-cp-3`}
            />
          ) : (
            <input
              {...controlProps}
              type="text"
              inputMode={numeric ? 'decimal' : undefined}
              onChange={(event) => onChange(event.target.value)}
              className={`${controlClassName} h-9`}
            />
          )}
          {controlAction && (
            <div
              className={`absolute top-2 ${options ? 'right-9' : 'right-3'}`}
            >
              {controlAction}
            </div>
          )}
        </div>
        {trailingAction}
      </div>
      <p
        id={`${id}-help`}
        className={`min-h-5 text-body-s ${error ? 'text-cp-critical' : 'text-cp-subtle'}`}
      >
        {error || helper}
      </p>
    </div>
  );
}

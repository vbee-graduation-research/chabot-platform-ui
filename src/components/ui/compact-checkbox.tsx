import { Check } from 'lucide-react';

type CompactCheckboxProps = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export default function CompactCheckbox({
  label,
  checked,
  onChange,
}: CompactCheckboxProps) {
  return (
    <label className="relative flex size-[var(--cp-control-compact-height)] shrink-0 cursor-pointer">
      <input
        type="checkbox"
        aria-label={label}
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="peer size-full cursor-pointer appearance-none rounded border border-cp-border-strong bg-cp-surface checked:border-cp-accent checked:bg-cp-accent"
      />
      {checked && (
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <Check size={18} aria-hidden="true" className="text-cp-on-accent" />
        </span>
      )}
    </label>
  );
}

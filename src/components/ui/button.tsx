import type { ButtonHTMLAttributes } from 'react';
import type { LucideIcon } from 'lucide-react';

const variants = {
  primary:
    'border-cp-brand-border bg-cp-brand text-cp-on-brand enabled:hover:bg-cp-brand-hover',
  secondary:
    'border-cp-border-strong bg-cp-surface text-cp-link enabled:hover:bg-cp-accent-soft',
  accent:
    'border-cp-brand-border bg-cp-accent text-cp-on-accent enabled:hover:bg-cp-accent-hover',
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
  icon?: LucideIcon;
  size?: 'compact' | 'default';
};

export default function Button({
  variant = 'secondary',
  size = 'compact',
  icon: Icon,
  children,
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`inline-flex ${size === 'compact' ? 'h-[var(--cp-control-compact-height)]' : 'h-[var(--cp-control-height)]'} shrink-0 cursor-pointer items-center justify-center gap-cp-2 rounded-cp-sm border px-cp-3 text-label-m disabled:cursor-not-allowed disabled:border-cp-border disabled:bg-cp-surface-alt disabled:text-cp-muted ${variants[variant]} ${className}`}
    >
      {Icon && <Icon size={18} aria-hidden="true" className="shrink-0" />}
      {children}
    </button>
  );
}

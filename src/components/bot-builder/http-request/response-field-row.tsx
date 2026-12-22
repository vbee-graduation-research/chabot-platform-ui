import type { ReactNode } from 'react';

export default function ResponseFieldRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] items-center gap-cp-3">
      <span className="text-label-m">{label}</span>
      {children}
    </div>
  );
}

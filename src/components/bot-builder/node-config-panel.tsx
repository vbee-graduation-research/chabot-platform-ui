import Image from 'next/image';
import type { LucideIcon } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';
import ConfigTextField from './config-text-field';

type NodeConfigPanelProps = {
  name: string;
  typeLabel: string;
  typeIcon: string | LucideIcon;
  onNameChange: (name: string) => void;
  onClose: (restoreFocus?: boolean) => void;
  children: ReactNode;
};

export default function NodeConfigPanel({
  name,
  typeLabel,
  typeIcon: TypeIcon,
  onNameChange,
  onClose,
  children,
}: NodeConfigPanelProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    function dismissOutside(event: PointerEvent) {
      const target = event.target;
      if (
        !event.isPrimary ||
        event.button !== 0 ||
        !(target instanceof Element) ||
        panelRef.current?.contains(target) ||
        target.closest('[data-canvas-node]')
      )
        return;
      onClose(false);
    }
    document.addEventListener('pointerdown', dismissOutside, true);
    return () =>
      document.removeEventListener('pointerdown', dismissOutside, true);
  }, [onClose]);

  return (
    <aside
      ref={panelRef}
      id="node-config-panel"
      aria-labelledby="node-config-heading"
      className="absolute inset-y-0 right-0 z-10 flex w-full max-w-[436px] flex-col border-l border-cp-border bg-cp-surface"
    >
      <header className="flex h-16 shrink-0 items-center gap-cp-2 px-cp-5">
        <Image
          src="/icons/bot-builder/settings.svg"
          width={19}
          height={19}
          alt=""
        />
        <h2 id="node-config-heading" className="min-w-0 flex-1 text-label-l">
          Cấu hình node
        </h2>
        <button
          ref={closeRef}
          type="button"
          aria-label="Đóng cấu hình node"
          onClick={() => onClose()}
          className="-mr-cp-3 flex size-11 cursor-pointer items-center justify-center rounded-cp-sm hover:bg-cp-surface-alt"
        >
          <Image
            src="/icons/bot-builder/close.svg"
            width={19}
            height={19}
            alt=""
          />
        </button>
      </header>
      <div className="min-h-0 flex-1 space-y-cp-4 overflow-y-auto p-cp-5">
        <h3 className="break-words text-label-l">
          {name.trim() || 'Chưa đặt tên'}
        </h3>
        <span className="inline-flex min-h-7 items-center gap-[6px] rounded-cp-sm border border-cp-border bg-cp-surface-alt px-[10px] py-[3px] text-label-m text-cp-muted">
          {typeof TypeIcon === 'string' ? (
            <Image src={TypeIcon} width={14} height={14} alt="" />
          ) : (
            <TypeIcon size={14} aria-hidden="true" />
          )}
          {typeLabel}
        </span>
        <ConfigTextField
          label="Tên bước"
          hint="Tên hiển thị trong luồng."
          value={name}
          onChange={onNameChange}
          required
        />
        {children}
      </div>
    </aside>
  );
}

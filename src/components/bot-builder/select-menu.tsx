'use client';

import { Select } from '@base-ui/react/select';
import type { RefObject } from 'react';

export const selectPopupClassName =
  'max-h-[min(360px,var(--available-height))] overflow-y-auto rounded-cp-md border border-cp-border bg-cp-surface p-cp-2 shadow-[0_8px_28px_#1e164e1f]';

export const selectOptionClassName =
  'flex min-h-11 w-full cursor-pointer items-center gap-cp-3 rounded-cp-sm border border-transparent px-cp-3 py-cp-2 text-left text-body-s text-cp-text outline-none transition-colors hover:bg-cp-surface-alt data-highlighted:border-cp-border data-highlighted:bg-cp-surface-alt data-selected:border-cp-accent/20 data-selected:bg-cp-accent-soft data-selected:text-cp-accent data-disabled:pointer-events-none data-disabled:text-cp-subtle data-disabled:opacity-50';

export const selectIndicatorClassName =
  'ml-auto flex size-5 shrink-0 items-center justify-center rounded-full bg-cp-accent text-meta-s text-cp-on-accent';

type SelectMenuProps = {
  container: RefObject<HTMLDivElement | null>;
  label: string;
  options: readonly { value: string; label: string }[];
};

export default function SelectMenu({
  container,
  label,
  options,
}: SelectMenuProps) {
  return (
    <Select.Portal container={container}>
      <Select.Positioner
        alignItemWithTrigger={false}
        sideOffset={6}
        className="z-20 w-(--anchor-width)"
      >
        <Select.Popup className={selectPopupClassName}>
          <Select.List aria-label={label} className="space-y-cp-1">
            {options.map((option) => (
              <Select.Item
                key={option.value}
                value={option.value}
                className={selectOptionClassName}
              >
                <Select.ItemText className="min-w-0 flex-1 break-words">
                  {option.label}
                </Select.ItemText>
                <Select.ItemIndicator className={selectIndicatorClassName}>
                  ✓
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.List>
        </Select.Popup>
      </Select.Positioner>
    </Select.Portal>
  );
}

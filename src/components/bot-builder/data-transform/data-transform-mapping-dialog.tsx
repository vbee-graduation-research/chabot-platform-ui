'use client';

import { useEffect, useRef, useState } from 'react';
import Button from '@/components/ui/button';
import FormField from '@/components/ui/form-field';
import { X } from 'lucide-react';
import type { MappingField } from '@/types/node-configuration';
import { selectOptions } from '@/utils/node-configuration';

const dataTypes = selectOptions(
  ['string', 'Chuỗi'],
  ['number', 'Số'],
  ['boolean', 'Luận lý'],
  ['object', 'Đối tượng'],
  ['array', 'Mảng'],
);

export default function MappingDialog({
  mapping,
  existingTargets,
  onSave,
  onClose,
}: {
  mapping?: MappingField;
  existingTargets: string[];
  onSave: (mapping: MappingField) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [value, setValue] = useState<MappingField>(
    () =>
      mapping ?? {
        id: '',
        target: '',
        dataType: '',
        expression: '',
        defaultValue: '',
        enabled: true,
      },
  );
  const [validated, setValidated] = useState(false);
  const title = mapping ? 'Sửa trường ánh xạ' : 'Thêm trường ánh xạ';
  const targetError = !value.target.trim()
    ? 'Nhập tên trường đích.'
    : existingTargets.includes(value.target.trim())
      ? 'Tên trường đích đã tồn tại.'
      : '';
  const typeError = value.dataType ? '' : 'Chọn kiểu dữ liệu.';
  const expressionError = value.expression.trim()
    ? ''
    : 'Nhập biểu thức nguồn dữ liệu.';

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  function update(
    field: keyof Pick<
      MappingField,
      'target' | 'dataType' | 'expression' | 'defaultValue'
    >,
    text: string,
  ) {
    setValue((current) => ({ ...current, [field]: text }));
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="mapping-title"
      onCancel={onClose}
      onKeyDown={(event) => {
        if (event.key === 'Escape') event.stopPropagation();
      }}
      className="fixed m-auto w-[436px] max-w-[calc(100vw-32px)] max-h-[calc(100dvh-32px)] overflow-y-auto rounded-cp-lg border border-cp-border-strong bg-cp-surface text-cp-text shadow-xl backdrop:bg-black/20"
    >
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          setValidated(true);
          if (!targetError && !typeError && !expressionError)
            onSave({
              ...value,
              target: value.target.trim(),
              id: value.id || crypto.randomUUID(),
            });
        }}
      >
        <header className="flex items-start justify-between gap-cp-3 p-cp-6">
          <h2 id="mapping-title" className="text-heading-h2">
            {title}
          </h2>
          <button
            type="button"
            aria-label="Đóng"
            onClick={onClose}
            className="flex size-11 cursor-pointer items-center justify-center rounded-cp-sm border border-cp-border-strong hover:bg-cp-surface-alt"
          >
            <X size={18} aria-hidden="true" className="text-cp-link" />
          </button>
        </header>
        <div className="flex flex-col gap-cp-4 px-cp-6 pb-cp-6">
          <FormField
            label="Tên trường đích"
            required
            value={value.target}
            onChange={(text) => update('target', text)}
            placeholder="VD: full_name"
            helper="Tên trường trong dữ liệu đầu ra."
            error={validated ? targetError : undefined}
          />
          <FormField
            label="Kiểu dữ liệu"
            required
            value={value.dataType}
            onChange={(text) => update('dataType', text)}
            placeholder="Chọn kiểu dữ liệu"
            options={dataTypes}
            helper="Chuỗi / Số / Luận lý / Đối tượng / Mảng."
            error={validated ? typeError : undefined}
          />
          <FormField
            label="Biểu thức / Nguồn dữ liệu"
            required
            multiline
            value={value.expression}
            onChange={(text) => update('expression', text)}
            placeholder="VD: {{item.name}}"
            helper="Biểu thức hoặc đường dẫn dữ liệu nguồn."
            error={validated ? expressionError : undefined}
          />
          <FormField
            label="Giá trị mặc định"
            value={value.defaultValue}
            onChange={(text) => update('defaultValue', text)}
            placeholder="Để trống nếu không có giá trị dự phòng"
            helper="Không bắt buộc; dùng khi nguồn bị thiếu."
          />
        </div>
        <footer className="flex justify-end gap-cp-3 border-t border-cp-border bg-cp-surface-alt px-cp-6 py-cp-5">
          <Button className="w-32" onClick={onClose}>
            Hủy
          </Button>
          <Button className="w-32" variant="primary" type="submit">
            {mapping ? 'Lưu trường' : 'Thêm trường'}
          </Button>
        </footer>
      </form>
    </dialog>
  );
}

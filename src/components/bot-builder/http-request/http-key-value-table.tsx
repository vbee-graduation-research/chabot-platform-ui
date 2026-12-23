'use client';

import Image from 'next/image';
import type { HttpRequestParam } from '@/types/bot-builder';

type HttpKeyValueTableProps = {
  label: string;
  hint: string;
  rows: HttpRequestParam[];
  onChange: (rows: HttpRequestParam[]) => void;
};

export default function HttpKeyValueTable({
  label,
  hint,
  rows,
  onChange,
}: HttpKeyValueTableProps) {
  function updateRow(id: string, patch: Partial<HttpRequestParam>) {
    onChange(rows.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  }

  return (
    <section className="flex flex-col gap-cp-2">
      {label && <h3 className="text-label-m">{label}</h3>}

      <div className="overflow-x-auto rounded-cp-sm border border-cp-border">
        <table
          aria-label={label || hint}
          className="w-full table-fixed text-left"
        >
          <thead className="bg-cp-surface-alt text-meta-s text-cp-muted">
            <tr>
              <th className="px-cp-2 py-cp-2 font-medium">Khóa</th>
              <th className="px-cp-2 py-cp-2 font-medium">Giá trị</th>
              <th className="w-9 px-cp-1 py-cp-2">
                <span className="sr-only">Thao tác</span>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-cp-border">
            {rows.map((row, index) => (
              <tr key={row.id}>
                <td className="px-cp-1 py-cp-2">
                  <input
                    aria-label={`${label || 'Body'} key dòng ${index + 1}`}
                    value={row.key}
                    onChange={(event) =>
                      updateRow(row.id, { key: event.target.value })
                    }
                    className="h-9 w-full min-w-0 rounded-cp-sm border border-cp-border-strong bg-cp-surface px-cp-2 text-body-s text-cp-text"
                  />
                </td>

                <td className="px-cp-1 py-cp-2">
                  <input
                    aria-label={`${label || 'Body'} value dòng ${index + 1}`}
                    value={row.value}
                    onChange={(event) =>
                      updateRow(row.id, { value: event.target.value })
                    }
                    className="h-9 w-full min-w-0 rounded-cp-sm border border-cp-border-strong bg-cp-surface px-cp-2 text-body-s text-cp-text"
                  />
                </td>

                <td className="px-cp-1 py-cp-2">
                  <button
                    type="button"
                    aria-label={`Xóa ${label || 'Body'} dòng ${index + 1}`}
                    onClick={() =>
                      onChange(rows.filter((item) => item.id !== row.id))
                    }
                    className="flex size-7 cursor-pointer items-center justify-center rounded hover:bg-cp-critical-soft"
                  >
                    <Image
                      src="/icons/bot-builder/trash.svg"
                      width={16}
                      height={16}
                      alt=""
                    />
                  </button>
                </td>
              </tr>
            ))}

            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={3}
                  className="px-cp-3 py-cp-3 text-body-s text-cp-subtle"
                >
                  Chưa có dòng nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <button
        type="button"
        onClick={() =>
          onChange([
            ...rows,
            {
              id: crypto.randomUUID(),
              key: '',
              value: '',
            },
          ])
        }
        className="flex min-h-9 w-fit cursor-pointer items-center gap-cp-2 rounded-cp-sm px-cp-2 text-label-m text-cp-accent hover:bg-cp-accent-soft"
      >
        <Image
          src="/icons/bot-builder/plus.svg"
          width={18}
          height={18}
          alt=""
        />
        Thêm dòng
      </button>

      <p className="text-body-s text-cp-subtle">{hint}</p>
    </section>
  );
}

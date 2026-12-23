'use client';

import { Collapsible } from '@base-ui/react/collapsible';
import { useId } from 'react';
import type {
  HttpAuthType,
  HttpBodyType,
  HttpRequestConfig,
  HttpRequestMethod,
  HttpResponseType,
} from '@/types/bot-builder';

import ConfigNumberField from '../config-number-field';
import ConfigSelectField from '../config-select-field';
import ConfigTextField from '../config-text-field';

import HttpKeyValueTable from './http-key-value-table';
import ResponseFieldRow from './response-field-row';

import {
  authTypes,
  bodyTypes,
  methods,
  responseTypes,
} from './http-request-options';

type HttpRequestNodeConfigProps = {
  config: HttpRequestConfig;
  onChange: (patch: Partial<HttpRequestConfig>) => void;
};

export default function HttpRequestNodeConfig({
  config,
  onChange,
}: HttpRequestNodeConfigProps) {
  const credentialIdInputId = useId();

  return (
    <>
      {/* URL và phương thức */}
      <div className="grid grid-cols-[150px_minmax(0,1fr)] items-start gap-cp-3">
        <ConfigSelectField<HttpRequestMethod>
          label="Phương thức"
          hint="Method."
          value={config.method}
          options={methods}
          onChange={(method) => onChange({ method })}
        />

        <ConfigTextField
          label="URL"
          hint="Địa chỉ endpoint cần gọi."
          value={config.url}
          onChange={(url) => onChange({ url })}
          required
        />
      </div>

      {/* Xác thực */}
      <div className="grid grid-cols-[150px_minmax(0,1fr)] items-start gap-cp-3">
        <ConfigSelectField<HttpAuthType>
          label="Xác thực"
          hint="Kiểu xác thực."
          value={config.auth.type}
          options={authTypes}
          onChange={(type) => onChange({ auth: { ...config.auth, type } })}
        />

        <div className="flex flex-col gap-cp-2">
          <label htmlFor={credentialIdInputId} className="text-label-m">
            Credential ID
            {config.auth.type !== 'none' && <span aria-hidden="true"> *</span>}
          </label>

          <input
            id={credentialIdInputId}
            disabled={config.auth.type === 'none'}
            required={config.auth.type !== 'none'}
            value={config.auth.credentialId}
            placeholder={
              config.auth.type === 'none' ? 'Không cần xác thực' : undefined
            }
            onChange={(event) =>
              onChange({
                auth: {
                  ...config.auth,
                  credentialId: event.target.value,
                },
              })
            }
            className="h-9 w-full rounded-cp-sm border border-cp-border-strong bg-cp-surface px-cp-3 text-body-m text-cp-text disabled:cursor-not-allowed disabled:bg-cp-surface-alt disabled:text-cp-muted"
          />

          <p className="text-body-s text-cp-subtle">
            {config.auth.type === 'none'
              ? 'Không cần Credential ID.'
              : 'Tham chiếu đến thông tin xác thực đã lưu.'}
          </p>
        </div>
      </div>

      {/* Tham số */}
      <HttpKeyValueTable
        label="Tham số"
        hint="Các cặp khóa-giá trị được thêm vào URL."
        rows={config.queryParams}
        onChange={(queryParams) => onChange({ queryParams })}
      />

      {/* Headers */}
      <HttpKeyValueTable
        label="Headers"
        hint="Các header gửi cùng request."
        rows={config.headers}
        onChange={(headers) => onChange({ headers })}
      />

      {/* Body */}
      <section className="flex flex-col gap-cp-2">
        <h3 className="text-label-m">Loại body</h3>

        <div
          role="group"
          aria-label="Loại body"
          className="grid grid-cols-4 gap-cp-2"
        >
          {bodyTypes.map(({ value, label }) => {
            const selected = config.body.type === value;

            return (
              <button
                key={value}
                type="button"
                aria-pressed={selected}
                onClick={() =>
                  onChange({
                    body: { ...config.body, type: value },
                  })
                }
                className={`flex min-h-10 min-w-0 items-center justify-center rounded-cp-sm border px-1 text-center text-meta-s leading-4 transition-colors ${
                  selected
                    ? 'border-cp-accent bg-cp-accent-soft text-cp-accent ring-1 ring-cp-accent'
                    : 'border-cp-border-strong bg-cp-surface text-cp-text hover:bg-cp-surface-alt'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </section>

      {config.body.type === 'form-urlencoded' ? (
        <HttpKeyValueTable
          label=""
          hint="Các cặp khóa-giá trị sẽ được gửi dưới dạng form-urlencoded."
          rows={config.body.formParams}
          onChange={(formParams) =>
            onChange({
              body: { ...config.body, formParams },
            })
          }
        />
      ) : (
        config.body.type !== 'none' && (
          <textarea
            aria-label={config.body.type === 'json' ? 'JSON body' : 'Raw body'}
            value={config.body.content}
            onChange={(event) =>
              onChange({
                body: {
                  ...config.body,
                  content: event.target.value,
                },
              })
            }
            className="min-h-28 w-full resize-y rounded-cp-sm border border-cp-border-strong bg-cp-surface px-cp-3 py-[10px] text-body-m text-cp-text"
          />
        )
      )}

      {/* Phản hồi trả về */}
      <Collapsible.Root>
        <Collapsible.Trigger className="group flex min-h-11 w-full cursor-pointer items-center justify-between gap-cp-3 text-left text-label-l">
          Phản hồi trả về
          <span className="text-meta-s group-data-panel-open:hidden">
            Mở rộng ↓
          </span>
          <span className="hidden text-meta-s group-data-panel-open:inline">
            Thu gọn ↑
          </span>
        </Collapsible.Trigger>

        <Collapsible.Panel className="space-y-cp-3 pt-cp-3">
          <ResponseFieldRow label="Định dạng response">
            <select
              aria-label="Định dạng response"
              value={config.response.type}
              onChange={(event) => {
                const type = responseTypes.find(
                  (option) => option.value === event.target.value,
                );

                if (type) {
                  onChange({
                    response: {
                      ...config.response,
                      type: type.value as HttpResponseType,
                    },
                  });
                }
              }}
              className="h-9 w-full min-w-0 rounded-cp-sm border border-cp-border-strong bg-cp-surface px-cp-2 text-body-s text-cp-text"
            >
              {responseTypes.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </ResponseFieldRow>

          <ResponseFieldRow label="Đường dẫn dữ liệu">
            <input
              aria-label="Đường dẫn dữ liệu"
              value={config.response.dataPath}
              onChange={(event) =>
                onChange({
                  response: {
                    ...config.response,
                    dataPath: event.target.value,
                  },
                })
              }
              className="h-9 w-full min-w-0 rounded-cp-sm border border-cp-border-strong bg-cp-surface px-cp-2 text-body-s text-cp-text"
            />
          </ResponseFieldRow>

          <ResponseFieldRow label="Biến đầu ra">
            <input
              aria-label="Biến đầu ra"
              required
              value={config.response.outputVariable}
              onChange={(event) =>
                onChange({
                  response: {
                    ...config.response,
                    outputVariable: event.target.value,
                  },
                })
              }
              className="h-9 w-full min-w-0 rounded-cp-sm border border-cp-border-strong bg-cp-surface px-cp-2 text-body-s text-cp-text"
            />
          </ResponseFieldRow>
        </Collapsible.Panel>
      </Collapsible.Root>

      {/* Cài đặt nâng cao */}
      <Collapsible.Root>
        <Collapsible.Trigger className="group flex min-h-11 w-full cursor-pointer items-center justify-between gap-cp-3 text-left text-label-l">
          Cài đặt nâng cao
          <span className="text-meta-s group-data-panel-open:hidden">
            Mở rộng ↓
          </span>
          <span className="hidden text-meta-s group-data-panel-open:inline">
            Thu gọn ↑
          </span>
        </Collapsible.Trigger>

        <Collapsible.Panel className="space-y-cp-3 pt-cp-3">
          <ConfigNumberField
            label="Timeout (ms)"
            hint="Thời gian chờ tối đa cho request."
            min={1}
            max={Number.MAX_SAFE_INTEGER}
            integer
            value={config.advanced.timeoutMs}
            onChange={(timeoutMs) =>
              timeoutMs !== null &&
              onChange({
                advanced: {
                  ...config.advanced,
                  timeoutMs,
                },
              })
            }
          />

          <ConfigNumberField
            label="Số lần thử lại"
            hint="Số lần thử lại khi request thất bại."
            min={0}
            max={20}
            integer
            value={config.advanced.maxRetries}
            onChange={(maxRetries) =>
              maxRetries !== null &&
              onChange({
                advanced: {
                  ...config.advanced,
                  maxRetries,
                },
              })
            }
          />

          <ConfigNumberField
            label="Độ trễ giữa các lần thử (ms)"
            hint="Khoảng chờ trước khi thử lại."
            min={0}
            max={Number.MAX_SAFE_INTEGER}
            integer
            value={config.advanced.retryDelayMs}
            onChange={(retryDelayMs) =>
              retryDelayMs !== null &&
              onChange({
                advanced: {
                  ...config.advanced,
                  retryDelayMs,
                },
              })
            }
          />
        </Collapsible.Panel>
      </Collapsible.Root>
    </>
  );
}

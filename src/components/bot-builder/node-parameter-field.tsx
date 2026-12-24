import CompactCheckbox from '@/components/ui/compact-checkbox';
import FormField from '@/components/ui/form-field';
import type { FieldDefinition } from '@/types/node-configuration';
import type { NodeConfigurationForm } from '@/hooks/use-node-configuration';

export default function NodeParameterField({
  field,
  form,
  optional = false,
}: {
  field: FieldDefinition;
  form: NodeConfigurationForm;
  optional?: boolean;
}) {
  const enabled = !optional || Boolean(form.configuration.optional[field.key]);
  return (
    <div className="group min-w-0">
      <FormField
        label={field.label}
        value={form.configuration.values[field.key] ?? ''}
        onChange={(value) => form.setValue(field.key, value)}
        required={!optional && !!field.requiredError}
        helper={enabled ? field.helper : 'Không áp dụng khi chạy node.'}
        error={enabled ? form.errors[field.key] : undefined}
        disabled={!enabled}
        placeholder={field.placeholder}
        options={field.options}
        multiline={field.multiline}
        numeric={!!field.numeric}
        trailingAction={
          optional && (
            <CompactCheckbox
              label={`Áp dụng ${field.label}`}
              checked={enabled}
              onChange={(checked) => form.setOptional(field.key, checked)}
            />
          )
        }
      />
    </div>
  );
}

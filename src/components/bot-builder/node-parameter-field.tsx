import FormField from '@/components/ui/form-field';
import type { FieldDefinition } from '@/types/node-configuration';
import type { NodeConfigurationForm } from '@/hooks/use-node-configuration';

export default function NodeParameterField({
  field,
  form,
}: {
  field: FieldDefinition;
  form: NodeConfigurationForm;
}) {
  return (
    <div className="group min-w-0">
      <FormField
        label={field.label}
        value={form.configuration.values[field.key] ?? ''}
        onChange={(value) => form.setValue(field.key, value)}
        required={!!field.requiredError}
        helper={field.helper}
        error={form.errors[field.key]}
        placeholder={field.placeholder}
        options={field.options}
        multiline={field.multiline}
        numeric={!!field.numeric}
      />
    </div>
  );
}

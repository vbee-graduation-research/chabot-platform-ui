import type { NodeConfigurationForm } from '@/hooks/use-node-configuration';
import NodeParameterField from './node-parameter-field';

export function CoreParameterFields({ form }: { form: NodeConfigurationForm }) {
  return (
    <div className="grid gap-cp-4">
      {form.coreFields.map((field) => (
        <NodeParameterField key={field.key} field={field} form={form} />
      ))}
    </div>
  );
}

export function OptionalParameterFields({
  form,
}: {
  form: NodeConfigurationForm;
}) {
  return (
    <div className="grid gap-cp-4">
      {form.optionalFields.map((field) => (
        <NodeParameterField
          key={field.key}
          field={field}
          form={form}
          optional
        />
      ))}
    </div>
  );
}

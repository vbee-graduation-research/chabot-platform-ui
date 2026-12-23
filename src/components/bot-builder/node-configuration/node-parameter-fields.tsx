import type { NodeType } from '@/types/node-configuration';
import type { NodeConfigurationForm } from '@/hooks/use-node-configuration';
import NodeParameterField from './node-parameter-field';
import MappingList from './mapping-list';

export function CoreParameterFields({
  type,
  form,
}: {
  type: NodeType;
  form: NodeConfigurationForm;
}) {
  return (
    <div className="grid gap-cp-4">
      {form.coreFields.map((field) => (
        <NodeParameterField key={field.key} field={field} form={form} />
      ))}
      {type === 'data-transform' && (
        <MappingList
          mappings={form.configuration.mappings}
          onChange={form.setMappings}
          error={form.errors.mappings}
        />
      )}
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

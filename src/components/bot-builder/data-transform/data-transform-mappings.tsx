import type { DataTransformConfig } from '@/types/bot-builder';
import MappingList from './data-transform-mapping-list';

export function hasEnabledMapping(config: DataTransformConfig) {
  return config.mappings.some((mapping) => mapping.enabled);
}

export default function DataTransformMappings({
  config,
  onChange,
}: {
  config: DataTransformConfig;
  onChange: (patch: Partial<DataTransformConfig>) => void;
}) {
  return (
    <MappingList
      mappings={config.mappings}
      onChange={(mappings) => onChange({ mappings })}
      error={
        hasEnabledMapping(config)
          ? undefined
          : 'Thêm ít nhất một trường ánh xạ.'
      }
    />
  );
}

import { Workflow } from 'lucide-react';
import type { NodeDefinition } from '@/types/node-configuration';
import { nodeNameField, selectOptions } from '@/utils/node-configuration';

export const dataTransformDefinition: NodeDefinition = {
  title: 'Data Transform',
  label: 'Chuyển đổi dữ liệu',
  icon: Workflow,
  coreFields: [
    nodeNameField('Chuyển đổi dữ liệu'),
    {
      key: 'mode',
      label: 'Chế độ',
      initialValue: 'map',
      helper: 'Ánh xạ và chuẩn hóa theo trường JSON.',
      requiredError: 'Chọn chế độ chuyển đổi.',
      placeholder: 'Chọn chế độ',
      options: selectOptions(['map', 'Ánh xạ trường']),
    },
    {
      key: 'source',
      label: 'Nguồn dữ liệu',
      initialValue: '{{input.data}}',
      helper: 'Đối tượng hoặc mảng JSON đầu vào.',
      requiredError: 'Nhập nguồn dữ liệu.',
    },
  ],
  optionalFields: [
    {
      key: 'missing_policy',
      label: 'Khi thiếu trường',
      initialValue: 'error',
      helper: 'Báo lỗi / Bỏ qua / Dùng giá trị mặc định.',
      options: selectOptions(
        ['error', 'Báo lỗi'],
        ['skip', 'Bỏ qua'],
        ['default', 'Dùng giá trị mặc định'],
      ),
      menuDescription:
        'Hành động xử lý khi nguồn dữ liệu không có trường cần lấy.',
    },
    {
      key: 'keep_unmapped',
      label: 'Trường không ánh xạ',
      initialValue: 'remove',
      helper: 'Giữ nguyên dữ liệu gốc hoặc loại bỏ các trường dư thừa.',
      options: selectOptions(['remove', 'Loại bỏ'], ['keep', 'Giữ nguyên']),
    },
    {
      key: 'default_value',
      label: 'Giá trị mặc định chung',
      initialValue: '',
      helper: 'Giá trị thay thế mặc định khi biểu thức nguồn trả về rỗng.',
      requiredError: 'Nhập giá trị mặc định chung.',
    },
    {
      key: 'strict_cast',
      label: 'Ép kiểu nghiêm ngặt',
      initialValue: 'true',
      helper: 'Báo lỗi ngay nếu dữ liệu nguồn không thể ép sang kiểu đích.',
      options: selectOptions(['true', 'Bật'], ['false', 'Tắt']),
    },
  ],
};

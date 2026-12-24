import { Layers } from 'lucide-react';
import type {
  FieldDefinition,
  NodeDefinition,
} from '@/types/node-configuration';
import { selectOptions } from '@/utils/node-configuration';

export const longTermOperations = selectOptions(
  ['retrieve', 'Truy xuất ký ức'],
  ['write', 'Lưu ký ức'],
  ['clear', 'Xóa ký ức'],
);
export const longTermCoreFields: FieldDefinition[] = [
  {
    key: 'user_id',
    label: 'Mã người dùng',
    helper: 'Định danh người dùng xuyên suốt các phiên.',
    requiredError: 'Nhập mã người dùng.',
  },
  {
    key: 'query',
    label: 'Câu truy vấn ngữ cảnh',
    helper: 'Nội dung dùng để tìm kiếm ký ức liên quan.',
    requiredError: 'Nhập câu truy vấn ngữ cảnh.',
  },
];

export const longTermOptionalFields: FieldDefinition[] = [
  {
    key: 'max_memories',
    label: 'Số ký ức tối đa',
    helper: 'Giới hạn số ký ức liên quan được trả về.',
    numeric: 'positive-integer',
  },
  {
    key: 'similarity_threshold',
    label: 'Ngưỡng độ tương đồng',
    helper: 'Ngưỡng độ tương đồng từ 0 đến 1.',
    numeric: 'ratio',
  },
];

export const memoryDefinition: NodeDefinition = {
  title: 'Memory',
  label: 'Bộ nhớ',
  icon: Layers,
  coreFields: [
    {
      key: 'memory_type',
      label: 'Loại bộ nhớ',
      helper: 'Phạm vi lưu trữ và truy xuất ngữ cảnh.',
      requiredError: 'Chọn loại bộ nhớ.',
      options: selectOptions(
        ['short_term', 'Ngắn hạn (Theo phiên)'],
        ['long_term', 'Dài hạn (Theo người dùng)'],
      ),
    },
    {
      key: 'operation',
      label: 'Thao tác',
      helper: 'Đọc / Thêm / Xóa lịch sử hội thoại.',
      requiredError: 'Chọn thao tác bộ nhớ.',
      placeholder: 'Chọn thao tác',
      options: selectOptions(
        ['read', 'Đọc lịch sử'],
        ['append', 'Thêm lịch sử'],
        ['clear', 'Xóa lịch sử'],
      ),
    },
    {
      key: 'session_id',
      label: 'Mã phiên',
      helper: 'Tách lịch sử theo phiên hội thoại.',
      requiredError: 'Nhập mã phiên hội thoại.',
    },
  ],
  optionalFields: [
    {
      key: 'max_messages',
      label: 'Số tin nhắn tối đa',
      helper: 'Áp dụng cho lịch sử trả về.',
      numeric: 'positive-integer',
      menuDescription: 'Giới hạn số lượt hội thoại gần nhất được lấy ra.',
    },
    {
      key: 'ttl_seconds',
      label: 'Thời gian lưu (giây)',
      helper: 'Thời gian tồn tại của dữ liệu trước khi hết hạn.',
      numeric: 'positive-integer',
    },
    {
      key: 'storage',
      label: 'Loại lưu trữ',
      helper: 'Nơi lưu trữ dữ liệu (Bộ nhớ trong, Redis, Database).',
      options: selectOptions(
        ['in_memory', 'Bộ nhớ trong'],
        ['redis', 'Redis'],
        ['database', 'Database'],
      ),
    },
    {
      key: 'namespace',
      label: 'Không gian tên',
      helper: 'Phân vùng bộ nhớ.',
      menuDescription: 'Phân vùng tách biệt dữ liệu giữa các luồng.',
    },
    {
      key: 'custom_variables',
      label: 'Biến bộ nhớ tùy chỉnh',
      helper: 'Lưu hoặc đọc thêm các biến trạng thái riêng.',
    },
  ],
};

memoryDefinition.resolveFields = (values) => {
  if (values.memory_type !== 'long_term') return memoryDefinition;
  return {
    coreFields: memoryDefinition.coreFields
      .flatMap((field) => {
        if (field.key === 'session_id') return [];
        return field.key === 'operation'
          ? [
              {
                ...field,
                options: longTermOperations,
                helper: 'Truy xuất ký ức liên quan đến câu truy vấn.',
              },
            ]
          : [field];
      })
      .concat(longTermCoreFields),
    optionalFields: longTermOptionalFields,
  };
};

memoryDefinition.updateValues = (values, key) => {
  if (key === 'memory_type')
    values.operation = values.memory_type === 'long_term' ? 'retrieve' : 'read';
};

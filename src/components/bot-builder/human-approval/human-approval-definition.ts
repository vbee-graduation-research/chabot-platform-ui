import { Users } from 'lucide-react';
import type { NodeDefinition } from '@/types/node-configuration';
import { selectOptions } from '@/utils/node-configuration';

export const humanApprovalDefinition: NodeDefinition = {
  title: 'Human Approval',
  label: 'Phê duyệt thủ công',
  icon: Users,
  coreFields: [
    {
      key: 'approval_title',
      label: 'Tiêu đề',
      helper: 'Tên yêu cầu hiển thị.',
      requiredError: 'Nhập tiêu đề yêu cầu.',
    },
    {
      key: 'approver_role',
      label: 'Người phê duyệt',
      helper: 'Vai trò được phép duyệt.',
      requiredError: 'Chọn người phê duyệt.',
      placeholder: 'Chọn vai trò',
      options: selectOptions(
        ['admin', 'Quản trị viên'],
        ['manager', 'Quản lý'],
        ['agent', 'Nhân viên'],
      ),
    },
    {
      key: 'message',
      label: 'Nội dung yêu cầu',
      helper: 'Nội dung và biến hiển thị cho người duyệt.',
      requiredError: 'Nhập nội dung yêu cầu.',
      multiline: true,
    },
  ],
  optionalFields: [
    {
      key: 'timeout_seconds',
      label: 'Thời gian chờ (giây)',
      helper: 'Số nguyên lớn hơn 0.',
      numeric: 'positive-integer',
      menuDescription: 'Giới hạn thời gian chờ phản hồi.',
    },
    {
      key: 'on_timeout',
      label: 'Khi hết thời gian',
      helper: 'Hành động xử lý nếu quá hạn chờ.',
      options: selectOptions(
        ['timeout', 'Chuyển nhánh hết hạn'],
        ['reject', 'Từ chối'],
        ['approve', 'Phê duyệt'],
      ),
      menuDescription: 'Hành động xử lý nếu quá hạn chờ.',
    },
    {
      key: 'attachments',
      label: 'Dữ liệu đính kèm',
      helper: 'Biến ngữ cảnh bổ sung hiển thị cho người duyệt.',
      menuDescription: 'Biến ngữ cảnh bổ sung hiển thị cho người duyệt.',
    },
    {
      key: 'require_rejection_reason',
      label: 'Yêu cầu lý do từ chối',
      helper: 'Yêu cầu người duyệt nhập lý do.',
      options: selectOptions(
        ['required', 'Bắt buộc'],
        ['optional', 'Không bắt buộc'],
      ),
      menuDescription: 'Bắt buộc nhập ghi chú khi từ chối.',
    },
  ],
};

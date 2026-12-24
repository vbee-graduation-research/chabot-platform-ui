import { Info } from 'lucide-react';

export default function DraftNotice() {
  return (
    <div className="flex items-start gap-cp-3 text-body-s text-cp-muted">
      <Info size={18} aria-hidden="true" className="shrink-0 text-cp-info" />
      <p>
        Thay đổi chỉ áp dụng cho bản nháp. Kiểm tra lại trước khi phát hành.
      </p>
    </div>
  );
}

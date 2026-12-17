# Design foundations

## Phạm vi increment

- Branch: `feat/design-foundations`
- Commit: `feat(ui): add design foundations`

Thiết lập nền tảng dùng chung từ Figma: 144 token có WEB code syntax,
hai mode Light/Dark, 9 text styles và font Inter local.

Nguồn thiết kế:
[Chatbot Platform / Foundations](https://www.figma.com/design/L9ADoCXD3MEm75pi9wmufe?node-id=4-558).
Đối chiếu ngày 17/12/2026.

## Tổ chức và sử dụng

- `src/styles/tokens.css`: palette → semantic → component aliases, giữ tên WEB của Figma.
- `src/styles/theme.css`: ánh xạ token sang Tailwind v4 bằng `@theme inline`.
- `src/app/globals.css`: import và base styles; đặt trong layer để utility có thể override.
- `src/app/layout.tsx`: Inter local, ngôn ngữ tiếng Việt.

Ví dụ:

```tsx
<section className="rounded-cp-md border border-cp-border bg-cp-surface p-cp-6 text-cp-text">
  <h2 className="text-heading-h2">Thông tin chatbot</h2>
  <p className="text-body-m text-cp-muted">Nội dung mô tả.</p>
</section>
```

`p-cp-6` là 24px. Các token spacing có các bước 1, 2, 3, 4, 5, 6, 8, 10, 12, 16.
Các utility typography là `text-display-l`, `text-heading-h1`,
`text-heading-h2`, `text-body-l`, `text-body-m`, `text-body-s`,
`text-label-l`, `text-label-m`, `text-meta-s`; mỗi utility gồm size,
line-height và weight.

Mặc định là Light. Đặt `data-theme="dark"` hoặc `data-theme="light"` trên
vùng chứa để thay đổi mode. Semantic và component aliases được khai báo lại
tại từng theme boundary để theme lồng nhau không dùng nhầm giá trị của cha.
Không chỉ đổi palette ở root: CSS custom property alias được tính ở nơi khai báo.

Chưa có lựa chọn theme/persistence của người dùng; đây là phạm vi của
`feat/theme-preference`.

## Quy tắc chuyển đổi Figma

- Xuất đúng 144 variable có WEB code syntax. Biến riêng `dangerAction` không có
  WEB mapping trùng ý nghĩa với `color/dangerAction` nên không xuất thêm.
- Giữ alias thay vì chép giá trị hex xuống từng component.
- Kích thước dùng px; font-weight không có đơn vị.
- Line-height Figma 160/140/115% chuyển thành 1.6/1.4/1.15.
- Motion giữ đơn vị giây 0.12s/0.18s; không tạo animation trong increment này.
- Giữ nguyên radius/pill 15984px theo Figma.
- Mono dùng Consolas với fallback Liberation Mono/monospace.
- Token component đã có để giữ chuỗi alias; Button/Dialog/... tương tác chưa được triển khai.

## Font

Inter Variable 4.1 (normal, weight 100–900) được lưu tại
`public/fonts/inter/InterVariable.woff2`, kèm `OFL.txt`.
Font có glyph tiếng Việt. Next.js đóng gói bằng `next/font/local`;
build và trình duyệt không tải font từ Google Fonts.

Nguồn:
[Inter 4.1 font](https://github.com/rsms/inter/blob/v4.1/docs/font-files/InterVariable.woff2),
[SIL Open Font License](https://github.com/rsms/inter/blob/v4.1/LICENSE.txt).

## Kiểm thử tự động

PowerShell có thể chặn `npm.ps1`; dùng `npm.cmd` trong trường hợp đó.

```powershell
npm.cmd ci
npm.cmd run format:check
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run test:design-system
npm.cmd run build
```

Bộ test dùng Node có 4 trường hợp kiểm tra token graph, theme boundary,
đơn vị và Tailwind typography mapping; không cần thêm unit test framework.

## Công việc sau increment

Chỉ bắt đầu khi người dùng đã push, tạo PR, merge và yêu cầu làm tiếp.
Các scope sau gồm theme preference, button primitives, form controls,
feedback, dialog và application shell. Không push, tạo PR hoặc merge tự động.

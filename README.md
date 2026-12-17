# Chatbot Platform UI

Next.js App Router với TypeScript, ESLint, Prettier, Husky và Commitlint.

## Cài đặt

Yêu cầu Node.js >= 22.22.1 và npm.

```bash
npm ci
npm run dev
```

Mở <http://localhost:3000>. Trang chính ở `src/app/page.tsx`.
Alias `@/*` trỏ đến `src/*`. TypeScript bật chế độ `strict`.

## Design system

Nền tảng Figma gồm 144 token Light/Dark, 9 text styles và Inter local.
Xem [hướng dẫn sử dụng và kiểm thử](docs/design-system.md).

## Bot Builder

Mở <http://localhost:3000/bot-builder> để xem khung trang xây dựng bot:
thanh công cụ, thư viện node và canvas trống theo bố cục Figma.
Trên màn hình nhỏ, thư viện nằm phía trên canvas và cuộn riêng.
Đây là layout tĩnh; tìm kiếm, kéo thả, zoom, chạy thử và lưu chưa được triển khai.
Các nút tương ứng đang disabled. Chưa có dữ liệu bot hoặc kết nối backend.

## Các lệnh

| Lệnh                   | Chức năng                               |
| ---------------------- | --------------------------------------- |
| `npm run dev`          | Chạy server phát triển                  |
| `npm run build`        | Build production                        |
| `npm start`            | Chạy bản production sau khi build       |
| `npm run lint`         | Kiểm tra ESLint                         |
| `npm run lint:fix`     | Tự sửa các lỗi ESLint có thể sửa        |
| `npm run typecheck`    | Sinh route types và kiểm tra TypeScript |
| `npm run format`       | Định dạng code với Prettier             |
| `npm run format:check` | Kiểm tra định dạng                      |

## Git hooks và commit message

`npm ci` / `npm install` tự kích hoạt Husky qua script `prepare`.

- `pre-commit`: lint-staged chạy ESLint và Prettier trên các file đã stage.
- `commit-msg`: Commitlint kiểm tra message theo Conventional Commits.

Ví dụ:

```bash
git add .
git commit -m "chore: setup nextjs with typescript and tooling"
git commit -m "feat(chat): add conversation list"
git commit -m "fix(chat): handle empty messages"
```

Các type phổ biến: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`,
`test`, `build`, `ci`, `chore`, `revert`.

## Commitlint trên GitHub Actions

Workflow `.github/workflows/commitlint.yml` kiểm tra toàn bộ commit trong pull request
khi mở PR, cập nhật commit, mở lại hoặc chỉnh sửa PR. Kết quả nằm trong tab **Checks**.
Commit không đúng Conventional Commits sẽ khiến job `commitlint` thất bại.

Để bắt buộc check trước khi merge, thêm `commitlint` vào danh sách required status
checks trong branch protection hoặc ruleset của nhánh đích, sau lần chạy đầu tiên.

Tài liệu: [Next.js](https://nextjs.org/docs/app/getting-started/installation),
[Husky](https://typicode.github.io/husky/get-started.html),
[Commitlint](https://commitlint.js.org/guides/local-setup.html),
[Prettier](https://prettier.io/docs/install).

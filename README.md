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

## Tổ chức mã nguồn

- `src/app/`: routing, metadata, page/layout và các file đặc biệt của Next.js.
- `src/components/`: giao diện, nhóm theo màn hình như `bot-builder/`, style bằng Tailwind.
- `src/components/bot-builder/llm/`: component riêng của LLM; canvas, panel và các ô nhập dùng chung ở thư mục `bot-builder/`.
- `src/hooks/`: các React hook, ví dụ `use-canvas-viewport.ts`.
- `src/utils/`: hàm xử lý thuần, ví dụ `canvas-viewport.ts`.
- `src/styles/`: tokens và theme dùng chung.
- `tests/`: kiểm thử tự động.

Next.js App Router dùng `app/page.tsx` và `app/layout.tsx`, không cần thêm
`pages/`, `routes/`, `App.tsx` hay `main.tsx` như ứng dụng React SPA.
Chỉ tạo `services/`, `context/`, `types/` khi có mã thực tế sử dụng.
Khi cần API phía server, dùng `src/app/api/<endpoint>/route.ts`.

Ưu tiên utility class Tailwind kết hợp design tokens, không tạo CSS Module cho component.
CSS nền tảng nằm trong `globals.css`, `tokens.css` và `theme.css`;
inline style chỉ dùng cho giá trị thay đổi lúc chạy như vị trí và mức zoom canvas.

## Design system

Nền tảng Figma gồm 144 token Light/Dark, 9 text styles và Inter local.
Xem [hướng dẫn sử dụng và kiểm thử](docs/design-system.md).

## Bot Builder

Mở <http://localhost:3000/bot-builder> để xem khung trang xây dựng bot:
thanh công cụ, thư viện node và canvas trống theo bố cục Figma.
Trên màn hình nhỏ, thư viện nằm phía trên canvas và cuộn riêng.

Canvas hỗ trợ kéo nền bằng chuột/một ngón tay và cuộn để di chuyển.
Giữ Ctrl/⌘ khi cuộn để zoom tại con trỏ; nút +/− zoom tại tâm canvas (25–200%).
Nút **Đặt lại** trả về vị trí ban đầu và mức zoom 100%.
Tab vào canvas để dùng phím mũi tên (giữ Shift để đi nhanh), +/− để zoom, 0 để đặt lại.
Kéo mục **LLM** hoặc **AI Agent** từ thư viện bằng chuột, thả vào canvas để tạo node tại vị trí thả.
Mục **Bắt đầu** cũng hỗ trợ kéo thả; node này chỉ có cổng ra để bắt đầu luồng.
Bấm node Bắt đầu để cấu hình đầu vào JSON (thêm/sửa/xóa, đánh dấu bắt buộc); `user.message` luôn bắt buộc và không thể sửa/xóa.
Tên trường không được rỗng, trùng nhau hoặc chứa khoảng trắng. Lịch sử mặc định 10 tin nhắn, có thể chọn 0/5/10/20/50.
Cấu hình cập nhật ngay trong bộ nhớ, giữ riêng theo node; chưa thực thi luồng và tải lại trang sẽ xóa.
Có thể thả nhiều lần; số bước tăng theo số node. Tọa độ thả tính theo pan/zoom hiện tại.
LLM mới hiển thị **Chưa cấu hình**. Node chỉ nằm trong bộ nhớ, tải lại trang sẽ xóa.
Kéo thẻ đã tạo để di chuyển riêng node; tọa độ di chuyển tính theo mức zoom.
Nối theo luồng chính của n8n: cổng vào tròn rỗng bên trái, cổng ra tròn đặc bên phải; đường cong có mũi tên và giữ hướng phải → trái khi di chuyển node.
Kéo từ cổng ra đến gần cổng vào (vùng bắt dính 60px trên màn hình) hoặc thả vào thân node đích để nối. Node hợp lệ được làm nổi bật; đường nối cập nhật theo pan/zoom.
Có thể dùng Tab rồi Enter/Space trên cổng ra và trên node đích/cổng vào để nối bằng bàn phím. Escape hoặc thả ra ngoài vùng nhận để hủy.
Không tạo kết nối trùng hoặc nối node vào chính nó. Kết nối chỉ lưu trong bộ nhớ, tải lại trang sẽ xóa.
Agent dùng chung cơ chế kéo và di chuyển với LLM; hình kéo là chính thẻ Agent.
Bấm node LLM hoặc Agent (hoặc Tab đến node rồi Enter/Space) để mở khung cấu hình bên phải.
Panel Agent dùng phần tên bước chung và trường **Hướng dẫn Agent** để mô tả vai trò, nhiệm vụ và nguyên tắc.
Agent còn có model, danh sách nhiều công cụ được phép và 4 tùy chọn nâng cao: số bước tối đa, bộ nhớ hội thoại, xử lý lỗi, yêu cầu phê duyệt.
Mặc định: GPT-4.1, Knowledge Retrieval và HTTP Request, 6 bước, không dùng bộ nhớ, dừng khi lỗi và phê duyệt thao tác ghi.
Các tùy chọn nâng cao chỉnh trực tiếp; số bước phải là số nguyên dương. Bỏ hết công cụ sẽ hiển thị nhắc chọn lại.
Hướng dẫn mặc định trống, lưu riêng theo node trong bộ nhớ; giữ nguyên khi đóng/mở panel, chuyển node hoặc kéo node.
Các trường riêng của Agent nằm trong `agent/agent-node-config.tsx`, ghép vào panel qua registry; chưa thực thi Agent.
Đóng bằng nút × hoặc Escape sẽ trả focus về node. Bấm ngoài panel để đóng;
bấm node khác để chuyển cấu hình. Kéo node không mở panel.
`CanvasNode` dùng chung tương tác chọn/kéo; `NodeConfigPanel` nhận nội dung qua `children`
để các loại node khác có thể dùng lại. `FlowNode` dùng `kind` và `NodeConfigMap` để xác định cấu hình;
`ConfigTextarea` dùng chung nhãn, mô tả và ô nhập nhiều dòng.
Prompt hệ thống cập nhật ngay trong bộ nhớ, giữ nguyên khi đóng/mở panel, đổi node hoặc kéo node.
Model có thể tìm kiếm và chọn riêng cho từng node; đổi model không làm mất prompt.
Prompt (User Message) là ô biểu thức có tiền tố `fx`, mặc định `{{ $json.userprompt }}`,
có thể sửa riêng cho từng node. Biểu thức hiện chỉ được lưu trong cấu hình, chưa thực thi.
Tên bước được sửa trong panel chung, cập nhật ngay trên canvas và giữ riêng cho từng node.
`LlmModelField` được ghép vào panel LLM, còn `ModelSelect` nhận danh sách qua props để dùng lại.
Danh sách trong `llm-models.ts` là dữ liệu mẫu theo Figma, chưa phản ánh quyền truy cập thật.
TODO: thay bằng API danh sách model được cấp quyền khi có backend.
Advanced options gồm Temperature (0–2), Top P (0–1), giới hạn phản hồi (số nguyên dương)
và định dạng Văn bản/JSON. Các trường luôn chỉnh sửa được và lưu riêng theo node.
Giá trị mặc định lần lượt là `0.3`, `1`, `1024` và `Văn bản`; không chỉnh sửa thì giữ nguyên.
Ô số đưa giá trị về khoảng cho phép khi rời ô; giới hạn phản hồi được làm tròn thành số nguyên.
Tải lại trang sẽ xóa node và cấu hình;
chưa có thao tác chạy LLM hay lưu cấu hình lên server.
Chạy thử và lưu toàn bộ luồng chưa được triển khai.
Chạy `npm run test:viewport` để kiểm tra phép đổi tọa độ và giới hạn zoom.
Thư viện hỗ trợ tìm kiếm và thêm ba loại node Human Approval, Memory và
Data Transform. Kéo node từ thư viện vào canvas, nhấn giữ card để di chuyển và
chọn card để mở cấu hình bước ở sidebar phải. Nút **Cài đặt nâng cao** mở các tham số tùy chọn ngay bên dưới.
Với ba node mới, kéo cổng đầu ra bên phải đến cổng đầu vào bên trái để tạo kết nối cùng kiểu dữ liệu;
nhấp đúp đường nối để xóa.

Kiểu cổng mock hiện dùng Object (tím) và Array (xanh lam). Human Approval trả về
Object, Memory trả về danh sách history/memories, Data Transform giữ kiểu cấu trúc
đầu vào (Object hoặc Array). Kết nối sai kiểu, trùng lặp hoặc tạo vòng lặp bị chặn.

Trong `/bot-builder`, thêm và chọn Human Approval, Memory hoặc Data Transform
để mở sidebar cấu hình. Các cấu hình được lưu trong phiên giao diện;
chưa kết nối backend.
Các node còn lại và chạy thử toàn bộ luồng sẽ được triển khai sau.
Chạy `npm run test:flow-graph` để kiểm tra kiểu dữ liệu và vòng lặp của kết nối.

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

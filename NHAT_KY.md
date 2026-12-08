# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng agent, ghi nhật ký).

- Họ tên: Lê Thanh Tùng
- Lớp: CNTT3
- Bản Claude Code (`claude --version`): không dùng Claude Code (theo cho phép của giảng viên để làm đủ bài); máy có sẵn `claude` 2.1.168 nhưng không đăng nhập.
- Chế độ đã dùng: tự viết / AI hỗ trợ, làm theo kiểu vibe rồi sửa sau khi test đỏ.
- Ngày làm: 08/12/2026

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | `add` chấp nhận tên chỉ toàn khoảng trắng | `node ../starter/kiem_thu/chay.js 0`: `# pass 7` `# fail 1`, not ok 7 - 0.7: `node todo.js add "   "` mã thoát 0, in "Đã thêm #2:" | Sửa: trim tên rồi kiểm rỗng (`args.join(' ').trim()`), chạy lại `chay.js 0` → `# pass 8` |
| 1 | `rename` nhận tên rỗng hoặc toàn khoảng trắng | `node ../starter/kiem_thu/chay.js 1`: `# pass 10` `# fail 2`, not ok 10/11 (1.2 và 1.3: `node todo.js rename 2 ""` / `rename 2 "   "` mã thoát 0) | Sửa: thêm `cleanTitle` (trim + chặn rỗng) dùng cho cả add và rename, chạy lại `chay.js 1` → `# pass 12` |
| 2 | `--due` nhận ngày không có thật (2026-02-30, 2026-13-01) | `node ../starter/kiem_thu/chay.js 2`: `# pass 18` `# fail 1`, not ok 16 - 2.4 (`node todo.js add "In tài liệu" --due 2026-02-30` mã thoát 0) | Sửa: thêm `isRealDate` kiểm bằng `Date.UTC`, chạy lại `chay.js 2` → `# pass 19` |
| 3 | `delete` xóa nhầm việc cuối khi id không tồn tại/thiếu/sai (`splice(-1)`) | `node ../starter/kiem_thu/chay.js 3`: `# pass 22` `# fail 3`, not ok 21/22/23 (3.2, 3.3, 3.4: `node todo.js delete 9` / `delete` / `delete 2` lần hai mã thoát 0 và xóa #3) | Sửa: thêm `parseId`/`findTask` kiểm id trước khi `splice`, chạy lại `chay.js 3` → `# pass 25` |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | `?? todo.js` | 7 / 8 | 8 / 8 | 0 (tự viết) | 0 |
| 1 | ` M todo.js` | 10 / 12 | 12 / 12 | 0 (tự viết) | 0 |
| 2 | ` M todo.js` | 18 / 19 | 19 / 19 | 0 (tự viết) | 0 |
| 3 | ` M todo.js` | 22 / 25 | 25 / 25 | 0 (tự viết) | 0 |

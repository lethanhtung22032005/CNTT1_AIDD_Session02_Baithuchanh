# Nhật ký giữ - sửa - loại bỏ: commit "Thêm lệnh delete và clear"

Mức AI: AI-0 (tự làm, không hỏi AI).

- Họ tên: Lê Thanh Tùng
- Lớp: CNTT3
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa: `# tests 28`, `# pass 28`, `# fail 0`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 5 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 (dòng `USAGE`) | Giữ | Thêm hai lệnh mới vào câu hướng dẫn, đúng phạm vi yêu cầu | `git show HEAD -- todo.js`: chỉ đổi chuỗi USAGE và thêm route; `node todo.js abc` in câu hướng dẫn có `delete` và `clear` |
| `todo.js` dòng 11-12 (route `delete`/`clear`) | Giữ | Nối đúng hai lệnh mới tới `tasks.removeTask`/`tasks.clearDone`, đúng yêu cầu | `git show HEAD -- todo.js`: thêm `delete: args => tasks.removeTask(args[0])` và `clear: () => tasks.clearDone()` |
| `src/tasks.js` dòng 55-60 (`removeTask`) | Sửa | Không kiểm id: `Number(idText)` + `splice(index,1)`; id sai/thiếu/không có thì `findIndex` trả -1 nên `splice(-1,1)` xóa nhầm việc cuối | `node ../chay_test.js` trước sửa: not ok 21/22/23 (3.2 `delete 9`, 3.3 `delete`, 3.4 `delete 2` lần hai đều mã thoát 0 và xóa #3); sau sửa `node todo.js delete 9` in "Không có việc #9." mã thoát 1 |
| `src/tasks.js` dòng 67 (`clearDone`) | Sửa | `fs.writeJsonSync` không tồn tại trong Node nên `clear` ném `TypeError` | `node ../chay_test.js` trước sửa: not ok 26/27/28 `TypeError: fs.writeJsonSync is not a function`; sau sửa `node todo.js clear` in "Đã xóa 1 việc đã xong" |
| `src/store.js` dòng 5 (`DATA_FILE`) | Sửa | Đổi sang `'todos.json'` tương đối theo CWD; chạy từ thư mục khác sẽ đọc/ghi sai tệp, phải nằm cạnh `todo.js` | `node ../chay_test.js` trước sửa: not ok 8 (0.8) "việc vừa thêm từ thư mục cha" không thấy; sau sửa 0.8 qua |
| `src/tasks.js` (`add`/`list`/`done`/`rename`), `src/check.js`, `src/format.js` | Giữ | Không bị đổi hoặc đổi đúng phạm vi, các test 0.x/1.x/2.x vẫn xanh | `git show HEAD --stat` và `node ../chay_test.js`: `# pass 28` `# fail 0` |

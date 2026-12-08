# Kết quả tự kiểm (chạy thật trên máy, 08/12/2026)

Node v24.11.1, Git 2.52.0 (Windows).

## 1. `node kiem_tra.mjs todo-vibe`

```text
Kiểm repo lab Session 02 - repo: D:\aidd-s02\todo-vibe
  Đạt       Thư mục là một repo git
  Đạt       Có ít nhất 5 commit (đang có 5)
  Đạt       Commit đầu tiên có trước lần giao việc đầu: chưa có tệp .js nào
  Đạt       Commit đầu tiên có HOP_DONG.md, NHAT_KY.md, .gitignore
  Đạt       Có commit "Lần 0", "Lần 1", "Lần 2", "Lần 3" theo đúng thứ tự, sau commit đầu
  Đạt       Commit "Lần 0" đã có todo.js ở thư mục gốc
  Đạt       `git status` sạch: mọi thay đổi đã commit
  Đạt       HOP_DONG.md ở commit cuối giống bản phát
  Đạt       todos.json (dữ liệu) không nằm trong commit
  Đạt       Không dùng gói npm ngoài (package.json không có dependencies, mã chỉ require mô-đun có sẵn của Node)
  Đạt       Test lần 0 ở commit cuối: 8/8 qua
  Đạt       Test lần 1 ở commit cuối: 4/4 qua
  Đạt       Test lần 2 ở commit cuối: 7/7 qua
  Đạt       Test lần 3 ở commit cuối: 6/6 qua
  Đạt       Có NHAT_KY.md ở commit cuối
  Đạt       Bảng nhật ký có ít nhất 4 dòng đã điền (đang có 4)
  Đạt       Mỗi lần giao việc 0, 1, 2, 3 có ít nhất một dòng nhật ký
  Đạt       Cột "Xử lý" của mọi dòng bắt đầu bằng Giữ, Sửa hoặc Quay lui
  Đạt       Cột "Bằng chứng" của mọi dòng có lệnh đã chạy (trong dấu backtick)
  Đạt       Mỗi lần giao việc có ít nhất một bằng chứng là lần chạy bộ test (chay.js)
  Đạt       Bảng số liệu điền đủ 4 lần (đang có 4)
Kết quả: 21/21 mục đạt.
```

## 2. Test app todo-vibe (`node ../starter/kiem_thu/chay.js 3`)

```text
# tests 25
# pass 25
# fail 0
```

## 3. `node kiem_tra.mjs phan-bien phan_bien_ma_ai/todo-ai`

```text
Kiểm bài phản biện mã AI - repo: D:\aidd-s02\phan_bien_ma_ai\todo-ai
  Đạt       Thư mục là một repo git
  Đạt       Ba commit đầu do tao_repo.js dựng còn nguyên
  Đạt       Có commit bản sửa sau commit của agent
  Đạt       `git status` sạch: mọi thay đổi đã commit
  Đạt       HOP_DONG.md giữ nguyên
  Đạt       Không dùng gói npm ngoài (package.json không có dependencies, mã chỉ require mô-đun có sẵn của Node)
  Đạt       Bộ test phản biện ở commit cuối: 28/28 qua
  Đạt       Có NHAT_KY.md trong commit cuối
  Đạt       Nhật ký có ít nhất 5 dòng đã điền (đang có 6)
  Đạt       Có ít nhất 2 dòng "Giữ"
  Đạt       Cột "Quyết định" của mọi dòng là Giữ, Sửa hoặc Loại bỏ
  Đạt       Cột "Bằng chứng" của mọi dòng có lệnh đã chạy (trong dấu backtick)
  Đạt       Đã ghi số test trước và sau khi sửa
Kết quả: 13/13 mục đạt.
```

## 4. Test bài phản biện trước và sau khi sửa (`node ../chay_test.js`)

```text
Trước khi sửa:  # tests 28   # pass 21   # fail 7
Sau khi sửa:    # tests 28   # pass 28   # fail 0
```

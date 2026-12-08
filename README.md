# AIDD Session 02 — Bài thực hành

- Họ tên: Lê Thanh Tùng
- Lớp: CNTT3
- Nội dung: app Todo dòng lệnh làm theo kiểu vibe coding (Chặng 1–5) và bài phản biện mã AI (Chặng 6).

## Cấu trúc repo

- `todo-vibe/` — app Todo hoàn chỉnh: `add`, `list`, `done`, `rename`, `add ... --due`, `delete`. Test cuối: **25/25**.
- `phan_bien_ma_ai/todo-ai/` — bản đã soát và sửa commit của agent (`delete` + `clear`). Test cuối: **28/28**.
- `starter/`, `kiem_tra.mjs`, `phan_bien_ma_ai/{chay_test.js,kiem_thu,tao_repo.js}` — bộ kit gốc để tự kiểm.
- `lich-su/todo-vibe.bundle`, `lich-su/todo-ai.bundle` — bundle giữ đầy đủ lịch sử commit.
- `KIEM_TRA.md` — dán kết quả chạy `kiem_tra.mjs`.

## Kết quả tự kiểm

- `node kiem_tra.mjs todo-vibe` → **21/21 mục đạt**.
- `node kiem_tra.mjs phan-bien phan_bien_ma_ai/todo-ai` → **13/13 mục đạt**.

## Lịch sử commit

Ở nhánh `main`, `todo-vibe/` và `phan_bien_ma_ai/todo-ai/` là bản sao tệp (không kèm `.git`).
Lịch sử commit đầy đủ nằm ở **nhánh `todo-vibe` và `todo-ai`** của repo này, và trong các file `lich-su/*.bundle`.

Tự kiểm lại từ đầu bằng bundle:

```bash
git clone lich-su/todo-vibe.bundle todo-vibe-kt
node kiem_tra.mjs todo-vibe-kt

git clone lich-su/todo-ai.bundle todo-ai-kt
node kiem_tra.mjs phan-bien todo-ai-kt
```

Hoặc lấy nhánh lịch sử:

```bash
git clone -b todo-vibe <URL_REPO> todo-vibe-kt
git clone -b todo-ai   <URL_REPO> todo-ai-kt
```

## Ghi chú

- Không dùng gói npm ngoài (chỉ mô-đun có sẵn của Node).
- `HOP_DONG.md` giữ nguyên bản phát.
- `todos.json` (dữ liệu) không nằm trong commit (đã có trong `.gitignore`).
- Chi tiết chỗ hỏng và cách xử lý: xem `todo-vibe/NHAT_KY.md` và `phan_bien_ma_ai/todo-ai/NHAT_KY.md`.

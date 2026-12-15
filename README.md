# KTCT Mác – Lênin · Ôn tập cuối kỳ

Ứng dụng ôn tập Chương II với bản đồ kiến thức, tìm kiếm, flashcard và quiz. Tiến độ học cùng giao diện sáng/tối được lưu ngay trên trình duyệt.

## Chạy trên máy

Đây là web tĩnh, có thể mở trực tiếp `index.html` hoặc chạy một web server đơn giản:

```bash
python3 -m http.server 8000
```

Sau đó mở <http://localhost:8000>.

## Cập nhật website

Mỗi lần có commit được push lên nhánh `main`, workflow `.github/workflows/pages.yml` sẽ tự động deploy phiên bản mới lên GitHub Pages.

```bash
git add .
git commit -m "Cập nhật nội dung ôn tập"
git push
```

Nội dung gốc từ sơ đồ Excalidraw trong `Chương II.md`.

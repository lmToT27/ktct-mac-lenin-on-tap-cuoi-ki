# Thư viện học tập · Ôn tập cuối kỳ

Ứng dụng có hai mục học tập:

- **Mindmap:** tự tìm file Excalidraw trong `excalidraw/`, chuyển thành SVG và cho phép zoom/kéo.
- **Tài liệu:** tự tìm và hiển thị file Markdown trong `markdown/` dưới dạng bài đọc.

## Cách cập nhật

Chỉ cần thêm hoặc sửa file trong đúng thư mục rồi commit và push:

```bash
git add .
git commit -m "Cập nhật mindmap"
git push
```

GitHub Actions sẽ quét lại hai thư mục và cập nhật website tự động.

## Chạy trên máy

Tạo danh sách file và chạy web server:

```bash
npm install
npm run generate
python3 -m http.server 8000
```

Mở <http://localhost:8000>.

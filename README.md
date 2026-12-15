# Mindmap · Ôn tập cuối kỳ

Ứng dụng tự tìm các file mindmap Excalidraw (`.md`) trong repo, chuyển chúng thành SVG và hiển thị trên web.

## Cách cập nhật

Chỉ cần thêm hoặc sửa file mindmap rồi commit và push:

```bash
git add .
git commit -m "Cập nhật mindmap"
git push
```

GitHub Actions sẽ quét lại toàn bộ thư mục, tạo danh sách mindmap và cập nhật website tự động.

## Chạy trên máy

Tạo danh sách file và chạy web server:

```bash
npm install
npm run generate
python3 -m http.server 8000
```

Mở <http://localhost:8000>.

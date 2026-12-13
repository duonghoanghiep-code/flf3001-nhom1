# FLF3001 2 · Nhóm 1

Trang tổng hợp sản phẩm học phần **Ứng dụng công nghệ trí tuệ nhân tạo trong dạy-học ngoại ngữ**: Bài tập Giữa kỳ (Module 5–9) và Dự án Cuối khóa.

Trang tĩnh, không cần build. Mọi nội dung nằm trong `assets/data.js`.

## Cập nhật nội dung

- **Video Module 9**: sửa `featured.video` (link nhúng YouTube `https://www.youtube-nocookie.com/embed/...`).
- **Báo cáo Dự án Cuối khóa**: đặt PDF vào `files/`, rồi điền `finalProject.report` (file, số trang, dung lượng). Nút "Đọc báo cáo" và "Tải PDF" sẽ tự hiện.
- Thêm hoặc thay PDF: đặt file vào `files/`, ảnh bìa (WebP) vào `thumbs/`, cập nhật số trang trong `data.js`.

Mỗi lần đẩy lên nhánh `main`, Vercel tự triển khai lại.

## Cấu trúc

- `index.html`, `assets/` (giao diện, font Lexend tự lưu trữ)
- `files/` các bài nộp dạng PDF
- `thumbs/` ảnh bìa
- `vendor/pdfjs/` trình xem PDF (PDF.js 4.10)

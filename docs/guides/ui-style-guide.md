# Hướng dẫn Giao diện & Phong cách (UI Style Guide)

Tài liệu này quy định các tiêu chuẩn về giao diện để đảm bảo website WingStars luôn nhất quán và chuyên nghiệp.

## 1. Hệ thống Màu sắc (Color System)
Dự án sử dụng bảng màu mặc định của **Tailwind CSS (Zinc palette)**:
- **Primary:** Black (`#000000`) / White (`#ffffff`) tùy theo mode.
- **Accent:** Blue (`#2563eb` - Blue 600).
- **Background:** Zinc 50 (Light) / Zinc 950 (Dark).
- **Borders:** Zinc 200 (Light) / Zinc 800 (Dark).

## 2. Typography
- **Headings:** Sử dụng font sans-serif với `font-bold` hoặc `font-black`. Tracking nên để `-tight` hoặc `-tighter` cho các tiêu đề lớn.
- **Body:** `text-zinc-600` (Light) / `text-zinc-400` (Dark) để tạo độ tương phản nhẹ nhàng, dễ đọc.

## 3. Thành phần Giao diện (Common Patterns)

### Page Headers
Mỗi trang mới nên bắt đầu với một Header chuẩn:
```tsx
<header className="mb-12">
  <h1 className="text-4xl font-extrabold tracking-tight mb-4">Tên Trang</h1>
  <p className="text-zinc-500 max-w-2xl text-lg">Mô tả ngắn về trang này.</p>
</header>
```

### Cards & Containers
- Sử dụng `rounded-2xl` cho bo góc.
- Border mỏng `border-zinc-200` (Light) / `border-zinc-800` (Dark).
- Hiệu ứng `backdrop-blur` cho các phần nổi như Navbar hoặc Modal.

## 4. Icons
Sử dụng thư viện **Lucide React**.
- Kích thước mặc định cho icon trong text: `size={20}` hoặc `size={18}`.
- Kích thước icon đơn lẻ: `size={24}` hoặc `size={22}`.

## 5. Responsive & Dark Mode
- Luôn sử dụng prefix `dark:` cho các thuộc tính màu sắc.
- Kiểm tra hiển thị trên Mobile (thường dùng `grid-cols-1`) trước khi lên Desktop (`md:grid-cols-2`, `lg:grid-cols-4`).

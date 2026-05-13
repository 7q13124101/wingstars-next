# Cấu trúc Thư mục & Kiến trúc

Dự án WingStars được xây dựng theo mô hình phân tách trách nhiệm (Separation of Concerns) để đảm bảo tính dễ bảo trì và mở rộng.

## Tổng quan cấu trúc

```text
/
├── app/            # Next.js App Router (Routing, Layouts, Pages)
├── components/     # UI Components (Presentational)
├── services/       # Logic gọi API và xử lý dữ liệu (Business Logic)
├── types/          # Định nghĩa các TypeScript Interfaces
├── constants/      # Các hằng số, cấu hình API Endpoints
├── public/         # Tài nguyên tĩnh (Images, Fonts,...)
└── docs/           # Tài liệu dự án
```

## Các lớp thành phần (Layers)

### 1. Types (`/types`)
Tất cả các định nghĩa kiểu dữ liệu (Interfaces) phải được đặt ở đây.
- `api.ts`: Cấu trúc response chuẩn từ server.
- `banner.ts`, `player.ts`,...: Kiểu dữ liệu cho từng đối tượng cụ thể.

### 2. Constants (`/constants`)
Lưu trữ các giá trị không thay đổi.
- `api.ts`: Lưu `API_BASE_URL` và danh mục `ENDPOINTS`. Tuyệt đối không hardcode URL trong component.

### 3. Services (`/services`)
Đây là nơi thực hiện các logic nghiệp vụ và gọi API.
- Sử dụng `fetch` hoặc các thư viện gọi API.
- Không thực hiện xử lý UI ở đây.
- Ví dụ: `bannerService.getBannersByPosition(code)`

### 4. Components (`/components`)
Chứa các thành phần giao diện dùng chung hoặc phức tạp.
- Nhận dữ liệu qua `props`.
- Hạn chế tối đa việc gọi API trực tiếp bên trong component (nên dùng Service).

### 5. App Router (`/app`)
- Chỉ chứa file `page.tsx`, `layout.tsx` và quản lý routing.
- Gọi các Service để lấy dữ liệu và truyền vào Component.

## Bản đồ Sitemap (Routes)

Dưới đây là danh sách các route chính đã được thiết lập:

| Route | File Path | Chức năng |
| :--- | :--- | :--- |
| `/` | `app/page.tsx` | Trang chủ (Banner, Features) |
| `/login` | `app/login/page.tsx` | Trang đăng nhập hệ thống |
| `/schedule` | `app/schedule/page.tsx` | Lịch hoạt động & Sự kiện |
| `/cheerleaders` | `app/cheerleaders/page.tsx` | Danh sách thành viên đội cổ vũ |
| `/about` | `app/about/page.tsx` | Giới thiệu về WingStars |
| `/tickets` | `app/tickets/page.tsx` | Trung tâm đặt vé |
| `/store` | `app/store/page.tsx` | Cửa hàng vật phẩm (Merchandise) |
| `/cart` | `app/cart/page.tsx` | Giỏ hàng người dùng |
| `/admin` | `app/admin/page.tsx` | Khu vực quản trị (Dashboard) |

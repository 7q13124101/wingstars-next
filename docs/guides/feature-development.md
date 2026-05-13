# Hướng dẫn Phát triển Tính năng mới

Để đảm bảo tính nhất quán, khi thêm một tính năng mới (ví dụ: Danh sách cầu thủ), hãy thực hiện theo các bước sau:

## Bước 1: Định nghĩa Types
Tạo file trong `/types` (ví dụ: `player.ts`) để mô tả dữ liệu từ API.
```typescript
export interface Player {
  id: number;
  name: string;
  position: string;
}
```

## Bước 2: Cập nhật Constants
Thêm endpoint mới vào `/constants/api.ts`.
```typescript
export const ENDPOINTS = {
  // ...
  PLAYERS: {
    LIST: "/public/players",
  },
};
```

## Bước 3: Tạo Service
Tạo file trong `/services` (ví dụ: `playerService.ts`) để xử lý việc gọi API.
```typescript
export const playerService = {
  getPlayers: async () => {
    // Logic fetch dữ liệu sử dụng ENDPOINTS.PLAYERS.LIST
  }
}
```

## Bước 4: Tạo UI Component
Tạo các component cần thiết trong `/components` để hiển thị dữ liệu nhận được từ Props.

## Bước 5: Tạo Page & Kết nối
Tạo trang trong `/app` (ví dụ: `app/players/page.tsx`), gọi Service và truyền dữ liệu vào Component.
```typescript
const players = await playerService.getPlayers();
return <PlayerList data={players} />;
```

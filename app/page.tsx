import MainBanner from "@/components/MainBanner";
import { bannerService } from "@/services/bannerService";

export default async function Home() {
  const bannerData = await bannerService.getBannersByPosition("HOME_TOP");

  return (
    <main className="flex flex-col w-full min-h-screen">
      {/* Banner lấy dữ liệu từ API qua Service */}
      <MainBanner data={bannerData} />
      
      <div className="max-w-7xl mx-auto px-6 py-16 w-full text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
          WingStars Next
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-12">
          Hệ thống quản lý idol và cổ động viên chuyên nghiệp. 
          Nơi hội tụ những tài năng tỏa sáng nhất.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
            <h3 className="text-xl font-bold mb-2">Đội hình</h3>
            <p className="text-zinc-500 dark:text-zinc-400">Xem danh sách các thành viên WingStars với thông tin chi tiết.</p>
          </div>
          <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
            <h3 className="text-xl font-bold mb-2">Lịch trình</h3>
            <p className="text-zinc-500 dark:text-zinc-400">Cập nhật các buổi biểu diễn và sự kiện sắp tới không thể bỏ lỡ.</p>
          </div>
          <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
            <h3 className="text-xl font-bold mb-2">Xếp hạng</h3>
            <p className="text-zinc-500 dark:text-zinc-400">Bình chọn và theo dõi thứ hạng của các idol bạn yêu thích.</p>
          </div>
        </div>
      </div>
    </main>
  );
}

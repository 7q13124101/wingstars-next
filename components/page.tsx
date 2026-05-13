import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Danh sách Cheerleaders | Wingstars",
  description: "Khám phá những gương mặt nổi bật nhất của đội cổ vũ Wingstars.",
};

export default function CheerleaderPage() {
  return (
    <section className="container mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-6">Đội ngũ Cheerleaders</h1>
      {/* List content gọi API từ Backend Spring Boot của bạn */}
      <div className="p-8 border rounded-lg bg-zinc-50 dark:bg-zinc-900 text-center">
        Đang tải dữ liệu...
      </div>
    </section>
  );
}

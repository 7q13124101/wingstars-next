import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="mb-4 brightness-0 invert">
            <Logo />
          </div>
          <p className="text-sm">
            Hệ thống quản lý và bình chọn đội cổ vũ chuyên nghiệp.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Liên kết nhanh</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/about" className="hover:text-white transition-colors">
                Về chúng tôi
              </a>
            </li>
            <li>
              <a href="/policy" className="hover:text-white transition-colors">
                Chính sách bảo mật
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Mạng xã hội</h4>
          <div className="flex space-x-4">
            {/* Thêm các Icon Facebook, Instagram tại đây */}
            <span className="text-sm">Đang cập nhật...</span>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800 mt-8 pt-8 text-center text-xs">
        © {new Date().getFullYear()} Wingstars Team. All rights reserved.
      </div>
    </footer>
  );
}

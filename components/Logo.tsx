import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <Image
        // src="/next.svg"
        src="/ws-logo.png"
        alt="WingStars Logo"
        width={90}
        height={20}
        className="dark:invert"
        priority // Thêm priority vì Logo thường nằm ở Above-the-fold (hiển thị ngay khi load)
      />
      {/* Bạn có thể thêm text tên brand ở đây nếu muốn */}
    </Link>
  );
}

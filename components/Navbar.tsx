import { ShoppingCart, User } from "lucide-react";
import Link from "next/link";
import Logo from "@/components/Logo";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Navbar() {
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Schedule", href: "/schedule" },
    { name: "Cheerleaders", href: "/cheerleaders" },
    { name: "About", href: "/about" },
    { name: "Terms", href: "/terms" },
    { name: "Tickets", href: "/tickets" },
    { name: "Store", href: "/store" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full h-20 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 shadow-sm">
      <div className="container mx-auto h-full flex items-center justify-between px-6">
        
        {/* LEFT: LOGO */}
        <div className="shrink-0">
          <Logo />
        </div>

        {/* RIGHT: NAVIGATION & ICONS */}
        <div className="flex items-center space-x-8">
          {/* Main Menu Links (Hidden on small screens) */}
          <ul className="hidden lg:flex space-x-6 text-sm font-medium text-zinc-700 dark:text-zinc-300">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link 
                  href={link.href} 
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Action Icons & Language Switcher */}
          <div className="flex items-center space-x-5 border-l pl-5 border-zinc-200 dark:border-zinc-800">
            <LanguageSwitcher />
            
            {/* Cart Icon */}
            <Link href="/cart" className="relative text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              <ShoppingCart size={22} />
              <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                0
              </span>
            </Link>

            {/* Profile/Account Icon */}
            <Link href="/login" className="text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              <User size={22} />
            </Link>
          </div>
        </div>

      </div>
    </nav>
  );
}

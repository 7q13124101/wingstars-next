import { ShoppingBag } from "lucide-react";

export default function CartPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center p-6 text-center">
      <div className="h-24 w-24 bg-zinc-200 dark:bg-zinc-900 rounded-full flex items-center justify-center mb-6">
        <ShoppingBag className="h-10 w-10 text-zinc-400" />
      </div>
      <h1 className="text-3xl font-bold mb-2">Your cart is empty</h1>
      <p className="text-zinc-500 mb-8 max-w-sm">Looks like you haven't added anything to your cart yet. Head over to our store to find your favorite WingStars merch.</p>
      <a href="/store" className="bg-black text-white dark:bg-white dark:text-black px-10 py-3 rounded-full font-bold transition-transform active:scale-95 hover:opacity-90">
        Start Shopping
      </a>
    </div>
  );
}

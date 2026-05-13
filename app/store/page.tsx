export default function StorePage() {
  const products = [
    { name: "WingStars Lightstick", price: "$35.00", category: "Official Merch", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400&h=400&fit=crop" },
    { name: "Oversized Team Hoodie", price: "$65.00", category: "Apparel", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=400&h=400&fit=crop" },
    { name: "Season Greetings Kit", price: "$45.00", category: "Collectibles", image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=400&h=400&fit=crop" },
    { name: "Photo Card Set v.1", price: "$15.00", category: "Collectibles", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&h=400&fit=crop" },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="container mx-auto py-20 px-6">
        <header className="mb-12 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight mb-4">Official Store</h1>
            <p className="text-zinc-500 max-w-2xl text-lg">Wear your passion. Support WingStars with official merchandise.</p>
          </div>
          <button className="hidden md:block px-6 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg font-medium text-sm hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors">
            View All Products
          </button>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, i) => (
            <div key={i} className="group">
              <div className="relative aspect-square mb-4 overflow-hidden rounded-2xl bg-zinc-200">
                <img src={product.image} alt={product.name} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                <button className="absolute bottom-4 left-4 right-4 py-2 bg-white/90 backdrop-blur text-black text-xs font-bold rounded-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                  Add to Cart
                </button>
              </div>
              <p className="text-xs text-blue-600 font-bold mb-1 uppercase tracking-wider">{product.category}</p>
              <h3 className="text-lg font-bold">{product.name}</h3>
              <p className="text-zinc-500 font-medium">{product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

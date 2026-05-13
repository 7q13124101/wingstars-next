export default function TicketsPage() {
  const tiers = [
    { name: "Standard", price: "$49", features: ["Event entry", "Digital poster", "Standard seating"] },
    { name: "VIP", price: "$149", features: ["Front row seating", "Meet & Greet", "Exclusive merch bundle", "Priority entry"] },
    { name: "Digital", price: "$19", features: ["Live stream access", "VOD access for 7 days", "Digital badges"] },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="container mx-auto py-20 px-6">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight mb-4">Ticket Center</h1>
          <p className="text-zinc-500 max-w-2xl mx-auto text-lg">Experience the magic live. Choose your tier and be part of the WingStars journey.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, i) => (
            <div key={i} className={`p-8 rounded-3xl border flex flex-col ${i === 1 ? 'border-blue-600 bg-blue-600 text-white shadow-xl scale-105' : 'border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/50'}`}>
              <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
              <div className="text-4xl font-black mb-6">{tier.price}</div>
              <ul className="space-y-4 flex-1 mb-8">
                {tier.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm">
                    <div className={`h-1.5 w-1.5 rounded-full ${i === 1 ? 'bg-white' : 'bg-blue-600'}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${i === 1 ? 'bg-white text-blue-600 hover:bg-zinc-100' : 'bg-black text-white dark:bg-white dark:text-black hover:opacity-80'}`}>
                Purchase Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

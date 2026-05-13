export default function SchedulePage() {
  const events = [
    { date: "May 20, 2026", time: "19:00", title: "Opening Ceremony", location: "Stadium A" },
    { date: "May 22, 2026", time: "18:30", title: "WingStars Live Performance", location: "Central Hall" },
    { date: "May 25, 2026", time: "20:00", title: "Fan Meeting", location: "Grand Plaza" },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="container mx-auto py-20 px-6">
        <header className="mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight mb-4">Event Schedule</h1>
          <p className="text-zinc-500 max-w-2xl text-lg">Don't miss a single moment. Stay updated with all WingStars performances and fan events.</p>
        </header>

        <div className="grid gap-6">
          {events.map((event, i) => (
            <div key={i} className="flex flex-col md:flex-row items-start md:items-center justify-between p-6 rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/50 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-6 mb-4 md:mb-0">
                <div className="bg-blue-600 text-white p-4 rounded-xl text-center min-w-[80px]">
                  <span className="block text-xs uppercase font-bold opacity-80">May</span>
                  <span className="block text-2xl font-black">{event.date.split(' ')[1].replace(',', '')}</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">{event.title}</h3>
                  <p className="text-zinc-500">{event.location} • {event.time}</p>
                </div>
              </div>
              <button className="px-6 py-2 bg-zinc-900 text-white dark:bg-white dark:text-black rounded-full font-medium text-sm hover:opacity-80 transition-opacity">
                Reminder
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

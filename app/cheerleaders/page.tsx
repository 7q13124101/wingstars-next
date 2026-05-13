export default function CheerleadersPage() {
  const members = [
    { name: "Sora", role: "Captain", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&h=200&fit=crop" },
    { name: "Hana", role: "Lead Dancer", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&fit=crop" },
    { name: "Yuki", role: "Vocalist", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&h=200&fit=crop" },
    { name: "Mina", role: "Visual", image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&h=200&fit=crop" },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="container mx-auto py-20 px-6">
        <header className="mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight mb-4">The Team</h1>
          <p className="text-zinc-500 max-w-2xl text-lg">Meet the talented members of WingStars who bring energy and passion to every performance.</p>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {members.map((member, i) => (
            <div key={i} className="group text-center">
              <div className="relative aspect-square mb-4 overflow-hidden rounded-2xl bg-zinc-200">
                <img src={member.image} alt={member.name} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500" />
              </div>
              <h3 className="text-xl font-bold">{member.name}</h3>
              <p className="text-zinc-500 text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <div className="container mx-auto py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-black tracking-tighter mb-12">WINGSTARS.</h1>
          
          <div className="space-y-12 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            <section>
              <h2 className="text-2xl font-bold text-black dark:text-white mb-4">Our Mission</h2>
              <p>
                WingStars was founded with a single vision: to bridge the gap between world-class performance and fan engagement. 
                We believe that every routine, every jump, and every cheer is a chance to inspire and unite.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black dark:text-white mb-4">The Journey</h2>
              <p>
                From humble beginnings in a local training hall to performing on international stages, our journey has been 
                defined by grit, passion, and the unwavering support of our fans. Today, WingStars is more than a team—it's a 
                symbol of excellence in the entertainment sports world.
              </p>
            </section>

            <div className="grid grid-cols-2 gap-8 py-8 border-y border-zinc-100 dark:border-zinc-900">
              <div>
                <div className="text-4xl font-black text-black dark:text-white">2024</div>
                <div className="text-sm uppercase font-bold tracking-widest opacity-50">Established</div>
              </div>
              <div>
                <div className="text-4xl font-black text-black dark:text-white">50k+</div>
                <div className="text-sm uppercase font-bold tracking-widest opacity-50">Global Fans</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

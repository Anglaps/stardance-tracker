export default function Home() {
  return (
    <div className="grid place-items-center min-h-screen px-6">
      <main className="text-center max-w-2xl space-y-6">
        <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
          Stardance Hack Club
        </p>
        <h1 className="text-5xl sm:text-6xl font-semibold tracking-tight">
          Satellite Tracker
        </h1>
        <p className="text-zinc-400 text-lg">
          Heavens-above-style real-time orbit visualization, pass predictions,
          and a 3D globe. Currently bootstrapping.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4 text-xs text-zinc-500">
          <span className="rounded-full border border-zinc-800 px-3 py-1">
            Phase 0 / 7
          </span>
          <span className="rounded-full border border-zinc-800 px-3 py-1">
            Next.js 14 + TypeScript + Tailwind
          </span>
          <span className="rounded-full border border-zinc-800 px-3 py-1">
            CelesTrak + satellite.js
          </span>
        </div>
      </main>
    </div>
  );
}

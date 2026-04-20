export function QueueSkeleton() {
  return (
    <section className="overflow-hidden rounded-[2rem] border border-white/60 bg-white/80 p-4 shadow-soft backdrop-blur-xl sm:p-5">
      <div className="hidden md:block">
        <div className="mb-4 grid grid-cols-[1.45fr_0.7fr_0.7fr_0.9fr_0.75fr_0.7fr] gap-3 px-4 pb-3 text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">
          <span>Issue</span>
          <span>Status</span>
          <span>Priority</span>
          <span>Owner</span>
          <span>Score</span>
          <span>Date</span>
        </div>
        <div className="space-y-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="grid animate-pulse grid-cols-[1.45fr_0.7fr_0.7fr_0.9fr_0.75fr_0.7fr] gap-3 rounded-3xl border border-sand-100 bg-sand-50/80 px-4 py-4">
              <div className="space-y-3">
                <div className="h-4 w-4/5 rounded-full bg-sand-200" />
                <div className="h-3 w-full rounded-full bg-sand-200/70" />
                <div className="h-3 w-2/3 rounded-full bg-sand-200/70" />
              </div>
              <div className="h-8 w-20 rounded-full bg-sand-200" />
              <div className="h-8 w-24 rounded-full bg-sand-200" />
              <div className="h-8 w-28 rounded-full bg-sand-200" />
              <div className="h-8 w-16 rounded-full bg-sand-200" />
              <div className="h-8 w-24 rounded-full bg-sand-200" />
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3 md:hidden">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="animate-pulse rounded-3xl border border-sand-100 bg-sand-50/80 p-4">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="flex-1 space-y-2">
                <div className="h-4 w-4/5 rounded-full bg-sand-200" />
                <div className="h-3 w-full rounded-full bg-sand-200/70" />
              </div>
              <div className="h-7 w-14 rounded-full bg-sand-200" />
            </div>
            <div className="flex flex-wrap gap-2">
              <div className="h-7 w-20 rounded-full bg-sand-200" />
              <div className="h-7 w-16 rounded-full bg-sand-200" />
              <div className="h-7 w-24 rounded-full bg-sand-200" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

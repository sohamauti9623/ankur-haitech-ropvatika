import { popularTimes } from "@/lib/site";

export default function PopularTimes() {
  const peak = Math.max(...popularTimes.map((p) => p.v));
  return (
    <div className="rounded-3xl border border-forest/8 bg-ivory p-6 shadow-soft">
      <div className="flex items-baseline justify-between">
        <h3 className="font-display text-lg font-semibold text-forest">
          Popular times
        </h3>
        <span className="text-xs font-medium text-bark">Thursdays</span>
      </div>
      <div className="mt-5 flex h-28 items-end gap-1.5">
        {popularTimes.map((p) => {
          const isPeak = p.v === peak;
          return (
            <div key={p.h} className="flex flex-1 flex-col items-center gap-1.5">
              <div className="flex w-full flex-1 items-end">
                <div
                  className={`w-full rounded-t-md transition-all ${
                    isPeak ? "bg-gold" : "bg-emerald/70"
                  }`}
                  style={{ height: `${(p.v / 100) * 100}%` }}
                  title={`${p.h}: ${p.v}% busy`}
                />
              </div>
              <span className="text-[9px] text-bark">{p.h}</span>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-forest/60">
        Usually busiest around midday and early evening.
      </p>
    </div>
  );
}

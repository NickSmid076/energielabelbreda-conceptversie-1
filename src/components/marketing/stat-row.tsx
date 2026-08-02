import type { Stat } from "@/types/content";

export function StatRow({ stats }: { stats: Stat[] }) {
  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex flex-col items-center border border-border bg-surface px-4 py-3 text-center sm:items-start sm:text-left"
        >
          <dt className="order-2 mt-0.5 text-xs text-muted-foreground">{stat.label}</dt>
          <dd className="order-1 font-heading text-2xl font-bold text-foreground">
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

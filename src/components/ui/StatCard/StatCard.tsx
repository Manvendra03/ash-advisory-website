import { Counter } from "@/components/ui/Counter";
import type { Stat } from "@/types";

export function StatCard({ stat }: { stat: Stat }) {
  return (
    <div className="h-full rounded-card border border-line bg-bg-soft px-5 py-8 text-center">
      <p className="text-stat font-semibold text-primary">
        <Counter value={stat.value} />
        {stat.suffix && ` ${stat.suffix}`}
      </p>
      <p className="mt-1 text-ui font-medium text-heading">{stat.label}</p>
    </div>
  );
}

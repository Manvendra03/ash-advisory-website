import { FadeIn } from "@/components/ui/FadeIn";
import { StatCard } from "@/components/ui/StatCard";
import { STATS } from "@/constants/stats";

export function StatsGrid() {
  return (
    <div className="mt-5.5 grid gap-5.5 md:grid-cols-3">
      {STATS.map((stat, index) => (
        <FadeIn key={stat.label} delay={index % 3}>
          <StatCard stat={stat} />
        </FadeIn>
      ))}
    </div>
  );
}

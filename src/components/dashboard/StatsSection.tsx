import { stats } from "@/data/mockData";
import StatCard from "./StatCard";

export default function StatsSection() {
  return (
    <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {stats.map((stat) => (
        <StatCard key={stat.id} stat={stat} />
      ))}
    </section>
  );
}
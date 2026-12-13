import {
  BookOpen,
  CircleCheck,
  Clock,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

import type { Stat } from "@/types";

interface StatCardProps {
  stat: Stat;
}

const statIcons: Record<string, LucideIcon> = {
  "book-open": BookOpen,
  "circle-check": CircleCheck,
  clock: Clock,
};

export default function StatCard({ stat }: StatCardProps) {
  const Icon = statIcons[stat.icon] ?? TrendingUp;

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">
          {stat.title}
        </p>

        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
          <Icon size={20} />
        </div>
      </div>

      <h3 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
        {stat.value}
      </h3>

      <p className="mt-2 flex items-center gap-1 text-xs text-slate-500">
        <TrendingUp size={14} className="text-emerald-600" />
        {stat.description}
      </p>
    </article>
  );
}
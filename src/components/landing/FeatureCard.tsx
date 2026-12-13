import {
  BookOpen,
  ChartNoAxesCombined,
  Clock,
  type LucideIcon,
} from "lucide-react";

import type { Feature } from "@/types";

const featureIcons: Record<string, LucideIcon> = {
  "book-open": BookOpen,
  "chart-no-axes-combined": ChartNoAxesCombined,
  clock: Clock,
};

interface FeatureCardProps {
  feature: Feature;
}

export default function FeatureCard({ feature }: FeatureCardProps) {
  const Icon = featureIcons[feature.icon] ?? BookOpen;

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
        <Icon size={24} />
      </div>

      <h3 className="mb-2 text-lg font-semibold text-slate-900">
        {feature.title}
      </h3>

      <p className="text-sm leading-6 text-slate-600">
        {feature.description}
      </p>
    </article>
  );
}
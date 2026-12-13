import { features } from "@/data/mockData";
import FeatureCard from "./FeatureCard";

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-emerald-700">
            Why Openclass
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            Everything you need to stay on track
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Simple tools to help you organize your courses, monitor your
            progress, and build consistent learning habits.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>

      </div>
    </section>
  );
}
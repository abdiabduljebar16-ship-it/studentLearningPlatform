import { activities } from "@/data/mockData";
import ActivityItem from "./ActivityItem";
import { Clock } from "lucide-react";

export default function ActivitySection() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="mb-2 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Activity
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Your latest learning activities
          </p>
        </div>

        <Clock size={20} className="text-slate-400" />
      </div>

      <div className="divide-y divide-slate-100">
        {activities.map((activity) => (
          <ActivityItem key={activity.id} activity={activity} />
        ))}
      </div>
    </section>
  );
}
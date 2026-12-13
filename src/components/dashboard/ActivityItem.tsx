import { CheckCircle2, PlayCircle } from "lucide-react";
import type { Activity } from "@/types";

interface ActivityItemProps {
  activity: Activity;
}

export default function ActivityItem({ activity }: ActivityItemProps) {
  const isCompleted = activity.type === "completed";

  return (
    <div className="flex items-start gap-4 py-4">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
          isCompleted
            ? "bg-emerald-50 text-emerald-700"
            : "bg-blue-50 text-blue-700"
        }`}
      >
        {isCompleted ? (
          <CheckCircle2 size={20} />
        ) : (
          <PlayCircle size={20} />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold text-slate-900">
          {activity.title}
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          {activity.course}
        </p>

        <p className="mt-2 text-xs text-slate-400">
          {activity.date}
        </p>
      </div>
    </div>
  );
}
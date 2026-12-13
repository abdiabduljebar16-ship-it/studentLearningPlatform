import { CalendarDays, Clock, User } from "lucide-react";
import type { Lesson } from "@/types";

interface LessonCardProps {
  lesson: Lesson;
}

export default function LessonCard({ lesson }: LessonCardProps) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-xs font-medium text-emerald-700">
            {lesson.course}
          </span>

          <h3 className="mt-2 font-semibold text-slate-900">
            {lesson.title}
          </h3>
        </div>

        <div className="rounded-lg bg-emerald-50 p-2 text-emerald-700">
          <CalendarDays size={20} />
        </div>
      </div>

      <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
        <p className="flex items-center gap-2 text-sm text-slate-500">
          <User size={16} />
          {lesson.instructor}
        </p>

        <div className="flex items-center gap-4 text-sm text-slate-500">
          <span className="flex items-center gap-2">
            <CalendarDays size={16} />
            {lesson.date}
          </span>

          <span className="flex items-center gap-2">
            <Clock size={16} />
            {lesson.time}
          </span>
        </div>
      </div>
    </article>
  );
}
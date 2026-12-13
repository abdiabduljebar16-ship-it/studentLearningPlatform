import { Clock, BookOpen, ArrowRight } from "lucide-react";
import type { Course } from "@/types";

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white">

      {/* Course image area */}
      <div className="flex h-40 items-center justify-center bg-slate-100">
        <BookOpen size={48} className="text-slate-400" />
      </div>

      {/* Course information */}
      <div className="p-5">
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
          {course.category}
        </span>

        <h3 className="mt-4 text-lg font-semibold text-slate-900">
          {course.title}
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          By {course.instructor}
        </p>

        <div className="mt-5 flex items-center gap-5 text-sm text-slate-500">
          <span className="flex items-center gap-2">
            <Clock size={16} />
            {course.duration}
          </span>

          <span className="flex items-center gap-2">
            <BookOpen size={16} />
            {course.lessons} lessons
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <span className="text-sm font-medium text-slate-700">
            {course.progress}% completed
          </span>

          <ArrowRight size={18} className="text-emerald-700" />
        </div>
      </div>
    </article>
  );
}
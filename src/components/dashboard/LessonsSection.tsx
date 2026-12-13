import { upcomingLessons } from "@/data/mockData";
import LessonCard from "./LessonCard";

export default function LessonsSection() {
  return (
    <section>
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-slate-900">
          Upcoming Lessons
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Stay prepared for your next learning sessions.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {upcomingLessons.map((lesson) => (
          <LessonCard key={lesson.id} lesson={lesson} />
        ))}
      </div>
    </section>
  );
}
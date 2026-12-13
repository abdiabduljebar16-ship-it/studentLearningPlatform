import { courses } from "@/data/mockData";
import CourseCard from "@/components/landing/CourseCard";

export default function MyCoursesSection() {
  return (
    <section id="my-courses">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-slate-900">
          My Courses
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Continue learning and keep track of your course progress.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
}
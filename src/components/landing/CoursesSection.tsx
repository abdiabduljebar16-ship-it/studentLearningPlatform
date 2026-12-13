import { ArrowRight } from "lucide-react";
import { courses } from "@/data/mockData";
import CourseCard from "./CourseCard";

export default function CoursesSection() {
  return (
    <section id="courses" className="bg-[#F5F4EF] px-6 py-20">
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-emerald-700">
              Explore courses
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Popular courses
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-slate-600">
              Explore practical courses designed to help you develop useful
              knowledge and skills.
            </p>
          </div>

          <a
            href="#all-courses"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
          >
            View all courses
            <ArrowRight size={18} />
          </a>
        </div>

        {/* Course cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

      </div>
    </section>
  );
}
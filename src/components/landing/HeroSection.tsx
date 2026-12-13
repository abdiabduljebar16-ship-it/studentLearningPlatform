
import { ArrowRight, BookOpen, Clock, GraduationCap } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="bg-[#F5F4EF] px-6 py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">

        {/* Left: Hero Content */}
        <div>
          <div className="mb-6 flex items-center gap-2 text-sm font-medium text-[#527A65]">
            <GraduationCap size={18} />
            <span>A better way to organize learning</span>
          </div>

          <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-6xl">
            Make progress on what matters.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-slate-600">
            Keep your courses, lessons, and learning progress
            organized in one place. Focus on understanding,
            one lesson at a time.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#courses"
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
            >
              Explore courses
              <ArrowRight size={17} />
            </a>

            <a
              href="#features"
              className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Learn more
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 border-t border-slate-200 pt-6">

            <div className="flex items-center gap-3">
              <BookOpen className="text-[#527A65]" size={21} />
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Organized courses
                </p>
                <p className="text-xs text-slate-500">
                  Structured lessons
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Clock className="text-[#527A65]" size={21} />
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Progress tracking
                </p>
                <p className="text-xs text-slate-500">
                  Follow your learning
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Right: Learning Preview */}
        <div className="relative">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Learning overview
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Your courses at a glance
                </p>
              </div>

              <div className="rounded-lg bg-[#EEF3EF] p-3 text-[#527A65]">
                <GraduationCap size={22} />
              </div>
            </div>

            <div className="mt-6 space-y-6">

              <div>
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-slate-800">
                    React Fundamentals
                  </span>
                  <span className="text-slate-500">75%</span>
                </div>

                <div className="mt-3 h-2 rounded-full bg-slate-100">
                  <div className="h-2 w-3/4 rounded-full bg-[#527A65]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-slate-800">
                    UI/UX Design
                  </span>
                  <span className="text-slate-500">45%</span>
                </div>

                <div className="mt-3 h-2 rounded-full bg-slate-100">
                  <div className="h-2 w-[45%] rounded-full bg-[#527A65]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-slate-800">
                    TypeScript
                  </span>
                  <span className="text-slate-500">60%</span>
                </div>

                <div className="mt-3 h-2 rounded-full bg-slate-100">
                  <div className="h-2 w-[60%] rounded-full bg-[#527A65]" />
                </div>
              </div>

            </div>

            <div className="mt-8 rounded-xl bg-[#F5F4EF] p-4">
              <p className="text-xs font-medium text-slate-500">
                NEXT LESSON
              </p>
              <p className="mt-2 font-semibold text-slate-900">
                Understanding React Components
              </p>
              <p className="mt-1 text-xs text-slate-500">
                React Fundamentals · 25 minutes
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

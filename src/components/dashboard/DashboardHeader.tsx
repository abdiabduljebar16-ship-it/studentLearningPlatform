import { Bell, Search, ChevronDown } from "lucide-react";
import { student } from "@/data/mockData";

export default function DashboardHeader() {
  return (
    <header className="flex flex-col justify-between gap-5 border-b border-slate-200 bg-white px-8 py-6 sm:flex-row sm:items-center">

      {/* Welcome message */}
      <div>
        <p className="text-sm text-slate-500">
          Welcome back,
        </p>

        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
          Good to see you, {student.name}!
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Here's an overview of your learning activity.
        </p>
      </div>

      {/* Header actions */}
      <div className="flex items-center gap-4">

        {/* Search */}
        <button
          type="button"
          aria-label="Search"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
        >
          <Search size={19} />
        </button>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
        >
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-emerald-600" />
        </button>

        {/* Student profile */}
        <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-800">
            {student.avatar}
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-900">
              {student.name}
            </p>
            <p className="text-xs text-slate-500">
              Student
            </p>
          </div>

          <ChevronDown size={16} className="text-slate-500" />
        </div>

      </div>
    </header>
  );
}
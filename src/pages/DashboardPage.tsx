import Sidebar from "@/components/dashboard/Sidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatsSection from "@/components/dashboard/StatsSection";
import ActivitySection from "@/components/dashboard/ActivitySection";
import LessonsSection from "@/components/dashboard/LessonsSection";
import MyCoursesSection from "@/components/dashboard/MyCoursesSection";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#F5F4EF] lg:flex">

      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <main className="min-w-0 flex-1">

        {/* Header */}
        <DashboardHeader />

        <div className="space-y-8 p-6 lg:p-8" id="overview">

          {/* Welcome heading */}
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Learning Overview
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Keep track of your learning progress and upcoming activities.
            </p>
          </div>

          {/* Statistics */}
          <StatsSection />
          {/* courses */}
          <MyCoursesSection />

          {/* Recent activities */}
          <ActivitySection />

          {/* Upcoming lessons */}
          <LessonsSection />

        </div>
      </main>
    </div>
  );
}
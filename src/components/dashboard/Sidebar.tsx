import {
  LayoutDashboard,
  BookOpen,
  FolderOpen,
  Settings,
  GraduationCap,
} from "lucide-react";

const navigationItems = [
  {
    label: "Overview",
    icon: LayoutDashboard,
    href: "#overview",
    active: true,
  },
  {
    label: "My Courses",
    icon: BookOpen,
    href: "#my-courses",
    active: false,
  },
  {
    label: "Resources",
    icon: FolderOpen,
    href: "#resources",
    active: false,
  },
  {
    label: "Settings",
    icon: Settings,
    href: "#settings",
    active: false,
  },
];

export default function Sidebar() {
  return (
    <aside className="flex w-full flex-col border-b border-slate-200 bg-white px-4 py-4 lg:min-h-screen lg:w-64 lg:border-b-0 lg:border-r lg:px-5 lg:py-6">

      {/* Logo */}
      <a href="/" className="mb-10 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white">
          <GraduationCap size={23} />
        </div>

        <span className="text-xl font-bold tracking-tight text-slate-900">
          Openclass
        </span>
      </a>

      {/* Navigation */}
      <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
        Workspace
      </p>

      <nav className="flex flex-wrap gap-2 lg:flex-1 lg:flex-col lg:space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <a
              key={item.label}
              href={item.href}
              className={`flex flex-1 items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors lg:flex-none $ {
                item.active
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Icon size={19} />
              {item.label}
            </a>
          );
        })}
      </nav>

      {/* Bottom information */}
      <div className="border-t border-slate-200 pt-5">
        <p className="text-xs leading-5 text-slate-400">
          Keep learning. Keep progressing.
        </p>
        <p className="mt-1 text-xs font-semibold text-slate-700">
          Openclass Student Portal
        </p>
      </div>

    </aside>
  );
}
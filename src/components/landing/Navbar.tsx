
import { GraduationCap, Menu } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Courses", href: "#courses" },
  { label: "Features", href: "#features" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  return (
    <header className="w-full border-b border-slate-200 bg-white">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white">
            <GraduationCap size={24} />
          </div>

          <span className="text-xl font-bold tracking-tight text-slate-900">
            Openclass
          </span>
        </a>

        {/* Navigation Links */}
        <div className="flex flex-wrap items-center gap-3 md:gap-8">
  {navLinks.map((link) => (
    <a
      key={link.label}
      href={link.href}
      className="text-xs font-medium text-slate-600 transition-colors hover:text-slate-900 sm:text-sm"
    >
      {link.label}
    </a>
  ))}
</div>

        {/* Action Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#login"
            className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            Log in
          </a>

          <a
            href="/dashboard"
            className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
          >
            Get Started
          </a>
        </div>

        {/* Mobile Menu Icon */}
        <button
          type="button"
          aria-label="Open navigation menu"
          className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
        >
          <Menu size={24} />
        </button>

      </nav>
    </header>
  );
}

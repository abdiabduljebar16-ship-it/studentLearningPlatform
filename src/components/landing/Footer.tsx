import { GraduationCap } from "lucide-react";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Courses", href: "#courses" },
  { label: "Features", href: "#features" },
  { label: "About", href: "#about" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-7xl">

        <div className="flex flex-col justify-between gap-8 md:flex-row">

          <div className="max-w-sm">
            <div className="mb-4 flex items-center gap-2">
              <GraduationCap size={28} />
              <span className="text-xl font-bold">Openclass</span>
            </div>

            <p className="text-sm leading-6 text-slate-400">
              A simple learning platform to organize courses, track progress,
              and support consistent learning.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold">Quick Links</h3>

            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="mt-10 border-t border-slate-800 pt-6">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Openclass. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
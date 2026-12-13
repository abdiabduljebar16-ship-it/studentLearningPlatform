import { Quote } from "lucide-react";
import type { Testimonial } from "@/types";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({
  testimonial,
}: TestimonialCardProps) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6">
      <Quote size={28} className="mb-5 text-emerald-700" />

      <p className="leading-7 text-slate-600">
        "{testimonial.message}"
      </p>

      <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
          {testimonial.avatar}
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            {testimonial.name}
          </h3>

          <p className="text-xs text-slate-500">
            {testimonial.role}
          </p>
        </div>
      </div>
    </article>
  );
}
import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";

export interface EditorialSection {
  id?: string;
  heading: string;
  body: string;
  bullets?: string[];
}

export function EditorialPage({
  eyebrow,
  title,
  summary,
  sections,
  ctaHref = "/services",
  ctaLabel = "Explore services",
}: {
  eyebrow: string;
  title: string;
  summary: string;
  sections: EditorialSection[];
  ctaHref?: string;
  ctaLabel?: string;
}) {
  return (
    <div className="min-h-screen bg-[#faf8f4] text-zinc-900">
      <div className="border-b border-[#e6e2da] bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to home
          </Link>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
            {eyebrow}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl tracking-tight text-zinc-950">
            {title}
          </h1>
          <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-zinc-600">
            {summary}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        {sections.map((section) => (
          <section
            key={section.heading}
            id={section.id}
            className="scroll-mt-24 rounded-2xl border border-[#e6e2da] bg-white p-6 sm:p-7 space-y-3"
          >
            <h2 className="text-lg sm:text-xl font-semibold text-zinc-950">
              {section.heading}
            </h2>
            <p className="text-sm leading-relaxed text-zinc-600">{section.body}</p>
            {section.bullets && section.bullets.length > 0 && (
              <ul className="space-y-2 pt-2">
                {section.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm text-zinc-700"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
          <Link
            href={ctaHref}
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 hover:bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors"
          >
            {ctaLabel} <ArrowRight className="w-4 h-4" />
          </Link>
          <span className="text-xs text-zinc-500">
            Helpline: 1800-123-4567 · Daily, 7 AM – 10 PM
          </span>
        </div>
      </div>
    </div>
  );
}

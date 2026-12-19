import { useState } from "react";
import { ArrowUpRight, Mail, Plus } from "lucide-react";
import { faqs } from "../data/plans";
import { Eyebrow } from "./ui";
import { cn } from "../utils/cn";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-28 border-t border-white/[0.06] bg-[#0a0b0e] py-20 md:py-28">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <div className="lg:sticky lg:top-32">
            <Eyebrow>Straight answers</Eyebrow>
            <h2 className="mt-5 text-balance text-[40px] font-extrabold leading-[0.98] tracking-[-0.055em] text-cream sm:text-[48px]">
              Before you
              <br />
              <span className="font-serif font-normal italic tracking-[-0.02em] text-lime">get too excited.</span>
            </h2>
            <p className="mt-5 max-w-[360px] text-pretty text-[12.5px] leading-relaxed text-muted">
              What exists, what is planned, what Free includes, and exactly what joining the
              waitlist does.
            </p>
            <div className="mt-8 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-lime/10 text-lime"><Mail className="h-4 w-4" strokeWidth={1.9} /></span>
                <div><p className="text-[11.5px] font-bold text-cream">A question we missed?</p><p className="text-[9.5px] text-muted">Ask the team directly.</p></div>
              </div>
              <a href="mailto:kovaent.ai@gmail.com" className="group mt-4 flex items-center justify-between rounded-xl border border-white/[0.08] bg-ink/50 px-3.5 py-2.5 text-[10.5px] font-semibold text-cream/85 transition-colors hover:border-lime/25 hover:text-lime">
kovaent.ai@gmail.com
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.09]">
          {faqs.map((faq, index) => {
            const isOpen = open === index;
            return (
              <div key={faq.q} className="border-b border-white/[0.09]">
                <button onClick={() => setOpen(isOpen ? null : index)} className="group flex w-full items-start justify-between gap-6 py-5 text-left" aria-expanded={isOpen} aria-controls={`faq-answer-${index}`}>
                  <span className={cn("text-[13.5px] font-semibold leading-snug transition-colors md:text-[14.5px]", isOpen ? "text-cream" : "text-cream/80 group-hover:text-cream")}>{faq.q}</span>
                  <span className={cn("mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-300", isOpen ? "rotate-45 border-lime bg-lime text-ink" : "border-white/12 bg-white/[0.03] text-muted group-hover:border-white/25 group-hover:text-cream")}>
                    <Plus className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                </button>
                <div id={`faq-answer-${index}`} className={cn("grid transition-all duration-300 ease-out", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                  <div className="overflow-hidden"><p className="max-w-[620px] pb-5 pr-10 text-[12px] leading-[1.8] text-muted">{faq.a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

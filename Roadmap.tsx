import { ArrowRight, CheckCircle2, CircleDashed, FlaskConical, Radio } from "lucide-react";
import { LAUNCH_DATE } from "../data/plans";
import { Eyebrow } from "./ui";

const phases = [
  {
    period: "Right now",
    title: "Foundation",
    status: "Current stage",
    icon: Radio,
    active: true,
    copy: "Basic chat, simple file handling, and the first project structure. There is no public product yet.",
  },
  {
    period: "Next",
    title: "Small private tests",
    status: "Planned",
    icon: FlaskConical,
    active: false,
    copy: "A few invited testers try simple tasks and tell us what breaks.",
  },
  {
    period: "Before launch",
    title: "Invite-only beta",
    status: "Planned",
    icon: CircleDashed,
    active: false,
    copy: "Open access slowly, improve reliability, and confirm the final plan details.",
  },
  {
    period: LAUNCH_DATE,
    title: "Public launch",
    status: "Our target",
    icon: CheckCircle2,
    active: false,
    copy: "Open Free and paid plans together. If the foundation needs more time, we will say so.",
  },
];

export default function Roadmap({ onJoinWaitlist }: { onJoinWaitlist: () => void }) {
  return (
    <section id="launch" className="relative scroll-mt-28 overflow-hidden border-t border-white/[0.06] py-20 md:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/[0.025] blur-[120px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div>
            <Eyebrow>Foundation stage · {LAUNCH_DATE}</Eyebrow>
            <h2 className="mt-5 text-balance text-[40px] font-extrabold leading-[0.98] tracking-[-0.055em] text-cream sm:text-[48px]">
              Still at the
              <br />
              <span className="font-serif font-normal italic tracking-[-0.02em] text-lime">foundation.</span>
            </h2>
            <p className="mt-5 max-w-[380px] text-pretty text-[13px] leading-[1.8] text-muted">
              Kovaent is very small and early. We are building the basics first, with a planned
              public launch on <span className="font-semibold text-cream/85">{LAUNCH_DATE}</span>.
            </p>

            <div className="mt-7 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-lime/25 bg-lime/10 text-[13px] font-extrabold text-lime">A</span>
                <div>
                  <p className="text-[12px] font-bold text-cream">Ali</p>
                  <p className="mt-0.5 text-[8.5px] font-semibold uppercase tracking-[0.12em] text-muted">Founder &amp; Owner of Kovaent</p>
                </div>
              </div>
              <p className="mt-4 text-[11px] leading-[1.75] text-muted">
                “We&apos;re a very small project and still laying the foundation. It will be rough
                at first. I&apos;d rather be honest about that than make Kovaent sound bigger or
                smarter than it is.”
              </p>
            </div>

            <button onClick={onJoinWaitlist} className="group mt-6 inline-flex items-center gap-2 text-[11px] font-bold text-cream transition-colors hover:text-lime">
              Get occasional build updates
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          <div className="relative">
            <div className="absolute bottom-5 left-[19px] top-5 w-px bg-gradient-to-b from-lime/50 via-white/10 to-transparent sm:left-[23px]" aria-hidden="true" />
            <div className="space-y-3">
              {phases.map((phase, index) => (
                <article key={phase.title} className={`relative flex gap-4 rounded-2xl border p-4 pl-[52px] transition-colors sm:gap-5 sm:p-5 sm:pl-[68px] ${phase.active ? "border-lime/20 bg-lime/[0.04]" : "border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.03]"}`}>
                  <span className={`absolute left-[8px] top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border sm:left-[12px] ${phase.active ? "border-lime/35 bg-[#13201c] text-lime shadow-[0_0_20px_-5px_rgba(86,255,211,0.5)]" : "border-white/10 bg-[#111216] text-muted/50"}`}>
                    <phase.icon className="h-3 w-3" strokeWidth={2} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className={`text-[8.5px] font-bold uppercase tracking-[0.14em] ${phase.active ? "text-lime" : "text-muted/60"}`}>{phase.period}</span>
                      <span className="h-2.5 w-px bg-white/10" />
                      <h3 className="text-[13px] font-bold text-cream">{phase.title}</h3>
                    </div>
                    <p className="mt-2 text-[10.5px] leading-relaxed text-muted sm:text-[11.5px]">{phase.copy}</p>
                  </div>
                  <span className={`hidden shrink-0 self-start rounded-full px-2 py-1 text-[7.5px] font-bold uppercase tracking-[0.1em] sm:block ${phase.active ? "bg-lime/10 text-lime" : "bg-white/[0.035] text-muted/55"}`}>
                    {index === 0 ? "We are here" : phase.status}
                  </span>
                </article>
              ))}
            </div>
            <p className="mt-4 pl-[52px] text-[8.5px] leading-relaxed text-muted/45 sm:pl-[68px]">
              {LAUNCH_DATE} is the planned launch date. We will be upfront if anything changes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

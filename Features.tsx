import { ArrowRight, ArrowUpRight, Brain, Clock3, Network, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Eyebrow } from "./ui";

const agentRows = [
  { label: "Extractor", task: "Finds key points", progress: "Focused", color: "bg-lime" },
  { label: "Drafter", task: "Writes a short summary", progress: "Focused", color: "bg-[#88aaff]" },
  { label: "Checker", task: "Checks required fields", progress: "Approval", color: "bg-[#c0a8ff]" },
];

const memoryChips = ["Your working style", "Active project", "Source material", "Decisions made", "Next useful step"];

export default function Features({ onChooseMax }: { onChooseMax: () => void }) {
  return (
    <section id="features" className="relative scroll-mt-28 border-t border-white/[0.06] bg-[#0a0b0e] py-20 md:py-28">
      <div className="pointer-events-none absolute right-0 top-0 h-[420px] w-[420px] rounded-full bg-lime/[0.03] blur-[120px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[650px]">
            <Eyebrow>One calm workspace</Eyebrow>
            <h2 className="mt-5 text-balance text-[40px] font-extrabold leading-[0.98] tracking-[-0.055em] text-cream sm:text-[48px] md:text-[56px]">
              Less tool juggling.
              <br />
              <span className="font-serif font-normal italic tracking-[-0.02em] text-lime">More actual progress.</span>
            </h2>
          </div>
          <p className="max-w-[360px] text-pretty text-[12.5px] leading-relaxed text-muted md:text-[13.5px]">
            The interface stays simple. Underneath, Kovaent coordinates context, focused agents, and tools
            around the outcome you asked for.
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          <article className="group relative overflow-hidden rounded-[26px] border border-white/[0.09] bg-[#101115] p-6 transition-colors duration-300 hover:border-white/[0.16] lg:col-span-7 md:p-7">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-lime/[0.045] opacity-80 blur-3xl" aria-hidden="true" />
            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-lime/15 bg-lime/[0.06] text-lime"><Network className="h-[18px] w-[18px]" strokeWidth={1.8} /></span>
                  <h3 className="mt-4 text-[24px] font-extrabold tracking-[-0.04em] text-cream md:text-[28px]">One brief. A small, focused swarm.</h3>
                  <p className="mt-2 max-w-[440px] text-[12.5px] leading-relaxed text-muted">Focused helpers handle narrow steps and pass context along. You approve the result instead of trusting a fully autonomous system.</p>
                </div>
                <span className="hidden shrink-0 rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-[8px] font-bold uppercase tracking-[0.12em] text-muted sm:block">Planned architecture</span>
              </div>
              <div className="mt-6 rounded-2xl border border-white/[0.07] bg-[#0c0e12] p-3.5">
                <div className="mb-3 flex items-center justify-between px-1">
                  <span className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.12em] text-muted"><span className="h-1.5 w-1.5 rounded-full bg-lime" />Example: meeting notes</span>
                  <span className="text-[8px] text-muted/50">Shared context</span>
                </div>
                <div className="space-y-2">
                  {agentRows.map((agent, index) => (
                    <div key={agent.label} className="flex items-center gap-3">
                      <span className="flex w-[86px] shrink-0 items-center gap-2"><span className={`h-1.5 w-1.5 rounded-full ${agent.color}`} /><span className="text-[9.5px] font-semibold text-cream/85">{agent.label}</span></span>
                      <span className="h-px flex-1 bg-gradient-to-r from-white/[0.08] to-white/[0.03]" />
                      <span className="w-[130px] shrink-0 truncate text-[9px] text-muted">{agent.task}</span>
                      <span className={`w-[42px] shrink-0 text-right text-[8px] font-bold ${index === 0 ? "text-lime" : "text-muted/60"}`}>{agent.progress}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {["Understand", "Delegate", "Create", "Verify"].map((step, index) => (
                  <span key={step} className="flex items-center gap-2"><span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[9px] font-semibold text-cream/65">{step}</span>{index < 3 && <span className="text-[9px] text-muted/35">→</span>}</span>
                ))}
              </div>
            </div>
          </article>

          <article className="group relative overflow-hidden rounded-[26px] border border-[#b9a7ff]/20 bg-[radial-gradient(120%_100%_at_50%_0%,rgba(185,167,255,0.09),transparent_55%),linear-gradient(180deg,#13121a_0%,#101115_60%)] p-6 transition-colors duration-300 hover:border-[#b9a7ff]/30 lg:col-span-5 md:p-7">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#b9a7ff]/20 bg-[#b9a7ff]/10 text-[#b9a7ff]"><Zap className="h-[18px] w-[18px]" strokeWidth={1.8} /></span>
              <span className="rounded-full border border-[#b9a7ff]/20 bg-[#b9a7ff]/10 px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-[0.12em] text-[#b9a7ff]">Max exclusive</span>
            </div>
            <h3 className="mt-4 text-[24px] font-extrabold tracking-[-0.04em] text-cream md:text-[28px]">New model builds, two weeks early.</h3>
            <p className="mt-2 text-[12.5px] leading-relaxed text-muted">After launch, Ultra Max members get a 14-day head start on improved small-model builds, with release notes, evaluation results, and practical prompt guides.</p>
            <div className="mt-6 rounded-2xl border border-white/[0.07] bg-[#0c0e12]/80 p-4">
              <div className="flex items-center justify-between text-[8px] font-bold uppercase tracking-[0.1em] text-muted/70"><span>Release rollout</span><span>After launch</span></div>
              <div className="relative mt-4">
                <div className="absolute left-[5px] right-[5px] top-[5px] h-px bg-white/10" />
                <div className="absolute left-[5px] top-[5px] h-px w-[18%] bg-lime" />
                <div className="relative flex justify-between">
                  {[{ label: "Max", day: "Day 1", color: "bg-lime border-lime", active: true }, { label: "Ultra", day: "Day 14", color: "bg-[#b9a7ff] border-[#b9a7ff]", active: false }, { label: "Everyone", day: "Day 28", color: "bg-[#17181d] border-white/25", active: false }].map((item) => (
                    <div key={item.label} className="flex flex-col items-center gap-2">
                      <span className={`h-[11px] w-[11px] rounded-full border-2 ${item.color} ${item.active ? "shadow-[0_0_14px_rgba(86,255,211,0.5)]" : ""}`} />
                      <div className="text-center"><p className={`text-[9px] font-bold ${item.active ? "text-cream" : "text-muted"}`}>{item.label}</p><p className="text-[7.5px] text-muted/60">{item.day}</p></div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 border-t border-white/[0.06] pt-3"><Clock3 className="h-3 w-3 text-[#b9a7ff]" /><p className="text-[8.5px] text-muted">Early notes + prompt guides included</p></div>
            </div>
            <button onClick={onChooseMax} className="group/link mt-5 inline-flex items-center gap-1.5 text-[10.5px] font-bold text-cream transition-colors hover:text-lime">Reserve Max interest<ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" /></button>
          </article>

          <article className="group relative overflow-hidden rounded-[26px] border border-white/[0.09] bg-[#101115] p-6 transition-colors duration-300 hover:border-white/[0.16] lg:col-span-5 md:p-7">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.035] text-cream"><Brain className="h-[18px] w-[18px]" strokeWidth={1.8} /></span>
            <h3 className="mt-4 text-[24px] font-extrabold tracking-[-0.04em] text-cream md:text-[28px]">Context that stays put.</h3>
            <p className="mt-2 text-[12.5px] leading-relaxed text-muted">Projects, sources, preferences, and decisions stay available across your chats and agents. Smart context brings the right details into every run.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {memoryChips.map((chip, index) => <span key={chip} className={`rounded-full border px-2.5 py-1.5 text-[9px] font-medium ${index === 1 ? "border-lime/25 bg-lime/[0.06] text-lime" : "border-white/[0.08] bg-white/[0.03] text-cream/65"}`}>{chip}</span>)}
            </div>
            <div className="mt-5 flex items-start gap-2 text-[9px] leading-relaxed text-muted/70"><ShieldCheck className="mt-0.5 h-3 w-3 shrink-0 text-lime" strokeWidth={2} />Privacy controls and export tools are part of the launch plan. We will publish full data terms before signup.</div>
          </article>

          <article className="group relative overflow-hidden rounded-[26px] border border-white/[0.09] bg-[#101115] p-6 transition-colors duration-300 hover:border-white/[0.16] lg:col-span-7 md:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-lime/15 bg-lime/[0.06] text-lime"><Sparkles className="h-[18px] w-[18px]" strokeWidth={1.8} /></span>
                <h3 className="mt-4 text-[24px] font-extrabold tracking-[-0.04em] text-cream md:text-[28px]">A free tier with a real job.</h3>
                <p className="mt-2 max-w-[420px] text-[12.5px] leading-relaxed text-muted">Free is where you can actually work — 500 credits every month, one focused agent, smart prompt enhancement, and fast chats at just 0.2 credits. Waitlist members get another 2,000 at launch.</p>
              </div>
              <span className="hidden rounded-full border border-lime/15 bg-lime/[0.05] px-3 py-1.5 text-[8px] font-bold uppercase tracking-[0.12em] text-lime sm:block">Free forever</span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[{ plan: "Free", multiplier: "$0", credits: "500", width: "w-[12.5%]", active: true }, { plan: "Plus", multiplier: "2×", credits: "2,000", width: "w-[25%]", active: false }, { plan: "Ultra", multiplier: "4×", credits: "4,000", width: "w-[50%]", active: false }, { plan: "Max", multiplier: "8×", credits: "8,000", width: "w-full", active: false }].map((tier) => (
                <div key={tier.plan} className={`rounded-xl border p-3 ${tier.active ? "border-lime/25 bg-lime/[0.05]" : "border-white/[0.07] bg-white/[0.02]"}`}>
                  <div className="flex items-center justify-between"><span className="text-[9.5px] font-bold text-cream">{tier.plan}</span><span className={`text-[12px] font-extrabold ${tier.active ? "text-lime" : "text-muted"}`}>{tier.multiplier}</span></div>
                  <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/[0.07]"><div className={`h-full ${tier.width} rounded-full ${tier.active ? "bg-lime" : "bg-cream/25"}`} /></div>
                  <p className="mt-2 text-[8px] text-muted">{tier.credits} credits / mo</p>
                </div>
              ))}
            </div>
            <a href="#pricing" className="group/link mt-5 inline-flex items-center gap-1.5 text-[10.5px] font-bold text-cream transition-colors hover:text-lime">Find your plan<ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" /></a>
          </article>
        </div>
      </div>
    </section>
  );
}

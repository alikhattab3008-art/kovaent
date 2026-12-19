import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, FileSearch, Gauge, ListChecks, MessageSquareText, Sparkles, Workflow, Zap } from "lucide-react";
import { creditRates, plans, WAITLIST_BONUS, type PlanId } from "../data/plans";
import { Eyebrow } from "./ui";
import { cn } from "../utils/cn";

type UsageKey = keyof typeof creditRates;

const controls: {
  key: UsageKey;
  label: string;
  unit: string;
  rate: string;
  max: number;
  step: number;
  icon: typeof MessageSquareText;
  gate?: "plus" | "ultra";
}[] = [
  { key: "fast", label: "Fast chats", unit: "chats", rate: "0.2 credits each", max: 2500, step: 50, icon: MessageSquareText },
  { key: "grounded", label: "Source-grounded answers", unit: "answers", rate: "1 credit each", max: 500, step: 10, icon: FileSearch, gate: "plus" },
  { key: "verified", label: "Verified answers", unit: "answers", rate: "3 credits each", max: 100, step: 5, icon: ListChecks, gate: "ultra" },
  { key: "swarm", label: "Focused agent runs", unit: "runs", rate: "from 5 credits each", max: 50, step: 1, icon: Workflow },
];

export default function CreditEconomy({ onJoinWaitlist }: { onJoinWaitlist: () => void }) {
  const [planId, setPlanId] = useState<PlanId>("free");
  const [includeBonus, setIncludeBonus] = useState(true);
  const [usage, setUsage] = useState<Record<UsageKey, number>>({ fast: 1000, grounded: 0, verified: 0, swarm: 8 });
  const plan = plans.find((item) => item.id === planId) ?? plans[0];
  const total = useMemo(() => Object.entries(usage).reduce((sum, [key, amount]) => sum + creditRates[key as UsageKey] * amount, 0), [usage]);
  const available = plan.credits + (includeBonus ? WAITLIST_BONUS : 0);
  const remaining = available - total;
  const usedPercent = Math.min(100, (total / available) * 100);
  const fits = remaining >= 0;

  const isLocked = (gate?: "plus" | "ultra") => (gate === "plus" && planId === "free") || (gate === "ultra" && (planId === "free" || planId === "plus"));

  return (
    <section id="credits" className="relative scroll-mt-28 overflow-hidden border-t border-white/[0.06] bg-[#0a0c0e] py-20 md:py-28">
      <motion.div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-lime/[0.045] blur-[130px]" animate={{ scale: [1, 1.15, 1], opacity: [0.45, 0.8, 0.45] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} aria-hidden="true" />
      <div className="relative mx-auto max-w-[1240px] px-5 md:px-8">
        <motion.div className="relative mb-12 overflow-hidden rounded-[26px] border border-lime/25 bg-[linear-gradient(110deg,rgba(86,255,211,0.12),rgba(86,255,211,0.025)_48%,rgba(136,170,255,0.07))] p-6 md:p-8" initial={{ opacity: 0, y: 40, rotateX: -8 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}>
          <motion.div className="absolute -right-16 -top-28 h-72 w-72 rounded-full border border-lime/15" animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} aria-hidden="true"><span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-lime shadow-[0_0_16px_rgba(86,255,211,0.8)]" /></motion.div>
          <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <motion.span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-lime text-ink shadow-[0_0_35px_-8px_rgba(86,255,211,0.75)]" animate={{ rotate: [0, -5, 5, 0], scale: [1, 1.05, 1] }} transition={{ duration: 4, repeat: Infinity }}><Zap className="h-5 w-5 fill-ink" /></motion.span>
              <div><p className="text-[9px] font-bold uppercase tracking-[0.18em] text-lime">Waitlist launch drop</p><h3 className="mt-1 text-[25px] font-extrabold tracking-[-0.045em] text-cream sm:text-[30px]">Join early. Get 2,000 credits free.</h3><p className="mt-2 max-w-[590px] text-[11.5px] leading-relaxed text-muted sm:text-[12.5px]">Every waitlist member gets a one-time 2,000-credit bonus at account creation. Free members start with <span className="font-semibold text-cream">2,500 credits</span> — no card, on any plan.</p></div>
            </div>
            <button onClick={onJoinWaitlist} className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-lime px-5 text-[11.5px] font-bold text-ink transition-all hover:bg-lime-soft">Claim the bonus<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></button>
          </div>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          <div>
            <Eyebrow>Credits without the anxiety</Eyebrow>
            <h2 className="mt-5 text-balance text-[40px] font-extrabold leading-[0.98] tracking-[-0.055em] text-cream sm:text-[48px] md:text-[54px]">500 credits.<br /><span className="font-serif font-normal italic tracking-[-0.02em] text-lime">Thousands of chats.</span></h2>
            <p className="mt-5 max-w-[420px] text-pretty text-[13px] leading-[1.8] text-muted">A fast chat costs just <span className="font-semibold text-cream">0.2 credits</span>. Small models are efficient, and your plan should feel that way — up to 2,500 focused chats each month on Free.</p>
            <div className="mt-7 grid grid-cols-2 gap-2.5">
              {[{ value: "0.2", label: "Fast chat" }, { value: "1", label: "Grounded answer" }, { value: "3", label: "Verified answer" }, { value: "5+", label: "Agent run" }].map((rate, index) => (
                <motion.div key={rate.label} className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}><p className="text-[18px] font-extrabold tracking-[-0.04em] text-cream">{rate.value}<span className="ml-1 text-[8px] font-medium text-muted">credits</span></p><p className="mt-1 text-[9px] text-muted">{rate.label}</p></motion.div>
              ))}
            </div>
            <p className="mt-4 flex items-start gap-2 text-[9px] leading-relaxed text-muted/60"><Check className="mt-0.5 h-3 w-3 shrink-0 text-lime" />See the estimated cost before every run. Retrieval, tools, and verification passes are itemized before credits are used.</p>
          </div>

          <motion.div className="overflow-hidden rounded-[26px] border border-white/[0.1] bg-[#101216] shadow-[0_35px_100px_-40px_rgba(0,0,0,0.9)]" initial={{ opacity: 0, y: 50, rotateY: -5 }} whileInView={{ opacity: 1, y: 0, rotateY: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
            <div className="flex flex-col gap-4 border-b border-white/[0.07] p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5"><span className="flex h-8 w-8 items-center justify-center rounded-xl bg-lime/10 text-lime"><Gauge className="h-4 w-4" /></span><div><h3 className="text-[12px] font-bold text-cream">Credit calculator</h3><p className="text-[8.5px] text-muted">Build a realistic month</p></div></div>
              <div className="flex rounded-full border border-white/[0.08] bg-white/[0.025] p-1">{plans.map((item) => <button key={item.id} onClick={() => { setPlanId(item.id); setUsage((current) => ({ ...current, grounded: item.id === "free" ? 0 : current.grounded, verified: item.id === "free" || item.id === "plus" ? 0 : current.verified })); }} className={cn("h-7 rounded-full px-2.5 text-[8.5px] font-bold transition-all", planId === item.id ? "bg-lime text-ink" : "text-muted hover:text-cream")} aria-pressed={planId === item.id}>{item.id === "max" ? "Max" : item.name}</button>)}</div>
            </div>
            <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4 rounded-xl border border-lime/15 bg-lime/[0.04] px-3.5 py-3"><div><p className="text-[9px] font-semibold text-cream/80">Include 2,000 waitlist credits</p><p className="mt-0.5 text-[8px] text-muted">One-time bonus at launch</p></div><button onClick={() => setIncludeBonus((value) => !value)} role="switch" aria-checked={includeBonus} className={cn("relative h-6 w-11 rounded-full border transition-colors", includeBonus ? "border-lime bg-lime" : "border-white/15 bg-white/[0.06]")} aria-label="Include waitlist bonus"><motion.span className={cn("absolute top-[3px] h-4 w-4 rounded-full", includeBonus ? "bg-ink" : "bg-muted")} animate={{ left: includeBonus ? 24 : 4 }} transition={{ type: "spring", stiffness: 500, damping: 30 }} /></button></div>
              <div className="mt-5 space-y-5">
                {controls.map((control) => {
                  const Icon = control.icon;
                  const value = usage[control.key];
                  const locked = isLocked(control.gate);
                  return (
                    <label key={control.key} className={cn("block", locked && "opacity-55")}>
                      <div className="flex items-center gap-2.5"><Icon className="h-3.5 w-3.5 text-muted" /><span className="text-[10.5px] font-semibold text-cream/80">{control.label}</span><span className="ml-auto text-[10px] font-bold text-cream">{value.toLocaleString()} <span className="font-medium text-muted">{control.unit}</span></span></div>
                      <div className="mt-2 flex items-center gap-3"><input type="range" min={0} max={control.max} step={control.step} value={value} disabled={locked} onChange={(event) => setUsage((current) => ({ ...current, [control.key]: Number(event.target.value) }))} className="credit-range h-1 flex-1 cursor-pointer appearance-none rounded-full bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-25" style={{ background: `linear-gradient(to right, #56ffd3 ${(value / control.max) * 100}%, rgba(255,255,255,0.08) ${(value / control.max) * 100}%)` }} aria-label={control.label} /><span className="w-[82px] text-right text-[8px] text-muted/60">{locked ? `Requires ${control.gate === "plus" ? "Plus" : "Ultra"}+` : control.rate}</span></div>
                    </label>
                  );
                })}
              </div>
              <div className="mt-6 rounded-2xl border border-white/[0.08] bg-[#0b0d10] p-4">
                <div className="flex items-end justify-between gap-4"><div><p className="text-[8px] font-bold uppercase tracking-[0.13em] text-muted">Estimated usage</p><p className="mt-1 text-[24px] font-extrabold tracking-[-0.04em] text-cream">{total.toLocaleString(undefined, { maximumFractionDigits: 1 })} <span className="text-[10px] font-medium text-muted">credits</span></p></div><div className="text-right"><p className="text-[8px] text-muted">Available</p><p className="mt-1 text-[13px] font-bold text-lime">{available.toLocaleString()}</p></div></div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/[0.06]"><motion.div className={cn("h-full rounded-full", fits ? "bg-gradient-to-r from-lime/45 to-lime" : "bg-[#ff8f8f]")} animate={{ width: `${usedPercent}%` }} transition={{ type: "spring", stiffness: 120, damping: 24 }} /></div>
                <AnimatePresence mode="wait"><motion.div key={`${fits}-${Math.round(remaining)}`} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="mt-3 flex items-center gap-2">{fits ? <Check className="h-3 w-3 text-lime" strokeWidth={3} /> : <Sparkles className="h-3 w-3 text-[#ff9f9f]" />}<p className={cn("text-[9px] font-medium", fits ? "text-muted" : "text-[#ff9f9f]")}>{fits ? `${remaining.toLocaleString(undefined, { maximumFractionDigits: 1 })} credits left on ${plan.name}` : `${Math.abs(remaining).toLocaleString(undefined, { maximumFractionDigits: 1 })} credits over — lower a slider or try a larger plan`}</p></motion.div></AnimatePresence>
              </div>
              <p className="mt-3 text-[8px] leading-relaxed text-muted/45">Estimates use planned standard-action rates. Larger files and extra tool steps may use more; exact costs appear before you run them.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

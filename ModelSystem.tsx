import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Braces, Check, FileSearch, ListChecks, ShieldAlert, Sparkles, Wrench, Zap } from "lucide-react";
import { Eyebrow } from "./ui";
import { cn } from "../utils/cn";

const boosts = [
  { id: "ground", name: "Ground it", description: "Pull relevant passages from your files before answering.", icon: FileSearch, credits: 0.8, plan: "Plus" },
  { id: "tools", name: "Use tools", description: "Delegate calculations and repeatable actions instead of guessing.", icon: Wrench, credits: 0.5, plan: "Plus" },
  { id: "verify", name: "Verify it", description: "Ground the answer, then run a second pass against your rules.", icon: ListChecks, credits: 2, plan: "Ultra" },
];

export default function ModelSystem() {
  const [enabled, setEnabled] = useState<Record<string, boolean>>({ ground: true, tools: true, verify: false });
  const activeCount = Object.values(enabled).filter(Boolean).length;
  const extraCredits = boosts.reduce((sum, boost) => sum + (enabled[boost.id] ? boost.credits : 0), 0);

  const toggleBoost = (id: string) => {
    setEnabled((current) => {
      if (id === "verify" && !current.verify) return { ...current, ground: true, verify: true };
      if (id === "ground" && current.ground) return { ...current, ground: false, verify: false };
      return { ...current, [id]: !current[id] };
    });
  };

  return (
    <section id="engine" className="relative scroll-mt-28 overflow-hidden border-t border-white/[0.06] py-20 md:py-28">
      <div className="pointer-events-none absolute right-[-180px] top-20 h-[520px] w-[520px] rounded-full bg-lime/[0.04] blur-[130px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
          <div>
            <Eyebrow>The honest engine</Eyebrow>
            <h2 className="mt-5 text-balance text-[42px] font-extrabold leading-[0.96] tracking-[-0.06em] text-cream sm:text-[50px] md:text-[58px]">A small model.<br /><span className="font-serif font-normal italic tracking-[-0.02em] text-lime">With clear limits.</span></h2>
            <p className="mt-6 max-w-[470px] text-pretty text-[13.5px] leading-[1.8] text-muted">Kovaent uses a 1.5B Qwen model. It can help with simple tasks, but it will make mistakes. We are adding file context, tools, and checks to make it more useful — not pretending it can do everything.</p>
            <div className="mt-7 space-y-3">
              {[{ title: "Great at", copy: "Summaries, extraction, classification, focused drafts, formatting, and repeatable workflows.", icon: Check, good: true }, { title: "Not built for", copy: "Advanced math, open-ended research without sources, high-stakes advice, or long unchecked reasoning.", icon: ShieldAlert, good: false }].map((item) => (
                <div key={item.title} className={cn("flex gap-3 rounded-2xl border p-4", item.good ? "border-lime/15 bg-lime/[0.035]" : "border-white/[0.08] bg-white/[0.02]")}>
                  <item.icon className={cn("mt-0.5 h-4 w-4 shrink-0", item.good ? "text-lime" : "text-[#ffb787]")} />
                  <div><h3 className="text-[11.5px] font-bold text-cream">{item.title}</h3><p className="mt-1 text-[10.5px] leading-relaxed text-muted">{item.copy}</p></div>
                </div>
              ))}
            </div>
          </div>

          <motion.div className="relative overflow-hidden rounded-[28px] border border-white/[0.1] bg-[#0e1114] p-5 shadow-[0_40px_120px_-45px_rgba(0,0,0,0.9)] sm:p-7" initial={{ opacity: 0, y: 50, rotateY: -6 }} whileInView={{ opacity: 1, y: 0, rotateY: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
            <div className="flex items-center justify-between"><div><p className="text-[8.5px] font-bold uppercase tracking-[0.15em] text-muted">Quality stack</p><h3 className="mt-1 text-[17px] font-bold tracking-[-0.03em] text-cream">Make the small model work harder.</h3></div><span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[8px] font-semibold text-muted">Interactive estimate</span></div>

            <div className="relative mt-6 flex items-center justify-between gap-2 rounded-2xl border border-white/[0.07] bg-[#0a0d10] px-4 py-5">
              <motion.div className="absolute left-[16%] right-[16%] top-1/2 h-px bg-gradient-to-r from-transparent via-lime/35 to-transparent" animate={{ opacity: [0.25, 1, 0.25] }} transition={{ duration: 2.4, repeat: Infinity }} />
              {[{ label: "Your brief", sub: "Focused input", icon: Braces }, { label: "Kova 1.5B", sub: "Qwen-based", icon: Zap, core: true }, { label: "Clean output", sub: `${activeCount} boosts active`, icon: Sparkles }].map((node, index) => (
                <div key={node.label} className="relative z-10 flex w-[30%] flex-col items-center text-center">
                  <motion.span className={cn("flex h-11 w-11 items-center justify-center rounded-2xl border", node.core ? "border-lime/35 bg-lime text-ink shadow-[0_0_35px_-8px_rgba(86,255,211,0.65)]" : "border-white/10 bg-[#171a1f] text-cream")} animate={node.core ? { scale: [1, 1.08, 1], rotate: [0, 2, -2, 0] } : {}} transition={{ duration: 3.5, repeat: Infinity }}><node.icon className="h-4 w-4" /></motion.span>
                  <p className="mt-2 text-[9px] font-bold text-cream">{node.label}</p><p className="mt-0.5 text-[7.5px] text-muted">{node.sub}</p>
                  {index < 2 && <motion.span className="absolute -right-[15%] top-5 h-1.5 w-1.5 rounded-full bg-lime shadow-[0_0_10px_rgba(86,255,211,0.8)]" animate={{ x: [-6, 16], opacity: [0, 1, 0] }} transition={{ duration: 1.8, repeat: Infinity, delay: index * 0.7 }} />}
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2.5">
              {boosts.map((boost) => {
                const active = enabled[boost.id];
                return (
                  <button key={boost.id} onClick={() => toggleBoost(boost.id)} className={cn("group flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all", active ? "border-lime/20 bg-lime/[0.045]" : "border-white/[0.07] bg-white/[0.02] hover:border-white/15")} aria-pressed={active}>
                    <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-lg", active ? "bg-lime/10 text-lime" : "bg-white/[0.04] text-muted")}><boost.icon className="h-3.5 w-3.5" /></span>
                    <span className="min-w-0 flex-1"><span className="flex items-center gap-2"><span className="text-[10.5px] font-bold text-cream">{boost.name}</span><span className="rounded-full bg-white/[0.05] px-1.5 py-0.5 text-[6.5px] font-bold uppercase tracking-wide text-muted">{boost.plan}+</span></span><span className="mt-0.5 block text-[8.5px] leading-relaxed text-muted">{boost.description}</span></span>
                    <span className={cn("relative h-5 w-9 shrink-0 rounded-full border transition-colors", active ? "border-lime bg-lime" : "border-white/15 bg-white/[0.06]")}><motion.span className={cn("absolute top-[2px] h-3.5 w-3.5 rounded-full", active ? "bg-ink" : "bg-muted")} animate={{ left: active ? 19 : 3 }} transition={{ type: "spring", stiffness: 500, damping: 30 }} /></span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 grid grid-cols-[1fr_auto] items-end gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
              <div><div className="flex items-center justify-between"><span className="text-[8px] font-bold uppercase tracking-[0.12em] text-muted">Quality helpers enabled</span><span className="text-[9px] font-bold text-lime">{activeCount} / 3</span></div><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.07]"><motion.div className="h-full rounded-full bg-gradient-to-r from-lime/40 to-lime" animate={{ width: `${(activeCount / 3) * 100}%` }} transition={{ type: "spring", stiffness: 120, damping: 22 }} /></div><p className="mt-2 text-[7.5px] leading-relaxed text-muted/55">Helpers can reduce mistakes. They cannot guarantee a correct answer.</p></div>
              <div className="text-right"><p className="text-[7.5px] text-muted">Estimated run</p><AnimatePresence mode="wait"><motion.p key={extraCredits} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="mt-1 text-[15px] font-extrabold text-cream">{(0.2 + extraCredits).toFixed(1)} <span className="text-[7px] font-medium text-muted">credits</span></motion.p></AnimatePresence></div>
            </div>
            <a href="#pricing" className="group mt-4 inline-flex items-center gap-2 text-[10px] font-bold text-cream transition-colors hover:text-lime">See which plans unlock each boost<ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

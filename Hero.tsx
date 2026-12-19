import {
  ArrowDown,
  ArrowRight,
  Check,
  CheckCircle2,
  Code2,
  MessageSquareText,
  Search,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { GhostButton, PrimaryButton } from "./ui";

const agents = [
  { name: "Extract", detail: "8 notes connected", progress: 100, color: "bg-lime", text: "text-lime" },
  { name: "Draft", detail: "Writing a short summary", progress: 68, color: "bg-[#88aaff]", text: "text-[#88aaff]" },
  { name: "Check", detail: "Ready to check format", progress: 24, color: "bg-[#c0a8ff]", text: "text-[#c0a8ff]" },
];

const particles = [
  [8, 18, 0], [18, 72, 1.4], [30, 9, 2.2], [43, 82, 0.8], [62, 12, 1.8],
  [74, 74, 2.8], [86, 24, 1.1], [94, 60, 2.4], [55, 90, 0.4], [4, 48, 2],
];

export default function Hero({ onJoinWaitlist }: { onJoinWaitlist: () => void }) {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [7, -7]), { stiffness: 130, damping: 22 });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-8, 8]), { stiffness: 130, damping: 22 });
  const glowX = useSpring(useTransform(pointerX, [-0.5, 0.5], [-30, 30]), { stiffness: 90, damping: 25 });
  const glowY = useSpring(useTransform(pointerY, [-0.5, 0.5], [-24, 24]), { stiffness: 90, damping: 25 });

  return (
    <section id="top" className="grain relative overflow-hidden pb-20 pt-[158px] md:pb-28 md:pt-[178px]">
      <div className="kinetic-grid pointer-events-none absolute inset-0 opacity-[0.32]" aria-hidden="true" />
      <motion.div
        className="pointer-events-none absolute -top-64 left-1/2 h-[700px] w-[900px] -translate-x-1/2 rounded-full bg-lime/[0.075] blur-[150px]"
        animate={reduceMotion ? undefined : { scale: [1, 1.12, 1], opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />
      <motion.div
        className="pointer-events-none absolute left-[54%] top-[24%] h-[340px] w-[340px] rounded-full bg-[#88aaff]/[0.055] blur-[110px]"
        style={reduceMotion ? undefined : { x: glowX, y: glowY }}
        aria-hidden="true"
      />
      {!reduceMotion && particles.map(([left, top, delay], index) => (
        <motion.span
          key={index}
          className="pointer-events-none absolute h-1 w-1 rounded-full bg-lime/60 shadow-[0_0_12px_rgba(86,255,211,0.65)]"
          style={{ left: `${left}%`, top: `${top}%` }}
          animate={{ y: [0, -22, 0], opacity: [0.15, 0.85, 0.15], scale: [0.7, 1.3, 0.7] }}
          transition={{ duration: 5 + (index % 3), delay, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        />
      ))}

      <div className="relative z-10 mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10">
          <div>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
              <button onClick={onJoinWaitlist} className="group inline-flex items-center gap-2 rounded-full border border-lime/20 bg-lime/[0.055] py-1.5 pl-2 pr-3 text-[10.5px] font-semibold text-cream/85 transition-colors hover:border-lime/45 hover:bg-lime/[0.1]">
                <span className="flex items-center gap-1.5 rounded-full bg-lime px-2 py-0.5 text-[8.5px] font-extrabold uppercase tracking-[0.1em] text-ink">
                  <Zap className="h-2.5 w-2.5 fill-ink" />2,000 free
                </span>
                Bonus credits for the waitlist
                <ArrowRight className="h-3 w-3 text-lime transition-transform group-hover:translate-x-0.5" />
              </button>
            </motion.div>

            <h1 className="mt-7 text-balance text-[55px] font-extrabold leading-[0.9] tracking-[-0.06em] text-cream sm:text-[72px] lg:text-[76px]">
              <span className="block overflow-hidden pb-1">
                <motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}>Your ideas,</motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span className="block font-serif font-normal italic tracking-[-0.025em] text-lime" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}>fully in motion.</motion.span>
              </span>
            </h1>

            <motion.p className="mt-6 max-w-[510px] text-pretty text-[14px] leading-[1.8] text-muted md:text-[15.5px]" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.38 }}>
              <span className="font-semibold text-cream">Kovaent</span> is a very small AI project
              built around a 1.5B Qwen model. We&apos;re still in the foundation stage, making
              simple chats, file help, and focused tasks work before anything else.
            </motion.p>

            <motion.div className="mt-8 flex flex-wrap items-center gap-3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.48 }}>
              <PrimaryButton onClick={onJoinWaitlist}>Claim 2,000 bonus credits</PrimaryButton>
              <GhostButton onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}>
                Explore the product<ArrowDown className="h-3.5 w-3.5 text-muted" />
              </GhostButton>
            </motion.div>

            <motion.div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10.5px] font-medium text-muted" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.62 }}>
              {["500 credits monthly on Free", "Simple tasks · clear limits", "Launch: April 15, 2027"].map((item) => (
                <span key={item} className="flex items-center gap-1.5"><Check className="h-3 w-3 text-lime" strokeWidth={3} />{item}</span>
              ))}
            </motion.div>

            <motion.div className="mt-9 grid max-w-[510px] grid-cols-3 divide-x divide-white/[0.08] border-y border-white/[0.08] py-5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.68 }}>
              {[{ value: "1.5B", label: "Qwen-based parameters" }, { value: "0.2", label: "Credits per fast chat" }, { value: "+2K", label: "Waitlist bonus" }].map((stat) => (
                <div key={stat.label} className="px-3 first:pl-0 last:pr-0 sm:px-5">
                  <p className="text-[21px] font-extrabold tracking-[-0.04em] text-cream">{stat.value}</p>
                  <p className="mt-1 text-[8.5px] font-medium leading-snug text-muted sm:text-[9.5px]">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            className="relative mx-auto w-full max-w-[620px] lg:mx-0 lg:ml-auto"
            initial={{ opacity: 0, y: 50, rotateX: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onPointerMove={(event) => {
              if (reduceMotion || event.pointerType === "touch") return;
              const rect = event.currentTarget.getBoundingClientRect();
              pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
              pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
            }}
            onPointerLeave={() => { pointerX.set(0); pointerY.set(0); }}
            style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 1200 }}
          >
            <motion.div className="pointer-events-none absolute -inset-8 rounded-[50px] bg-lime/[0.045] blur-3xl" animate={reduceMotion ? undefined : { opacity: [0.35, 0.8, 0.35] }} transition={{ duration: 4, repeat: Infinity }} aria-hidden="true" />
            <div className="relative rounded-[28px] border border-white/[0.13] bg-[#0e1013]/95 p-2 shadow-[0_45px_130px_-30px_rgba(0,0,0,0.95)]">
              <div className="relative overflow-hidden rounded-[21px] border border-white/[0.06] bg-[#121419]">
                <motion.div className="scanline pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-transparent via-lime/[0.035] to-transparent" aria-hidden="true" />
                <div className="flex h-11 items-center justify-between border-b border-white/[0.07] px-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex gap-1.5">{["bg-white/15", "bg-white/15", "bg-lime/70"].map((color, index) => <span key={index} className={`h-1.5 w-1.5 rounded-full ${color}`} />)}</div>
                    <span className="ml-1 text-[9px] font-semibold text-cream/75">Kovaent / Meeting notes</span>
                    <span className="rounded-md border border-white/[0.07] px-1.5 py-0.5 text-[7px] font-semibold text-muted">Concept preview</span>
                  </div>
                  <span className="flex items-center gap-1.5 text-[8px] font-medium text-muted"><motion.span className="h-1 w-1 rounded-full bg-lime" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.8, repeat: Infinity }} />Orchestrating</span>
                </div>

                <div className="grid grid-cols-[38px_1fr] sm:grid-cols-[48px_1fr]">
                  <div className="flex flex-col items-center gap-3 border-r border-white/[0.06] py-4">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-lime text-ink"><Sparkles className="h-3 w-3" /></span>
                    {[MessageSquareText, Search, Code2].map((Icon, index) => <span key={index} className={`flex h-6 w-6 items-center justify-center rounded-lg ${index === 0 ? "bg-white/[0.07] text-cream" : "text-muted/45"}`}><Icon className="h-3 w-3" /></span>)}
                    <span className="mt-auto h-6 w-6 rounded-full border border-white/10 bg-[#20242a] text-center text-[8px] font-bold leading-6 text-cream/60">A</span>
                  </div>

                  <div className="p-3.5 sm:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div><p className="text-[8px] font-bold uppercase tracking-[0.16em] text-muted/60">Active workspace</p><h2 className="mt-1 text-[18px] font-bold tracking-[-0.035em] text-cream sm:text-[20px]">One brief. Three agents.</h2></div>
                      <span className="rounded-full border border-lime/15 bg-lime/[0.06] px-2 py-1 text-[7.5px] font-bold text-lime">Live flow</span>
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_150px]">
                      <div className="order-2 sm:order-1">
                        <div className="rounded-xl border border-white/[0.07] bg-[#0d0f13] p-3">
                          <div className="flex items-center justify-between"><span className="text-[8px] font-bold uppercase tracking-[0.12em] text-muted">Agent flow</span><span className="text-[7.5px] text-muted/50">Shared context</span></div>
                          <div className="mt-3 space-y-3">
                            {agents.map((agent, index) => (
                              <motion.div key={agent.name} className="flex items-center gap-2.5" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 + index * 0.16 }}>
                                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] ${agent.text}`}>{agent.progress === 100 ? <CheckCircle2 className="h-3 w-3" /> : <Sparkles className="h-3 w-3" />}</span>
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center justify-between gap-2"><span className="text-[9px] font-semibold text-cream/85">{agent.name}</span><span className={`text-[7px] font-bold ${agent.progress === 100 ? "text-lime" : "text-muted/60"}`}>{agent.progress === 100 ? "Done" : `${agent.progress}%`}</span></div>
                                  <div className="mt-1.5 h-[2px] overflow-hidden rounded-full bg-white/[0.06]"><motion.div className={`h-full rounded-full ${agent.color}`} initial={{ width: 0 }} animate={{ width: `${agent.progress}%` }} transition={{ duration: 1.2, delay: 1 + index * 0.15, ease: [0.16, 1, 0.3, 1] }} /></div>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                        <div className="mt-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
                          <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-muted">Brief</p>
                          <p className="mt-1.5 text-[9.5px] leading-relaxed text-cream/70">Summarize these notes, list the action items, and check the output format.</p>
                          <div className="mt-2.5 flex items-center justify-between"><div className="flex gap-1.5">{["Research", "Strategy"].map((tag) => <span key={tag} className="rounded-md bg-white/[0.045] px-1.5 py-0.5 text-[7px] text-muted">{tag}</span>)}</div><motion.span className="flex h-5 w-5 items-center justify-center rounded-full bg-lime text-ink" whileHover={{ scale: 1.15, rotate: -10 }}><ArrowRight className="h-2.5 w-2.5" /></motion.span></div>
                        </div>
                      </div>

                      <div className="order-1 sm:order-2">
                        <div className="relative flex h-[205px] items-center justify-center overflow-hidden rounded-xl border border-white/[0.07] bg-[radial-gradient(circle_at_center,rgba(86,255,211,0.08),transparent_60%),#0d1013] sm:h-[272px]">
                          <motion.div className="absolute h-[150px] w-[150px] rounded-full border border-dashed border-lime/20" animate={reduceMotion ? undefined : { rotate: 360 }} transition={{ duration: 22, repeat: Infinity, ease: "linear" }}>
                            {[{ icon: Search, position: "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2" }, { icon: Code2, position: "bottom-[8%] right-[2%]" }, { icon: CheckCircle2, position: "bottom-[8%] left-[2%]" }].map((node, index) => (
                              <motion.span key={index} className={`absolute ${node.position} flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-[#181c21] text-lime shadow-lg`} animate={reduceMotion ? undefined : { rotate: -360 }} transition={{ duration: 22, repeat: Infinity, ease: "linear" }}><node.icon className="h-3 w-3" /></motion.span>
                            ))}
                          </motion.div>
                          <motion.div className="absolute h-[105px] w-[105px] rounded-full border border-lime/10" animate={reduceMotion ? undefined : { scale: [1, 1.18, 1], opacity: [0.5, 0.1, 0.5] }} transition={{ duration: 3, repeat: Infinity }} />
                          <motion.div className="relative flex h-16 w-16 items-center justify-center rounded-[22px] border border-lime/30 bg-lime text-ink shadow-[0_0_45px_-5px_rgba(86,255,211,0.5)]" animate={reduceMotion ? undefined : { scale: [1, 1.06, 1], rotate: [0, 2, 0, -2, 0] }} transition={{ duration: 4, repeat: Infinity }}>
                            <span className="text-[19px] font-extrabold tracking-[-0.08em]">K</span>
                          </motion.div>
                          <div className="absolute inset-x-2 bottom-2 rounded-lg border border-white/[0.06] bg-ink/65 px-2 py-1.5 text-center backdrop-blur-md"><p className="text-[8px] font-bold text-cream/80">Kova 1.5B</p><p className="mt-0.5 text-[6.5px] text-muted">Focused model + tools + checks</p></div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center gap-2 overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                      <motion.p key="status" className="truncate text-[8.5px] text-muted" animate={reduceMotion ? undefined : { opacity: [0.55, 1, 0.55] }} transition={{ duration: 3, repeat: Infinity }}>Extraction complete · Draft in progress · Format check queued</motion.p>
                      <span className="ml-auto shrink-0 text-[7px] text-lime/70">5 credits</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <motion.div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-2xl border border-lime/20 bg-[#171d1d]/95 px-4 py-2.5 shadow-2xl backdrop-blur-md" animate={reduceMotion ? undefined : { y: [0, -7, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
              <Zap className="h-3.5 w-3.5 text-lime" /><span className="text-[9px] font-semibold text-cream/85">2,000 bonus credits. On the house.</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

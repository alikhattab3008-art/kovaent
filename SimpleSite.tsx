import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Check,
  FileText,
  Mail,
  Menu,
  MessageSquareText,
  Minus,
  Plus,
  ShieldAlert,
  X,
} from "lucide-react";
import { Logo } from "./components/ui";
import {
  CONTACT_EMAIL,
  LAUNCH_DATE,
  creditRates,
  faqs,
  plans,
  type Billing,
  type PlanId,
} from "./data/plans";
import { cn } from "./utils/cn";

const navigation = [
  { label: "Plans", href: "#plans" },
  { label: "How it works", href: "#how-it-works" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

const simpleFaqs = [faqs[0], faqs[1], faqs[2], faqs[3], faqs[4], faqs[8]];

export default function SimpleSite({
  onGetStarted,
  onLogin,
  onGuest,
  hasSession,
}: {
  onGetStarted: (plan?: PlanId) => void;
  onLogin: () => void;
  onGuest: () => void;
  hasSession: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [billing, setBilling] = useState<Billing>("yearly");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const openWaitlist = (plan?: PlanId) => {
    setMenuOpen(false);
    onGetStarted(plan);
  };

  return (
    <div id="top" className="min-h-screen bg-[#0b0c0b] text-cream">
      <div className="border-b border-white/10 px-5 py-2.5 text-center text-[10px] text-muted">
        Foundation stage <span className="mx-2 text-white/20">·</span> Planned launch {LAUNCH_DATE}
      </div>

      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b0c0b]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[70px] max-w-[1120px] items-center justify-between px-5 md:px-8">
          <Logo />
          <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="text-[12px] font-medium text-muted transition-colors hover:text-cream">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={onLogin} className="hidden h-9 items-center px-3 text-[10.5px] font-semibold text-muted transition-colors hover:text-cream sm:flex">
              {hasSession ? "Account" : "Log in"}
            </button>
            <button
              onClick={() => openWaitlist()}
              className="hidden h-9 items-center rounded-lg bg-lime px-4 text-[11px] font-bold text-[#0b0c0b] transition-colors hover:bg-lime-soft sm:flex"
            >
              {hasSession ? "Open app" : "Get started"}
            </button>
            <button
              onClick={() => setMenuOpen((value) => !value)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-cream md:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="border-t border-white/10 bg-[#0b0c0b] px-5 py-4 md:hidden">
            <nav className="flex flex-col" aria-label="Mobile navigation">
              {navigation.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="border-b border-white/[0.07] py-3 text-[13px] text-cream/85 last:border-0">
                  {item.label}
                </a>
              ))}
              <button onClick={() => { setMenuOpen(false); onLogin(); }} className="border-b border-white/[0.07] py-3 text-left text-[13px] text-cream/85">
                {hasSession ? "Account" : "Log in"}
              </button>
              <button onClick={() => { setMenuOpen(false); onGuest(); }} className="border-b border-white/[0.07] py-3 text-left text-[13px] text-cream/85">Continue as guest</button>
            </nav>
            <button onClick={() => openWaitlist()} className="mt-4 h-10 w-full rounded-lg bg-lime text-[12px] font-bold text-[#0b0c0b]">
              {hasSession ? "Open app" : "Get started"}
            </button>
          </div>
        )}
      </header>

      <main>
        <section className="mx-auto grid max-w-[1120px] gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
          <div className="flex flex-col justify-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-lime">Kovaent, built by Ali</p>
            <h1 className="mt-5 max-w-[700px] text-balance text-[46px] font-extrabold leading-[1.02] tracking-[-0.05em] sm:text-[58px] md:text-[68px]">
              A small AI tool for simple work.
            </h1>
            <p className="mt-6 max-w-[590px] text-pretty text-[14px] leading-[1.8] text-muted md:text-[15px]">
              Kovaent uses a 1.5B Qwen model for summaries, notes, basic file help, and short drafts.
              It will make mistakes. We&apos;re still building the foundation, so the first version
              will be simple.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => openWaitlist()} className="group inline-flex h-11 items-center gap-2 rounded-lg bg-lime px-5 text-[12px] font-bold text-[#0b0c0b] transition-colors hover:bg-lime-soft">
                {hasSession ? "Open your workspace" : "Create free account"}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <button onClick={onGuest} className="inline-flex h-11 items-center rounded-lg border border-white/15 px-5 text-[12px] font-semibold text-cream transition-colors hover:bg-white/[0.05]">
                Continue as guest
              </button>
            </div>
            <p className="mt-4 text-[11px] text-muted">
              Try the preview as a guest. Online waitlist members get <span className="font-semibold text-cream">2,000 free credits</span> at launch.
            </p>
          </div>

          <aside className="rounded-xl border border-white/10 bg-[#111310] p-6">
            <h2 className="text-[13px] font-bold text-cream">The honest version</h2>
            <div className="mt-5 space-y-5">
              <div className="flex gap-3">
                <MessageSquareText className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                <div>
                  <h3 className="text-[11.5px] font-semibold text-cream">Useful for small tasks</h3>
                  <p className="mt-1 text-[10.5px] leading-relaxed text-muted">Summaries, action items, simple drafts, and finding details in files.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#ffb787]" />
                <div>
                  <h3 className="text-[11.5px] font-semibold text-cream">Not a genius model</h3>
                  <p className="mt-1 text-[10.5px] leading-relaxed text-muted">It can get things wrong. Don&apos;t rely on it for complex research, advanced math, or important decisions.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                <div>
                  <h3 className="text-[11.5px] font-semibold text-cream">Still being built</h3>
                  <p className="mt-1 text-[10.5px] leading-relaxed text-muted">Foundation stage now. Planned public launch on {LAUNCH_DATE}.</p>
                </div>
              </div>
            </div>
          </aside>
        </section>

        <section id="plans" className="scroll-mt-24 border-t border-white/10 bg-[#0e100e] py-16 md:py-24">
          <div className="mx-auto max-w-[1120px] px-5 md:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-lime">Planned pricing</p>
                <h2 className="mt-3 text-[34px] font-extrabold tracking-[-0.045em] sm:text-[42px]">Simple plans.</h2>
                <p className="mt-3 max-w-[500px] text-[12.5px] leading-relaxed text-muted">
                  Free stays free. Paid plans add more credits, projects, and helpful checks. Nothing is charged before launch.
                </p>
              </div>
              <div className="inline-flex w-fit rounded-lg border border-white/10 bg-[#0b0c0b] p-1" role="group" aria-label="Billing period">
                {(["monthly", "yearly"] as Billing[]).map((option) => (
                  <button key={option} onClick={() => setBilling(option)} aria-pressed={billing === option} className={cn("h-8 rounded-md px-3 text-[10px] font-semibold capitalize", billing === option ? "bg-cream text-[#0b0c0b]" : "text-muted hover:text-cream")}>
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-col justify-between gap-3 rounded-xl border border-lime/20 bg-lime/[0.04] p-4 sm:flex-row sm:items-center">
              <p className="text-[11.5px] leading-relaxed text-cream/85">
                <span className="font-bold text-lime">Waitlist bonus:</span> 2,000 credits once at launch, on any plan.
              </p>
              <p className="shrink-0 text-[10px] text-muted">Free members start with 2,500.</p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {plans.map((plan) => {
                const price = billing === "yearly" ? plan.yearly : plan.monthly;
                return (
                  <article key={plan.id} className={cn("flex flex-col rounded-xl border bg-[#111310] p-5", plan.id === "ultra" ? "border-lime/35" : "border-white/10")}>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[16px] font-bold text-cream">{plan.name}</h3>
                      {plan.id === "ultra" && <span className="text-[8px] font-bold uppercase tracking-[0.12em] text-lime">Regular use</span>}
                    </div>
                    <div className="mt-4 flex items-end gap-1">
                      <span className="text-[34px] font-extrabold tracking-[-0.05em] text-cream">${price}</span>
                      <span className="mb-1.5 text-[10px] text-muted">/ month</span>
                    </div>
                    <p className="mt-1 h-8 text-[9px] leading-relaxed text-muted">
                      {plan.id === "free" ? "Free forever" : billing === "yearly" ? `$${plan.yearlyTotal} billed yearly after launch` : "Billed monthly after launch"}
                    </p>
                    <p className="mt-3 text-[10.5px] leading-relaxed text-muted">{plan.description}</p>
                    <ul className="mt-5 flex flex-1 flex-col gap-3 border-t border-white/[0.08] pt-5">
                      {plan.features.map((feature) => (
                        <li key={feature} className={cn("flex items-start gap-2 text-[10px] leading-relaxed", feature.startsWith("Everything in") ? "font-semibold text-cream/80" : "text-muted")}>
                          {!feature.startsWith("Everything in") && <Check className="mt-0.5 h-3 w-3 shrink-0 text-lime" strokeWidth={2.5} />}
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <button onClick={() => openWaitlist(plan.id)} className={cn("mt-6 h-10 rounded-lg text-[10.5px] font-bold transition-colors", plan.id === "ultra" ? "bg-lime text-[#0b0c0b] hover:bg-lime-soft" : "border border-white/15 text-cream hover:bg-white/[0.05]")}>
                      Choose {plan.name}
                    </button>
                  </article>
                );
              })}
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-[10px] font-semibold text-cream/75">Planned credit costs</p>
              <div className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { label: "Fast chat", value: creditRates.fast },
                  { label: "Grounded answer", value: creditRates.grounded },
                  { label: "Verified answer", value: creditRates.verified },
                  { label: "Focused agent run", value: `${creditRates.swarm}+` },
                ].map((rate) => (
                  <div key={rate.label}>
                    <p className="text-[14px] font-bold text-cream">{rate.value} <span className="text-[9px] font-medium text-muted">credits</span></p>
                    <p className="mt-1 text-[9.5px] text-muted">{rate.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[9px] leading-relaxed text-muted/60">A fast chat costs 0.2 credits, so Free can cover up to 2,500 standard chats per month. Exact costs will appear before an action runs.</p>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-24 mx-auto max-w-[1120px] px-5 py-16 md:px-8 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-lime">How it works</p>
              <h2 className="mt-3 text-[34px] font-extrabold tracking-[-0.045em] sm:text-[42px]">Keep the task small.</h2>
              <p className="mt-4 text-[12px] leading-relaxed text-muted">That is where a small model is most useful.</p>
            </div>
            <div className="border-t border-white/10">
              {[
                { number: "01", title: "Ask for one clear thing", copy: "For example: summarize these notes, extract the action items, or make this paragraph shorter.", icon: MessageSquareText },
                { number: "02", title: "Add context when it helps", copy: "Upload a file or paste the source text. Paid plans are planned to include better grounding and citations.", icon: FileText },
                { number: "03", title: "Check the result", copy: "Kovaent can help check format and required fields, but you should still review anything important.", icon: Check },
              ].map((step) => (
                <div key={step.number} className="grid grid-cols-[32px_1fr] gap-4 border-b border-white/10 py-6 sm:grid-cols-[40px_28px_1fr]">
                  <span className="text-[10px] font-bold text-lime">{step.number}</span>
                  <step.icon className="hidden h-4 w-4 text-muted sm:block" />
                  <div>
                    <h3 className="text-[13px] font-bold text-cream">{step.title}</h3>
                    <p className="mt-2 max-w-[570px] text-[11px] leading-relaxed text-muted">{step.copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-24 border-y border-white/10 bg-[#0e100e] py-16 md:py-24">
          <div className="mx-auto grid max-w-[1120px] gap-10 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-lime">From the founder</p>
              <h2 className="mt-3 text-[34px] font-extrabold tracking-[-0.045em] sm:text-[42px]">Hi, I&apos;m Ali.</h2>
              <p className="mt-5 max-w-[490px] text-[13px] leading-[1.85] text-muted">
                I&apos;m the founder and owner of Kovaent. It&apos;s a very small project, and we&apos;re
                still working on the foundation. I don&apos;t want to make it sound bigger or more
                capable than it is.
              </p>
              <p className="mt-4 max-w-[490px] text-[13px] leading-[1.85] text-muted">
                The first version will probably be rough. If you join the waitlist, I&apos;ll send
                occasional updates when there is something real to share.
              </p>
              <a href={`mailto:${CONTACT_EMAIL}`} className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold text-cream transition-colors hover:text-lime">
                <Mail className="h-3.5 w-3.5" /> {CONTACT_EMAIL}
              </a>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#111310] p-6">
              <h3 className="text-[13px] font-bold text-cream">Where things are</h3>
              <div className="mt-5 space-y-5">
                {[
                  { label: "Now", title: "Foundation", copy: "Basic chat, simple file handling, and the first project structure.", active: true },
                  { label: "Later", title: "Small private tests", copy: "A few people try it and tell us what breaks.", active: false },
                  { label: LAUNCH_DATE, title: "Planned public launch", copy: "Open access if the foundation is ready. We will be honest if the date changes.", active: false },
                ].map((phase) => (
                  <div key={phase.title} className="flex gap-3">
                    <span className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", phase.active ? "bg-lime" : "border border-white/25")} />
                    <div>
                      <p className={cn("text-[8.5px] font-bold uppercase tracking-[0.12em]", phase.active ? "text-lime" : "text-muted")}>{phase.label}</p>
                      <h4 className="mt-1 text-[11.5px] font-semibold text-cream">{phase.title}</h4>
                      <p className="mt-1 text-[10px] leading-relaxed text-muted">{phase.copy}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-24 mx-auto max-w-[860px] px-5 py-16 md:px-8 md:py-24">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-lime">FAQ</p>
          <h2 className="mt-3 text-[34px] font-extrabold tracking-[-0.045em] sm:text-[42px]">A few straight answers.</h2>
          <div className="mt-8 border-t border-white/10">
            {simpleFaqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.q} className="border-b border-white/10">
                  <button onClick={() => setOpenFaq(isOpen ? null : index)} className="flex w-full items-center justify-between gap-5 py-5 text-left" aria-expanded={isOpen}>
                    <span className="text-[12.5px] font-semibold text-cream">{faq.q}</span>
                    {isOpen ? <Minus className="h-4 w-4 shrink-0 text-lime" /> : <Plus className="h-4 w-4 shrink-0 text-muted" />}
                  </button>
                  <div className={cn("grid transition-all duration-200", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                    <div className="overflow-hidden">
                      <p className="max-w-[720px] pb-5 pr-8 text-[11.5px] leading-[1.8] text-muted">{faq.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="px-5 pb-16 md:px-8 md:pb-24">
          <div className="mx-auto flex max-w-[1120px] flex-col justify-between gap-6 rounded-xl bg-lime p-7 text-[#0b0c0b] sm:p-10 md:flex-row md:items-center">
            <div>
              <h2 className="text-[28px] font-extrabold tracking-[-0.04em] sm:text-[34px]">Want to try the preview?</h2>
              <p className="mt-2 text-[11.5px] leading-relaxed text-[#0b0c0b]/70">Create an account or continue as a guest. Online waitlist members get 2,000 launch credits.</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <button onClick={() => openWaitlist()} className="group inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0b0c0b] px-5 text-[11.5px] font-bold text-cream transition-colors hover:bg-[#20231f]">
                {hasSession ? "Open app" : "Get started"} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <button onClick={onGuest} className="h-11 rounded-lg border border-[#0b0c0b]/25 px-4 text-[11px] font-bold text-[#0b0c0b] transition-colors hover:bg-[#0b0c0b]/[0.06]">Guest</button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-6 px-5 py-8 md:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <Logo />
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-[10px] text-muted">
              {navigation.map((item) => <a key={item.href} href={item.href} className="transition-colors hover:text-cream">{item.label}</a>)}
            </div>
          </div>
          <div className="flex flex-col justify-between gap-3 border-t border-white/[0.08] pt-5 text-[9.5px] text-muted sm:flex-row">
            <p>© 2026 Kovaent · Founded and owned by Ali.</p>
            <p>Foundation stage · Planned launch {LAUNCH_DATE}</p>
          </div>
        </div>
      </footer>

    </div>
  );
}

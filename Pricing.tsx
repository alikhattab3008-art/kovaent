import { ArrowRight, Bell, Check, CreditCard, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import { plans, type Billing, type PlanId } from "../data/plans";
import { CheckMark, Eyebrow } from "./ui";
import { cn } from "../utils/cn";

const planModes: Record<PlanId, { label: string; detail: string; level: number }> = {
  free: { label: "Fast + guided", detail: "Quick drafts & summaries", level: 1 },
  plus: { label: "Source-grounded", detail: "Answers tied to your files", level: 2 },
  ultra: { label: "Verified", detail: "Second-pass quality checks", level: 3 },
  max: { label: "Early + custom", detail: "Custom workflows + model previews", level: 4 },
};

export default function Pricing({
  billing,
  onBillingChange,
  onChoosePlan,
}: {
  billing: Billing;
  onBillingChange: (billing: Billing) => void;
  onChoosePlan: (plan: PlanId, billing: Billing) => void;
}) {
  return (
    <section id="pricing" className="relative scroll-mt-28 border-t border-white/[0.06] py-20 md:py-28">
      <div className="pointer-events-none absolute left-1/2 top-10 h-[460px] w-[900px] -translate-x-1/2 rounded-full bg-lime/[0.03] blur-[120px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div className="max-w-[670px]">
            <Eyebrow>Launch pricing</Eyebrow>
            <h2 className="mt-5 text-balance text-[40px] font-extrabold leading-[0.98] tracking-[-0.055em] text-cream sm:text-[50px] md:text-[58px]">
              Start free.
              <br />
              <span className="font-serif font-normal italic tracking-[-0.02em] text-lime">Grow when it clicks.</span>
            </h2>
          </div>
          <div className="max-w-[390px] lg:pb-1">
            <p className="text-pretty text-[13px] leading-relaxed text-muted md:text-[14px]">
              Free is free forever — not a trial. Upgrade only when you need more agents, more
              memory, or more room to make things.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-lime/15 bg-lime/[0.05] px-3 py-1.5 text-[9.5px] font-semibold text-lime">
              <Bell className="h-3 w-3" />
              April 15, 2027 launch pricing · nothing charged today
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <div className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] p-1" role="group" aria-label="Billing period">
            {(["monthly", "yearly"] as Billing[]).map((option) => (
              <button
                key={option}
                onClick={() => onBillingChange(option)}
                aria-pressed={billing === option}
                className={cn(
                  "flex h-9 items-center gap-2 rounded-full px-4 text-[11px] font-bold capitalize transition-all duration-200",
                  billing === option ? "bg-lime text-ink" : "text-muted hover:text-cream"
                )}
              >
                {option}
                {option === "yearly" && (
                  <span className={cn("rounded-full px-1.5 py-0.5 text-[8px] font-extrabold uppercase tracking-wide", billing === "yearly" ? "bg-ink/15 text-ink" : "bg-lime/10 text-lime")}>
                    Save up to 25%
                  </span>
                )}
              </button>
            ))}
          </div>
          <p className="text-[10px] text-muted/70">
            {billing === "yearly" ? "Lower equivalent monthly price, billed once a year after launch." : "Flexible monthly billing after launch."}
          </p>
        </div>

        <div className="mt-5 flex items-start gap-2 text-[9.5px] leading-relaxed text-muted/65">
          <Check className="mt-0.5 h-3 w-3 shrink-0 text-lime" strokeWidth={3} />
          Every plan uses the same honest Kova 1.5B base. Upgrades add grounding, context, tools,
          verification, and tuning — not imaginary extra parameters.
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => {
            const isPopular = Boolean(plan.popular);
            const isFree = plan.id === "free";
            const price = billing === "yearly" ? plan.yearly : plan.monthly;
            const saving = plan.monthly * 12 - plan.yearlyTotal;

            return (
              <article
                key={plan.id}
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-[24px] border p-5 transition-all duration-300 hover:-translate-y-1.5 md:p-6",
                  isPopular
                    ? "border-lime/35 bg-[radial-gradient(120%_90%_at_50%_0%,rgba(86,255,211,0.1),transparent_55%),linear-gradient(180deg,#111a18_0%,#101216_48%,#0e1013_100%)] shadow-[0_28px_90px_-40px_rgba(86,255,211,0.24)] xl:-mt-3 xl:mb-3"
                    : "border-white/[0.09] bg-[#101115] hover:border-white/[0.17] hover:bg-[#121419]"
                )}
              >
                {isPopular && <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-lime/80 to-transparent" aria-hidden="true" />}
                <div className="flex min-h-[52px] items-start justify-between gap-2">
                  <div>
                    <h3 className="text-[20px] font-extrabold tracking-[-0.035em] text-cream">{plan.name}</h3>
                    <p className="mt-1 text-[10.5px] font-medium text-muted">{plan.tagline}</p>
                  </div>
                  {plan.tag && (
                    <span className={cn("max-w-[98px] shrink-0 rounded-full px-2 py-1 text-center text-[7.5px] font-extrabold uppercase leading-tight tracking-[0.08em]", isPopular ? "bg-lime text-ink" : "border border-white/10 bg-white/[0.04] text-muted")}>
                      {plan.tag}
                    </span>
                  )}
                </div>

                <div className="mt-5">
                  <div className="flex items-end gap-1.5">
                    {!isFree && <span className="mb-1.5 text-[18px] font-bold text-cream/65">$</span>}
                    <motion.span key={`${plan.id}-${billing}`} initial={{ opacity: 0, y: 14, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.35 }} className="text-[44px] font-extrabold leading-none tracking-[-0.06em] text-cream">{isFree ? "$0" : price}</motion.span>
                    <span className="mb-1 text-[11px] font-medium text-muted">/mo</span>
                  </div>
                  <div className="mt-2 flex min-h-[28px] flex-wrap items-center gap-x-2 gap-y-1 text-[9.5px]">
                    <span className="text-muted">
                      {isFree ? "Free forever. Seriously." : billing === "yearly" ? `$${plan.yearlyTotal} billed yearly at launch` : "Billed monthly at launch"}
                    </span>
                    {!isFree && billing === "yearly" && <span className="font-semibold text-lime">Save ${saving}</span>}
                  </div>
                </div>

                <p className="mt-3 min-h-[48px] text-[11.5px] leading-relaxed text-muted">{plan.description}</p>

                <div className="mt-4 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[9px] font-bold text-cream/85">{planModes[plan.id].label}</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4].map((level) => (
                        <motion.span key={level} className={cn("h-1 w-3 rounded-full", level <= planModes[plan.id].level ? "bg-lime" : "bg-white/10")} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: level * 0.08 }} />
                      ))}
                    </div>
                  </div>
                  <p className="mt-1.5 text-[8.5px] text-muted">{planModes[plan.id].detail}</p>
                </div>

                <button
                  onClick={() => onChoosePlan(plan.id, billing)}
                  className={cn(
                    "group/btn mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full text-[11.5px] font-bold transition-all duration-300 active:scale-[0.99]",
                    isPopular
                      ? "bg-lime text-ink hover:bg-lime-soft"
                      : "border border-white/12 bg-white/[0.035] text-cream hover:border-white/25 hover:bg-white/[0.075]"
                  )}
                >
                  {plan.cta}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                </button>

                <div className="my-5 h-px bg-white/[0.07]" />
                <div className="mb-3 flex items-center justify-between gap-2">
                  <p className="text-[8.5px] font-bold uppercase tracking-[0.13em] text-muted">At launch</p>
                  <span className="rounded-full bg-white/[0.04] px-2 py-1 text-[8px] font-bold text-cream/65">{plan.multiplier}</span>
                </div>
                <ul className="flex flex-1 flex-col gap-2.5">
                  {plan.features.map((feature, index) => {
                    const isSummary = feature.startsWith("Everything in");
                    return (
                      <li key={feature} className={cn("flex items-start gap-2 text-[11px] leading-snug", isSummary ? "mt-1 font-bold text-cream/90" : index === 0 ? "font-semibold text-cream" : "text-muted")}>
                        <CheckMark className="mt-[-1px] h-4 w-4" />
                        <span>{feature}</span>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-5 flex items-center gap-2 text-[8.5px] font-medium text-muted/65">
                  <Check className="h-3 w-3 text-lime/80" strokeWidth={3} />
                  {isFree ? "No card. No expiry. No catch." : "Reserve interest · pay only if you subscribe"}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-7 grid gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-4 sm:grid-cols-3">
          {[
            { icon: CreditCard, label: "No card for the waitlist or Free plan" },
            { icon: Bell, label: "We email only when there is real news" },
            { icon: RefreshCw, label: "Change your plan preference anytime" },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-center gap-2 text-center text-[10px] font-medium text-muted">
              <item.icon className="h-3.5 w-3.5 shrink-0 text-cream/55" strokeWidth={1.8} />
              {item.label}
            </div>
          ))}
        </div>
        <div className="mt-5 text-center">
          <a href="#compare" className="text-[11px] font-semibold text-cream/75 underline decoration-white/20 underline-offset-4 transition-colors hover:text-lime">
            Compare every feature, including Free
          </a>
        </div>
      </div>
    </section>
  );
}

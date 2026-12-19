import { Fragment } from "react";
import { ArrowRight, Minus } from "lucide-react";
import { compareGroups, plans, type PlanId } from "../data/plans";
import { CheckMark, Eyebrow } from "./ui";
import { cn } from "../utils/cn";

export default function Compare({ onChoosePlan }: { onChoosePlan: (plan: PlanId) => void }) {
  return (
    <section id="compare" className="relative scroll-mt-28 border-t border-white/[0.06] py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="mx-auto max-w-[680px] text-center">
          <Eyebrow className="justify-center">The full launch lineup</Eyebrow>
          <h2 className="mt-5 text-balance text-[40px] font-extrabold leading-[0.98] tracking-[-0.055em] text-cream sm:text-[48px] md:text-[56px]">
            Free to Max.
            <br />
            <span className="font-serif font-normal italic tracking-[-0.02em] text-lime">Nothing hidden.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[480px] text-pretty text-[12.5px] leading-relaxed text-muted">
            These are the plans we hope to offer on April 15, 2027. Details may change while we
            build the foundation. Free is intended to stay free.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-[24px] border border-white/[0.09] bg-[#0e1013]">
          <div className="hide-scrollbar overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/[0.08]">
                  <th className="w-[28%] px-6 py-5 align-bottom"><p className="text-[9px] font-bold uppercase tracking-[0.16em] text-muted">What you get</p></th>
                  {plans.map((plan) => (
                    <th key={plan.id} className={cn("w-[18%] px-4 py-5 text-center align-bottom", plan.popular && "bg-lime/[0.03]")}>
                      <div className="flex flex-col items-center">
                        {plan.popular && <span className="mb-2 rounded-full bg-lime px-2 py-0.5 text-[7px] font-extrabold uppercase tracking-[0.1em] text-ink">Best value</span>}
                        <span className="text-[14px] font-extrabold tracking-[-0.02em] text-cream">{plan.name}</span>
                        <span className="mt-1 text-[9px] font-medium text-muted">{plan.id === "free" ? "$0 forever" : `from $${plan.monthly}/mo`}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compareGroups.map((group) => (
                  <Fragment key={group.group}>
                    <tr className="border-b border-white/[0.06]">
                      <td colSpan={5} className="bg-white/[0.025] px-6 py-2.5 text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-cream/55">{group.group}</td>
                    </tr>
                    {group.rows.map((row) => (
                      <tr key={row.label} className="border-b border-white/[0.045] transition-colors last:border-b-0 hover:bg-white/[0.018]">
                        <td className="px-6 py-3.5">
                          <div className="flex flex-col"><span className="text-[11px] font-medium text-cream/80">{row.label}</span>{row.hint && <span className="mt-0.5 text-[8.5px] text-muted/60">{row.hint}</span>}</div>
                        </td>
                        {row.values.map((value, index) => (
                          <td key={`${row.label}-${index}`} className={cn("px-4 py-3.5 text-center text-[10.5px]", plans[index].popular && "bg-lime/[0.02]")}>
                            {value === true ? (
                              <span className="flex justify-center"><CheckMark /></span>
                            ) : value === false ? (
                              <span className="flex justify-center"><Minus className="h-3.5 w-3.5 text-white/20" strokeWidth={2} /></span>
                            ) : (
                              <span className={cn("font-semibold", value === "Unlimited" || value.includes("early") ? "text-lime" : "text-cream/75")}>{value}</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid gap-2 border-t border-white/[0.08] bg-white/[0.02] p-4 sm:grid-cols-2 lg:grid-cols-4">
            {plans.map((plan) => (
              <button key={plan.id} onClick={() => onChoosePlan(plan.id)} className={cn("group inline-flex h-10 items-center justify-center gap-2 rounded-full text-[10.5px] font-bold transition-all duration-300", plan.popular ? "bg-lime text-ink hover:bg-lime-soft" : "border border-white/10 bg-white/[0.025] text-cream hover:border-white/25 hover:bg-white/[0.06]")}>
                {plan.id === "free" ? "Choose Free" : `Reserve ${plan.name}`}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            ))}
          </div>
        </div>
        <p className="mt-4 text-center text-[9px] leading-relaxed text-muted/55">
          Planned launch specifications and USD pricing, not a current offer. Final details will be
          confirmed before paid subscriptions open on April 15, 2027.
        </p>
      </div>
    </section>
  );
}

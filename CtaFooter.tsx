import { ArrowRight, ArrowUpRight, Check, Code2, Globe, Mail, MessageCircle, Sparkles } from "lucide-react";
import { Logo, PrimaryButton } from "./ui";

export function FinalCta({ onJoinWaitlist }: { onJoinWaitlist: () => void }) {
  return (
    <section className="relative px-5 pb-16 pt-8 md:px-8 md:pb-24 md:pt-12">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[30px] border border-lime/20 bg-[radial-gradient(100%_140%_at_50%_0%,rgba(86,255,211,0.12),transparent_52%),linear-gradient(180deg,#101a17_0%,#0c100f_70%)] px-6 py-14 text-center md:rounded-[36px] md:px-10 md:py-20">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[600px] -translate-x-1/2 rounded-full bg-lime/[0.075] blur-[100px]" aria-hidden="true" />
        <div className="cta-orbit pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[440px] rounded-full border border-lime/[0.06]" aria-hidden="true" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime/[0.04]" aria-hidden="true" />
        <div className="relative mx-auto max-w-[740px]">
          <span className="inline-flex items-center gap-2 rounded-full border border-lime/20 bg-lime/[0.06] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-lime"><Sparkles className="h-3 w-3" />Kovaent · April 15, 2027</span>
          <h2 className="mt-6 text-balance text-[44px] font-extrabold leading-[0.94] tracking-[-0.055em] text-cream sm:text-[56px] md:text-[66px]">
            Be there when
            <br />
            <span className="font-serif font-normal italic tracking-[-0.02em] text-lime">it all clicks.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[480px] text-pretty text-[12.5px] leading-relaxed text-muted md:text-[14px]">
            Join the waitlist for real product updates and 2,000 bonus credits at launch. Free
            members start with 2,500 credits — no card required.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <PrimaryButton onClick={onJoinWaitlist} className="h-[52px] px-7">Claim 2,000 free credits</PrimaryButton>
            <a href="#pricing" className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-6 text-[13px] font-semibold text-cream transition-all duration-300 hover:border-white/25 hover:bg-white/[0.07]">
              See the Free plan<ArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[10px] font-medium text-muted">
            {["Free to join", "No payment taken", "Real updates only"].map((item) => <span key={item} className="flex items-center gap-1.5"><Check className="h-3 w-3 text-lime" strokeWidth={3} />{item}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

const footerColumns = [
  { title: "Product", links: [{ label: "Features", href: "#features" }, { label: "Pricing", href: "#pricing" }, { label: "Credit calculator", href: "#credits" }, { label: "Compare plans", href: "#compare" }] },
  { title: "Launch", links: [{ label: "Launch roadmap", href: "#launch" }, { label: "Launch FAQ", href: "#faq" }, { label: "Plan details", href: "#pricing" }, { label: "Contact", href: "mailto:kovaent.ai@gmail.com" }] },
  { title: "Explore", links: [{ label: "Swarm agents", href: "#features" }, { label: "2K waitlist bonus", href: "#credits" }, { label: "Small-model engine", href: "#engine" }, { label: "Free workspace", href: "#pricing" }] },
  { title: "Status", links: [{ label: "Pre-launch status", href: "#top" }, { label: "Planned pricing", href: "#pricing" }, { label: "Product roadmap", href: "#launch" }, { label: "Launch FAQ", href: "#faq" }] },
];

export function Footer({ onJoinWaitlist }: { onJoinWaitlist: () => void }) {
  return (
    <footer className="border-t border-white/[0.07] bg-ink">
      <div className="mx-auto max-w-[1240px] px-5 py-14 md:px-8 md:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_2fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-[290px] text-[11.5px] leading-relaxed text-muted">Kovaent is a very small AI project founded and owned by Ali. We are still building the foundation. Planned public launch: April 15, 2027.</p>
            <button onClick={onJoinWaitlist} className="group mt-6 inline-flex h-10 items-center gap-2 rounded-full border border-lime/20 bg-lime/[0.055] px-4 text-[10.5px] font-bold text-lime transition-colors hover:bg-lime/[0.1]">
              <Mail className="h-3.5 w-3.5" />Join launch updates<ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <div className="mt-6 flex items-center gap-2">
              {[{ icon: MessageCircle, label: "Community" }, { icon: Globe, label: "Website" }, { icon: Code2, label: "Developer updates" }].map((social) => (
                <a key={social.label} href="#launch" aria-label={social.label} className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.025] text-muted transition-colors hover:border-lime/25 hover:text-lime"><social.icon className="h-3.5 w-3.5" strokeWidth={1.8} /></a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="text-[8.5px] font-bold uppercase tracking-[0.16em] text-cream/45">{column.title}</h3>
                <ul className="mt-4 space-y-2.5">{column.links.map((link) => <li key={link.label}><a href={link.href} className="text-[10.5px] font-medium text-muted transition-colors hover:text-cream">{link.label}</a></li>)}</ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center">
          <p className="text-[9.5px] text-muted/55">© 2026 Kovaent · Founded and owned by Ali.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[9.5px] text-muted/55">
            <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-lime" />Foundation stage</span>
            <span className="hidden h-3 w-px bg-white/10 sm:block" />
            <span>Planned prices in USD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

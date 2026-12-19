import type { ReactNode } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { cn } from "../utils/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" className={cn("group inline-flex items-center gap-3", className)} aria-label="Kovaent home">
      <span className="logo-mark relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-[11px] border border-lime/30 bg-[#101a18] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_28px_-10px_rgba(86,255,211,0.6)]">
        <span className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(86,255,211,0.18),transparent_58%)]" aria-hidden="true" />
        <svg viewBox="0 0 32 32" className="relative h-[25px] w-[25px]" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="kovaent-k" x1="7" y1="5" x2="25" y2="27" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E6FFF6" />
              <stop offset="0.48" stopColor="#56FFD3" />
              <stop offset="1" stopColor="#88AAFF" />
            </linearGradient>
          </defs>
          <path d="M8.5 6.5v19" stroke="url(#kovaent-k)" strokeWidth="3.2" strokeLinecap="round" />
          <path d="m10 17 11.5-10.5M10 17l12.5 9" stroke="url(#kovaent-k)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M23.5 4.5v4M21.5 6.5h4" stroke="#56FFD3" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
          <circle cx="23" cy="26" r="1.5" fill="#88AAFF" />
        </svg>
        <span className="logo-glint absolute inset-y-0 left-[-60%] w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent" aria-hidden="true" />
      </span>
      <span className="relative text-[20px] font-extrabold tracking-[-0.055em] text-cream">
        kovaent<span className="text-lime">.</span>
      </span>
      <span className="ml-0.5 hidden rounded-full border border-white/10 bg-white/[0.025] px-1.5 py-0.5 text-[6.5px] font-bold uppercase tracking-[0.16em] text-muted sm:inline">Foundation</span>
    </a>
  );
}

export function Eyebrow({ children, className, icon = true }: { children: ReactNode; className?: string; icon?: boolean }) {
  return (
    <div className={cn("inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-muted", className)}>
      {icon && <Sparkles className="h-3.5 w-3.5 text-lime" strokeWidth={2.2} />}
      {children}
    </div>
  );
}

export function PrimaryButton({ children, className, arrow = true, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode; arrow?: boolean }) {
  return (
    <button className={cn("group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime px-6 text-[13px] font-bold text-ink transition-all duration-300 hover:bg-lime-soft hover:shadow-[0_10px_36px_-10px_rgba(86,255,211,0.55)] active:scale-[0.98]", className)} {...props}>
      {children}
      {arrow && <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.5} />}
    </button>
  );
}

export function GhostButton({ children, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={cn("group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.025] px-6 text-[13px] font-semibold text-cream transition-all duration-300 hover:border-white/25 hover:bg-white/[0.06] active:scale-[0.98]", className)} {...props}>{children}</button>;
}

export function CheckMark({ className }: { className?: string }) {
  return (
    <span className={cn("flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-lime/10 text-lime", className)} aria-hidden="true">
      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none"><path d="M2.2 6.2 4.7 8.7 9.8 3.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </span>
  );
}

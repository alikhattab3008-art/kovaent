import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "./ui";

const links = [
  { label: "Product", href: "#features" },
  { label: "Engine", href: "#engine" },
  { label: "Credits", href: "#credits" },
  { label: "Pricing", href: "#pricing" },
  { label: "Compare", href: "#compare" },
  { label: "Launch", href: "#launch" },
];

export default function Header({
  joined,
  onJoinWaitlist,
}: {
  joined: boolean;
  onJoinWaitlist: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-40 flex h-[33px] items-center justify-center whitespace-nowrap border-b border-lime/10 bg-lime/[0.055] px-3 text-center text-[8.5px] font-semibold tracking-[0.035em] text-cream/75 backdrop-blur-xl sm:text-[10px]">
        <span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-lime align-middle" />
        <span>Foundation stage · April 15, 2027</span>
        <span className="hidden sm:inline">&nbsp;— join the waitlist for 2,000 free credits.</span>
      </div>
      <header
        className={`fixed inset-x-0 top-[33px] z-40 border-b transition-colors duration-300 ${
          scrolled
            ? "border-white/[0.08] bg-ink/85 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between gap-6 px-5 md:px-8">
          <Logo />

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-[12px] font-semibold text-muted transition-colors duration-200 hover:text-cream after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-lime after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onJoinWaitlist}
              className="group inline-flex h-9 items-center gap-1.5 rounded-full bg-lime px-4 text-[11px] font-bold text-ink transition-all duration-300 hover:bg-lime-soft hover:shadow-[0_8px_28px_-8px_rgba(86,255,211,0.55)] active:scale-[0.98]"
            >
              <span className="sm:hidden">{joined ? "Saved" : "+2K"}</span>
              <span className="hidden sm:inline">{joined ? "Bonus saved" : "Claim 2K credits"}</span>
              {joined ? (
                <span className="h-1.5 w-1.5 rounded-full bg-ink" />
              ) : (
                <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              )}
            </button>
            <button
              onClick={() => setOpen((value) => !value)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-cream transition-colors hover:bg-white/[0.07] lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="animate-rise border-t border-white/[0.07] bg-ink/95 px-5 pb-6 pt-3 backdrop-blur-xl lg:hidden">
            <nav className="flex flex-col" aria-label="Mobile navigation">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-white/[0.06] py-3.5 text-sm font-semibold text-cream/85 transition-colors hover:text-lime"
                >
                  {link.label}
                  <span className="text-muted">↗</span>
                </a>
              ))}
            </nav>
            <button
              onClick={() => {
                setOpen(false);
                onJoinWaitlist();
              }}
              className="mt-5 h-11 w-full rounded-full bg-lime text-sm font-bold text-ink"
            >
              {joined ? "View waitlist preference" : "Claim 2,000 free credits"}
            </button>
          </div>
        )}
      </header>
    </>
  );
}

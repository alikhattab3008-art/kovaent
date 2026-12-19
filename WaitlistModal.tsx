import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  LoaderCircle,
  Mail,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { CONTACT_EMAIL, LAUNCH_DATE, plans, type Billing, type PlanId } from "../data/plans";
import { deliverWaitlist, isSupabaseConfigured, type DeliveryResult } from "../lib/supabase";

export type WaitlistEntry = {
  email: string;
  name: string;
  plan: PlanId;
  billing: Billing;
  joinedAt: string;
  delivery?: "database" | "email";
  notificationSent?: boolean;
};

const STORAGE_KEY = "kovaent-waitlist";

export function loadWaitlistEntry(): WaitlistEntry | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem("tubed-ai-waitlist");
    return value ? (JSON.parse(value) as WaitlistEntry) : null;
  } catch {
    return null;
  }
}

export function saveWaitlistEntry(entry: WaitlistEntry) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entry));
  } catch {
    // The confirmation still works if storage is unavailable in private browsing.
  }
}

export default function WaitlistModal({
  open,
  planId,
  billing,
  existingEntry,
  onClose,
  onSubmit,
}: {
  open: boolean;
  planId: PlanId;
  billing: Billing;
  existingEntry: WaitlistEntry | null;
  onClose: () => void;
  onSubmit: (entry: WaitlistEntry) => void;
}) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [selectedPlan, setSelectedPlan] = useState<PlanId>(planId);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);
  const [delivery, setDelivery] = useState<DeliveryResult | null>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const plan = plans.find((item) => item.id === selectedPlan) ?? plans[0];

  useEffect(() => {
    if (!open) return;
    setSelectedPlan(planId);
    setSubmitted(false);
    setCopied(false);
    setError("");
    setSending(false);
    setSendFailed(false);
    setDelivery(null);
    setEmail(existingEntry?.email ?? "");
    setName(existingEntry?.name ?? "");
  }, [open, planId]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => emailRef.current?.focus(), 80);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const price = plan.id === "free" ? 0 : billing === "yearly" ? plan.yearly : plan.monthly;
  const emailSubject = "Kovaent waitlist request";
  const emailBody = `Name: ${name || "Not provided"}\nEmail: ${email}\nPlan: ${plan.name}\nBilling preference: ${billing}\nWaitlist bonus: 2,000 credits\n\nPlease add me to the Kovaent launch waitlist.`;
  const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  async function submitWaitlist(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) {
      setError("Enter a valid email address.");
      return;
    }

    const entry: WaitlistEntry = {
      email: cleanEmail,
      name: name.trim(),
      plan: selectedPlan,
      billing,
      joinedAt: new Date().toISOString(),
    };

    setSending(true);
    setError("");
    setSendFailed(false);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12000);

    try {
      const result = await deliverWaitlist({ ...entry, company }, plan.name, controller.signal);
      const savedEntry: WaitlistEntry = {
        ...entry,
        delivery: result.channel,
        notificationSent: result.emailSent,
      };
      setDelivery(result);
      saveWaitlistEntry(savedEntry);
      onSubmit(savedEntry);
      setSubmitted(true);
    } catch {
      setSendFailed(true);
      setError("Automatic delivery failed. Use the Gmail button below — your details are already filled in.");
    } finally {
      window.clearTimeout(timeout);
      setSending(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-md sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="waitlist-title"
    >
      <motion.div
        initial={{ opacity: 0, y: 45, scale: 0.94, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
        exit={{ opacity: 0, y: 25, scale: 0.96 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformPerspective: 1000 }}
        className="relative my-auto w-full max-w-[480px] overflow-hidden rounded-[26px] border border-white/[0.13] bg-[#101216] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.95)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(100%_120%_at_50%_0%,rgba(86,255,211,0.13),transparent_70%)]"
          aria-hidden="true"
        />
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-muted transition-colors hover:border-white/20 hover:text-cream"
          aria-label="Close waitlist"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative p-6 sm:p-7">
          {submitted ? (
            <div className="py-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-lime text-ink shadow-[0_0_0_8px_rgba(86,255,211,0.07)]">
                <CheckCircle2 className="h-7 w-7" strokeWidth={2.2} />
              </div>
              <p className="mt-5 text-[9px] font-bold uppercase tracking-[0.18em] text-lime">
                You&apos;re on the list
              </p>
              <h2
                id="waitlist-title"
                className="mt-2 text-[28px] font-extrabold tracking-[-0.045em] text-cream"
              >
                2,000 credits reserved{name ? `, ${name.split(" ")[0]}` : ""}.
              </h2>
              <p className="mx-auto mt-2 max-w-[340px] text-[12px] leading-relaxed text-muted">
                {delivery?.channel === "database" ? (
                  <>Your <span className="font-semibold text-cream/85">{plan.name}</span> preference for <span className="font-semibold text-cream/85">{email}</span> is saved in Kovaent&apos;s private waitlist. {delivery.emailSent ? "Ali has also received an email notification." : "Your entry is stored; the owner email notification is pending."}</>
                ) : (
                  <>Your <span className="font-semibold text-cream/85">{plan.name}</span> preference was sent to Kovaent by email for <span className="font-semibold text-cream/85">{email}</span>. This deployment is using email-only delivery.</>
                )}{" "}
                Use the same email at launch to claim your bonus. No payment was taken.
              </p>

              <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 text-left">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[12px] font-bold text-cream">{plan.name} preference</p>
                    <p className="mt-0.5 text-[9.5px] text-muted">
                      {plan.id === "free"
                        ? "Free forever · no card required"
                        : `$${price}/mo at current ${billing} launch pricing`}
                    </p>
                  </div>
                  <span className="rounded-full bg-lime/10 px-2.5 py-1 text-[9px] font-bold text-lime">
                    {(plan.credits + 2000).toLocaleString()} at launch
                  </span>
                </div>
                <div className="my-3 h-px bg-white/[0.07]" />
                <ul className="space-y-2">
                  {plan.features.slice(0, 3).map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-[10.5px] text-cream/70">
                      <Check className="h-3 w-3 shrink-0 text-lime" strokeWidth={3} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={async () => {
                  const shareText = `Kovaent is planned to launch on ${LAUNCH_DATE}. Waitlist members get 2,000 free credits at launch.`;
                  try {
                    if (navigator.share) {
                      await navigator.share({ title: "Kovaent", text: shareText, url: window.location.href });
                    } else {
                      await navigator.clipboard.writeText(`${shareText} ${window.location.href}`);
                      setCopied(true);
                    }
                  } catch {
                    // Closing the native share sheet is not an error that needs UI.
                  }
                }}
                className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-lime text-[12.5px] font-bold text-ink transition-colors hover:bg-lime-soft"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? "Link copied" : "Share Kovaent"}
              </button>
              <button
                onClick={onClose}
                className="mt-3 text-[10px] font-semibold text-muted transition-colors hover:text-cream"
              >
                Back to the launch page
              </button>
              <p className="mt-4 text-[9px] leading-relaxed text-muted/50">
                {delivery?.channel === "database"
                  ? "Stored through Kovaent's private backend. Only the authenticated owner can read the waitlist. A local preference is also saved on this device."
                  : "Delivered through FormSubmit to kovaent.ai@gmail.com. No database write is claimed on this deployment. A local preference is saved on this device."}
              </p>
            </div>
          ) : (
            <>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime text-ink">
                <Bell className="h-[18px] w-[18px]" strokeWidth={2.2} />
              </div>
              <div className="mt-4 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.18em] text-lime">
                Planned launch · {LAUNCH_DATE}
              </div>
              <h2
                id="waitlist-title"
                className="mt-2 text-[28px] font-extrabold tracking-[-0.045em] text-cream"
              >
                Join the Kovaent waitlist.
              </h2>
              <p className="mt-2 text-[12px] leading-relaxed text-muted">
                Get occasional build updates and 2,000 free credits at launch. Choose a plan you
                might be interested in. No card and no charge before launch.
              </p>

              <div className="mt-5">
                <span className="mb-2 block text-[9.5px] font-semibold text-cream/65">
                  Plan you&apos;re interested in
                </span>
                <div className="grid grid-cols-4 gap-1 rounded-xl border border-white/[0.08] bg-white/[0.025] p-1">
                  {plans.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedPlan(item.id)}
                      aria-pressed={selectedPlan === item.id}
                      className={`h-9 rounded-lg px-1 text-[9.5px] font-bold transition-colors ${
                        selectedPlan === item.id
                          ? "bg-lime text-ink"
                          : "text-muted hover:bg-white/[0.05] hover:text-cream"
                      }`}
                    >
                      {item.id === "max" ? "Max" : item.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-lime" />
                  <span className="text-[10.5px] font-semibold text-cream/80">
                    {plan.credits.toLocaleString()} credits / month
                  </span>
                </div>
                <span className="text-[10.5px] font-bold text-cream">
                  {plan.id === "free" ? "Free" : `$${price}/mo`}
                </span>
              </div>

              <motion.div
                className="mt-3 flex items-center gap-3 rounded-xl border border-lime/20 bg-lime/[0.055] px-3.5 py-3"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.18 }}
              >
                <Sparkles className="h-4 w-4 shrink-0 text-lime" />
                <div>
                  <p className="text-[10.5px] font-bold text-lime">+2,000 credits, on the house</p>
                  <p className="mt-0.5 text-[8.5px] text-muted">One-time waitlist bonus. Free members start with 2,500.</p>
                </div>
              </motion.div>

              <form className="mt-5 space-y-3" onSubmit={submitWaitlist}>
                <label className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                  Company
                  <input type="text" name="company" tabIndex={-1} autoComplete="off" value={company} onChange={(event) => setCompany(event.target.value)} />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[9.5px] font-semibold text-cream/65">
                    First name <span className="font-normal text-muted/50">(optional)</span>
                  </span>
                  <input
                  type="text"
                  name="name"
                  value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Alex"
                    autoComplete="given-name"
                    className="h-11 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 text-[12.5px] text-cream outline-none transition-colors placeholder:text-muted/40 focus:border-lime/40 focus:bg-white/[0.05]"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[9.5px] font-semibold text-cream/65">
                    Email address
                  </span>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted/60" />
                    <input
                      ref={emailRef}
                      type="email"
                      name="email"
                      required
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        setError("");
                        setSendFailed(false);
                      }}
                      placeholder="you@example.com"
                      autoComplete="email"
                      className="h-11 w-full rounded-xl border border-white/10 bg-white/[0.03] pl-10 pr-3.5 text-[12.5px] text-cream outline-none transition-colors placeholder:text-muted/40 focus:border-lime/40 focus:bg-white/[0.05]"
                    />
                  </div>
                  {error && <p className="mt-1.5 text-[10px] leading-relaxed text-[#ff9f9f]">{error}</p>}
                  {sendFailed && (
                    <div className="mt-3 rounded-xl border border-lime/20 bg-lime/[0.04] p-3">
                      <a href={gmailUrl} target="_blank" rel="noreferrer" className="flex h-10 items-center justify-center gap-2 rounded-lg bg-cream text-[11px] font-bold text-ink transition-colors hover:bg-lime">
                        <Mail className="h-3.5 w-3.5" />Open Gmail &amp; send request<ExternalLink className="h-3 w-3" />
                      </a>
                      <p className="mt-2 text-center text-[8.5px] leading-relaxed text-muted">Gmail opens in a new tab. Review the message and press Send to complete your request.</p>
                      <a href={mailtoUrl} className="mt-2 block text-center text-[9px] font-semibold text-lime underline decoration-lime/30 underline-offset-4">Use a different email app</a>
                    </div>
                  )}
                </label>

                <button
                  type="submit"
                  disabled={sending}
                  className="group mt-1 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-lime text-[13px] font-bold text-ink transition-all duration-300 hover:bg-lime-soft active:scale-[0.99] disabled:cursor-wait disabled:opacity-70"
                >
                  {sending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
                  {sending ? "Sending your request…" : "Join waitlist"}
                  {!sending && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
                </button>
              </form>

              <p className="mt-3 text-center text-[8px] leading-relaxed text-muted/45">
                {isSupabaseConfigured
                  ? "Your signup goes to Kovaent's private database and triggers an owner email. No public list."
                  : `Your email and plan preference are sent to ${CONTACT_EMAIL} via FormSubmit. No public list.`}
              </p>

              <div className="mt-4 flex items-center justify-center gap-4 text-[9px] text-muted/60">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3" />
                  No payment taken
                </span>
                <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-1 transition-colors hover:text-lime">
                  <Mail className="h-3 w-3" />
                  {CONTACT_EMAIL}
                </a>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

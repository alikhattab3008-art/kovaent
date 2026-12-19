import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, LoaderCircle, MailCheck, UserRound } from "lucide-react";
import { Logo } from "./ui";
import { isSupabaseConfigured, supabase, deliverWaitlist } from "../lib/supabase";
import { createLocalAccount, loginLocalAccount, type AppSession } from "../lib/auth";
import { LAUNCH_DATE, OWNER_EMAIL, plans, type PlanId } from "../data/plans";
import { cn } from "../utils/cn";

export default function AuthPage({
  initialMode,
  initialPlan,
  onAuthenticated,
  onGuest,
  onExit,
}: {
  initialMode: "signup" | "login";
  initialPlan: PlanId;
  onAuthenticated: (session: AppSession) => void;
  onGuest: () => void;
  onExit: () => void;
}) {
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [plan, setPlan] = useState<PlanId>(initialPlan);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirmationEmail, setConfirmationEmail] = useState("");
  const isOwnerEmail = email.trim().toLowerCase() === OWNER_EMAIL;

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (password.length < 8) {
      setError("Use at least 8 characters for your password.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    setBusy(true);

    try {
      if (isSupabaseConfigured && supabase) {
        if (mode === "signup") {
          const { data, error: signUpError } = await supabase.auth.signUp({
            email: email.trim().toLowerCase(),
            password,
            options: { data: { name: name.trim(), plan } },
          });
          if (signUpError) throw signUpError;

          let waitlistStatus: AppSession["waitlistStatus"] = "pending";
          try {
            const controller = new AbortController();
            const timeout = window.setTimeout(() => controller.abort(), 12000);
            await deliverWaitlist(
              { email: email.trim().toLowerCase(), name: name.trim(), plan, billing: "yearly", joinedAt: new Date().toISOString() },
              plans.find((item) => item.id === plan)?.name ?? "Free",
              controller.signal
            );
            window.clearTimeout(timeout);
            waitlistStatus = "registered";
          } catch {
            // Account creation still succeeds if the separate waitlist notification is unavailable.
          }

          if (!data.session) {
            setConfirmationEmail(email.trim().toLowerCase());
            return;
          }
          onAuthenticated({
            mode: "cloud",
            email: data.user?.email ?? email.trim().toLowerCase(),
            name: name.trim() || data.user?.user_metadata?.name || "Kovaent user",
            plan,
            waitlistStatus,
          });
        } else {
          const { data, error: loginError } = await supabase.auth.signInWithPassword({
            email: email.trim().toLowerCase(),
            password,
          });
          if (loginError) throw loginError;
          onAuthenticated({
            mode: "cloud",
            email: data.user.email ?? email.trim().toLowerCase(),
            name: data.user.user_metadata?.name || "Kovaent user",
            plan: (data.user.user_metadata?.plan as PlanId) || "free",
            waitlistStatus: "pending",
          });
        }
      } else {
        const session = mode === "signup"
          ? await createLocalAccount(name, email, password, plan)
          : await loginLocalAccount(email, password);
        onAuthenticated(session);
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0b0c0b] text-cream">
      <header className="border-b border-white/10">
        <div className="mx-auto flex h-[70px] max-w-[1120px] items-center justify-between px-5 md:px-8">
          <Logo />
          <button onClick={onExit} className="inline-flex items-center gap-2 text-[10.5px] font-semibold text-muted hover:text-cream"><ArrowLeft className="h-3.5 w-3.5" />Back to site</button>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1000px] gap-12 px-5 py-12 md:px-8 md:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="hidden lg:block">
          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-lime">Early Kovaent preview</p>
          <h1 className="mt-4 text-[38px] font-extrabold leading-[1.05] tracking-[-0.045em]">Start with an account, or just look around.</h1>
          <p className="mt-5 max-w-[390px] text-[12.5px] leading-[1.8] text-muted">The public launch is planned for {LAUNCH_DATE}. For now, you can try the local workspace and simple offline tools. AI generation is not live yet.</p>
          <ul className="mt-7 space-y-3">
            {["Save notes in your browser", "Try simple text tools", "Choose a plan preference"].map((item) => <li key={item} className="flex items-center gap-2 text-[11px] text-muted"><Check className="h-3.5 w-3.5 text-lime" />{item}</li>)}
          </ul>
        </div>

        <section className="rounded-xl border border-white/10 bg-[#111310] p-6 sm:p-8">
          {confirmationEmail ? (
            <div className="py-6 text-center">
              <MailCheck className="mx-auto h-8 w-8 text-lime" />
              <h2 className="mt-5 text-[25px] font-extrabold tracking-[-0.04em]">Check your inbox.</h2>
              <p className="mx-auto mt-3 max-w-[330px] text-[11.5px] leading-relaxed text-muted">Supabase sent a confirmation link to <span className="text-cream">{confirmationEmail}</span>. Confirm it, then come back and log in.</p>
              <button onClick={() => { setConfirmationEmail(""); setMode("login"); }} className="mt-6 h-10 rounded-lg bg-lime px-5 text-[11px] font-bold text-[#0b0c0b]">Back to log in</button>
              <button onClick={onGuest} className="mt-4 block w-full text-[10px] font-semibold text-muted hover:text-cream">Continue as guest instead</button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 rounded-lg border border-white/10 bg-[#0b0c0b] p-1">
                {(["signup", "login"] as const).map((item) => <button key={item} onClick={() => { setMode(item); setError(""); }} className={cn("h-9 rounded-md text-[11px] font-semibold", mode === item ? "bg-cream text-[#0b0c0b]" : "text-muted hover:text-cream")}>{item === "signup" ? "Create account" : "Log in"}</button>)}
              </div>

              <div className="mt-6">
                <h2 className="text-[24px] font-extrabold tracking-[-0.04em]">{mode === "signup" ? "Create your account." : "Welcome back."}</h2>
                <p className="mt-2 text-[10.5px] leading-relaxed text-muted">{isSupabaseConfigured ? "Your account uses Supabase Auth. Signup also requests your waitlist spot and 2,000-credit launch bonus." : "Cloud accounts are not connected in this preview. A local account will be saved only in this browser and will not join the online waitlist."}</p>
              </div>

              <form onSubmit={submit} className="mt-6 space-y-4">
                {mode === "signup" && (
                  <label className="block"><span className="mb-1.5 block text-[10px] font-semibold text-cream/70">First name <span className="font-normal text-muted">(optional)</span></span><input value={name} onChange={(event) => setName(event.target.value)} autoComplete="given-name" className="h-11 w-full rounded-lg border border-white/10 bg-[#0b0c0b] px-3 text-[12px] text-cream outline-none focus:border-lime/40" placeholder="Ali" /></label>
                )}
                <label className="block"><span className="mb-1.5 block text-[10px] font-semibold text-cream/70">Email</span><input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" className="h-11 w-full rounded-lg border border-white/10 bg-[#0b0c0b] px-3 text-[12px] text-cream outline-none focus:border-lime/40" placeholder="you@example.com" /></label>
                <label className="block"><span className="mb-1.5 block text-[10px] font-semibold text-cream/70">Password</span><input type="password" required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={mode === "signup" ? "new-password" : "current-password"} className="h-11 w-full rounded-lg border border-white/10 bg-[#0b0c0b] px-3 text-[12px] text-cream outline-none focus:border-lime/40" placeholder="At least 8 characters" /></label>
                {!isSupabaseConfigured && mode === "login" && isOwnerEmail && (
                  <p className="rounded-lg border border-lime/15 bg-lime/[0.035] p-3 text-[9.5px] leading-relaxed text-muted">First owner login on this browser? Your local account will be initialized automatically as Ali using this password, then the owner dashboard will be available in your workspace.</p>
                )}
                {mode === "signup" && (
                  <label className="block"><span className="mb-1.5 block text-[10px] font-semibold text-cream/70">Plan preference</span><select value={plan} onChange={(event) => setPlan(event.target.value as PlanId)} className="h-11 w-full rounded-lg border border-white/10 bg-[#0b0c0b] px-3 text-[12px] text-cream outline-none focus:border-lime/40">{plans.map((item) => <option key={item.id} value={item.id}>{item.name}{item.id === "free" ? " — $0" : ` — $${item.monthly}/mo`}</option>)}</select></label>
                )}
                {error && <p className="rounded-lg border border-[#ff9f9f]/20 bg-[#ff9f9f]/[0.05] p-3 text-[10px] leading-relaxed text-[#ff9f9f]">{error}</p>}
                <button disabled={busy} className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-lime text-[11.5px] font-bold text-[#0b0c0b] transition-colors hover:bg-lime-soft disabled:cursor-wait disabled:opacity-60">{busy ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}{busy ? "Please wait…" : mode === "signup" ? "Create account" : "Log in"}</button>
              </form>

              <div className="my-5 flex items-center gap-3"><span className="h-px flex-1 bg-white/10" /><span className="text-[8px] uppercase tracking-[0.12em] text-muted">or</span><span className="h-px flex-1 bg-white/10" /></div>
              <button onClick={onGuest} className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/15 text-[11px] font-semibold text-cream transition-colors hover:bg-white/[0.04]"><UserRound className="h-4 w-4" />Continue as guest</button>
              <p className="mt-4 text-center text-[8.5px] leading-relaxed text-muted/65">{isSupabaseConfigured ? "Guest notes stay in this browser. Cloud accounts use Supabase; no Gmail page is opened." : "Local preview passwords are salted and hashed, but this is not production authentication. Use a unique preview password."}</p>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

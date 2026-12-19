import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Database,
  Download,
  LoaderCircle,
  LockKeyhole,
  LogOut,
  RefreshCw,
  Search,
  ShieldCheck,
} from "lucide-react";
import { Logo } from "./ui";
import { isSupabaseConfigured, supabase } from "../lib/supabase";
import { OWNER_EMAIL, plans } from "../data/plans";
import { cn } from "../utils/cn";

type WaitlistRow = {
  id: string;
  created_at: string;
  updated_at: string;
  email: string;
  name: string;
  plan: "free" | "plus" | "ultra" | "max";
  billing: "monthly" | "yearly";
  bonus_credits: number;
  source: string;
  notification_sent_at: string | null;
  notification_error: string | null;
};

export default function OwnerDashboard({ onExit }: { onExit: () => void }) {
  const [checkingSession, setCheckingSession] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [email, setEmail] = useState(OWNER_EMAIL);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [rows, setRows] = useState<WaitlistRow[]>([]);
  const [loadingRows, setLoadingRows] = useState(false);
  const [dataError, setDataError] = useState("");
  const [query, setQuery] = useState("");
  const [planFilter, setPlanFilter] = useState("all");
  const isOwner = userEmail?.toLowerCase() === OWNER_EMAIL;

  useEffect(() => {
    if (!supabase) {
      setCheckingSession(false);
      return;
    }
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setUserEmail(data.session?.user.email?.toLowerCase() ?? null);
      setCheckingSession(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      setUserEmail(session?.user.email?.toLowerCase() ?? null);
      setCheckingSession(false);
    });
    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const loadRows = useCallback(async () => {
    if (!supabase || !isOwner) return;
    setLoadingRows(true);
    setDataError("");
    const { data, error } = await supabase
      .from("waitlist")
      .select("id,created_at,updated_at,email,name,plan,billing,bonus_credits,source,notification_sent_at,notification_error")
      .order("created_at", { ascending: false })
      .limit(5000);
    if (error) setDataError(error.message);
    else setRows((data ?? []) as WaitlistRow[]);
    setLoadingRows(false);
  }, [isOwner]);

  useEffect(() => {
    if (isOwner) void loadRows();
    else setRows([]);
  }, [isOwner, loadRows]);

  const filteredRows = useMemo(() => {
    const search = query.trim().toLowerCase();
    return rows.filter((row) => {
      const matchesSearch = !search || row.email.toLowerCase().includes(search) || row.name.toLowerCase().includes(search);
      const matchesPlan = planFilter === "all" || row.plan === planFilter;
      return matchesSearch && matchesPlan;
    });
  }, [rows, query, planFilter]);

  async function login(event: FormEvent) {
    event.preventDefault();
    if (!supabase) return;
    setLoggingIn(true);
    setLoginError("");
    const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim().toLowerCase(), password });
    if (error) setLoginError(error.message);
    else setUserEmail(data.user?.email?.toLowerCase() ?? null);
    setLoggingIn(false);
    setPassword("");
  }

  async function signOut() {
    if (!supabase) return;
    await supabase.auth.signOut();
    setUserEmail(null);
    setRows([]);
  }

  function exportCsv() {
    const columns = ["id", "created_at", "email", "name", "plan", "billing", "bonus_credits", "notification_sent_at", "notification_error", "source"] as const;
    const escape = (value: unknown) => `"${String(value ?? "").replace(/"/g, '""')}"`;
    const csv = [columns.join(","), ...filteredRows.map((row) => columns.map((column) => escape(row[column])).join(","))].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `kovaent-waitlist-${new Date().toISOString().slice(0, 10)}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  if (!isSupabaseConfigured || !supabase) {
    return (
      <div className="min-h-screen bg-[#0b0c0b] px-5 py-8 text-cream">
        <div className="mx-auto max-w-[720px]">
          <Logo />
          <div className="mt-16 rounded-xl border border-white/10 bg-[#111310] p-6 sm:p-8">
            <Database className="h-6 w-6 text-lime" />
            <h1 className="mt-5 text-[28px] font-extrabold tracking-[-0.04em]">Owner dashboard needs Supabase.</h1>
            <p className="mt-3 text-[12px] leading-relaxed text-muted">No private database is connected to this deployment yet. Visitors can still use clearly labeled local accounts or guest mode; the site will not pretend their preview account is stored in a cloud database.</p>
            <ol className="mt-6 list-decimal space-y-2 pl-5 text-[11px] leading-relaxed text-muted">
              <li>Run <code className="text-cream">supabase/schema.sql</code> in your Supabase SQL Editor.</li>
              <li>Deploy the <code className="text-cream">waitlist-signup</code> Edge Function and add its secrets.</li>
              <li>Set <code className="text-cream">VITE_SUPABASE_URL</code> and <code className="text-cream">VITE_SUPABASE_PUBLISHABLE_KEY</code> in the site environment.</li>
              <li>Create the Supabase Auth user <code className="text-cream">{OWNER_EMAIL}</code> with your private owner password.</li>
            </ol>
            <p className="mt-5 text-[10px] leading-relaxed text-muted">Full instructions are in <code className="text-cream">WAITLIST_SETUP.md</code>. Secret keys must never be added to the website.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="https://supabase.com/dashboard" target="_blank" rel="noreferrer" className="inline-flex h-10 items-center rounded-lg bg-lime px-4 text-[10.5px] font-bold text-[#0b0c0b]">Open Supabase dashboard</a>
              <button onClick={onExit} className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 px-4 text-[10.5px] font-semibold text-cream hover:bg-white/[0.04]"><ArrowLeft className="h-4 w-4" />Back to Kovaent</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0c0b] text-cream">
      <header className="border-b border-white/10">
        <div className="mx-auto flex h-[70px] max-w-[1180px] items-center justify-between px-5 md:px-8">
          <Logo />
          <button onClick={onExit} className="inline-flex items-center gap-2 text-[10.5px] font-semibold text-muted hover:text-cream"><ArrowLeft className="h-3.5 w-3.5" />Public site</button>
        </div>
      </header>

      <main className="mx-auto max-w-[1180px] px-5 py-10 md:px-8 md:py-14">
        {checkingSession ? (
          <div className="flex min-h-[50vh] items-center justify-center gap-2 text-[12px] text-muted"><LoaderCircle className="h-4 w-4 animate-spin" />Checking owner session…</div>
        ) : !userEmail ? (
          <div className="mx-auto max-w-[400px] pt-8">
            <LockKeyhole className="h-6 w-6 text-lime" />
            <h1 className="mt-5 text-[28px] font-extrabold tracking-[-0.04em]">Owner login</h1>
            <p className="mt-2 text-[11.5px] leading-relaxed text-muted">Sign in with the Kovaent owner account. There is no public registration.</p>
            <form onSubmit={login} className="mt-7 space-y-4">
              <label className="block"><span className="mb-1.5 block text-[10px] font-semibold text-cream/70">Email</span><input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="h-11 w-full rounded-lg border border-white/10 bg-[#111310] px-3 text-[12px] text-cream outline-none focus:border-lime/40" autoComplete="username" /></label>
              <label className="block"><span className="mb-1.5 block text-[10px] font-semibold text-cream/70">Password</span><input type="password" required value={password} onChange={(event) => setPassword(event.target.value)} className="h-11 w-full rounded-lg border border-white/10 bg-[#111310] px-3 text-[12px] text-cream outline-none focus:border-lime/40" autoComplete="current-password" /></label>
              {loginError && <p className="text-[10px] leading-relaxed text-[#ff9f9f]">{loginError}</p>}
              <button disabled={loggingIn} className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-lime text-[11.5px] font-bold text-[#0b0c0b] disabled:opacity-60">{loggingIn && <LoaderCircle className="h-4 w-4 animate-spin" />}{loggingIn ? "Signing in…" : "Sign in"}</button>
            </form>
            <p className="mt-5 flex items-start gap-2 text-[9px] leading-relaxed text-muted"><ShieldCheck className="mt-0.5 h-3 w-3 shrink-0 text-lime" />Database reads are restricted again by row-level security, not just this login screen.</p>
          </div>
        ) : !isOwner ? (
          <div className="mx-auto max-w-[440px] pt-8 text-center">
            <LockKeyhole className="mx-auto h-6 w-6 text-[#ffb787]" />
            <h1 className="mt-5 text-[26px] font-extrabold">This account does not have owner access.</h1>
            <p className="mt-3 text-[11.5px] leading-relaxed text-muted">Only {OWNER_EMAIL} can read Kovaent waitlist entries.</p>
            <button onClick={signOut} className="mt-6 h-10 rounded-lg border border-white/15 px-4 text-[11px] font-semibold">Sign out</button>
          </div>
        ) : (
          <>
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div><p className="text-[9px] font-bold uppercase tracking-[0.15em] text-lime">Private owner dashboard</p><h1 className="mt-2 text-[32px] font-extrabold tracking-[-0.045em]">Waitlist signups</h1><p className="mt-2 text-[10.5px] text-muted">Signed in as {userEmail}</p></div>
              <div className="flex gap-2"><button onClick={() => void loadRows()} disabled={loadingRows} className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/10 px-3 text-[10px] font-semibold text-cream hover:bg-white/[0.04]"><RefreshCw className={cn("h-3.5 w-3.5", loadingRows && "animate-spin")} />Refresh</button><button onClick={signOut} className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/10 px-3 text-[10px] font-semibold text-muted hover:text-cream"><LogOut className="h-3.5 w-3.5" />Sign out</button></div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[{ label: "Signups", value: rows.length }, { label: "Free plan", value: rows.filter((row) => row.plan === "free").length }, { label: "Credits reserved", value: rows.reduce((sum, row) => sum + row.bonus_credits, 0).toLocaleString() }, { label: "Emails sent", value: rows.filter((row) => row.notification_sent_at).length }].map((stat) => <div key={stat.label} className="rounded-xl border border-white/10 bg-[#111310] p-4"><p className="text-[22px] font-extrabold tracking-[-0.04em] text-cream">{stat.value}</p><p className="mt-1 text-[9px] text-muted">{stat.label}</p></div>)}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <label className="relative flex-1"><Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name or email" className="h-10 w-full rounded-lg border border-white/10 bg-[#111310] pl-9 pr-3 text-[11px] text-cream outline-none placeholder:text-muted/50 focus:border-lime/35" aria-label="Search waitlist" /></label>
              <select value={planFilter} onChange={(event) => setPlanFilter(event.target.value)} className="h-10 rounded-lg border border-white/10 bg-[#111310] px-3 text-[10.5px] text-cream outline-none" aria-label="Filter by plan"><option value="all">All plans</option>{plans.map((plan) => <option key={plan.id} value={plan.id}>{plan.name}</option>)}</select>
              <button onClick={exportCsv} disabled={!filteredRows.length} className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-cream px-4 text-[10.5px] font-bold text-[#0b0c0b] disabled:cursor-not-allowed disabled:opacity-40"><Download className="h-3.5 w-3.5" />Export CSV</button>
            </div>

            {dataError && <div className="mt-5 rounded-lg border border-[#ff9f9f]/20 bg-[#ff9f9f]/[0.05] p-3 text-[10.5px] text-[#ff9f9f]">{dataError}</div>}

            <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-[#111310]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] border-collapse text-left">
                  <thead><tr className="border-b border-white/10 text-[8px] font-bold uppercase tracking-[0.12em] text-muted"><th className="px-4 py-3">Person</th><th className="px-4 py-3">Plan</th><th className="px-4 py-3">Joined</th><th className="px-4 py-3">Bonus</th><th className="px-4 py-3">Owner email</th></tr></thead>
                  <tbody>
                    {filteredRows.map((row) => <tr key={row.id} className="border-b border-white/[0.07] last:border-0"><td className="px-4 py-4"><p className="text-[11px] font-semibold text-cream">{row.name || "No name"}</p><a href={`mailto:${row.email}`} className="mt-1 block text-[9.5px] text-muted hover:text-lime">{row.email}</a></td><td className="px-4 py-4"><p className="text-[10.5px] font-semibold capitalize text-cream">{row.plan === "max" ? "Ultra Max" : row.plan}</p><p className="mt-1 text-[8.5px] capitalize text-muted">{row.billing}</p></td><td className="px-4 py-4 text-[9.5px] text-muted">{new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(row.created_at))}</td><td className="px-4 py-4 text-[10px] font-semibold text-lime">+{row.bonus_credits.toLocaleString()}</td><td className="px-4 py-4">{row.notification_sent_at ? <span className="inline-flex items-center gap-1.5 text-[9px] font-semibold text-lime"><CheckCircle2 className="h-3.5 w-3.5" />Sent</span> : <span className="text-[9px] text-[#ffb787]" title={row.notification_error ?? "Notification pending"}>Pending{row.notification_error ? " · hover for detail" : ""}</span>}</td></tr>)}
                  </tbody>
                </table>
              </div>
              {!loadingRows && !filteredRows.length && <div className="px-5 py-14 text-center"><Database className="mx-auto h-5 w-5 text-muted" /><p className="mt-3 text-[11px] font-semibold text-cream">{rows.length ? "No entries match these filters." : "No waitlist signups yet."}</p><p className="mt-1 text-[9.5px] text-muted">{rows.length ? "Try another search or plan." : "New signups will appear here after you refresh."}</p></div>}
              {loadingRows && <div className="flex items-center justify-center gap-2 px-5 py-14 text-[10px] text-muted"><LoaderCircle className="h-4 w-4 animate-spin" />Loading private entries…</div>}
            </div>
            <p className="mt-4 text-[8.5px] leading-relaxed text-muted/60">Showing up to 5,000 entries. CSV export includes the current search and plan filter. RLS policy: SELECT only for {OWNER_EMAIL}.</p>
          </>
        )}
      </main>
    </div>
  );
}

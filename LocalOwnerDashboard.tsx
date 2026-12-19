import { useMemo, useState } from "react";
import { ArrowLeft, Database, Download, Search, ShieldCheck, Users } from "lucide-react";
import { Logo } from "./ui";
import { listLocalAccounts, type AppSession } from "../lib/auth";
import { OWNER_EMAIL } from "../data/plans";

export default function LocalOwnerDashboard({ session, onExit }: { session: AppSession; onExit: () => void }) {
  const [accounts, setAccounts] = useState(() => listLocalAccounts());
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();
    return accounts.filter((account) => !search || account.email.includes(search) || account.name.toLowerCase().includes(search));
  }, [accounts, query]);

  function exportCsv() {
    const escape = (value: string) => `"${value.replace(/"/g, '""')}"`;
    const rows = [
      "name,email,plan,created_at,storage",
      ...filtered.map((account) => [account.name, account.email, account.plan, account.createdAt, "local-browser"].map(escape).join(",")),
    ];
    const url = URL.createObjectURL(new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `kovaent-local-accounts-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
  }

  return (
    <div className="min-h-screen bg-[#0b0c0b] text-cream">
      <header className="border-b border-white/10">
        <div className="mx-auto flex h-[70px] max-w-[1120px] items-center justify-between px-5 md:px-8">
          <Logo />
          <button onClick={onExit} className="inline-flex items-center gap-2 text-[10.5px] font-semibold text-muted hover:text-cream"><ArrowLeft className="h-3.5 w-3.5" />Back to account</button>
        </div>
      </header>
      <main className="mx-auto max-w-[1120px] px-5 py-10 md:px-8 md:py-14">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.15em] text-lime"><ShieldCheck className="h-3.5 w-3.5" />Ali · Local owner access</p>
            <h1 className="mt-2 text-[32px] font-extrabold tracking-[-0.045em]">Owner dashboard</h1>
            <p className="mt-2 text-[10.5px] text-muted">Signed in as {session.email}</p>
          </div>
          <button onClick={() => setAccounts(listLocalAccounts())} className="h-9 rounded-lg border border-white/10 px-3 text-[10px] font-semibold text-cream hover:bg-white/[0.04]">Refresh</button>
        </div>

        <div className="mt-6 rounded-xl border border-lime/15 bg-lime/[0.035] p-4 text-[10px] leading-relaxed text-muted">
          This preview shows local accounts created in this browser only. It is not the online waitlist database. Cloud signups and cross-device access require the secured Supabase owner dashboard.
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          {[{ label: "Local accounts", value: accounts.length, icon: Users }, { label: "Free preferences", value: accounts.filter((account) => account.plan === "free").length, icon: Database }, { label: "Owner account", value: accounts.some((account) => account.email === OWNER_EMAIL) ? "Ready" : "Not created", icon: ShieldCheck }].map((stat) => (
            <div key={stat.label} className="rounded-xl border border-white/10 bg-[#111310] p-4"><stat.icon className="h-3.5 w-3.5 text-lime" /><p className="mt-3 text-[20px] font-extrabold tracking-[-0.04em] text-cream">{stat.value}</p><p className="mt-1 text-[8.5px] text-muted">{stat.label}</p></div>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <label className="relative flex-1"><Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search local accounts" className="h-10 w-full rounded-lg border border-white/10 bg-[#111310] pl-9 pr-3 text-[11px] text-cream outline-none placeholder:text-muted/50 focus:border-lime/35" /></label>
          <button onClick={exportCsv} disabled={!filtered.length} className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-cream px-4 text-[10.5px] font-bold text-[#0b0c0b] disabled:opacity-40"><Download className="h-3.5 w-3.5" />Export CSV</button>
        </div>

        <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-[#111310]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] border-collapse text-left">
              <thead><tr className="border-b border-white/10 text-[8px] font-bold uppercase tracking-[0.12em] text-muted"><th className="px-4 py-3">Name</th><th className="px-4 py-3">Email</th><th className="px-4 py-3">Plan</th><th className="px-4 py-3">Created</th></tr></thead>
              <tbody>{filtered.map((account) => <tr key={account.id} className="border-b border-white/[0.07] last:border-0"><td className="px-4 py-4 text-[10.5px] font-semibold text-cream">{account.name}{account.email === OWNER_EMAIL && <span className="ml-2 text-[8px] font-bold text-lime">OWNER</span>}</td><td className="px-4 py-4 text-[10px] text-muted">{account.email}</td><td className="px-4 py-4 text-[10px] capitalize text-cream">{account.plan}</td><td className="px-4 py-4 text-[9.5px] text-muted">{new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(account.createdAt))}</td></tr>)}</tbody>
            </table>
          </div>
          {!filtered.length && <div className="px-5 py-12 text-center"><Users className="mx-auto h-5 w-5 text-muted" /><p className="mt-3 text-[11px] font-semibold text-cream">{accounts.length ? "No accounts match your search." : "No local accounts yet."}</p><p className="mt-1 text-[9.5px] text-muted">Create an account from the public site, then refresh this page.</p></div>}
        </div>
        <p className="mt-4 text-[8.5px] leading-relaxed text-muted/60">Password hashes are never shown or exported. Local preview ownership is not a replacement for production Supabase Auth and row-level security.</p>
      </main>
    </div>
  );
}

import { useMemo, useState, type FormEvent } from "react";
import {
  Check,
  Clipboard,
  Download,
  FileText,
  LogOut,
  Plus,
  Save,
  ShieldCheck,
  Trash2,
  UserRound,
} from "lucide-react";
import { Logo } from "./ui";
import { isOwnerSession, type AppSession } from "../lib/auth";
import { LAUNCH_DATE, plans, type PlanId } from "../data/plans";
import { cn } from "../utils/cn";

type Note = { id: string; title: string; body: string; updatedAt: string };

export default function Workspace({
  session,
  onSessionChange,
  onSignOut,
  onCreateAccount,
  onOpenOwner,
}: {
  session: AppSession;
  onSessionChange: (session: AppSession) => void;
  onSignOut: () => void;
  onCreateAccount: () => void;
  onOpenOwner: () => void;
}) {
  const storageKey = `kovaent-notes-${session.mode}-${session.email}`;
  const [notes, setNotes] = useState<Note[]>(() => {
    try { return JSON.parse(localStorage.getItem(storageKey) ?? "[]") as Note[]; } catch { return []; }
  });
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [toolText, setToolText] = useState("");
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState("");
  const plan = plans.find((item) => item.id === session.plan) ?? plans[0];
  const words = useMemo(() => toolText.trim() ? toolText.trim().split(/\s+/).length : 0, [toolText]);

  function persist(next: Note[]) {
    setNotes(next);
    localStorage.setItem(storageKey, JSON.stringify(next));
  }

  function saveNote(event: FormEvent) {
    event.preventDefault();
    if (!title.trim() && !body.trim()) return;
    const next = editingId
      ? notes.map((note) => note.id === editingId ? { ...note, title: title.trim() || "Untitled note", body: body.trim(), updatedAt: new Date().toISOString() } : note)
      : [{ id: crypto.randomUUID(), title: title.trim() || "Untitled note", body: body.trim(), updatedAt: new Date().toISOString() }, ...notes];
    persist(next);
    setTitle("");
    setBody("");
    setEditingId(null);
    setNotice(editingId ? "Note updated." : "Note saved in this browser.");
  }

  function editNote(note: Note) {
    setEditingId(note.id);
    setTitle(note.title);
    setBody(note.body);
    setNotice("");
  }

  function cleanSpacing() {
    const cleaned = toolText
      .split("\n")
      .map((line) => line.trim().replace(/[\t ]+/g, " "))
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
    setToolText(cleaned);
    setNotice("Extra spaces cleaned.");
  }

  function makeActionList() {
    const lines = toolText.split("\n").map((line) => line.trim()).filter(Boolean);
    setToolText(lines.map((line) => `- [ ] ${line.replace(/^(?:[-*•]|\d+[.)])\s*/, "")}`).join("\n"));
    setNotice("Lines converted to an action list.");
  }

  async function copyText() {
    if (!toolText) return;
    try {
      if (navigator.clipboard) await navigator.clipboard.writeText(toolText);
      else throw new Error("Clipboard API unavailable");
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = toolText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }

  function downloadText() {
    if (!toolText) return;
    const url = URL.createObjectURL(new Blob([toolText], { type: "text/plain;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "kovaent-notes.txt";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
  }

  return (
    <div className="min-h-screen bg-[#0b0c0b] text-cream">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0b0c0b]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[70px] max-w-[1120px] items-center justify-between px-5 md:px-8">
          <Logo />
          <div className="flex items-center gap-3">
            <span className="hidden text-[10px] text-muted sm:block">{session.mode === "guest" ? "Guest preview" : session.email}</span>
            <button onClick={onSignOut} className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/10 px-3 text-[10px] font-semibold text-muted hover:text-cream"><LogOut className="h-3.5 w-3.5" />{session.mode === "guest" ? "Exit guest" : "Sign out"}</button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1120px] px-5 py-10 md:px-8 md:py-14">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-lime">Kovaent preview workspace</p>
            <h1 className="mt-2 text-[32px] font-extrabold tracking-[-0.045em]">Welcome{session.name ? `, ${session.name.split(" ")[0]}` : ""}.</h1>
            <p className="mt-2 text-[11px] text-muted">Planned public launch: {LAUNCH_DATE}</p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/10 bg-[#111310] px-3 py-2 text-[9.5px] font-semibold text-muted"><UserRound className="h-3.5 w-3.5 text-lime" />{session.mode === "cloud" ? "Cloud account" : session.mode === "local" ? "Local browser account" : "Guest mode"}</span>
        </div>

        <div className="mt-6 rounded-xl border border-white/10 bg-[#111310] p-4 text-[10.5px] leading-relaxed text-muted">
          AI generation is not live yet. This preview gives you working notes and offline text tools. Your preview data stays in this browser{session.mode === "cloud" ? "; only your account login uses Supabase" : ""}.
        </div>

        {session.mode === "guest" && (
          <div className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-lime/20 bg-lime/[0.04] p-4 sm:flex-row sm:items-center">
            <p className="text-[10.5px] text-muted">You&apos;re browsing as a guest. Create an account if you want a separate login.</p>
            <button onClick={onCreateAccount} className="h-9 shrink-0 rounded-lg bg-lime px-4 text-[10px] font-bold text-[#0b0c0b]">Create account</button>
          </div>
        )}

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <section className="rounded-xl border border-white/10 bg-[#111310] p-5 sm:p-6">
            <div className="flex items-center justify-between"><div><h2 className="text-[15px] font-bold text-cream">Quick notes</h2><p className="mt-1 text-[9.5px] text-muted">Saved locally for this {session.mode === "guest" ? "guest session" : "account"}.</p></div><FileText className="h-4 w-4 text-lime" /></div>
            <form onSubmit={saveNote} className="mt-5 space-y-3">
              <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Note title" className="h-10 w-full rounded-lg border border-white/10 bg-[#0b0c0b] px-3 text-[11.5px] text-cream outline-none placeholder:text-muted/45 focus:border-lime/35" />
              <textarea value={body} onChange={(event) => setBody(event.target.value)} placeholder="Write something you want to keep…" rows={5} className="w-full resize-y rounded-lg border border-white/10 bg-[#0b0c0b] p-3 text-[11.5px] leading-relaxed text-cream outline-none placeholder:text-muted/45 focus:border-lime/35" />
              <div className="flex items-center justify-between gap-3">
                <button disabled={!title.trim() && !body.trim()} className="inline-flex h-9 items-center gap-2 rounded-lg bg-lime px-4 text-[10px] font-bold text-[#0b0c0b] disabled:cursor-not-allowed disabled:opacity-40"><Save className="h-3.5 w-3.5" />{editingId ? "Update note" : "Save note"}</button>
                {editingId && <button type="button" onClick={() => { setEditingId(null); setTitle(""); setBody(""); }} className="text-[9.5px] text-muted hover:text-cream">Cancel edit</button>}
              </div>
            </form>

            <div className="mt-6 space-y-2.5">
              {notes.map((note) => (
                <article key={note.id} className="rounded-lg border border-white/[0.08] bg-[#0b0c0b] p-3.5">
                  <div className="flex items-start justify-between gap-3"><div><h3 className="text-[11px] font-semibold text-cream">{note.title}</h3><p className="mt-1 text-[8px] text-muted">{new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(note.updatedAt))}</p></div><div className="flex gap-1"><button onClick={() => editNote(note)} className="rounded-md px-2 py-1 text-[8.5px] font-semibold text-muted hover:bg-white/[0.05] hover:text-cream">Edit</button><button onClick={() => persist(notes.filter((item) => item.id !== note.id))} className="flex h-6 w-6 items-center justify-center rounded-md text-muted hover:bg-white/[0.05] hover:text-[#ff9f9f]" aria-label={`Delete ${note.title}`}><Trash2 className="h-3 w-3" /></button></div></div>
                  {note.body && <p className="mt-3 whitespace-pre-wrap text-[10px] leading-relaxed text-muted">{note.body}</p>}
                </article>
              ))}
              {!notes.length && <div className="rounded-lg border border-dashed border-white/10 py-8 text-center"><Plus className="mx-auto h-4 w-4 text-muted" /><p className="mt-2 text-[10px] text-muted">No notes yet. Save your first one above.</p></div>}
            </div>
          </section>

          <aside className="space-y-4">
            <section className="rounded-xl border border-white/10 bg-[#111310] p-5">
              <h2 className="text-[13px] font-bold text-cream">Plan preference</h2>
              <select value={session.plan} onChange={(event) => onSessionChange({ ...session, plan: event.target.value as PlanId })} className="mt-4 h-10 w-full rounded-lg border border-white/10 bg-[#0b0c0b] px-3 text-[11px] text-cream outline-none focus:border-lime/35">{plans.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
              <div className="mt-4 border-t border-white/[0.08] pt-4"><p className="text-[9px] text-muted">Planned monthly credits</p><p className="mt-1 text-[22px] font-extrabold text-cream">{plan.credits.toLocaleString()}</p><p className="mt-1 text-[9px] text-muted">{plan.id === "free" ? "$0 forever" : `$${plan.monthly}/month after launch`}</p></div>
            </section>
            <section className="rounded-xl border border-white/10 bg-[#111310] p-5">
              <h2 className="text-[13px] font-bold text-cream">Waitlist bonus</h2>
              <p className="mt-3 text-[20px] font-extrabold text-lime">+2,000</p>
              <p className={cn("mt-2 text-[9.5px] leading-relaxed", session.waitlistStatus === "registered" ? "text-lime" : "text-muted")}>{session.waitlistStatus === "registered" ? "Your online waitlist registration and bonus are saved." : session.waitlistStatus === "pending" ? "Your account exists, but online waitlist confirmation is pending." : session.waitlistStatus === "local-only" ? "Local accounts do not join the online waitlist. Connect Supabase to enable registration." : "Guest mode has not joined the online waitlist."}</p>
            </section>
            {isOwnerSession(session) && (
              <section className="rounded-xl border border-lime/20 bg-lime/[0.035] p-5">
                <ShieldCheck className="h-4 w-4 text-lime" />
                <h2 className="mt-3 text-[13px] font-bold text-cream">Owner access</h2>
                <p className="mt-2 text-[9.5px] leading-relaxed text-muted">Open your private dashboard for account and waitlist administration.</p>
                <button onClick={onOpenOwner} className="mt-4 h-9 w-full rounded-lg bg-lime text-[10px] font-bold text-[#0b0c0b]">Open owner dashboard</button>
              </section>
            )}
          </aside>
        </div>

        <section className="mt-6 rounded-xl border border-white/10 bg-[#111310] p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center"><div><h2 className="text-[15px] font-bold text-cream">Offline text tools</h2><p className="mt-1 text-[9.5px] text-muted">Simple deterministic tools, not AI generation.</p></div><div className="text-[9px] text-muted">{words} words · {toolText.length} characters</div></div>
          <textarea value={toolText} onChange={(event) => setToolText(event.target.value)} rows={7} placeholder="Paste text here to clean spacing or turn each line into an action item…" className="mt-5 w-full resize-y rounded-lg border border-white/10 bg-[#0b0c0b] p-3 font-mono text-[11px] leading-relaxed text-cream outline-none placeholder:font-sans placeholder:text-muted/45 focus:border-lime/35" />
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={cleanSpacing} disabled={!toolText} className="h-9 rounded-lg border border-white/15 px-3 text-[9.5px] font-semibold text-cream hover:bg-white/[0.04] disabled:opacity-40">Clean spacing</button>
            <button onClick={makeActionList} disabled={!toolText} className="h-9 rounded-lg border border-white/15 px-3 text-[9.5px] font-semibold text-cream hover:bg-white/[0.04] disabled:opacity-40">Make action list</button>
            <button onClick={() => void copyText()} disabled={!toolText} className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/15 px-3 text-[9.5px] font-semibold text-cream hover:bg-white/[0.04] disabled:opacity-40">{copied ? <Check className="h-3.5 w-3.5 text-lime" /> : <Clipboard className="h-3.5 w-3.5" />}{copied ? "Copied" : "Copy"}</button>
            <button onClick={downloadText} disabled={!toolText} className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/15 px-3 text-[9.5px] font-semibold text-cream hover:bg-white/[0.04] disabled:opacity-40"><Download className="h-3.5 w-3.5" />Download .txt</button>
          </div>
        </section>

        {notice && <div className="fixed bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-lg border border-white/10 bg-[#20231f] px-4 py-3 text-[10px] text-cream shadow-xl">{notice}<button onClick={() => setNotice("")} className="ml-2 text-muted hover:text-cream">×</button></div>}
      </main>
    </div>
  );
}

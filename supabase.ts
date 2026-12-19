import { createClient } from "@supabase/supabase-js";
import type { Billing, PlanId } from "../data/plans";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const publishableKey = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY) as string | undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && publishableKey);
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl!, publishableKey!, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    })
  : null;

export type WaitlistPayload = {
  email: string;
  name: string;
  plan: PlanId;
  billing: Billing;
  joinedAt: string;
  company?: string;
};

export type DeliveryResult = {
  channel: "database" | "email";
  emailSent: boolean;
};

const waitlistEndpoint =
  (import.meta.env.VITE_WAITLIST_ENDPOINT as string | undefined) ||
  (supabaseUrl ? `${supabaseUrl}/functions/v1/waitlist-signup` : "");

export async function deliverWaitlist(
  entry: WaitlistPayload,
  planName: string,
  signal?: AbortSignal
): Promise<DeliveryResult> {
  if (waitlistEndpoint && supabaseUrl) {
    const response = await fetch(waitlistEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(publishableKey ? { apikey: publishableKey } : {}),
      },
      signal,
      body: JSON.stringify({
        email: entry.email,
        name: entry.name,
        plan: entry.plan,
        billing: entry.billing,
        source: window.location.href,
        company: entry.company ?? "",
      }),
    });
    const result = (await response.json().catch(() => ({}))) as {
      ok?: boolean;
      emailSent?: boolean;
      error?: string;
    };
    if (!response.ok || !result.ok) {
      throw new Error(result.error || "The private waitlist service could not save your request.");
    }
    return { channel: "database", emailSent: Boolean(result.emailSent) };
  }

  // Honest fallback for a static preview without Supabase configured.
  // This sends an email but does not claim to have written to a database.
  const response = await fetch("https://formsubmit.co/ajax/kovaent.ai@gmail.com", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    signal,
    body: JSON.stringify({
      _subject: `Kovaent waitlist — ${planName}`,
      _template: "table",
      _captcha: "false",
      _honey: entry.company ?? "",
      _url: window.location.href,
      name: entry.name || "Not provided",
      email: entry.email,
      plan: planName,
      billing: entry.billing,
      bonus: "2,000 launch credits",
      joinedAt: entry.joinedAt,
    }),
  });
  const result = (await response.json().catch(() => ({ success: response.ok }))) as {
    success?: boolean | string;
  };
  if (!response.ok || result.success === false || result.success === "false") {
    throw new Error("The email fallback could not send your request.");
  }
  return { channel: "email", emailSent: true };
}

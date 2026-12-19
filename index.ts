const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const NOTIFY_EMAIL = Deno.env.get("KOVAENT_NOTIFICATION_EMAIL") ?? "kovaent.ai@gmail.com";
const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY") ?? "";
const RESEND_FROM_EMAIL = Deno.env.get("RESEND_FROM_EMAIL") ?? "Kovaent Waitlist <onboarding@resend.dev>";
const ALLOWED_ORIGIN = Deno.env.get("ALLOWED_ORIGIN") ?? "*";

function serverKey() {
  const modernKeys = Deno.env.get("SUPABASE_SECRET_KEYS");
  if (modernKeys) {
    try {
      const keys = JSON.parse(modernKeys) as Record<string, string>;
      if (keys.default) return keys.default;
    } catch {
      // Fall through to the legacy key if the new key list is malformed.
    }
  }
  return Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? Deno.env.get("SUPABASE_SECRET_KEY") ?? "";
}

const SECRET_KEY = serverKey();
const allowedPlans = new Set(["free", "plus", "ultra", "max"]);
const allowedBilling = new Set(["monthly", "yearly"]);

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

function json(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(), "Content-Type": "application/json" },
  });
}

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;",
  })[character] ?? character);
}

async function databaseRequest(path: string, init: RequestInit) {
  return fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: SECRET_KEY,
      // Legacy service-role keys are JWTs and need both headers. New secret
      // keys must be sent only through apikey, per Supabase's key migration.
      ...(SECRET_KEY.startsWith("eyJ") ? { Authorization: `Bearer ${SECRET_KEY}` } : {}),
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  });
}

async function recordNotification(email: string, sentAt: string | null, error: string | null) {
  await databaseRequest(`waitlist?email=eq.${encodeURIComponent(email)}`, {
    method: "PATCH",
    body: JSON.stringify({ notification_sent_at: sentAt, notification_error: error }),
  });
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders() });
  if (request.method !== "POST") return json({ ok: false, error: "Method not allowed." }, 405);
  if (!SUPABASE_URL || !SECRET_KEY) return json({ ok: false, error: "Database secrets are not configured." }, 500);
  if (Number(request.headers.get("content-length") ?? 0) > 12000) return json({ ok: false, error: "Request too large." }, 413);

  try {
    const body = await request.json() as {
      email?: string;
      name?: string;
      plan?: string;
      billing?: string;
      source?: string;
      company?: string;
    };

    // Honeypot: bots see a generic success but nothing is stored or emailed.
    if (body.company) return json({ ok: true, emailSent: false });

    const email = (body.email ?? "").trim().toLowerCase();
    const name = (body.name ?? "").trim().slice(0, 100);
    const plan = (body.plan ?? "").trim();
    const billing = (body.billing ?? "").trim();
    const source = (body.source ?? "").trim().slice(0, 500);

    if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 254) {
      return json({ ok: false, error: "Enter a valid email address." }, 400);
    }
    if (!allowedPlans.has(plan) || !allowedBilling.has(billing)) {
      return json({ ok: false, error: "Invalid plan preference." }, 400);
    }

    const writeResponse = await databaseRequest("waitlist?on_conflict=email", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify({
        email,
        name,
        plan,
        billing,
        bonus_credits: 2000,
        source,
        updated_at: new Date().toISOString(),
        notification_sent_at: null,
        notification_error: null,
      }),
    });

    if (!writeResponse.ok) {
      const detail = await writeResponse.text();
      console.error("Waitlist database write failed", writeResponse.status, detail);
      return json({ ok: false, error: "Your request could not be saved. Please try again." }, 502);
    }

    if (!RESEND_API_KEY) {
      await recordNotification(email, null, "RESEND_API_KEY is not configured");
      return json({ ok: true, emailSent: false });
    }

    const safeEmail = escapeHtml(email);
    const safeName = escapeHtml(name || "Not provided");
    const safePlan = escapeHtml(plan);
    const safeBilling = escapeHtml(billing);
    const safeSource = escapeHtml(source || "Not provided");

    try {
      const emailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: RESEND_FROM_EMAIL,
          to: [NOTIFY_EMAIL],
          reply_to: email,
          subject: `Kovaent waitlist: ${email}`,
          html: `<h2>New Kovaent waitlist signup</h2><table cellpadding="7" style="border-collapse:collapse"><tr><td><b>Email</b></td><td>${safeEmail}</td></tr><tr><td><b>Name</b></td><td>${safeName}</td></tr><tr><td><b>Plan</b></td><td>${safePlan}</td></tr><tr><td><b>Billing</b></td><td>${safeBilling}</td></tr><tr><td><b>Bonus</b></td><td>2,000 launch credits</td></tr><tr><td><b>Source</b></td><td>${safeSource}</td></tr></table>`,
        }),
      });

      if (!emailResponse.ok) {
        const detail = await emailResponse.text();
        console.error("Resend notification failed", emailResponse.status, detail);
        await recordNotification(email, null, `Resend ${emailResponse.status}: ${detail.slice(0, 500)}`);
        return json({ ok: true, emailSent: false });
      }

      await recordNotification(email, new Date().toISOString(), null);
      return json({ ok: true, emailSent: true });
    } catch (emailError) {
      console.error("Email notification error", emailError);
      await recordNotification(email, null, "Email provider request failed");
      return json({ ok: true, emailSent: false });
    }
  } catch (error) {
    console.error("Waitlist function error", error);
    return json({ ok: false, error: "Invalid request. Please try again." }, 400);
  }
});

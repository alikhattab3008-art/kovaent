export type PlanId = "free" | "plus" | "ultra" | "max";
export type Billing = "monthly" | "yearly";

export type Plan = {
  id: PlanId;
  name: string;
  tagline: string;
  description: string;
  monthly: number;
  yearly: number;
  yearlyTotal: number;
  credits: number;
  multiplier: string;
  tag?: string;
  popular?: boolean;
  cta: string;
  features: string[];
};

export const BASE_CREDITS = 1000;
export const WAITLIST_BONUS = 2000;
export const LAUNCH_DATE = "April 15, 2027";
export const CONTACT_EMAIL = "kovaent.ai@gmail.com";
export const OWNER_EMAIL = "ali.khattab3008@gmail.com";

export const creditRates = {
  fast: 0.2,
  grounded: 1,
  verified: 3,
  swarm: 5,
} as const;

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    tagline: "Small model. Real utility.",
    description: "Up to 2,500 fast chats monthly, with tools that help the model stay on task.",
    monthly: 0,
    yearly: 0,
    yearlyTotal: 0,
    credits: 500,
    multiplier: "Free forever",
    cta: "Claim 2,500 launch credits",
    features: [
      "500 credits every month",
      "2,000 extra credits for waitlist members",
      "Kova 1.5B + smart prompt enhancer",
      "1 focused agent & basic file chat",
      "8K context, 3 projects & 2 GB memory",
      "20 MB uploads & community support",
    ],
  },
  {
    id: "plus",
    name: "Plus",
    tagline: "Better answers, same tiny model.",
    description: "Ground answers in your files, add structure, and keep more work in context.",
    monthly: 12,
    yearly: 9,
    yearlyTotal: 108,
    credits: 2000,
    multiplier: "2× base",
    cta: "Get Plus at launch",
    features: [
      "2× base usage every month",
      "Everything in Free, plus:",
      "3 agents with clean task handoffs",
      "Source-grounded answers & citations",
      "16K context + custom instructions",
      "10 projects, 25 GB & 5 parallel tasks",
    ],
  },
  {
    id: "ultra",
    name: "Ultra",
    tagline: "For work that needs a second look.",
    description: "More agents, longer context, and verification passes for fewer confident mistakes.",
    monthly: 24,
    yearly: 19,
    yearlyTotal: 228,
    credits: 4000,
    multiplier: "4× base",
    tag: "Best quality system",
    popular: true,
    cta: "Get Ultra at launch",
    features: [
      "4× base usage every month",
      "Everything in Plus, plus:",
      "10 agents + reusable workflows",
      "Verification passes & structured outputs",
      "32K context, priority tools & memory",
      "50 GB, unlimited projects & 20 tasks",
    ],
  },
  {
    id: "max",
    name: "Ultra Max",
    tagline: "For early supporters who need more.",
    description: "Higher limits, custom workflows, and first access to each improvement.",
    monthly: 48,
    yearly: 38,
    yearlyTotal: 456,
    credits: 8000,
    multiplier: "8× base",
    tag: "Early access",
    cta: "Reserve Ultra Max",
    features: [
      "8× base usage every month",
      "Everything in Ultra, plus:",
      "25 focused agents + custom workflows",
      "Custom evaluation sets for repeated tasks",
      "14-day early access to new model builds",
      "250 GB, API & direct founder feedback",
    ],
  },
];

export type CompareCell = string | boolean;

export type CompareRow = {
  label: string;
  values: [CompareCell, CompareCell, CompareCell, CompareCell];
  hint?: string;
};

export type CompareGroup = {
  group: string;
  rows: CompareRow[];
};

export const compareGroups: CompareGroup[] = [
  {
    group: "Usage & limits",
    rows: [
      { label: "Monthly credits", values: ["500", "2,000", "4,000", "8,000"] },
      { label: "Waitlist launch bonus", values: ["+2,000", "+2,000", "+2,000", "+2,000"] },
      { label: "Usage multiplier", values: ["Free", "2× base", "4× base", "8× base"] },
      { label: "Parallel tasks", values: ["1", "5", "20", "50"] },
      { label: "Project memory", values: ["2 GB", "25 GB", "50 GB", "250 GB"] },
      { label: "Unused credit rollover", values: [false, false, "1 cycle", "3 cycles"] },
    ],
  },
  {
    group: "Focused agents",
    rows: [
      { label: "Active agents", values: ["1", "3", "10", "25"] },
      { label: "Agent workflows", values: ["Starter", "Guided", "Reusable", "Custom + evals"] },
      { label: "Human approval steps", values: [true, true, true, "Priority"] },
    ],
  },
  {
    group: "Small-model quality toolkit",
    rows: [
      { label: "Smart prompt enhancer", values: [true, true, true, true] },
      { label: "Source-grounded answers", values: [false, true, true, true] },
      { label: "Citations & structured outputs", values: [false, "Citations", true, true] },
      { label: "Verification passes", values: [false, false, true, true] },
      { label: "Working context", values: ["8K", "16K", "32K", "32K + packing"] },
      { label: "Custom evaluation sets", values: [false, false, "Basic", "Custom"] },
    ],
  },
  {
    group: "Workspace & tools",
    rows: [
      { label: "Active projects", values: ["3", "10", "Unlimited", "Unlimited"] },
      { label: "Custom instructions", values: [false, true, true, true] },
      { label: "File uploads", values: ["20 MB", "100 MB", "500 MB", "2 GB"] },
      { label: "Shareable outputs", values: [true, true, true, true] },
      { label: "API access", values: [false, false, false, true] },
    ],
  },
  {
    group: "Models, speed & support",
    rows: [
      { label: "Kova 1.5B · Qwen-based", values: [true, true, true, true] },
      {
        label: "New model build early access",
        values: [false, false, false, "14 days early"],
        hint: "Test improvements before the wider rollout.",
      },
      { label: "Compute queue", values: ["Shared", "Standard", "Priority", "Highest priority"] },
      { label: "Support", values: ["Community", "Email", "Priority chat", "Direct founder feedback"] },
      { label: "Cancel anytime", values: [true, true, true, true] },
    ],
  },
];

export const faqs = [
  {
    q: "Is Kovaent available right now?",
    a: "Not yet — Kovaent is still in the foundation stage. Our planned public launch is April 15, 2027. We are a very small project, so the first version will be simple and may be rough. Join the waitlist for occasional honest updates. We will not take payment before launch.",
  },
  {
    q: "Why use a small 1.5B model?",
    a: "Because small can be fast, affordable, and genuinely useful when the task is focused. Kovaent uses a Qwen-based 1.5B model with prompt optimization, retrieval, tools, structured outputs, and optional verification. It is designed for summaries, extraction, classification, focused drafting, and repeatable workflows — not pretending to be the world's smartest model.",
  },
  {
    q: "What is Kovaent not good at?",
    a: "A 1.5B model can miss nuance, hallucinate, and struggle with advanced math, ambiguous research, long reasoning chains, and high-stakes decisions. Kovaent reduces those problems with sources, tools, and verification, but does not eliminate them. Keep a human in the loop for important work.",
  },
  {
    q: "How do I get the 2,000 free waitlist credits?",
    a: "Join the waitlist before public launch and create your Kovaent account with the same email when invited. We add 2,000 bonus credits once, on top of your plan's normal monthly allowance. Free waitlist members start with 2,500 credits. The bonus costs nothing and requires no card.",
  },
  {
    q: "Is the Free plan actually useful?",
    a: "Yes. Free includes 500 credits every month, forever. Fast chats cost just 0.2 credits, so 500 credits can cover up to 2,500 standard chats. Free also includes the smart prompt enhancer, basic file chat, one focused agent, and three projects.",
  },
  {
    q: "What does each action cost?",
    a: "Planned rates are lightweight: 0.2 credits for a fast chat, 1 credit for a source-grounded answer, 3 credits for a verified multi-pass answer, and focused agent runs from 5 credits depending on tools and steps. You see the estimated cost before every run.",
  },
  {
    q: "What do the agents actually do?",
    a: "Agents handle narrow jobs such as finding relevant file passages, formatting an answer, checking required fields, or calling a calculator. They are not autonomous digital employees. Kovaent keeps their tasks focused and adds approval steps where mistakes would matter.",
  },
  {
    q: "Who is building Kovaent?",
    a: "Kovaent is founded and owned by Ali. It is a very small, early-stage project currently in the foundation stage. There is no large team or public product yet — just the basics being built carefully, with honest updates along the way.",
  },
  {
    q: "Will I be charged if I join the waitlist?",
    a: "Never. The waitlist only asks for your email and sends your request to kovaent.ai@gmail.com. Paid plans will not be charged until launch and until you explicitly subscribe. Final pricing will always be shown first.",
  },
];

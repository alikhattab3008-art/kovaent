import { OWNER_EMAIL, type PlanId } from "../data/plans";

export type AccountMode = "guest" | "local" | "cloud";
export type WaitlistStatus = "registered" | "pending" | "local-only" | "guest";

export type AppSession = {
  mode: AccountMode;
  email: string;
  name: string;
  plan: PlanId;
  waitlistStatus: WaitlistStatus;
};

type LocalAccount = {
  id: string;
  email: string;
  name: string;
  plan: PlanId;
  salt: string;
  passwordHash: string;
  createdAt: string;
};

const ACCOUNTS_KEY = "kovaent-local-accounts-v1";
const SESSION_KEY = "kovaent-session-v1";

function bytesToHex(bytes: ArrayBuffer | Uint8Array) {
  const array = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  return Array.from(array, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function hashPassword(password: string, saltHex: string) {
  const encoder = new TextEncoder();
  const salt = new Uint8Array((saltHex.match(/.{2}/g) ?? []).map((byte) => parseInt(byte, 16)));
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations: 120000, hash: "SHA-256" },
    key,
    256
  );
  return bytesToHex(bits);
}

function readAccounts(): LocalAccount[] {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) ?? "[]") as LocalAccount[];
  } catch {
    return [];
  }
}

function writeAccounts(accounts: LocalAccount[]) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

export async function createLocalAccount(name: string, email: string, password: string, plan: PlanId): Promise<AppSession> {
  const normalizedEmail = email.trim().toLowerCase();
  const accounts = readAccounts();
  if (accounts.some((account) => account.email === normalizedEmail)) {
    throw new Error("A local account with this email already exists. Try logging in instead.");
  }
  const salt = bytesToHex(crypto.getRandomValues(new Uint8Array(16)));
  const passwordHash = await hashPassword(password, salt);
  const account: LocalAccount = {
    id: crypto.randomUUID(),
    email: normalizedEmail,
    name: name.trim() || "Kovaent user",
    plan,
    salt,
    passwordHash,
    createdAt: new Date().toISOString(),
  };
  writeAccounts([...accounts, account]);
  return { mode: "local", email: account.email, name: account.name, plan, waitlistStatus: "local-only" };
}

export async function loginLocalAccount(email: string, password: string): Promise<AppSession> {
  const normalizedEmail = email.trim().toLowerCase();
  const account = readAccounts().find((item) => item.email === normalizedEmail);
  if (!account && normalizedEmail === OWNER_EMAIL) {
    // First local owner login initializes Ali's account on this browser. The
    // entered password is salted and hashed like every other local account;
    // no owner password is hardcoded in the frontend.
    return createLocalAccount("Ali", normalizedEmail, password, "max");
  }
  if (!account) throw new Error("No local account uses this email. Create an account first.");
  const passwordHash = await hashPassword(password, account.salt);
  if (passwordHash !== account.passwordHash) throw new Error("That password does not match this local account.");
  return { mode: "local", email: account.email, name: account.name, plan: account.plan, waitlistStatus: "local-only" };
}

export function isOwnerSession(session: AppSession | null) {
  return Boolean(session && session.mode !== "guest" && session.email.toLowerCase() === OWNER_EMAIL);
}

export function listLocalAccounts() {
  return readAccounts().map(({ id, email, name, plan, createdAt }) => ({ id, email, name, plan, createdAt }));
}

export function updateLocalAccountPlan(email: string, plan: PlanId) {
  const accounts = readAccounts();
  const index = accounts.findIndex((account) => account.email === email.toLowerCase());
  if (index >= 0) {
    accounts[index] = { ...accounts[index], plan };
    writeAccounts(accounts);
  }
}

export function saveSession(session: AppSession) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function loadSession(): AppSession | null {
  try {
    const value = localStorage.getItem(SESSION_KEY);
    return value ? (JSON.parse(value) as AppSession) : null;
  } catch {
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

export function guestSession(): AppSession {
  return { mode: "guest", email: "guest@local.kovaent", name: "Guest", plan: "free", waitlistStatus: "guest" };
}

import { useEffect, useState } from "react";
import SimpleSite from "./SimpleSite";
import AuthPage from "./components/AuthPage";
import Workspace from "./components/Workspace";
import OwnerDashboard from "./components/OwnerDashboard";
import LocalOwnerDashboard from "./components/LocalOwnerDashboard";
import {
  clearSession,
  guestSession,
  isOwnerSession,
  loadSession,
  saveSession,
  updateLocalAccountPlan,
  type AppSession,
} from "./lib/auth";
import { supabase } from "./lib/supabase";
import type { PlanId } from "./data/plans";

type Route = "site" | "auth" | "app" | "owner";

function currentRoute(): Route {
  if (window.location.hash === "#owner") return "owner";
  if (window.location.hash === "#auth") return "auth";
  if (window.location.hash === "#app") return "app";
  return "site";
}

export default function App() {
  const [route, setRoute] = useState<Route>(currentRoute);
  const [session, setSession] = useState<AppSession | null>(() => loadSession());
  const [authMode, setAuthMode] = useState<"signup" | "login">("signup");
  const [selectedPlan, setSelectedPlan] = useState<PlanId>("free");

  useEffect(() => {
    const sync = () => setRoute(currentRoute());
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  function navigate(next: Route) {
    const hash = next === "site" ? "#top" : `#${next}`;
    if (window.location.hash === hash) setRoute(next);
    else window.location.hash = hash;
  }

  function startGuest() {
    const guest = guestSession();
    saveSession(guest);
    setSession(guest);
    navigate("app");
  }

  function getStarted(plan?: PlanId) {
    if (session) {
      navigate("app");
      return;
    }
    if (plan) setSelectedPlan(plan);
    setAuthMode("signup");
    navigate("auth");
  }

  function login() {
    if (session) {
      navigate("app");
      return;
    }
    setAuthMode("login");
    navigate("auth");
  }

  function authenticated(next: AppSession) {
    saveSession(next);
    setSession(next);
    // New accounts can keep browsing the normal site while logged in.
    // Returning users go straight to their workspace.
    navigate(authMode === "signup" ? "site" : "app");
  }

  function updateSession(next: AppSession) {
    saveSession(next);
    setSession(next);
    if (next.mode === "local") updateLocalAccountPlan(next.email, next.plan);
    if (next.mode === "cloud" && supabase) {
      void supabase.auth.updateUser({ data: { plan: next.plan } });
    }
  }

  function signOut() {
    if (session?.mode === "cloud" && supabase) void supabase.auth.signOut();
    clearSession();
    setSession(null);
    navigate("site");
  }

  if (route === "owner") {
    if (session?.mode === "local" && isOwnerSession(session)) {
      return <LocalOwnerDashboard session={session} onExit={() => navigate("app")} />;
    }
    return <OwnerDashboard onExit={() => navigate(session ? "app" : "site")} />;
  }

  if (route === "app" && session) {
    return (
      <Workspace
        key={`${session.mode}-${session.email}`}
        session={session}
        onSessionChange={updateSession}
        onSignOut={signOut}
        onOpenOwner={() => navigate("owner")}
        onCreateAccount={() => {
          clearSession();
          setSession(null);
          setAuthMode("signup");
          navigate("auth");
        }}
      />
    );
  }

  if (route === "auth" || route === "app") {
    return (
      <AuthPage
        initialMode={route === "app" ? "login" : authMode}
        initialPlan={selectedPlan}
        onAuthenticated={authenticated}
        onGuest={startGuest}
        onExit={() => navigate("site")}
      />
    );
  }

  return (
    <SimpleSite
      onGetStarted={getStarted}
      onLogin={login}
      onGuest={startGuest}
      hasSession={Boolean(session)}
    />
  );
}

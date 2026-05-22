import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { UserSchema } from "@insforge/sdk";
import { setSessionAccessToken } from "../lib/api";
import { insforge } from "../lib/insforge";

type AuthView = "signIn" | "signUp" | "verify";

function userDisplayName(user: UserSchema) {
  const profile = user.profile as { name?: string } | undefined;
  return profile?.name || user.email?.split("@")[0] || "Scholar";
}

interface AuthContextValue {
  user: UserSchema | null;
  loading: boolean;
  authView: AuthView;
  setAuthView: (view: AuthView) => void;
  pendingEmail: string;
  setPendingEmail: (email: string) => void;
  signIn: (email: string, password: string) => Promise<string | null>;
  signUp: (email: string, password: string, name: string) => Promise<string | null>;
  verifyEmail: (email: string, otp: string) => Promise<string | null>;
  resendVerification: (email: string) => Promise<string | null>;
  signInWithOAuth: (provider: "google" | "github") => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

async function ensureUserRecords(user: UserSchema, displayName?: string) {
  const name = displayName?.trim() || userDisplayName(user);

  const { data: existingProfile } = await insforge.database
    .from("profiles")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();

  if (!existingProfile) {
    await insforge.database.from("profiles").insert([
      { id: user.id, display_name: name },
    ]);
  }

  const { data: existingStats } = await insforge.database
    .from("user_stats")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!existingStats) {
    await insforge.database.from("user_stats").insert([
      {
        user_id: user.id,
        solved_count: 0,
        total_submissions: 0,
        success_rate: 0,
        weak_topics: ["Recursion", "Dynamic Programming"],
        strong_topics: ["Arrays", "Stacks"],
        streak: 1,
        coins: 100,
        badges: ["Novice Scholar"],
      },
    ]);
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserSchema | null>(null);
  const [loading, setLoading] = useState(true);
  const [authView, setAuthView] = useState<AuthView>("signIn");
  const [pendingEmail, setPendingEmail] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function hydrate() {
      const { data: refreshed } = await insforge.auth.refreshSession();
      if (cancelled) return;

      if (refreshed?.accessToken) {
        setSessionAccessToken(refreshed.accessToken);
      }

      const { data, error } = await insforge.auth.getCurrentUser();
      if (cancelled) return;

      if (!error && data?.user) {
        await ensureUserRecords(data.user);
        setUser(data.user);
      } else {
        setUser(null);
        setSessionAccessToken(null);
      }
      setLoading(false);
    }

    void hydrate();
    return () => {
      cancelled = true;
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const { data, error } = await insforge.auth.signInWithPassword({
      email,
      password,
    });
    if (error) return error.message;
    if (data?.accessToken) setSessionAccessToken(data.accessToken);
    if (data?.user) {
      await ensureUserRecords(data.user);
      setUser(data.user);
    }
    return null;
  }, []);

  const signUp = useCallback(
    async (email: string, password: string, name: string) => {
      const redirectTo = `${window.location.origin}`;
      const { data, error } = await insforge.auth.signUp({
        email,
        password,
        name,
        redirectTo,
      });
      if (error) return error.message;

      if (data?.requireEmailVerification) {
        setPendingEmail(email);
        setAuthView("verify");
        return null;
      }

      if (data?.accessToken) setSessionAccessToken(data.accessToken);
      if (data?.user) {
        await ensureUserRecords(data.user, name);
        setUser(data.user);
      }
      return null;
    },
    []
  );

  const verifyEmail = useCallback(async (email: string, otp: string) => {
    const { data, error } = await insforge.auth.verifyEmail({ email, otp });
    if (error) return error.message;
    if (data?.accessToken) setSessionAccessToken(data.accessToken);
    if (data?.user) {
      await ensureUserRecords(data.user);
      setUser(data.user);
      setAuthView("signIn");
    }
    return null;
  }, []);

  const resendVerification = useCallback(async (email: string) => {
    const { error } = await insforge.auth.resendVerificationEmail({
      email,
      redirectTo: window.location.origin,
    });
    return error?.message ?? null;
  }, []);

  const signInWithOAuth = useCallback(async (provider: "google" | "github") => {
    await insforge.auth.signInWithOAuth({
      provider,
      redirectTo: window.location.origin,
    });
  }, []);

  const signOut = useCallback(async () => {
    await insforge.auth.signOut();
    setSessionAccessToken(null);
    setUser(null);
    setAuthView("signIn");
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        authView,
        setAuthView,
        pendingEmail,
        setPendingEmail,
        signIn,
        signUp,
        verifyEmail,
        resendVerification,
        signInWithOAuth,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

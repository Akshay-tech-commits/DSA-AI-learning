import { useState } from "react";
import { Github, Loader2, Mail, Sparkles } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

export default function AuthPanel() {
  const {
    authView,
    setAuthView,
    pendingEmail,
    signIn,
    signUp,
    verifyEmail,
    resendVerification,
    signInWithOAuth,
  } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setSubmitting(true);

    try {
      if (authView === "verify") {
        const err = await verifyEmail(pendingEmail || email, otp);
        if (err) setError(err);
        else setInfo("Email verified. Welcome to DSA Mentor AI!");
      } else if (authView === "signUp") {
        const err = await signUp(email, password, name);
        if (err) setError(err);
        else if (pendingEmail) {
          setInfo("Check your email for a verification code.");
        }
      } else {
        const err = await signIn(email, password);
        if (err) setError(err);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-[#060813] text-gray-100 p-4 sm:p-6">
      <div className="w-full max-w-md rounded-2xl border border-slate-800/80 bg-[#080b18] p-5 sm:p-8 shadow-2xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-indigo-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">DSA Mentor AI</h1>
            <p className="text-xs text-gray-500">Sign in to save your progress</p>
          </div>
        </div>

        <div className="flex gap-2 mb-6">
          {(["signIn", "signUp"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setAuthView(tab);
                setError(null);
                setInfo(null);
              }}
              className={`flex-1 py-2 text-xs font-bold uppercase rounded-lg transition-colors ${
                authView === tab
                  ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/30"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              {tab === "signIn" ? "Sign In" : "Sign Up"}
            </button>
          ))}
        </div>

        {authView === "verify" && (
          <p className="text-sm text-indigo-300 mb-4">
            Enter the 6-digit code sent to <strong>{pendingEmail}</strong>
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {authView === "signUp" && (
            <input
              type="text"
              placeholder="Display name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 text-sm focus:outline-none focus:border-indigo-500"
              required
            />
          )}

          {authView !== "verify" && (
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 text-sm focus:outline-none focus:border-indigo-500"
              required
            />
          )}

          {authView !== "verify" && (
            <input
              type="password"
              placeholder="Password (min 6 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 text-sm focus:outline-none focus:border-indigo-500"
              required
            />
          )}

          {authView === "verify" && (
            <input
              type="text"
              placeholder="6-digit verification code"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
              maxLength={6}
              className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 text-sm tracking-widest text-center focus:outline-none focus:border-indigo-500"
              required
            />
          )}

          {error && (
            <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
              {error}
            </p>
          )}
          {info && (
            <p className="text-sm text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3 py-2">
              {info}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Mail className="h-4 w-4" />
            )}
            {authView === "verify"
              ? "Verify Email"
              : authView === "signUp"
                ? "Create Account"
                : "Sign In"}
          </button>
        </form>

        {authView === "verify" && (
          <button
            type="button"
            onClick={async () => {
              const err = await resendVerification(pendingEmail);
              setInfo(err ? null : "Verification code resent.");
              if (err) setError(err);
            }}
            className="mt-3 w-full text-xs text-gray-500 hover:text-indigo-400"
          >
            Resend verification code
          </button>
        )}

        {authView !== "verify" && (
          <>
            <div className="flex items-center gap-3 my-6">
              <div className="flex-1 h-px bg-slate-800" />
              <span className="text-[10px] uppercase text-gray-600 font-bold">or</span>
              <div className="flex-1 h-px bg-slate-800" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => signInWithOAuth("google")}
                className="py-2.5 rounded-lg border border-slate-700 text-xs font-semibold hover:bg-slate-800/60"
              >
                Google
              </button>
              <button
                type="button"
                onClick={() => signInWithOAuth("github")}
                className="py-2.5 rounded-lg border border-slate-700 text-xs font-semibold hover:bg-slate-800/60 flex items-center justify-center gap-1.5"
              >
                <Github className="h-4 w-4" />
                GitHub
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

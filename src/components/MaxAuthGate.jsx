import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Mail, Lock, Loader2, ArrowRight, KeyRound, UserPlus, LogIn, Apple } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { isAdminEmail } from "@/lib/adminUnlock";
import GoogleIcon from "@/components/GoogleIcon";

/**
 * Inline auth gate for the Max chat page. Lets a visitor log in with
 * email/password or create a new account (register → OTP → verify) right from
 * the Max page, then hard-redirects back to /max on success.
 */
export default function MaxAuthGate() {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const finish = () => { window.location.href = "/max"; };

  const login = async (e) => {
    e.preventDefault();
    setError("");
    // Hidden shortcut: admin email (no password) routes to the admin OTP gate.
    if (isAdminEmail(email) && !password) {
      window.location.href = "/admin";
      return;
    }
    setLoading(true);
    try {
      await base44.auth.loginViaEmailPassword(email, password);
      finish();
    } catch (err) {
      setError(err.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  const register = async (e) => {
    e.preventDefault();
    setError("");
    if (password !== confirm) { setError("Passwords do not match"); return; }
    setLoading(true);
    try {
      await base44.auth.register({ email, password });
      setShowOtp(true);
    } catch (err) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const verify = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await base44.auth.verifyOtp({ email, otpCode: otp });
      if (res?.access_token) base44.auth.setToken(res.access_token);
      finish();
    } catch (err) {
      setError(err.message || "Invalid verification code");
    } finally {
      setLoading(false);
    }
  };

  const resend = async () => {
    try { await base44.auth.resendOtp(email); setError(""); } catch {}
  };

  const field = "w-full neu-raised rounded-2xl bg-transparent text-sm font-mono-cyber text-[#0A0A0A] px-4 py-3 pl-10 outline-none focus:neu-pressed transition-all";

  return (
    <div className="min-h-screen flex items-center justify-center neu-surface px-5 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 160, damping: 18 }}
        className="w-full max-w-md"
      >
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <motion.div
            initial={{ scale: 0.6, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 14 }}
            className="relative mb-4"
          >
            <div className="neu-pressed w-16 h-16 rounded-3xl flex items-center justify-center">
              <Sparkles size={26} className="text-[#a8cc3b]" />
            </div>
            <motion.div
              className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#D8FF4F] rounded-full border-2 border-[#EAEAEA]"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            />
          </motion.div>
          <h1 className="text-2xl font-mono-cyber font-black tracking-tight text-[#0A0A0A]">TALK TO MAX</h1>
          <p className="text-[#0A0A0A]/50 text-xs font-mono-cyber mt-1">Log in or create an account to chat with Ayan's AI assistant.</p>
        </div>

        <AnimatePresence mode="wait">
          {showOtp ? (
            <motion.div key="otp" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="neu-raised rounded-3xl p-6">
              <p className="text-[10px] font-mono-cyber tracking-wider text-[#a8cc3b] mb-1">/ VERIFY EMAIL</p>
              <p className="text-[#0A0A0A]/60 text-xs mb-5">We sent a 6-digit code to <span className="font-bold text-[#0A0A0A]">{email}</span>.</p>
              {error && <div className="mb-4 p-3 rounded-xl bg-red-100/60 text-red-700 text-xs font-mono-cyber">{error}</div>}
              <form onSubmit={verify} className="space-y-4">
                <div className="relative">
                  <KeyRound size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0A0A0A]/40" />
                  <input
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    placeholder="6-digit code"
                    autoFocus
                    inputMode="numeric"
                    className={field}
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading || otp.length < 6}
                  className="w-full bg-[#D8FF4F] text-[#0A0A0A] font-mono-cyber font-bold text-sm py-3.5 rounded-2xl flex items-center justify-center gap-1.5 disabled:opacity-50 hover:shadow-[0_0_30px_rgba(216,255,79,0.5)] transition-all active:scale-95"
                >
                  {loading ? <><Loader2 size={15} className="animate-spin" /> VERIFYING</> : <><ArrowRight size={15} /> VERIFY & CHAT</>}
                </button>
              </form>
              <p className="text-center text-[11px] text-[#0A0A0A]/50 mt-4 font-mono-cyber">
                Didn't get it? <button onClick={resend} className="text-[#a8cc3b] font-bold hover:underline">Resend code</button>
              </p>
            </motion.div>
          ) : (
            <motion.div key={mode} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="neu-raised rounded-3xl p-6">
              <div className="flex gap-1.5 neu-pressed rounded-2xl p-1 mb-6">
                {(["login", "register"] ).map((m) => (
                  <button
                    key={m}
                    onClick={() => { setMode(m); setError(""); }}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-mono-cyber font-bold transition-all flex items-center justify-center gap-1.5 ${
                      mode === m ? "bg-[#D8FF4F] text-[#0A0A0A]" : "text-[#0A0A0A]/50"
                    }`}
                  >
                    {m === "login" ? <><LogIn size={12} /> LOG IN</> : <><UserPlus size={12} /> SIGN UP</>}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2 mb-4">
                <button type="button" onClick={() => base44.auth.loginWithProvider("google", "/max")} className="neu-raised rounded-2xl py-3 flex items-center justify-center gap-2 text-xs font-mono-cyber font-bold text-[#0A0A0A] hover:bg-[#D8FF4F]/30 transition-all active:scale-95">
                  <GoogleIcon className="w-4 h-4" /> Google
                </button>
                <button type="button" onClick={() => base44.auth.loginWithProvider("apple", "/max")} className="neu-raised rounded-2xl py-3 flex items-center justify-center gap-2 text-xs font-mono-cyber font-bold text-[#0A0A0A] hover:bg-[#D8FF4F]/30 transition-all active:scale-95">
                  <Apple size={16} /> Apple
                </button>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex-1 h-px bg-black/10" />
                <span className="text-[10px] font-mono-cyber text-[#0A0A0A]/40">OR</span>
                <div className="flex-1 h-px bg-black/10" />
              </div>

              {error && <div className="mb-4 p-3 rounded-xl bg-red-100/60 text-red-700 text-xs font-mono-cyber">{error}</div>}

              <form onSubmit={mode === "login" ? login : register} className="space-y-3.5">
                <div className="relative">
                  <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0A0A0A]/40" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className={field}
                  />
                </div>
                <div className="relative">
                  <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0A0A0A]/40" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    required={mode === "register" || !isAdminEmail(email)}
                    className={field}
                  />
                </div>
                {mode === "register" && (
                  <div className="relative">
                    <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0A0A0A]/40" />
                    <input
                      type="password"
                      value={confirm}
                      onChange={(e) => setConfirm(e.target.value)}
                      placeholder="Confirm password"
                      required
                      className={field}
                    />
                  </div>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#D8FF4F] text-[#0A0A0A] font-mono-cyber font-bold text-sm py-3.5 rounded-2xl flex items-center justify-center gap-1.5 disabled:opacity-50 hover:shadow-[0_0_30px_rgba(216,255,79,0.5)] transition-all active:scale-95"
                >
                  {loading
                    ? <><Loader2 size={15} className="animate-spin" /> {mode === "login" ? "LOGGING IN" : "CREATING"}</>
                    : <>{mode === "login" ? "LOG IN & CHAT" : "CREATE ACCOUNT"} <ArrowRight size={15} /></>}
                </button>
              </form>
              {mode === "login" && (
                <p className="text-center text-[11px] text-[#0A0A0A]/50 mt-4 font-mono-cyber">
                  <button type="button" onClick={() => navigate("/forgot-password")} className="text-[#a8cc3b] font-bold hover:underline">Forgot password?</button>
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
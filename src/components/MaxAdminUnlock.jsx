import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Lock, KeyRound, Loader2, ArrowRight, RefreshCw, X } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { unlockAdmin, ADMIN_EMAIL } from "@/lib/adminUnlock";

const ADMIN_PASSWORD = "ayan@#69";
const OTP_KEY = "ayan_max_admin_pin";

/**
 * Shown inside the Max chat when the visitor types /admin.
 * Step 1 — enter the admin password (ayan@#69). Correct → unlock → /admin.
 * Wrong password reveals the "Admin reset PIN" option, which emails a
 * 6-digit PIN to the admin address (ayanahamed9929@gmail.com) to unlock.
 */
export default function MaxAdminUnlock({ onClose }) {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("password"); // password | otp
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);

  const finish = () => {
    unlockAdmin();
    onClose?.();
    navigate("/admin");
  };

  const sendPin = async () => {
    setError("");
    setInfo("");
    setLoading(true);
    const code = String(Math.floor(100000 + Math.random() * 900000));
    try {
      try {
        sessionStorage.setItem(OTP_KEY, code);
      } catch {}
      await base44.integrations.Core.SendEmail({
        to: ADMIN_EMAIL,
        subject: "Max — admin reset PIN",
        body: `Your admin reset PIN is ${code}. Enter it in Max to unlock the admin panel.`,
      });
      setInfo(`A 6-digit PIN was sent to ${ADMIN_EMAIL}.`);
    } catch (err) {
      setError(err?.message || "Could not send the PIN. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const submitPassword = (e) => {
    e.preventDefault();
    setError("");
    if (password === ADMIN_PASSWORD) {
      finish();
      return;
    }
    setPassword("");
    setError("Wrong password. Use the admin reset PIN below to unlock.");
  };

  const verifyPin = (e) => {
    e.preventDefault();
    setError("");
    let expected = "";
    try {
      expected = sessionStorage.getItem(OTP_KEY) || "";
    } catch {}
    if (!expected || otp !== expected) {
      setError("Invalid PIN.");
      return;
    }
    try {
      sessionStorage.removeItem(OTP_KEY);
    } catch {}
    finish();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-5 bg-black/40 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="neu-raised rounded-3xl p-6 w-full max-w-sm bg-[#EAEAEA] relative"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 neu-pressed rounded-full flex items-center justify-center text-[#0A0A0A]/60"
          aria-label="Close"
        >
          <X size={14} />
        </button>

        <div className="flex items-center gap-2 mb-1">
          <Shield size={14} className="text-[#a8cc3b]" />
          <p className="text-[10px] font-mono-cyber tracking-wider text-[#a8cc3b]">/ ADMIN UNLOCK</p>
        </div>
        <p className="text-[#0A0A0A]/60 text-xs mb-5">
          {step === "password"
            ? "Enter the admin password to open the admin panel."
            : `Enter the 6-digit PIN sent to ${ADMIN_EMAIL}.`}
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-100/60 text-red-700 text-xs font-mono-cyber">{error}</div>
        )}
        {step === "otp" && info && !error && (
          <div className="mb-4 p-3 rounded-xl bg-[#D8FF4F]/20 text-[#0A0A0A]/70 text-xs font-mono-cyber">{info}</div>
        )}

        {step === "password" ? (
          <form onSubmit={submitPassword} className="space-y-3">
            <div className="relative">
              <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0A0A0A]/40" />
              <input
                type="password"
                autoFocus
                placeholder="admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full neu-raised rounded-2xl bg-transparent text-sm font-mono-cyber text-[#0A0A0A] px-4 py-3 pl-10 outline-none focus:neu-pressed transition-all"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#D8FF4F] text-[#0A0A0A] font-mono-cyber font-bold text-sm py-3.5 rounded-2xl flex items-center justify-center gap-1.5 active:scale-95"
            >
              <Shield size={15} /> UNLOCK
            </button>
            <button
              type="button"
              onClick={() => {
                setStep("otp");
                setError("");
                setPassword("");
                sendPin();
              }}
              className="w-full text-[11px] text-[#0A0A0A]/50 font-mono-cyber hover:underline"
            >
              Forgot password? Admin reset PIN
            </button>
          </form>
        ) : (
          <form onSubmit={verifyPin} className="space-y-3">
            <div className="relative">
              <KeyRound size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0A0A0A]/40" />
              <input
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="6-digit PIN"
                autoFocus
                inputMode="numeric"
                className="w-full neu-raised rounded-2xl bg-transparent text-sm font-mono-cyber text-[#0A0A0A] px-4 py-3 pl-10 outline-none focus:neu-pressed transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={otp.length < 6}
              className="w-full bg-[#D8FF4F] text-[#0A0A0A] font-mono-cyber font-bold text-sm py-3.5 rounded-2xl flex items-center justify-center gap-1.5 disabled:opacity-50 active:scale-95"
            >
              <ArrowRight size={15} /> VERIFY &amp; UNLOCK
            </button>
            <button
              type="button"
              onClick={sendPin}
              disabled={loading}
              className="w-full text-[11px] text-[#0A0A0A]/50 font-mono-cyber hover:underline flex items-center justify-center gap-1.5 disabled:opacity-50"
            >
              {loading ? <Loader2 size={12} className="animate-spin" /> : <RefreshCw size={12} />} Resend PIN
            </button>
            <button
              type="button"
              onClick={() => {
                setStep("password");
                setOtp("");
                setError("");
                setInfo("");
              }}
              className="w-full text-[11px] text-[#0A0A0A]/50 font-mono-cyber hover:underline"
            >
              ← Back to password
            </button>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
}
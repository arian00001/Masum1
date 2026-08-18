import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Lock } from "lucide-react";
import { unlockAdmin } from "@/lib/adminUnlock";
const ADMIN_PASSWORD = "Masum@#69";
export default function AdminGate({ onUnlock }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const submit = (e) => {
    e.preventDefault();
    setError("");
    if (password === ADMIN_PASSWORD) {
      unlockAdmin();
      onUnlock && onUnlock();
      return;
    }
    setPassword("");
    setError("Wrong password. Try again.");
  };
  const field = "w-full neu-raised rounded-2xl bg-transparent text-sm font-mono-cyber text-[#0A0A0A] px-4 py-3 pl-10 outline-none focus:neu-pressed transition-all";
  return (
    <div className="px-5 max-w-md mx-auto pb-32 pt-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="neu-raised rounded-3xl p-6">
        <div className="flex items-center gap-2 mb-1">
          <Shield size={14} className="text-[#a8cc3b]" />
          <p className="text-[10px] font-mono-cyber tracking-wider text-[#a8cc3b]">/ ADMIN UNLOCK</p>
        </div>
        <p className="text-[#0A0A0A]/60 text-xs mb-5">Enter the admin password to open the admin panel.</p>
        {error && <div className="mb-4 p-3 rounded-xl bg-red-100/60 text-red-700 text-xs font-mono-cyber">{error}</div>}
        <form onSubmit={submit} className="space-y-3">
          <div className="relative">
            <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0A0A0A]/40" />
            <input type="password" autoFocus placeholder="admin password" value={password} onChange={(e) => setPassword(e.target.value)} className={field} />
          </div>
          <button type="submit" className="w-full bg-[#D8FF4F] text-[#0A0A0A] font-mono-cyber font-bold text-sm py-3.5 rounded-2xl flex items-center justify-center gap-1.5 active:scale-95">
            <Shield size={15} /> UNLOCK
          </button>
        </form>
      </motion.div>
    </div>
  );
}
import { useState } from "react";
import { Shield, Lock, Loader2 } from "lucide-react";
import { unlockAdmin } from "@/lib/adminUnlock";
const ADMIN_PASSWORD = "Masum@#69";
export default function AdminLogin({ onBack }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    setError("");
    if (password === ADMIN_PASSWORD) {
      setLoading(true);
      unlockAdmin();
      window.location.href = "/admin";
      return;
    }
    setPassword("");
    setError("Wrong password. Try again.");
  };
  return (
    <>
      {error && <div className="mb-4 p-3 rounded-lg bg-red-500/10 text-red-500 text-sm">{error}</div>}
      <form onSubmit={submit} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="admin-pwd" className="text-sm font-medium">Admin password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input id="admin-pwd" type="password" autoComplete="off" autoFocus placeholder="----------" value={password} onChange={(e) => setPassword(e.target.value)} className="flex h-12 w-full rounded-md border border-input bg-background pl-10 px-3 text-sm outline-none focus:ring-2 focus:ring-ring" required />
          </div>
        </div>
        <button type="submit" disabled={loading} className="w-full h-12 inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground font-medium disabled:opacity-50">
          {loading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Unlocking...</> : <><Shield className="w-4 h-4 mr-2" /> Unlock admin</>}
        </button>
      </form>
      <button type="button" onClick={onBack} className="mt-6 w-full text-xs text-muted-foreground hover:underline">Back to user login</button>
    </>
  );
}
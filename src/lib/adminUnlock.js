import { useState, useEffect } from "react";
export const ADMIN_EMAIL = "admin@local";
const KEY = "masum_admin_unlocked";
function read() { try { return sessionStorage.getItem(KEY) === "1"; } catch { return false; } }
export function isAdminUnlocked() { return read(); }
export function unlockAdmin() { try { sessionStorage.setItem(KEY, "1"); } catch {} }
export function clearAdminUnlock() { try { sessionStorage.removeItem(KEY); } catch {} }
export function isAdminEmail(email) { return (email || "").trim().toLowerCase() === ADMIN_EMAIL; }
export function useIsAdmin() {
  const [u, setU] = useState(isAdminUnlocked());
  useEffect(() => { const s = () => setU(isAdminUnlocked()); window.addEventListener("storage", s); return () => window.removeEventListener("storage", s); }, []);
  return u;
}
export function useAdminUnlocked() {
  const [u, setU] = useState(isAdminUnlocked());
  useEffect(() => { const s = () => setU(isAdminUnlocked()); window.addEventListener("storage", s); return () => window.removeEventListener("storage", s); }, []);
  return u;
}
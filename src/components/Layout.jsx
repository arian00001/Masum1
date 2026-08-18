import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { useSiteContent } from "@/hooks/useSiteContent";
import { trackPageView } from "@/lib/analytics";
import BottomNav from "./BottomNav";
import MaintenancePage from "./MaintenancePage";
import NoiseOverlay from "./ui/NoiseOverlay";
import FloatingActions from "./FloatingActions";
import TopBar from "./TopBar";
import CursorGlow from "./ui/CursorGlow";
import OfflineBanner from "./ui/OfflineBanner";

export default function Layout() {
  const location = useLocation();
  const { content } = useSiteContent();

  useEffect(() => {
    trackPageView(location.pathname);
  }, [location.pathname]);

  // Load Google Analytics with the admin-configured GA4 ID
  useEffect(() => {
    const id = content?.brand?.gaId;
    if (id) {
      try { localStorage.setItem("ayan_ga_id", id); } catch {}
      if (typeof window !== "undefined" && window.__loadGA) window.__loadGA(id);
    }
  }, [content?.brand?.gaId]);

  // Log one visit per browser session
  useEffect(() => {
    try { if (sessionStorage.getItem("ayan_visit_logged")) return; } catch {}
    try { sessionStorage.setItem("ayan_visit_logged", "1"); } catch {}
    const sid = (typeof crypto !== "undefined" && crypto.randomUUID) ? crypto.randomUUID() : Date.now() + Math.random().toString(36).slice(2);
    const path = window.location.pathname;
    const ref = document.referrer || "";
    base44.auth.me()
      .then((u) => base44.entities.Visit.create({ session_id: sid, user_email: u?.email || "", path, referrer: ref }).catch(() => {}))
      .catch(() => base44.entities.Visit.create({ session_id: sid, user_email: "", path, referrer: ref }).catch(() => {}));
  }, []);

  // Maintenance mode: show upgrade page for all routes except admin/settings
  const isAdminRoute = location.pathname.startsWith("/admin") || location.pathname.startsWith("/settings");
  if (content?.brand?.maintenanceMode && !isAdminRoute) {
    return <MaintenancePage content={content} />;
  }

  return (
    <div className="min-h-screen bg-[#EAEAEA] text-[#0A0A0A] relative overflow-x-hidden">
      <NoiseOverlay opacity={0.02} />
      <CursorGlow />
      <OfflineBanner />
      <TopBar />
      <div className="grid-bg fixed inset-0 pointer-events-none opacity-40" />
      <main className="relative z-10 pb-28">
        <Outlet />
      </main>

      <FloatingActions />
      <BottomNav />
    </div>
  );
}
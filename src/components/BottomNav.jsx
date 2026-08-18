import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, FolderGit2, User, Mail, Layers, Quote, Award } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const navItems = [
  { path: "/home", key: "nav.home", icon: Home },
  { path: "/projects", key: "nav.work", icon: FolderGit2 },
  { path: "/services", key: "nav.services", icon: Layers },
  { path: "/testimonials", key: "nav.praise", icon: Quote },
  { path: "/awards", key: "nav.awards", icon: Award },
  { path: "/profile", key: "nav.profile", icon: User },
  { path: "/contact", key: "nav.contact", icon: Mail },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useI18n();

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.3 }}
      className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pb-5 px-4"
    >
      <div className="neu-surface rounded-full px-2 py-2 flex items-center gap-1" style={{ boxShadow: "6px 6px 14px #c8c8c8, -6px -6px 14px #ffffff" }}>
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <motion.button
              key={item.path}
              onClick={() => navigate(item.path)}
              whileTap={{ scale: 0.88 }}
              className="relative flex items-center justify-center"
            >
              {active && (
                <motion.div
                  layoutId="navIndicator"
                  className="absolute inset-0 bg-[#D8FF4F] rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <div
                className={`relative z-10 flex items-center gap-1.5 px-3 sm:px-4 py-2.5 rounded-full font-mono-cyber text-xs font-bold tracking-tight transition-colors duration-200 ${
                  active ? "text-[#0A0A0A]" : "text-[#0A0A0A]/50 hover:text-[#0A0A0A]"
                }`}
              >
                <Icon size={16} strokeWidth={2.5} />
                <span className="hidden sm:inline">{t(item.key)}</span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
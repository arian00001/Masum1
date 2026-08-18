import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import WebGLBackground from "@/components/ui/WebGLBackground";
import { useI18n } from "@/lib/i18n";
import { useSiteContent } from "@/hooks/useSiteContent";
import TypeReveal from "@/components/ui/TypeReveal";
import WelcomeHero from "@/components/welcome/WelcomeHero";

export default function Welcome() {
  const navigate = useNavigate();
  const { t } = useI18n();
  const { content } = useSiteContent();

  useEffect(() => {
    if (content?.brand?.maintenanceMode) {
      navigate("/home", { replace: true });
    }
  }, [content?.brand?.maintenanceMode, navigate]);

  return (
    <div className="min-h-screen bg-[#EAEAEA] flex flex-col justify-between px-6 pt-20 pb-10 relative overflow-hidden">
      <WebGLBackground className="absolute inset-0" />
      {/* Floating particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 bg-[#D8FF4F] rounded-full"
          style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
          animate={{ y: [0, -30, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 3 + Math.random() * 3, repeat: Infinity, delay: i * 0.3 }}
        />
      ))}

      <motion.div
        className="absolute -top-40 -right-40 w-80 h-80 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(216,255,79,0.2), transparent 70%)" }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <div className="relative z-10">
        <motion.div
          initial={{ scale: 0, rotate: -120, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 160, damping: 14 }}
          className="relative w-20 h-20 mb-6"
        >
          <motion.div
            className="absolute -inset-1 rounded-[1.5rem] blur-[2px]"
            style={{ background: "conic-gradient(from 0deg, rgba(216,255,79,0.7), transparent 30%, transparent 70%, rgba(216,255,79,0.7))" }}
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
          <div className="relative w-20 h-20 neu-surface rounded-[1.5rem] flex items-center justify-center overflow-hidden" style={{ boxShadow: "8px 8px 18px #c8c8c8, -8px -8px 18px #ffffff" }}>
            <svg viewBox="0 0 100 100" className="w-11 h-11">
              <defs>
                <linearGradient id="welcomeA" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0A0A0A" />
                  <stop offset="100%" stopColor="#a8cc3b" />
                </linearGradient>
              </defs>
              <motion.path d="M 28 88 L 50 18 L 72 88" fill="none" stroke="url(#welcomeA)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.3, duration: 1, ease: "easeInOut" }} />
              <motion.path d="M 38 64 L 62 64" fill="none" stroke="url(#welcomeA)" strokeWidth="8" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1, duration: 0.4 }} />
            </svg>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8"
        >
          <Sparkles size={14} className="text-[#a8cc3b]" />
          <span className="text-xs font-mono-cyber tracking-wider text-[#0A0A0A]/60">v2.0 / PORTFOLIO OS</span>
        </motion.div>

        <WelcomeHero className="text-[9vw] sm:text-6xl md:text-7xl lg:text-[5.8rem] xl:text-[6.8rem] text-[#0A0A0A] mt-2" />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-[#0A0A0A]/60 text-base mt-6 max-w-xs leading-relaxed"
        >
          <TypeReveal text={t("welcome.body")} faint={0.15} startDelay={0.4} charDelay={0.015} />
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="relative z-10 flex flex-col gap-3"
      >
        <MagneticButton
          onClick={() => navigate("/home")}
          className="w-full py-4 rounded-2xl text-base"
        >
          {t("welcome.enter")}
          <ArrowRight size={20} className="ml-2" />
        </MagneticButton>
        <button
          onClick={() => navigate("/home")}
          className="text-[#0A0A0A]/50 text-sm font-mono-cyber py-3 hover:text-[#0A0A0A] transition-colors"
        >
          {t("welcome.skip")}
        </button>
      </motion.div>
    </div>
  );
}
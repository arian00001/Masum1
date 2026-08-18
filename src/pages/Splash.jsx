import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useSiteContent } from "@/hooks/useSiteContent";

export default function Splash() {
  const navigate = useNavigate();
  const { content } = useSiteContent();
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (content?.brand?.maintenanceMode) {
      navigate("/home", { replace: true });
      return;
    }
    const timer = setTimeout(() => {
      setDone(true);
      setTimeout(() => navigate("/welcome"), 500);
    }, 2600);
    return () => clearTimeout(timer);
  }, [navigate, content?.brand?.maintenanceMode]);

  return (
    <div className="fixed inset-0 bg-[#EAEAEA] flex items-center justify-center overflow-hidden">
      {/* Animated gradient orbs */}
      <motion.div
        className="absolute w-96 h-96 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(216,255,79,0.25), transparent 70%)" }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-64 h-64 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(216,255,79,0.18), transparent 70%)" }}
        animate={{ x: [-80, 80, -80], y: [40, -40, 40] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <AnimatePresence>
        {!done && (
          <motion.div
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 flex flex-col items-center"
          >
            <div className="relative mb-8">
              {/* Rotating conic glow ring */}
              <motion.div
                className="absolute -inset-4 rounded-[2.5rem] blur-[3px]"
                style={{ background: "conic-gradient(from 0deg, rgba(216,255,79,0.85), transparent 30%, transparent 70%, rgba(216,255,79,0.85))" }}
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
              {/* Soft breathing halo */}
              <motion.div
                className="absolute -inset-8 rounded-full"
                style={{ background: "radial-gradient(circle, rgba(216,255,79,0.18), transparent 70%)" }}
                animate={{ opacity: [0.5, 0.9, 0.5], scale: [1, 1.08, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              {/* Neumorphic premium tile */}
              <motion.div
                initial={{ scale: 0, rotate: -120, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 160, damping: 14 }}
                className="relative w-28 h-28 neu-surface rounded-[2.5rem] flex items-center justify-center overflow-hidden"
                style={{ boxShadow: "10px 10px 24px #c4c4c4, -10px -10px 24px #ffffff" }}
              >
                {/* Shimmer sweep */}
                <motion.div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.55) 50%, transparent 70%)" }}
                  animate={{ x: ["-120%", "120%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                />
                {/* Drawn A */}
                <svg viewBox="0 0 100 100" className="relative w-16 h-16">
                  <defs>
                    <linearGradient id="aGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#0A0A0A" />
                      <stop offset="55%" stopColor="#0A0A0A" />
                      <stop offset="100%" stopColor="#a8cc3b" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d="M 28 88 L 50 18 L 72 88"
                    fill="none"
                    stroke="url(#aGrad)"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ pathLength: { delay: 0.5, duration: 1, ease: "easeInOut" }, opacity: { delay: 0.5, duration: 0.2 } }}
                  />
                  <motion.path
                    d="M 38 64 L 62 64"
                    fill="none"
                    stroke="url(#aGrad)"
                    strokeWidth="7"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ pathLength: { delay: 1.25, duration: 0.45, ease: "easeInOut" }, opacity: { delay: 1.25, duration: 0.15 } }}
                  />
                </svg>
                {/* Status dot */}
                <motion.div
                  className="absolute top-3.5 right-3.5 w-2.5 h-2.5 rounded-full bg-[#D8FF4F]"
                  style={{ boxShadow: "0 0 10px rgba(216,255,79,0.8)" }}
                  animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
              </motion.div>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-3xl font-mono-cyber font-black tracking-tighter neon-text-glow text-[#0A0A0A]"
            >
              {content?.brand?.logoText || "DEV//AYAN"}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-[#0A0A0A]/50 font-mono-cyber text-xs tracking-[0.3em] mt-3"
            >
              {(content?.developer?.role || "CREATIVE DEVELOPER").toUpperCase()}
            </motion.p>

            <div className="w-32 h-1 rounded-full mt-8 overflow-hidden neu-pressed">
              <motion.div
                className="h-full bg-[#D8FF4F]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.2, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
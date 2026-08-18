import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Mail, Phone, Wrench } from "lucide-react";
import TypeReveal from "@/components/ui/TypeReveal";

export default function MaintenancePage({ content }) {
  const navigate = useNavigate();
  const email = content?.contact?.email || "";
  const phone = content?.contact?.phone || "";
  const message = content?.brand?.maintenanceMessage || "App is upgrading. Please contact admin for details.";

  return (
    <div className="fixed inset-0 bg-[#EAEAEA] flex items-center justify-center overflow-hidden px-5">
      {/* Animated background orbs */}
      <motion.div
        className="absolute w-96 h-96 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(216,255,79,0.22), transparent 70%)" }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-64 h-64 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(216,255,79,0.15), transparent 70%)" }}
        animate={{ x: [-60, 60, -60], y: [30, -30, 30] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      {/* Grid background */}
      <div className="grid-bg fixed inset-0 pointer-events-none opacity-40" />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 neu-raised rounded-3xl p-8 sm:p-10 max-w-md w-full text-center"
      >
        {/* Animated wrench icon */}
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 180, damping: 14 }}
          className="neu-pressed w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6"
        >
          <motion.div
            animate={{ rotate: [0, 20, -20, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Wrench size={32} className="text-[#a8cc3b]" />
          </motion.div>
        </motion.div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-mono-cyber font-black tracking-tighter text-[#0A0A0A] neon-text-glow">
          <TypeReveal text="UPGRADING." faint={0.1} />
        </h1>

        {/* Message */}
        <p className="text-[#0A0A0A]/60 text-sm mt-3 leading-relaxed">
          <TypeReveal text={message} faint={0.15} charDelay={0.02} startDelay={0.6} />
        </p>

        {/* Contact info */}
        <div className="mt-8 space-y-3">
          {email && (
            <motion.a
              href={`mailto:${email}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 }}
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-3 neu-pressed rounded-2xl px-4 py-3 hover:bg-[#D8FF4F]/10 transition-colors"
            >
              <Mail size={18} className="text-[#a8cc3b]" />
              <span className="text-sm font-mono-cyber text-[#0A0A0A]">{email}</span>
            </motion.a>
          )}
          {phone && (
            <motion.a
              href={`tel:${phone}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4 }}
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-3 neu-pressed rounded-2xl px-4 py-3 hover:bg-[#D8FF4F]/10 transition-colors"
            >
              <Phone size={18} className="text-[#a8cc3b]" />
              <span className="text-sm font-mono-cyber text-[#0A0A0A]">{phone}</span>
            </motion.a>
          )}
        </div>

        {/* Pulsing dot */}
        <motion.div
          className="w-2 h-2 rounded-full bg-[#D8FF4F] mx-auto mt-8"
          animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.4, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Hidden admin access */}
      <button
        onClick={() => navigate("/admin")}
        className="absolute bottom-4 right-4 text-[10px] font-mono-cyber text-[#0A0A0A]/20 hover:text-[#0A0A0A]/50 transition-colors z-20"
      >
        ⚙
      </button>
    </div>
  );
}
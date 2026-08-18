import { useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, LifeBuoy, X } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { getSocialIcon } from "@/lib/socialIcons";
import { useI18n } from "@/lib/i18n";

export default function FloatingActions() {
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const { t } = useI18n();
  const { content } = useSiteContent();
  const socials = (content?.contact?.socials || []).filter((s) => s.url);
  const draggedRef = useRef(false);

  // Support + Max buttons live only on the Home page
  if (location.pathname !== "/home") return null;

  return (
    <>
      {/* Ask Max — draggable floating button */}
      <motion.button
        onClick={() => navigate("/max")}
        drag
        dragMomentum={false}
        dragElastic={0.6}
        dragConstraints={{ left: -200, right: 200, top: -500, bottom: 100 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        whileDrag={{ scale: 1.12 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className="fixed right-5 bottom-24 z-50 bg-[#0A0A0A] text-[#D8FF4F] rounded-full h-12 px-4 flex items-center gap-2 font-mono-cyber font-bold text-[11px] hover:shadow-[0_0_30px_rgba(216,255,79,0.5)] transition-shadow cursor-grab active:cursor-grabbing touch-none"
      >
        <motion.span animate={{ scale: [1, 1.25, 1], rotate: [0, 8, -8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <Sparkles size={16} className="text-[#D8FF4F]" />
        </motion.span>
        ASK MAX
      </motion.button>

      {/* Support — draggable cluster (button + expanded socials) */}
      <motion.div
        drag
        dragMomentum={false}
        dragElastic={0.4}
        dragConstraints={{ left: -160, right: 160, top: -500, bottom: 120 }}
        onDragStart={() => { draggedRef.current = true; }}
        className="fixed left-5 bottom-24 z-50 flex flex-col-reverse items-start gap-2 cursor-grab active:cursor-grabbing touch-none"
        whileHover={{ scale: 1.04 }}
        whileDrag={{ scale: 1.08 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.15 }}
      >
        <AnimatePresence>
          {open && (
            <>
              {socials.map((s, i) => {
                const Icon = getSocialIcon(s.label);
                return (
                  <motion.a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, scale: 0, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0, y: 20 }}
                    transition={{ delay: i * 0.05, type: "spring", stiffness: 260, damping: 18 }}
                    whileHover={{ scale: 1.12, x: 4 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => { if (draggedRef.current) { e.preventDefault(); draggedRef.current = false; } }}
                    className="neu-raised rounded-full w-12 h-12 flex items-center justify-center text-[#0A0A0A] hover:bg-[#D8FF4F] hover:text-[#0A0A0A] transition-colors"
                    title={s.label}
                  >
                    <Icon size={18} />
                  </motion.a>
                );
              })}
            </>
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => { if (draggedRef.current) { draggedRef.current = false; return; } setOpen((v) => !v); }}
          whileTap={{ scale: 0.94 }}
          className="bg-[#D8FF4F] text-[#0A0A0A] rounded-full h-12 px-4 flex items-center gap-2 font-mono-cyber font-bold text-[11px] hover:shadow-[0_0_25px_rgba(216,255,79,0.6)] transition-shadow select-none"
        >
          <motion.span animate={{ rotate: open ? 90 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            {open ? <X size={16} /> : <LifeBuoy size={16} />}
          </motion.span>
          {open ? t("fa.close") : t("fa.support")}
        </motion.button>
      </motion.div>
    </>
  );
}
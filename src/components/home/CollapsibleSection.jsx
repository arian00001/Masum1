import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function CollapsibleSection({
  title,
  subtitle,
  accent = "#a8cc3b",
  defaultOpen = true,
  trailing,
  children,
  className = "",
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className={`py-12 w-full max-w-md sm:max-w-xl lg:max-w-3xl xl:max-w-5xl mx-auto px-5 sm:px-8 ${className}`}>
      <motion.button
        onClick={() => setOpen((v) => !v)}
        whileTap={{ scale: 0.98 }}
        className="w-full flex items-center justify-between gap-3 group"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="text-3xl font-mono-cyber font-black tracking-tighter text-[#0A0A0A] leading-none">
              {title}
              <span className="text-[#a8cc3b]">.</span>
            </h2>
            {trailing}
          </div>
          {subtitle && <p className="text-[#0A0A0A]/50 text-xs mt-1.5">{subtitle}</p>}
        </div>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="neu-raised rounded-full w-9 h-9 flex items-center justify-center flex-shrink-0 group-hover:bg-[#D8FF4F] transition-colors"
        >
          <ChevronDown size={16} className="text-[#0A0A0A]" />
        </motion.div>
      </motion.button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-6">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
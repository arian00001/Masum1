import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WifiOff } from "lucide-react";

/**
 * Shows a small banner when the network drops — the app keeps serving
 * cached content, demonstrating it runs offline.
 */
export default function OfflineBanner() {
  const [online, setOnline] = useState(
    typeof navigator !== "undefined" ? navigator.onLine : true
  );

  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);

  return (
    <AnimatePresence>
      {!online && (
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -40, opacity: 0 }}
          className="fixed top-0 inset-x-0 z-[60] flex justify-center pointer-events-none"
        >
          <div className="mt-2 mx-3 bg-[#0A0A0A] text-white rounded-full px-4 py-1.5 flex items-center gap-2 text-[11px] font-mono-cyber font-bold shadow-lg">
            <WifiOff size={12} className="text-[#D8FF4F]" />
            OFFLINE MODE · CACHED
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
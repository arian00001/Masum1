import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useSiteContent } from "@/hooks/useSiteContent";
import { Image } from "@/components/ui/image";
import { User } from "lucide-react";

export default function TopBar() {
  const navigate = useNavigate();
  const { content } = useSiteContent();
  const avatar = content?.developer?.avatar;

  return (
    <div className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-5 sm:px-8 pt-4 pointer-events-none">
      <motion.button
        onClick={() => navigate("/home")}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="pointer-events-auto font-mono-cyber font-black text-sm tracking-tighter text-[#0A0A0A] hover:text-[#a8cc3b] transition-colors"
      >
        {(() => {
          const logo = content?.brand?.logoText || "DEV // AYAN";
          const i = logo.indexOf("//");
          return i === -1 ? logo : <>{logo.slice(0, i)}<span className="text-[#a8cc3b]">//</span>{logo.slice(i + 2)}</>;
        })()}
      </motion.button>

      <motion.button
        onClick={() => navigate("/profile")}
        whileHover={{ scale: 1.08, y: -1 }}
        whileTap={{ scale: 0.92 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 220, damping: 16 }}
        className="pointer-events-auto relative w-11 h-11 rounded-2xl overflow-hidden border-2 border-[#a8cc3b] neu-raised"
        aria-label="View premium profile"
      >
        {avatar ? (
          <Image src={avatar} className="w-full h-full object-cover" fittingType="fill" />
        ) : (
          <User size={20} className="text-[#0A0A0A]" />
        )}
        <motion.span
          className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-[#D8FF4F] rounded-full border-2 border-[#EAEAEA]"
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.button>
    </div>
  );
}
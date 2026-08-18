import { motion } from "framer-motion";

export default function MagneticButton({ children, onClick, className = "", variant = "primary", ...props }) {
  const base = "relative inline-flex items-center justify-center font-mono-cyber font-bold tracking-tight transition-all duration-200 select-none cursor-pointer";
  const variants = {
    primary: "bg-[#D8FF4F] text-[#0A0A0A] hover:shadow-[0_0_30px_rgba(216,255,79,0.5)] active:scale-95",
    dark: "bg-[#0A0A0A] text-white border border-[#2E2E2E] hover:border-[#D8FF4F] hover:text-[#D8FF4F] active:scale-95",
    ghost: "bg-transparent text-[#BEBEBE] hover:text-[#D8FF4F] active:scale-95",
    glass: "glass text-white hover:bg-white/10 active:scale-95",
  };

  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.02 }}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
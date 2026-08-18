import { motion } from "framer-motion";

export default function GlassCard({ children, className = "", glow = false, onClick, ...props }) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={onClick ? { scale: 1.01, y: -2 } : undefined}
      className={`glass rounded-3xl ${glow ? "neon-glow" : ""} ${onClick ? "cursor-pointer" : ""} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
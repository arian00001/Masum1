import { motion } from "framer-motion";

/**
 * Infinite horizontal marquee. Duplicates children for a seamless loop.
 */
export default function Marquee({ children, speed = 22, className = "", reverse = false }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        className="flex w-max gap-8 whitespace-nowrap"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <div className="flex gap-8">{children}</div>
        <div className="flex gap-8" aria-hidden="true">{children}</div>
      </motion.div>
    </div>
  );
}
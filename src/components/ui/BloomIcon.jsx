import { useId } from "react";
import { motion } from "framer-motion";

const VARIANTS = {
  "flow-0": { shape: "flow", stops: ["#a8ff78", "#78ffd6", "#f7b2ff"] },
  "flow-4": { shape: "flow", stops: ["#5ee7df", "#b490ca", "#ff9a9e"] },
  "flow-7": { shape: "flow", stops: ["#9ae6ff", "#c4a5ff", "#ffb0e0"] },
  "drop-1": { shape: "drop", stops: ["#ff9ce3", "#a6b1ff", "#7ef9ff"] },
  "drop-0": { shape: "drop", stops: ["#a8ff78", "#78ffd6", "#f7b2ff"] },
};

const ROTATIONS = [0, 45, 90, 135, 180, 225, 270, 315];

const BACK2 = [0.34, 1.9, 0.64, 1];

/**
 * BloomIcon — an animated gradient "bloom" built from the SVG set you supplied
 * (8 rotated petals / drops). It pops in on mount and spins continuously, so it
 * reads as a living accent inline with text. Reusable anywhere: pass a
 * `variant` and a CSS `size` (em-based so it scales with surrounding text).
 */
export default function BloomIcon({
  variant = "flow-0",
  size = "0.85em",
  className = "",
  spinDuration = 14,
  delay = 0.4,
  floatY = 0,
}) {
  const rawId = useId();
  const gradId = `bloom-${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;
  const v = VARIANTS[variant] || VARIANTS["flow-0"];

  return (
    <motion.div
      className={`inline-flex items-center justify-center relative ${className}`}
      initial={{ scale: 0, rotate: -180, opacity: 0 }}
      animate={{
        scale: 1,
        rotate: 0,
        opacity: 1,
        ...(floatY ? { y: [0, -floatY, 0] } : {}),
      }}
      transition={
        floatY
          ? {
              scale: { delay, duration: 0.9, ease: BACK2 },
              rotate: { delay, duration: 0.9, ease: BACK2 },
              opacity: { delay, duration: 0.6 },
              y: { duration: 2.8, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" },
            }
          : { delay, duration: 0.9, ease: BACK2 }
      }
    >
      <motion.svg
        viewBox="0 0 100 100"
        style={{ width: size, height: size }}
        animate={{ rotate: 360 }}
        transition={{ duration: spinDuration, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={v.stops[0]} />
            <stop offset="50%" stopColor={v.stops[1]} />
            <stop offset="100%" stopColor={v.stops[2]} />
          </linearGradient>
        </defs>
        <g fill={`url(#${gradId})`}>
          {ROTATIONS.map((r) =>
            v.shape === "flow" ? (
              <ellipse
                key={r}
                cx="50"
                cy="26"
                rx="16"
                ry="24"
                transform={`rotate(${r} 50 50)`}
                fill={`url(#${gradId})`}
              />
            ) : (
              <path
                key={r}
                d="M50 50 Q40 35 50 20 Q60 35 50 50Z"
                transform={`rotate(${r} 50 50)`}
                fill={`url(#${gradId})`}
              />
            )
          )}
        </g>
      </motion.svg>
    </motion.div>
  );
}
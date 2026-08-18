import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const SIZE = 380;
const HALF = SIZE / 2;

/**
 * Premium cursor-follow spotlight — a soft lime radial glow that trails the
 * pointer on desktop / fine-pointer devices only. Disabled on touch.
 */
export default function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const x = useMotionValue(-HALF);
  const y = useMotionValue(-HALF);
  const sx = useSpring(x, { stiffness: 140, damping: 22, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 140, damping: 22, mass: 0.4 });

  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) {
      setEnabled(true);
      const move = (e) => {
        x.set(e.clientX - HALF);
        y.set(e.clientY - HALF);
      };
      window.addEventListener("mousemove", move);
      return () => window.removeEventListener("mousemove", move);
    }
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="fixed top-0 left-0 pointer-events-none z-30 rounded-full"
      style={{
        x: sx,
        y: sy,
        width: SIZE,
        height: SIZE,
        background:
          "radial-gradient(circle, rgba(216,255,79,0.12), rgba(216,255,79,0.04) 40%, transparent 68%)",
        mixBlendMode: "multiply",
      }}
    />
  );
}
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

// ease approximating GSAP back.out(1.8)
const BACK_OUT = [0.34, 1.56, 0.64, 1];

/**
 * SplitReveal — premium 3D character reveal (inspired by GSAP split-text).
 * Each character flips/slides up from below the baseline with a back-out ease.
 * No blinking caret — clean typography motion.
 */
export default function SplitReveal({
  text = "",
  className = "",
  as: Tag = "span",
  charDelay = 0.03,
  startDelay = 0,
  duration = 1.1,
  once = true,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: "-5% 0px" });
  const chars = Array.from(String(text));

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: charDelay, delayChildren: startDelay } },
  };
  const child = {
    hidden: { y: "115%", rotateX: -80, opacity: 0, scale: 0.7 },
    visible: {
      y: 0,
      rotateX: 0,
      opacity: 1,
      scale: 1,
      transition: { duration, ease: BACK_OUT },
    },
  };

  return (
    <Tag
      ref={ref}
      className={className}
      style={{ perspective: "1000px", display: "inline-flex", flexWrap: "wrap" }}
    >
      <motion.span
        variants={container}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        style={{ display: "inline-flex", flexWrap: "wrap" }}
      >
        {chars.map((ch, i) => (
          <motion.span
            key={i}
            variants={child}
            style={{
              display: "inline-block",
              transformStyle: "preserve-3d",
              transformOrigin: "50% 100% -0.2em",
              whiteSpace: ch === " " ? "pre" : "normal",
              willChange: "transform, opacity",
            }}
          >
            {ch}
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  );
}
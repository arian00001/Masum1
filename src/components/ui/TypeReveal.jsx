import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * TypeReveal — premium typing animation.
 * The full text is rendered immediately but faint (low opacity); characters
 * then "type in" one by one, ramping each to full opacity. A blinking caret
 * sits at the end of the typed run. Optionally re-runs on a fixed interval.
 */
export default function TypeReveal({
  text = "",
  className = "",
  startDelay = 0,
  charDelay = 0.035,
  revealDuration = 0.18,
  faint = 0.12,
  caret = false,
  repeat = false,
  repeatInterval = 30000,
}) {
  const chars = Array.from(String(text));
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    if (!repeat) return;
    const id = setInterval(() => setRunKey((k) => k + 1), repeatInterval);
    return () => clearInterval(id);
  }, [repeat, repeatInterval]);

  const typeEnd = startDelay + chars.length * charDelay;

  return (
    <span className={className} style={{ whiteSpace: "pre-wrap" }}>
      {chars.map((ch, i) => (
        <motion.span
          key={`${runKey}-${i}`}
          style={{ display: "inline-block", whiteSpace: ch === " " ? "pre" : "normal" }}
          initial={{ opacity: faint }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ delay: startDelay + i * charDelay, duration: revealDuration, ease: "easeOut" }}
        >
          {ch}
        </motion.span>
      ))}
      {caret && (
        <motion.span
          key={`caret-${runKey}`}
          className="inline-block ml-0.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity, delay: typeEnd }}
        >
          |
        </motion.span>
      )}
    </span>
  );
}
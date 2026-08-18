import TypeReveal from "./TypeReveal";

/**
 * Unified to the single app-wide typing animation (TypeReveal).
 * Previously a word-by-word slide-up; now delegates to TypeReveal so every
 * text animation across the app looks consistent.
 */
export default function TextReveal({ text, className = "", delay = 0 }) {
  return <TypeReveal text={text} className={className} startDelay={delay} faint={0.15} />;
}
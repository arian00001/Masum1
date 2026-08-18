import TypeReveal from "./TypeReveal";

/**
 * Unified to the single app-wide typing animation (TypeReveal).
 * Previously a classic typewriter; now delegates to TypeReveal so every
 * text animation across the app looks consistent.
 */
export default function Typewriter({ text, className, startDelay = 0 }) {
  return <TypeReveal text={text} className={className} startDelay={startDelay} faint={0.15} />;
}
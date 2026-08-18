import { motion } from "framer-motion";
import SplitReveal from "@/components/ui/SplitReveal";
import BloomIcon from "@/components/ui/BloomIcon";
import { useSiteContent } from "@/hooks/useSiteContent";

const BACK = [0.34, 1.56, 0.64, 1];
const BACK2 = [0.34, 1.9, 0.64, 1];

const DEFAULT_VIDEO_1 =
  "https://raw.githubusercontent.com/arian00001/mp4_hosting/main/3D%20motion%20design%20flow%20(3)(MP4).mp4";
const DEFAULT_VIDEO_2 =
  "https://raw.githubusercontent.com/arian00001/mp4_hosting/main/Email%20rally%20animation(MP4).mp4";

const TEXT = "#0A0A0A";

function Word({ text, delay }) {
  return (
    <span
      className="inline-flex overflow-hidden pb-[0.15em] -mb-[0.15em]"
      style={{ color: TEXT }}
    >
      <SplitReveal text={text} startDelay={delay} />
    </span>
  );
}

function VideoBadge({ src, width, height, radius, delay, floatDelay, floatDuration }) {
  return (
    <motion.div
      className="inline-flex"
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: floatDuration, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: floatDelay }}
    >
      <motion.div
        className="relative inline-block overflow-hidden shadow-2xl border border-black/10 bg-black"
        style={{ width, height, borderRadius: radius }}
        initial={{ scale: 0.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay, duration: 0.85, ease: BACK }}
      >
        <video autoPlay loop muted playsInline preload="auto" className="absolute inset-0 w-full h-full object-cover pointer-events-none" src={src} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/10 pointer-events-none" />
      </motion.div>
    </motion.div>
  );
}

export default function WelcomeHero({ className = "" }) {
  const { content } = useSiteContent();
  const v1 = content?.brand?.welcomeVideo1 || DEFAULT_VIDEO_1;
  const v2 = content?.brand?.welcomeVideo2 || DEFAULT_VIDEO_2;

  return (
    <h1 className={`flex flex-col items-center leading-[1.12] font-display font-extrabold tracking-tight text-center ${className}`}>
      <div className="flex flex-wrap items-center justify-center gap-x-[0.22em] gap-y-3">
        <BloomIcon variant="flow-0" delay={0.4} className="-mt-3 sm:-mt-6" floatY={4} />
        <Word text="Ready" delay={0.1} />
        <Word text="to" delay={0.28} />
        <Word text="Build" delay={0.36} />
        <VideoBadge src={v1} width="1.75em" height="0.9em" radius="0.35em" delay={0.7} floatDelay={1.2} floatDuration={2.2} />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-[0.22em] gap-y-3 mt-[0.15em]">
        <VideoBadge src={v2} width="2.1em" height="0.9em" radius="0.45em" delay={0.75} floatDelay={1.4} floatDuration={2.6} />
        <Word text="Your" delay={0.5} />
        <BloomIcon variant="drop-1" delay={0.55} floatY={4} />
        <Word text="Dream" delay={0.62} />
        <span className="inline-flex items-center overflow-hidden pb-[0.15em] -mb-[0.15em]" style={{ color: TEXT }}>
          <SplitReveal text="Proj" startDelay={0.74} />
          <motion.span
            aria-hidden
            className="inline-block bg-[#0A0A0A] rounded-full mx-[0.04em]"
            style={{ width: "0.18em", height: "0.58em" }}
            initial={{ scale: 0, rotate: -90, opacity: 0 }}
            animate={{ scale: 1, rotate: 12, opacity: 1 }}
            transition={{ delay: 0.86, duration: 0.6, ease: BACK2 }}
          />
          <SplitReveal text="ect?" startDelay={0.86} />
        </span>
        <BloomIcon variant="flow-7" delay={0.95} className="-mb-2 sm:-mb-4" floatY={4} />
      </div>
    </h1>
  );
}
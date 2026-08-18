import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, Trophy } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import TypeReveal from "@/components/ui/TypeReveal";
import useSEO from "@/hooks/useSEO";

export default function Experience() {
  const { content } = useSiteContent();
  useSEO({
    title: "Work Experience — Software Engineer Timeline",
    description: "Professional work experience of Ariyan Ahamed Ayan — full stack developer roles, projects delivered, and career timeline.",
    path: "/experience",
  });
  const { experience } = content;
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start 0.85", "end 0.5"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <div className="px-5 sm:px-8 pt-16 max-w-md sm:max-w-xl lg:max-w-3xl xl:max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} className="mb-8">
        <h1 className="text-4xl font-mono-cyber font-black tracking-tighter text-[#0A0A0A]">
          <TypeReveal text="JOURNEY" /><span className="text-[#a8cc3b]">.</span>
        </h1>
        <p className="text-[#0A0A0A]/50 text-sm mt-1">Career milestones & achievements</p>
      </motion.div>

      <div ref={containerRef} className="relative pl-8">
        {/* Track */}
        <div className="absolute left-3 top-2 bottom-2 w-px bg-black/10" />
        {/* Scroll-linked gradient fill */}
        <motion.div
          style={{ scaleY: lineScale }}
          className="absolute left-3 top-2 bottom-2 w-px origin-top bg-gradient-to-b from-[#a8cc3b] to-[#D8FF4F]"
        />

        {experience.map((exp, i) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: false, margin: "-80px" }}
              transition={{ delay: 0.15, type: "spring", stiffness: 200 }}
              className="absolute -left-[22px] top-2 w-4 h-4 rounded-full bg-[#D8FF4F] neon-glow border-2 border-[#EAEAEA]"
            />

            <motion.div whileHover={{ scale: 1.02, y: -2 }} className="neu-raised rounded-2xl p-5">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Briefcase size={12} className="text-[#0A0A0A]/40" />
                  <span className="text-[10px] font-mono-cyber tracking-wider text-[#a8cc3b] bg-[#D8FF4F]/15 px-2 py-0.5 rounded-full">{exp.period}</span>
                </div>
                <span className="text-[9px] font-mono-cyber text-[#0A0A0A]/25">0{i + 1}</span>
              </div>
              <h3 className="text-lg font-mono-cyber font-black tracking-tight text-[#0A0A0A]"><TypeReveal text={exp.company} faint={0.15} /></h3>
              <p className="text-[#a8cc3b] text-sm font-mono-cyber mb-2"><TypeReveal text={exp.role} faint={0.15} charDelay={0.02} /></p>
              <p className="text-[#0A0A0A]/60 text-xs leading-relaxed mb-3"><TypeReveal text={exp.description} faint={0.15} charDelay={0.015} /></p>
              <div className="space-y-1.5">
                {exp.achievements.map((a, j) => (
                  <motion.div
                    key={j}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, margin: "-80px" }}
                    transition={{ delay: 0.2 + j * 0.08 }}
                    className="flex items-center gap-2"
                  >
                    <Trophy size={10} className="text-[#a8cc3b] flex-shrink-0" />
                    <span className="text-[11px] text-[#0A0A0A]/60">{a}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
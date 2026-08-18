import { useState } from "react";
import { motion } from "framer-motion";
import { useSiteContent } from "@/hooks/useSiteContent";
import { Code2, Atom, Braces, Boxes, PenTool, Server, Smartphone, Wind, Sparkles, Layers } from "lucide-react";
import TypeReveal from "@/components/ui/TypeReveal";
import useSEO from "@/hooks/useSEO";

const skillIcons = {
  "React / Next.js": Atom,
  "TypeScript": Braces,
  "Motion Design": Sparkles,
  "Three.js / WebGL": Boxes,
  "Figma": PenTool,
  "Node.js": Server,
  "Swift / iOS": Smartphone,
  "Tailwind CSS": Wind,
};

const radarLabels = ["Frontend", "Backend", "3D", "Design", "Mobile", "DevOps"];
const radarValues = [95, 85, 82, 92, 78, 70];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Skills() {
  const [activeSkill, setActiveSkill] = useState(null);
  const { content } = useSiteContent();
  useSEO({
    title: "Skills & Tech Stack — React, Node.js, Three.js",
    description: "Technical skills of Ariyan Ahamed Ayan — React, Next.js, TypeScript, Node.js, Three.js, WebGL, Tailwind CSS, Firebase, MongoDB, and creative coding.",
    path: "/skills",
  });
  const { skills } = content;

  const size = 220;
  const center = size / 2;
  const maxRadius = 82;

  const pointFor = (value, i) => {
    const angle = (Math.PI * 2 * i) / radarLabels.length - Math.PI / 2;
    const r = (value / 100) * maxRadius;
    return [center + r * Math.cos(angle), center + r * Math.sin(angle)];
  };
  const polygonPoints = radarValues.map((v, i) => pointFor(v, i).join(",")).join(" ");

  return (
    <div className="min-h-screen neu-surface px-5 pt-16 pb-20">
      <div className="max-w-md sm:max-w-xl lg:max-w-3xl xl:max-w-5xl mx-auto">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-40px" }} className="mb-8">
          <h1 className="text-4xl font-mono-cyber font-black tracking-tighter text-[#0A0A0A]">
            <TypeReveal text="SKILLS" /><span className="text-[#a8cc3b]">.</span>
          </h1>
          <p className="text-[#0A0A0A]/50 text-sm mt-1">Tools, tech & capabilities</p>
        </motion.div>

        {/* Radar chart */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-40px" }} className="neu-raised rounded-3xl p-6 mb-6 flex justify-center">
          <svg width={size} height={size} className="overflow-visible">
            {[0.25, 0.5, 0.75, 1].map((ring) => {
              const pts = radarLabels.map((_, i) => {
                const angle = (Math.PI * 2 * i) / radarLabels.length - Math.PI / 2;
                return [center + maxRadius * ring * Math.cos(angle), center + maxRadius * ring * Math.sin(angle)].join(",");
              }).join(" ");
              return <polygon key={ring} points={pts} fill="none" stroke="#c8c8c8" strokeWidth="1" />;
            })}
            {radarLabels.map((_, i) => {
              const angle = (Math.PI * 2 * i) / radarLabels.length - Math.PI / 2;
              return <line key={i} x1={center} y1={center} x2={center + maxRadius * Math.cos(angle)} y2={center + maxRadius * Math.sin(angle)} stroke="#c8c8c8" strokeWidth="1" />;
            })}
            <motion.polygon
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: false, margin: "-40px" }}
              animate={{ opacity: [0.45, 0.78, 0.45] }}
              transition={{ scale: { delay: 0.3, type: "spring", stiffness: 120 }, opacity: { duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 0.5 } }}
              points={polygonPoints}
              fill="rgba(168,204,59,0.2)"
              stroke="#a8cc3b"
              strokeWidth="2"
              style={{ transformOrigin: "center" }}
            />
            {radarLabels.map((label, i) => {
              const angle = (Math.PI * 2 * i) / radarLabels.length - Math.PI / 2;
              const lx = center + (maxRadius + 16) * Math.cos(angle);
              const ly = center + (maxRadius + 16) * Math.sin(angle);
              return <text key={label} x={lx} y={ly} fill="#0A0A0A" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle" dominantBaseline="middle">{label}</text>;
            })}
          </svg>
        </motion.div>

        {/* Neumorphic icon + name grid */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-40px" }} className="mb-8">
          <h2 className="text-xs font-mono-cyber tracking-wider text-[#0A0A0A]/60 mb-4">/ TOOLBOX</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {skills.map((s, i) => {
              const Icon = skillIcons[s.name] || Code2;
              return (
                <motion.div
                  key={s.name}
                  onHoverStart={() => setActiveSkill(i)}
                  onHoverEnd={() => setActiveSkill(null)}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false, margin: "-40px" }}
                  animate={{ x: [0, -6, 0, 6, 0], y: [-6, 0, 6, 0, -6] }}
                  transition={{ opacity: { duration: 0.4 }, scale: { duration: 0.4 }, x: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 }, y: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 } }}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="neu-raised rounded-2xl p-4 flex items-center gap-3"
                >
                  <motion.div
                    className="neu-pressed w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    animate={{ boxShadow: ["inset 4px 4px 8px #c8c8c8, inset -4px -4px 8px #ffffff", "inset 4px 4px 8px #c8c8c8, inset -4px -4px 8px #ffffff, 0 0 14px rgba(216,255,79,0.4)", "inset 4px 4px 8px #c8c8c8, inset -4px -4px 8px #ffffff"] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
                  >
                    <Icon size={22} className="text-[#0A0A0A]" strokeWidth={2} />
                  </motion.div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono-cyber font-bold text-[#0A0A0A] truncate leading-tight"><TypeReveal text={s.name} faint={0.15} charDelay={0.02} /></p>
                    <p className="text-[9px] font-mono-cyber text-[#a8cc3b] mt-0.5"><TypeReveal text={`${s.level}% · ${s.category}`} faint={0.15} charDelay={0.03} /></p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Progress bars */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-40px" }} className="neu-raised rounded-3xl p-6 mb-6">
          <h2 className="text-xs font-mono-cyber tracking-wider text-[#0A0A0A]/60 mb-4">/ PROFICIENCY</h2>
          <div className="space-y-4">
            {skills.map((s, i) => (
              <motion.div key={s.name} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false, margin: "-40px" }} transition={{ delay: 0.2 + i * 0.05 }}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-mono-cyber font-bold text-[#0A0A0A]">{s.name}</span>
                  <span className="text-xs font-mono-cyber text-[#a8cc3b]">{s.level}%</span>
                </div>
                <div className="neu-pressed h-2.5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.level}%` }}
                    viewport={{ once: false }}
                    transition={{ delay: 0.1 + i * 0.06, duration: 0.9, ease: "easeOut" }}
                    className="h-full bg-[#D8FF4F] rounded-full relative overflow-hidden"
                  >
                    <motion.div
                      className="absolute inset-y-0 w-1/2"
                      style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.65), transparent)" }}
                      animate={{ x: ["-120%", "240%"] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
                    />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Footer card */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-40px" }} className="neu-raised rounded-3xl p-6 text-center">
          <div className="neu-pressed w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
            <Layers size={22} className="text-[#0A0A0A]" />
          </div>
          <p className="font-mono-cyber font-black text-sm text-[#0A0A0A]">20+ Technologies</p>
          <p className="text-[#0A0A0A]/50 text-xs mt-1">Always learning, always shipping</p>
        </motion.div>
      </div>
    </div>
  );
}
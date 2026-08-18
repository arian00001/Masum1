import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Check, Code2, Sparkles, Boxes, PenTool, Server, Smartphone, Globe } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import TypeReveal from "@/components/ui/TypeReveal";
import useSEO from "@/hooks/useSEO";

const iconMap = { Code: Code2, Sparkles, Boxes, PenTool, Server, Smartphone };
const stepCopy = [
  "Research, goals & scope aligned before a single pixel.",
  "Wireframes, flows and a design system that scales.",
  "Built clean, tested and optimized for production.",
  "Launched, measured and iterated with real users.",
];

export default function Services() {
  const navigate = useNavigate();
  const { content } = useSiteContent();
  const services = content.services || [];
  useSEO({
    title: "Services — Full Stack Development & UI Engineering",
    description: "Development services by Ariyan Ahamed Ayan — full stack web apps, frontend engineering, UI/UX design, creative coding, and 3D web experiences.",
    path: "/services",
  });
  const steps = ["Discover", "Design", "Develop", "Deliver"];

  return (
    <div className="px-5 sm:px-8 pt-16 max-w-md sm:max-w-xl lg:max-w-3xl xl:max-w-5xl mx-auto pb-10">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} className="mb-8">
        <h1 className="text-4xl font-mono-cyber font-black tracking-tighter text-[#0A0A0A]">
          <TypeReveal text="SERVICES" /><span className="text-[#a8cc3b]">.</span>
        </h1>
        <p className="text-[#0A0A0A]/50 text-sm mt-1">What I craft & how I work</p>
      </motion.div>

      <div className="space-y-3 mb-10">
        {services.map((s, i) => {
          const Icon = iconMap[s.icon] || Globe;
          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-40px" }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -3 }}
              className="neu-raised rounded-3xl p-5"
            >
              <div className="flex items-start gap-4">
                <motion.div whileHover={{ rotate: 8, scale: 1.05 }} className="neu-pressed w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Icon size={22} className="text-[#0A0A0A]" />
                </motion.div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-mono-cyber font-black tracking-tight text-[#0A0A0A]"><TypeReveal text={s.title} faint={0.15} /></h3>
                  <p className="text-[#0A0A0A]/60 text-xs mt-1.5 leading-relaxed"><TypeReveal text={s.description} faint={0.15} charDelay={0.015} /></p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {(s.features || []).map((f) => (
                      <span key={f} className="inline-flex items-center gap-1 text-[10px] font-mono-cyber text-[#0A0A0A]/60 bg-black/5 border border-black/5 px-2.5 py-1 rounded-full">
                        <Check size={10} className="text-[#a8cc3b]" />{f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} className="mb-5">
        <h2 className="text-xs font-mono-cyber tracking-wider text-[#a8cc3b]">/ PROCESS</h2>
      </motion.div>
      <div className="relative pl-6 mb-8">
        <div className="absolute left-2 top-2 bottom-2 w-px bg-gradient-to-b from-[#a8cc3b] via-black/10 to-transparent" />
        {steps.map((step, i) => (
          <motion.div key={step} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false, margin: "-40px" }} transition={{ delay: i * 0.1 }} className="relative mb-6">
            <div className="absolute -left-[18px] top-1 w-3 h-3 rounded-full bg-[#D8FF4F] neon-glow border-2 border-[#EAEAEA]" />
            <span className="text-[10px] font-mono-cyber text-[#a8cc3b]">0{i + 1}</span>
            <h3 className="text-base font-mono-cyber font-black text-[#0A0A0A]"><TypeReveal text={step} faint={0.15} /></h3>
            <p className="text-[#0A0A0A]/55 text-xs mt-1 leading-relaxed"><TypeReveal text={stepCopy[i]} faint={0.15} charDelay={0.015} /></p>
          </motion.div>
        ))}
      </div>

      <motion.button
        onClick={() => navigate("/contact")}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        className="w-full bg-[#D8FF4F] text-[#0A0A0A] font-mono-cyber font-black text-sm py-4 rounded-2xl flex items-center justify-center gap-2 hover:shadow-[0_0_40px_rgba(216,255,79,0.6)] transition-all"
      >
        START A PROJECT <ArrowRight size={16} />
      </motion.button>
    </div>
  );
}
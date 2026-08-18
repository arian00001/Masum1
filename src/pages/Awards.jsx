import { motion } from "framer-motion";
import { Trophy, Newspaper, ExternalLink } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import TypeReveal from "@/components/ui/TypeReveal";
import useSEO from "@/hooks/useSEO";

export default function Awards() {
  const { content } = useSiteContent();
  const awards = content.awards || [];
  useSEO({
    title: "Awards & Recognition — Developer Achievements",
    description: "Awards, certifications, and press recognition earned by Ariyan Ahamed Ayan as a full stack developer and creative coder.",
    path: "/awards",
  });
  const press = content.press || [];

  return (
    <div className="px-5 sm:px-8 pt-16 max-w-md sm:max-w-xl lg:max-w-3xl xl:max-w-5xl mx-auto pb-10">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} className="mb-8">
        <h1 className="text-4xl font-mono-cyber font-black tracking-tighter text-[#0A0A0A]">
          <TypeReveal text="AWARDS" /><span className="text-[#a8cc3b]">.</span>
        </h1>
        <p className="text-[#0A0A0A]/50 text-sm mt-1">Recognition & media features</p>
      </motion.div>

      {/* AWARDS */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} className="mb-3">
        <h2 className="text-xs font-mono-cyber tracking-wider text-[#a8cc3b]">/ AWARDS</h2>
      </motion.div>
      <div className="space-y-3 mb-10">
        {awards.map((a, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-40px" }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ y: -2 }}
            className="neu-raised rounded-2xl p-4 flex items-center gap-3"
          >
            <motion.div
              initial={{ rotate: -20, scale: 0.8 }}
              whileInView={{ rotate: 0, scale: 1 }}
              viewport={{ once: false, margin: "-40px" }}
              transition={{ delay: 0.1 + i * 0.06, type: "spring", stiffness: 200 }}
              className="neu-pressed w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
            >
              <Trophy size={20} className="text-[#a8cc3b]" />
            </motion.div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-mono-cyber font-black text-[#0A0A0A] truncate"><TypeReveal text={a.title} faint={0.15} charDelay={0.02} /></h3>
              <p className="text-[11px] text-[#0A0A0A]/50"><TypeReveal text={`${a.issuer} · ${a.year}`} faint={0.15} charDelay={0.02} /></p>
            </div>
            {a.category && <span className="text-[10px] font-mono-cyber text-[#a8cc3b] bg-[#D8FF4F]/15 px-2.5 py-1 rounded-full flex-shrink-0">{a.category}</span>}
          </motion.div>
        ))}
        {awards.length === 0 && <p className="text-[#0A0A0A]/40 text-xs font-mono-cyber text-center py-6">No awards yet.</p>}
      </div>

      {/* PRESS */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} className="mb-3">
        <h2 className="text-xs font-mono-cyber tracking-wider text-[#a8cc3b]">/ PRESS</h2>
      </motion.div>
      <div className="space-y-3">
        {press.map((p, i) => {
          const inner = (
            <>
              <div className="neu-pressed w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Newspaper size={18} className="text-[#0A0A0A]/60" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-mono-cyber tracking-wider text-[#a8cc3b]">{p.outlet}</p>
                <h3 className="text-sm font-mono-cyber font-bold text-[#0A0A0A] leading-snug"><TypeReveal text={p.title} faint={0.15} charDelay={0.02} /></h3>
                <p className="text-[11px] text-[#0A0A0A]/50 mt-0.5"><TypeReveal text={p.year} faint={0.15} charDelay={0.03} /></p>
              </div>
              {p.url && <ExternalLink size={16} className="text-[#0A0A0A]/30 flex-shrink-0" />}
            </>
          );
          const cls = "neu-raised rounded-2xl p-4 flex items-center gap-3";
          const anim = {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: false, margin: "-40px" },
            transition: { delay: i * 0.06 },
            whileHover: { y: -2 },
          };
          return p.url ? (
            <motion.a key={i} href={p.url} target="_blank" rel="noreferrer" className={cls} {...anim}>
              {inner}
            </motion.a>
          ) : (
            <motion.div key={i} className={cls} {...anim}>
              {inner}
            </motion.div>
          );
        })}
        {press.length === 0 && <p className="text-[#0A0A0A]/40 text-xs font-mono-cyber text-center py-6">No press features yet.</p>}
      </div>
    </div>
  );
}
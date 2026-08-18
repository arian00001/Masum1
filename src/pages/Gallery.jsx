import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Download, X, ZoomIn } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { downloadCertificate } from "@/lib/certificate";
import { Image } from "@/components/ui/image";
import TypeReveal from "@/components/ui/TypeReveal";

export default function Gallery() {
  const [fullscreen, setFullscreen] = useState(null);
  const { content } = useSiteContent();
  const { certificates, gallery } = content;

  const spanClass = {
    tall: "row-span-2",
    wide: "col-span-2",
    normal: "",
  };

  return (
    <div className="px-5 sm:px-8 pt-16 max-w-md sm:max-w-xl lg:max-w-3xl xl:max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} className="mb-6">
        <h1 className="text-4xl font-mono-cyber font-black tracking-tighter text-[#0A0A0A]">
          <TypeReveal text="GALLERY" /><span className="text-[#a8cc3b]">.</span>
        </h1>
        <p className="text-[#0A0A0A]/50 text-sm mt-1">Visual moments & certificates</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} transition={{ delay: 0.1 }} className="mb-8">
        <h2 className="text-xs font-mono-cyber tracking-wider text-[#a8cc3b] mb-3">/ CERTIFICATES</h2>
        <div className="space-y-3">
          {certificates.map((c, i) => (
            <motion.div key={c.name} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false, margin: "-40px" }} transition={{ delay: 0.2 + i * 0.05 }} whileHover={{ scale: 1.02 }} className="neu-raised rounded-2xl p-4 flex items-center gap-3">
              <div className="neu-pressed w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                <ShieldCheck size={20} className="text-[#a8cc3b]" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-mono-cyber font-bold text-[#0A0A0A] truncate"><TypeReveal text={c.name} faint={0.15} charDelay={0.02} /></h3>
                <p className="text-xs text-[#0A0A0A]/50"><TypeReveal text={`${c.issuer} · ${c.year}`} faint={0.15} charDelay={0.02} /></p>
                {c.verified && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono-cyber text-[#a8cc3b] mt-0.5">
                    <ShieldCheck size={10} /> VERIFIED
                  </span>
                )}
              </div>
              <button onClick={() => downloadCertificate(c, content.developer)} className="neu-pressed rounded-lg p-2 hover:bg-[#D8FF4F] text-[#0A0A0A]/50 hover:text-[#0A0A0A] transition-all active:scale-90">
                <Download size={14} />
              </button>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} transition={{ delay: 0.2 }}>
        <h2 className="text-xs font-mono-cyber tracking-wider text-[#a8cc3b] mb-3">/ VISUALS</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 auto-rows-[140px] gap-2">
          {gallery.map((g, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: false, margin: "-40px" }}
              transition={{ delay: 0.3 + i * 0.05 }}
              whileHover={{ scale: 1.03 }}
              onClick={() => setFullscreen(g.url)}
              className={`neu-raised rounded-2xl overflow-hidden cursor-pointer relative group ${spanClass[g.span] || ""}`}
            >
              <Image src={g.url} className="w-full h-full object-cover" fittingType="fill" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all flex items-center justify-center">
                <ZoomIn size={20} className="text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-lg" />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {fullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreen(null)}
            className="fixed inset-0 z-[100] bg-[#0A0A0A]/95 backdrop-blur-xl flex items-center justify-center p-5"
          >
            <button className="absolute top-16 right-5 w-10 h-10 glass rounded-full flex items-center justify-center z-10">
              <X size={20} className="text-white" />
            </button>
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }} className="w-full max-w-sm">
              <Image src={fullscreen} className="w-full rounded-2xl" fittingType="fit" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
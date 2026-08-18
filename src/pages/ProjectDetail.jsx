import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Github, ExternalLink, Play, Layers, Download } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { trackProjectView } from "@/lib/analytics";
import { Image } from "@/components/ui/image";
import TypeReveal from "@/components/ui/TypeReveal";

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { content } = useSiteContent();
  const project = content.projects.find((p) => p.id === parseInt(id));

  useEffect(() => {
    if (project) trackProjectView(project.title, project.id);
  }, [project?.id]);

  if (!project) {
    return (
      <div className="px-5 pt-20 text-center">
        <p className="text-[#0A0A0A]/50 font-mono-cyber">Project not found</p>
        <button onClick={() => navigate("/projects")} className="text-[#a8cc3b] mt-4">← Back to projects</button>
      </div>
    );
  }

  return (
    <div className="max-w-md sm:max-w-xl lg:max-w-3xl xl:max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative h-72 overflow-hidden">
        <Image src={project.image} className="w-full h-full object-cover" fittingType="fill" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#EAEAEA] via-transparent to-transparent" />
        <button onClick={() => navigate("/projects")} className="absolute top-16 left-5 w-10 h-10 glass rounded-full flex items-center justify-center">
          <ArrowLeft size={18} className="text-[#0A0A0A]" />
        </button>
        <span className="absolute top-16 right-5 glass-light rounded-full px-3 py-1.5 text-[10px] font-mono-cyber text-[#a8cc3b]">{project.year}</span>
        <div className="absolute bottom-5 left-5 right-5">
          <span className="glass-light rounded-full px-3 py-1 text-[10px] font-mono-cyber text-[#a8cc3b] inline-block mb-2">{project.category}</span>
          <h1 className="text-3xl font-mono-cyber font-black tracking-tighter text-[#0A0A0A]"><TypeReveal text={project.title} /></h1>
        </div>
      </motion.div>

      <div className="px-5 pb-32">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} transition={{ delay: 0.1 }} className="mt-6">
          <h2 className="text-xs font-mono-cyber tracking-wider text-[#a8cc3b] mb-3">/ OVERVIEW</h2>
          <p className="text-[#0A0A0A]/60 text-sm leading-relaxed"><TypeReveal text={project.description} faint={0.15} charDelay={0.015} /></p>
          <p className="text-[#0A0A0A]/60 text-sm leading-relaxed mt-3">
            <TypeReveal text="This project pushed the boundaries of what's possible in web technology, combining cutting-edge frameworks with meticulous attention to motion design and user experience. Every pixel was intentional." faint={0.15} charDelay={0.012} />
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} transition={{ delay: 0.2 }} className="mt-8">
          <h2 className="text-xs font-mono-cyber tracking-wider text-[#a8cc3b] mb-3">/ TECH STACK</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {project.tech.map((t, i) => (
              <motion.div key={t} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false, margin: "-40px" }} transition={{ delay: 0.3 + i * 0.05 }} className="neu-raised rounded-xl p-3 flex items-center gap-2">
                <Layers size={14} className="text-[#a8cc3b]" />
                <span className="text-xs font-mono-cyber text-[#0A0A0A]">{t}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} transition={{ delay: 0.3 }} className="mt-8">
          <h2 className="text-xs font-mono-cyber tracking-wider text-[#a8cc3b] mb-3">/ GALLERY</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {(project.gallery && project.gallery.length ? project.gallery : content.gallery.map((g) => g.url)).slice(0, 4).map((url, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: false, margin: "-40px" }} transition={{ delay: 0.4 + i * 0.05 }} className="neu-raised rounded-xl overflow-hidden h-32">
                <Image src={url} className="w-full h-full object-cover" fittingType="fill" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} transition={{ delay: 0.4 }} className="mt-8">
          <h2 className="text-xs font-mono-cyber tracking-wider text-[#a8cc3b] mb-3">/ PREVIEW</h2>
          {project.videoUrl ? (
            <div className="neu-raised rounded-2xl overflow-hidden">
              <video src={project.videoUrl} controls playsInline className="w-full h-48 object-cover bg-black" />
            </div>
          ) : project.liveUrl ? (
            <div>
              <div className="neu-raised rounded-2xl overflow-hidden h-64 sm:h-80 bg-white">
                <iframe src={project.liveUrl} title="Live preview" loading="lazy" className="w-full h-full border-0" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox" />
              </div>
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-[11px] font-mono-cyber text-[#a8cc3b] hover:underline">
                <ExternalLink size={12} /> Open live site in new tab
              </a>
            </div>
          ) : (
            <div className="neu-raised rounded-2xl overflow-hidden h-40 flex items-center justify-center relative group cursor-pointer">
              <div className="absolute inset-0 grid-bg opacity-50" />
              <button className="relative z-10 w-14 h-14 bg-[#D8FF4F] rounded-full flex items-center justify-center neon-glow group-hover:scale-110 transition-transform">
                <Play size={24} className="text-[#0A0A0A] fill-[#0A0A0A] ml-1" />
              </button>
            </div>
          )}
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} transition={{ delay: 0.5 }} className="fixed bottom-24 left-5 right-5 max-w-md sm:max-w-xl lg:max-w-3xl xl:max-w-5xl mx-auto z-40">
        <div className="neu-raised rounded-2xl p-2 flex gap-2">
          {project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="flex-1 bg-[#D8FF4F] text-[#0A0A0A] font-mono-cyber font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-1.5 active:scale-95 transition-transform">
              <ExternalLink size={14} /> LIVE DEMO
            </a>
          ) : (
            <button disabled className="flex-1 bg-[#D8FF4F]/40 text-[#0A0A0A]/40 font-mono-cyber font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-1.5 cursor-not-allowed">
              <ExternalLink size={14} /> LIVE DEMO
            </button>
          )}
          {project.sourceUrl ? (
            /\.(zip|rar|7z|tar|gz|pdf|docx?|txt|apk|exe|dmg)$/i.test(project.sourceUrl) ? (
              <a href={project.sourceUrl} download className="flex-1 neu-pressed text-[#0A0A0A] font-mono-cyber font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-1.5 active:scale-95 transition-transform">
                <Download size={14} /> SOURCE
              </a>
            ) : (
              <a href={project.sourceUrl} target="_blank" rel="noreferrer" className="flex-1 neu-pressed text-[#0A0A0A] font-mono-cyber font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-1.5 active:scale-95 transition-transform">
                <Github size={14} /> SOURCE
              </a>
            )
          ) : (
            <button disabled className="flex-1 neu-pressed text-[#0A0A0A]/40 font-mono-cyber font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-1.5 cursor-not-allowed">
              <Github size={14} /> SOURCE
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
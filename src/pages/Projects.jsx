import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Search, ArrowUpRight, X } from "lucide-react";
import { categories } from "@/lib/portfolioData";
import { useSiteContent } from "@/hooks/useSiteContent";
import { Image } from "@/components/ui/image";
import TypeReveal from "@/components/ui/TypeReveal";
import useSEO from "@/hooks/useSEO";

export default function Projects() {
  const navigate = useNavigate();
  const { content } = useSiteContent();
  useSEO({
    title: "Projects — React, Node.js & Three.js Portfolio",
    description: "Explore featured projects by Ariyan Ahamed Ayan — full stack web apps, creative coding experiments, 3D WebGL experiences, and UI engineering work.",
    path: "/projects",
    jsonLd: {
      "@context": "https://schema.org", "@type": "CollectionPage",
      name: "Projects — Ariyan Ahamed Ayan",
      url: "https://arian00001.site/projects",
      description: "Featured developer projects — full stack, frontend, creative coding, and 3D web.",
    },
  });
  const [activeCat, setActiveCat] = useState("All");
  const [search, setSearch] = useState("");

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  const filtered = content.projects.filter((p) => {
    const matchCat = activeCat === "All" || p.category === activeCat;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="px-5 sm:px-8 pt-16 max-w-md sm:max-w-xl lg:max-w-3xl xl:max-w-5xl mx-auto">
      <motion.div className="fixed top-0 left-0 right-0 h-0.5 bg-[#D8FF4F] z-50 origin-left" style={{ scaleX: progress }} />
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} className="mb-6">
        <h1 className="text-4xl font-mono-cyber font-black tracking-tighter text-[#0A0A0A]">
          <TypeReveal text="WORK" /><span className="text-[#a8cc3b]">.</span>
        </h1>
        <p className="text-[#0A0A0A]/50 text-sm mt-1">Selected projects & experiments</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false, margin: "-40px" }}
        transition={{ delay: 0.1 }}
        className="neu-raised rounded-2xl flex items-center px-4 py-3 mb-4"
      >
        <Search size={16} className="text-[#0A0A0A]/40" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search projects..."
          className="flex-1 bg-transparent ml-3 text-sm font-mono-cyber text-[#0A0A0A] placeholder:text-[#0A0A0A]/40 outline-none"
        />
        {search && (
          <button onClick={() => setSearch("")}>
            <X size={16} className="text-[#0A0A0A]/40 hover:text-[#0A0A0A]" />
          </button>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false, margin: "-40px" }}
        transition={{ delay: 0.15 }}
        className="flex gap-2 overflow-x-auto cyber-scroll pb-3 mb-6 -mx-5 px-5"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCat(cat)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-mono-cyber font-bold tracking-tight transition-all duration-200 ${
              activeCat === cat
                ? "bg-[#D8FF4F] text-[#0A0A0A]"
                : "neu-raised text-[#0A0A0A]/60 hover:text-[#0A0A0A]"
            }`}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </motion.div>

      <AnimatePresence mode="popLayout">
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.map((p, i) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => navigate(`/projects/${p.id}`)}
              className="glass rounded-3xl overflow-hidden cursor-pointer group"
            >
              <div className="relative h-48 overflow-hidden">
                <Image src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" fittingType="fill" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#EAEAEA] via-transparent to-transparent" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="glass-light rounded-full px-3 py-1 text-[10px] font-mono-cyber text-[#a8cc3b]">{p.category}</span>
                  {p.featured && <span className="bg-[#D8FF4F] text-[#0A0A0A] rounded-full px-3 py-1 text-[10px] font-mono-cyber font-bold">★ FEATURED</span>}
                </div>
                <div className="absolute bottom-3 right-3 w-10 h-10 neu-raised rounded-full flex items-center justify-center group-hover:bg-[#D8FF4F] transition-all">
                  <ArrowUpRight size={18} className="text-[#0A0A0A]" />
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-xl font-mono-cyber font-black tracking-tight text-[#0A0A0A]"><TypeReveal text={p.title} faint={0.15} /></h3>
                  <span className="text-xs font-mono-cyber text-[#0A0A0A]/50">{p.year}</span>
                </div>
                <p className="text-[#0A0A0A]/60 text-sm mt-2 leading-relaxed"><TypeReveal text={p.description} faint={0.15} charDelay={0.015} /></p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {p.tech.map((t) => (
                    <span key={t} className="text-[10px] font-mono-cyber text-[#0A0A0A]/60 bg-black/5 border border-black/5 px-2.5 py-1 rounded-full">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="text-[#0A0A0A]/50 font-mono-cyber text-sm">No projects found</p>
        </div>
      )}
    </div>
  );
}
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, ArrowUpRight, Briefcase, Download, Sparkles, ShieldCheck, Pencil } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { useIsAdmin } from "@/lib/adminUnlock";
import { getSocialIcon } from "@/lib/socialIcons";
import { downloadResume } from "@/lib/resume";
import { Image } from "@/components/ui/image";
import TypeReveal from "@/components/ui/TypeReveal";
import useSEO from "@/hooks/useSEO";

export default function Profile() {
  const navigate = useNavigate();
  const { content } = useSiteContent();
  useSEO({
    title: "About Ariyan Ahamed Ayan — Developer & Creative Coder",
    description: "About Ariyan Ahamed Ayan (Arian00001 / DEV × AYAN) — full stack developer, creative coder, and UI engineer from Dhaka, Bangladesh.",
    path: "/profile",
    jsonLd: {
      "@context": "https://schema.org", "@type": "ProfilePage",
      name: "About Ariyan Ahamed Ayan",
      url: "https://arian00001.site/profile",
      about: { "@type": "Person", name: "Ariyan Ahamed Ayan", jobTitle: "Full Stack Developer & Creative Coder" },
    },
  });
  const { developer, experience, contact } = content;
  const isAdmin = useIsAdmin();

  const socials = (contact?.socials || [])
    .filter((s) => s.url)
    .map((s) => ({
      ...s,
      icon: getSocialIcon(s.label),
      handle: "@" + s.url.split("?")[0].split("/").filter(Boolean).pop(),
    }));

  return (
    <div className="px-5 sm:px-8 pt-16 max-w-md sm:max-w-xl lg:max-w-3xl xl:max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} className="flex items-center justify-between mb-6">
        <span className="text-[10px] font-mono-cyber tracking-[0.2em] text-[#0A0A0A]/50">/ PROFILE</span>
        <div className="flex items-center gap-2">
          {isAdmin && (
            <button onClick={() => navigate("/admin")} className="neu-raised rounded-full h-9 px-3 flex items-center gap-1.5 text-[10px] font-mono-cyber font-bold text-[#0A0A0A] hover:bg-[#D8FF4F] transition-colors">
              <ShieldCheck size={13} /> ADMIN
            </button>
          )}
          <button onClick={() => downloadResume(content)} className="neu-raised rounded-full h-9 px-3 flex items-center gap-1.5 text-[10px] font-mono-cyber font-bold text-[#0A0A0A] hover:bg-[#D8FF4F] transition-colors">
            <Download size={13} /> CV
          </button>
          <button onClick={() => navigate("/settings")} className="neu-raised rounded-full w-9 h-9 flex items-center justify-center hover:bg-[#D8FF4F] transition-colors">
            <span className="text-[#0A0A0A] text-base font-mono-cyber font-bold leading-none">⚙</span>
          </button>
        </div>
      </motion.div>

      {/* Premium developer showcase */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }}
        transition={{ delay: 0.05, type: "spring", stiffness: 120, damping: 18 }}
        className="relative rounded-3xl overflow-hidden neu-raised mb-6 group"
      >
        <div className="relative h-64 sm:h-80 lg:h-96 overflow-hidden">
          <motion.div className="w-full h-full" whileHover={{ scale: 1.05 }} transition={{ duration: 0.6 }}>
            <Image src={developer.showcase_image || "https://media.base44.com/images/public/6a5fd4bab48d95334a0835e6/96f52cd25_generated_image.png"} className="w-full h-full object-cover" fittingType="fill" />
          </motion.div>
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 30%, rgba(10,10,10,0.78) 100%)" }} />
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
            <span className="glass-light rounded-full px-3 py-1.5 text-[10px] font-mono-cyber tracking-wider text-[#0A0A0A] font-bold flex items-center gap-1.5">
              <Sparkles size={10} className="text-[#a8cc3b]" /> PREMIUM PROFILE
            </span>
            {isAdmin && (
              <button onClick={() => navigate("/admin")} className="glass-light rounded-full px-3 py-1.5 text-[10px] font-mono-cyber font-bold text-[#0A0A0A] flex items-center gap-1.5 active:scale-95 transition-transform">
                <Pencil size={10} className="text-[#a8cc3b]" /> EDIT IMAGES
              </button>
            )}
          </div>
          <div className="absolute bottom-5 left-5 right-5">
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} transition={{ delay: 0.3 }}>
              <p className="text-[10px] font-mono-cyber tracking-[0.3em] text-[#D8FF4F] mb-1">/ THE DEVELOPER</p>
              <h2 className="text-2xl font-mono-cyber font-black text-white tracking-tight"><TypeReveal text={developer.name} /></h2>
              <p className="text-white/70 text-xs font-mono-cyber">{developer.role}</p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: false, margin: "-40px" }} transition={{ type: "spring", stiffness: 200, damping: 20 }}>
        <div className="neu-raised rounded-3xl p-6 mb-6 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full" style={{ background: "radial-gradient(circle, rgba(216,255,79,0.2), transparent)" }} />
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="relative mb-4">
              <div className="w-24 h-24 rounded-3xl overflow-hidden border-2 border-[#a8cc3b]">
                <Image src={developer.avatar} className="w-full h-full object-cover" fittingType="fill" />
              </div>
              <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#D8FF4F] rounded-full border-2 border-[#EAEAEA]" />
            </div>
            <h1 className="text-2xl font-mono-cyber font-black tracking-tight text-[#0A0A0A]"><TypeReveal text={developer.name} faint={0.15} /></h1>
            <p className="text-[#a8cc3b] text-sm font-mono-cyber"><TypeReveal text={developer.role} faint={0.15} charDelay={0.02} /></p>
            <div className="flex items-center gap-1 mt-2">
              <MapPin size={12} className="text-[#0A0A0A]/50" />
              <span className="text-xs text-[#0A0A0A]/50">{developer.location}</span>
            </div>
            <p className="text-[#0A0A0A]/60 text-sm mt-4 leading-relaxed"><TypeReveal text={developer.bio} faint={0.15} charDelay={0.012} /></p>
          </div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} transition={{ delay: 0.1 }} className="mb-8">
        <h2 className="text-xs font-mono-cyber tracking-wider text-[#a8cc3b] mb-3">/ CONNECT</h2>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {socials.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.a key={s.label} href={s.url} target="_blank" rel="noreferrer" initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: false, margin: "-40px" }} transition={{ delay: 0.2 + i * 0.05 }} whileHover={{ scale: 1.03, y: -2 }} className="neu-raised rounded-2xl p-4 cursor-pointer block">
                <Icon size={20} className="text-[#a8cc3b] mb-2" />
                <p className="text-xs font-mono-cyber font-bold text-[#0A0A0A]">{s.label}</p>
                <p className="text-[10px] text-[#0A0A0A]/50">{s.handle}</p>
              </motion.a>
            );
          })}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} transition={{ delay: 0.2 }}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xs font-mono-cyber tracking-wider text-[#a8cc3b]">/ EXPERIENCE</h2>
          <button onClick={() => navigate("/experience")} className="text-[#a8cc3b] text-xs font-mono-cyber flex items-center gap-1 hover:gap-2 transition-all">
            Timeline <ArrowUpRight size={14} />
          </button>
        </div>
        <div className="relative pl-6">
          <div className="absolute left-2 top-2 bottom-2 w-px bg-black/10" />
          {experience.map((exp, i) => (
            <motion.div key={exp.company} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false, margin: "-40px" }} transition={{ delay: 0.3 + i * 0.1 }} className="relative mb-6">
              <div className="absolute -left-[18px] top-1.5 w-3 h-3 rounded-full bg-[#D8FF4F] neon-glow" />
              <div className="flex items-center gap-2 mb-1">
                <Briefcase size={12} className="text-[#0A0A0A]/40" />
                <span className="text-[10px] font-mono-cyber text-[#0A0A0A]/50">{exp.period}</span>
              </div>
              <h3 className="font-mono-cyber font-bold text-[#0A0A0A]"><TypeReveal text={exp.company} faint={0.15} /></h3>
              <p className="text-[#a8cc3b] text-xs font-mono-cyber"><TypeReveal text={exp.role} faint={0.15} charDelay={0.02} /></p>
              <p className="text-[#0A0A0A]/60 text-xs mt-1"><TypeReveal text={exp.description} faint={0.15} charDelay={0.015} /></p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
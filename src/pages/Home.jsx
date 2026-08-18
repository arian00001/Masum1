import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Sparkles, Briefcase, Trophy, ShieldCheck, Send, Mail, MapPin, Download, ChevronDown, Atom, Braces, Boxes, PenTool, Server, Smartphone, Wind, Code2 } from "lucide-react";
import { getSocialIcon } from "@/lib/socialIcons";
import { downloadCertificate } from "@/lib/certificate";
import { useSiteContent } from "@/hooks/useSiteContent";
import { useI18n } from "@/lib/i18n";
import { Image } from "@/components/ui/image";
import CountUp from "@/components/ui/CountUp";
import TextReveal from "@/components/ui/TextReveal";
import TypeReveal from "@/components/ui/TypeReveal";
import Marquee from "@/components/ui/Marquee";
import Typewriter from "@/components/ui/Typewriter";
import TiltCard from "@/components/ui/TiltCard";
import HomeTestimonials from "@/components/home/HomeTestimonials";
import CollapsibleSection from "@/components/home/CollapsibleSection";
import HomeSkeleton from "@/components/home/HomeSkeleton";
import WebGLBackground from "@/components/ui/WebGLBackground";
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

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const slideInRight = {
  hidden: { opacity: 0, x: 120 },
  visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 90, damping: 18 } },
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

export default function Home() {
  const navigate = useNavigate();
  const { content, loading } = useSiteContent();
  useSEO({
    title: "Full Stack Developer & Creative Coder Portfolio",
    description: "Ariyan Ahamed Ayan (DEV × AYAN) — full stack developer & creative coder from Bangladesh. Explore modern React, Node.js, Three.js projects, skills, and services.",
    path: "/home",
    jsonLd: {
      "@context": "https://schema.org", "@type": "WebPage",
      name: "Ariyan Ahamed Ayan — Full Stack Developer Portfolio",
      url: "https://arian00001.site/home",
      description: "Full stack developer & creative coder portfolio featuring React, Node.js & Three.js projects.",
    },
  });
  const { t } = useI18n();
  const { developer, stats, projects, skills, experience, certificates, gallery, contact, testimonials } = content;
  const featured = projects;
  const [scrollProgress, setScrollProgress] = useState(0);

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 400], [1, 0.85]);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress((window.scrollY / total) * 100);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const socials = (contact?.socials || []).filter((s) => s.url);

  if (loading) return <HomeSkeleton />;

  return (
    <div className="relative">
      <motion.div
        className="fixed top-0 left-0 right-0 h-0.5 bg-[#D8FF4F] z-50 origin-left"
        style={{ scaleX: scrollProgress / 100 }}
      />

      {/* ============ HERO ============ */}
      <section className="relative min-h-screen flex flex-col justify-center px-5 sm:px-8 pt-20 pb-10 overflow-hidden">
        <WebGLBackground className="absolute inset-0" />
        <motion.div style={{ y: heroY }} className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-20 -right-20 w-72 h-72 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(216,255,79,0.22), transparent 70%)" }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-10 -left-20 w-64 h-64 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(216,255,79,0.15), transparent 70%)" }}
            animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
          />
        </motion.div>

        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ opacity: heroOpacity, scale: heroScale }} className="relative z-10 max-w-md sm:max-w-xl lg:max-w-3xl xl:max-w-5xl mx-auto w-full">
          <motion.div variants={stagger} className="flex items-center gap-2 mb-6">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 glass rounded-full px-3 py-1.5">
              <span className="w-1.5 h-1.5 bg-[#a8cc3b] rounded-full animate-pulse-glow" />
              <span className="text-[10px] font-mono-cyber tracking-wider text-[#a8cc3b]">{t("common.available")}</span>
            </motion.div>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-1 glass rounded-full px-3 py-1.5">
              <Sparkles size={10} className="text-[#a8cc3b]" />
              <span className="text-[10px] font-mono-cyber tracking-wider text-[#0A0A0A]/50">{content?.brand?.version || "v2.0"}</span>
            </motion.div>
          </motion.div>

          <motion.h1 variants={fadeUp} whileHover={{ scale: 1.025, transition: { type: "spring", stiffness: 260, damping: 18 } }} style={{ originX: 0 }} className="text-5xl sm:text-6xl font-mono-cyber font-black tracking-tighter leading-[0.95] text-[#0A0A0A] cursor-default">
            <TextReveal text={content?.brand?.heroPrefix || "DEV"} />
            <br />
            <span className="text-[#a8cc3b] neon-text-glow inline-block">
              <TypeReveal text={content?.brand?.heroTitle || "AYAN."} repeat repeatInterval={30000} startDelay={0.4} className="inline-block" />
            </span>
          </motion.h1>

          <motion.p variants={fadeUp} className="text-[#0A0A0A]/60 text-base mt-4 leading-relaxed max-w-sm">
            <TypeReveal text={developer.bio} faint={0.15} />
          </motion.p>

          <motion.div variants={fadeUp} className="flex items-center gap-4 mt-8">
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-1 rounded-2xl border border-dashed border-[#a8cc3b]/40"
              />
              <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-[#a8cc3b]/50">
                <Image src={developer.avatar} className="w-full h-full object-cover" fittingType="fill" />
              </div>
            </div>
            <div>
              <p className="text-[#0A0A0A] text-base font-mono-cyber font-black tracking-tight leading-tight">{developer.name || "Dev Ayan"}</p>
              <p className="text-[#a8cc3b] text-sm font-mono-cyber font-bold"><Typewriter text={developer.role} startDelay={600} /></p>
              <p className="text-[#0A0A0A]/50 text-xs">{developer.location}</p>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="flex gap-3 mt-8">
            <button
              onClick={() => navigate("/projects")}
              className="bg-[#D8FF4F] text-[#0A0A0A] font-mono-cyber font-bold text-xs px-5 py-3 rounded-xl flex items-center gap-1.5 hover:shadow-[0_0_30px_rgba(216,255,79,0.6)] transition-all active:scale-95"
            >
              {t("common.viewWork")} <ArrowUpRight size={14} />
            </button>
            <button
              onClick={() => navigate("/hire")}
              className="glass text-[#0A0A0A] font-mono-cyber font-bold text-xs px-5 py-3 rounded-xl hover:bg-white transition-all active:scale-95"
            >
              {t("common.hireMe")}
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        >
          <span className="text-[9px] font-mono-cyber tracking-[0.3em] text-[#0A0A0A]/40">{t("common.scroll")}</span>
          <ChevronDown size={14} className="text-[#a8cc3b]" />
        </motion.div>
      </section>

      {/* ============ STATS ============ */}
      <CollapsibleSection title={<span className="text-2xl">{t("home.metrics")}</span>} subtitle="Numbers that define the journey">
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {stats.map((s) => (
            <motion.div key={s.label} variants={fadeUp} whileHover={{ scale: 1.03, y: -2 }} className="neu-raised rounded-3xl p-5 relative overflow-hidden group">
              <div className="absolute -top-8 -right-8 w-20 h-20 rounded-full bg-[#D8FF4F]/10 group-hover:bg-[#D8FF4F]/20 transition-colors" />
              <div className="relative flex items-end gap-1">
                <CountUp to={s.value} className="text-4xl font-mono-cyber font-black text-[#0A0A0A]" />
                <span className="text-xl font-mono-cyber font-black text-[#a8cc3b]">{s.suffix}</span>
              </div>
              <span className="relative text-[10px] font-mono-cyber tracking-wider text-[#0A0A0A]/40"><TypeReveal text={s.label} faint={0.15} charDelay={0.02} /></span>
            </motion.div>
          ))}
        </motion.div>
      </CollapsibleSection>

      {/* ============ MARQUEE TICKER ============ */}
      <Marquee speed={26} className="py-5 border-y border-black/5 bg-[#D8FF4F]/5">
        {(content?.brand?.marquee || ["★ CREATIVE DEVELOPER", "★ MOTION DESIGN", "★ 3D / WEBGL", "★ UI ENGINEERING", "★ OPEN FOR WORK"]).map((t) => (
          <span key={t} className="text-lg font-mono-cyber font-black tracking-tight text-[#0A0A0A]/80">{t}</span>
        ))}
      </Marquee>

      {/* ============ FEATURED PROJECTS ============ */}
      <CollapsibleSection
        title={<span className="text-2xl">{t("home.work")}</span>}
        subtitle="Selected featured projects"
        trailing={
          <button onClick={() => navigate("/projects")} className="text-[#a8cc3b] text-xs font-mono-cyber flex items-center gap-1 hover:gap-2 transition-all">
            {t("home.viewAll")} <ArrowUpRight size={14} />
          </button>
        }
      >
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {featured.map((p) => (
            <TiltCard key={p.id} className="relative">
            <motion.div
              variants={fadeUp}
              onClick={() => navigate(`/projects/${p.id}`)}
              whileHover={{ scale: 1.02 }}
              className="glass rounded-3xl overflow-hidden cursor-pointer group relative"
            >
              <div className="relative h-56 overflow-hidden">
                <motion.div className="w-full h-full" whileHover={{ scale: 1.1 }} transition={{ duration: 0.6 }}>
                  <Image src={p.image} className="w-full h-full object-cover" fittingType="fill" />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#EAEAEA] via-transparent to-transparent" />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="glass-light rounded-full px-3 py-1 text-[10px] font-mono-cyber text-[#a8cc3b]">{p.category}</span>
                  {p.featured && <span className="bg-[#D8FF4F] text-[#0A0A0A] rounded-full px-3 py-1 text-[10px] font-mono-cyber font-bold">★</span>}
                </div>
                <div className="absolute top-4 right-4 text-[10px] font-mono-cyber text-[#0A0A0A]/60">{p.year}</div>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-mono-cyber font-black tracking-tight text-[#0A0A0A]"><TypeReveal text={p.title} faint={0.15} /></h3>
                  <ArrowUpRight size={18} className="text-[#0A0A0A]/40 group-hover:text-[#a8cc3b] transition-colors" />
                </div>
                <p className="text-[#0A0A0A]/60 text-xs mt-2 leading-relaxed line-clamp-2"><TypeReveal text={p.description} faint={0.15} charDelay={0.015} /></p>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {p.tech.slice(0, 3).map((t) => (
                    <span key={t} className="text-[10px] font-mono-cyber text-[#0A0A0A]/60 bg-black/5 border border-black/5 px-2.5 py-1 rounded-full">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
            </TiltCard>
          ))}
        </motion.div>
      </CollapsibleSection>

      {/* ============ SKILLS ============ */}
      <CollapsibleSection title={<span className="text-2xl">{t("home.skills")}</span>} subtitle="Technologies I craft with">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="neu-surface rounded-3xl p-6 mb-4">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {skills.map((s) => {
              const Icon = skillIcons[s.name] || Code2;
              return (
                <motion.div
                  key={s.name}
                  variants={fadeUp}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="neu-raised rounded-2xl p-4 flex items-center gap-3"
                >
                  <div className="neu-pressed w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon size={22} className="text-[#0A0A0A]" strokeWidth={2} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono-cyber font-bold text-[#0A0A0A] truncate leading-tight"><TypeReveal text={s.name} faint={0.15} charDelay={0.02} /></p>
                    <p className="text-[9px] font-mono-cyber text-[#a8cc3b] mt-0.5"><TypeReveal text={s.level + "%"} faint={0.15} charDelay={0.03} /></p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>

        <motion.button
          onClick={() => navigate("/skills")}
          whileTap={{ scale: 0.97 }}
          className="w-full neu-btn text-[#0A0A0A] font-mono-cyber font-bold text-xs py-3.5 rounded-2xl flex items-center justify-center gap-1.5"
        >
          {t("home.exploreSkills")} <ArrowUpRight size={14} />
        </motion.button>
      </CollapsibleSection>

      {/* ============ EXPERIENCE ============ */}
      <CollapsibleSection title={<span className="text-2xl">{t("home.journey")}</span>} subtitle="Career milestones & roles">
        <div className="relative pl-6">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="absolute left-2 top-2 bottom-2 w-px bg-gradient-to-b from-[#a8cc3b] via-black/10 to-transparent origin-top"
          />
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}>
            {experience.map((exp) => (
              <motion.div key={exp.company} variants={slideInRight} className="relative mb-6">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="absolute -left-[18px] top-2 w-3 h-3 rounded-full bg-[#D8FF4F] neon-glow border-2 border-[#EAEAEA]"
                />
                <motion.div whileHover={{ scale: 1.02, x: 4 }} className="glass rounded-2xl p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Briefcase size={11} className="text-[#0A0A0A]/40" />
                    <span className="text-[9px] font-mono-cyber tracking-wider text-[#a8cc3b] bg-[#D8FF4F]/15 px-2 py-0.5 rounded-full">{exp.period}</span>
                  </div>
                  <h3 className="font-mono-cyber font-bold text-[#0A0A0A]"><TypeReveal text={exp.company} faint={0.15} /></h3>
                  <p className="text-[#a8cc3b] text-xs font-mono-cyber"><TypeReveal text={exp.role} faint={0.15} charDelay={0.02} /></p>
                  <p className="text-[#0A0A0A]/60 text-[11px] mt-1.5 leading-relaxed"><TypeReveal text={exp.description} faint={0.15} charDelay={0.015} /></p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {exp.achievements.slice(0, 2).map((a) => (
                      <span key={a} className="flex items-center gap-1 text-[10px] text-[#0A0A0A]/50">
                        <Trophy size={8} className="text-[#a8cc3b]" /> {a}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </CollapsibleSection>

      {/* ============ GALLERY + CERTIFICATES ============ */}
      <CollapsibleSection title={<span className="text-2xl">{t("home.gallery")}</span>} subtitle="Visuals & certifications">
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="grid grid-cols-2 sm:grid-cols-3 auto-rows-[120px] sm:auto-rows-[140px] gap-2 mb-8">
          {gallery.map((g, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ scale: 1.04 }}
              className={`glass rounded-2xl overflow-hidden cursor-pointer relative group ${g.span === "tall" ? "row-span-2" : g.span === "wide" ? "col-span-2" : ""}`}
            >
              <Image src={g.url} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" fittingType="fill" />
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}>
          <h3 className="text-xs font-mono-cyber tracking-wider text-[#a8cc3b] mb-3">/ {t("home.certificates")}</h3>
        </motion.div>
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="space-y-2">
          {certificates.map((c) => (
            <motion.div key={c.name} variants={fadeUp} whileHover={{ scale: 1.02 }} className="neu-raised rounded-2xl p-3 flex items-center gap-3">
              <div className="neu-pressed w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0">
                <ShieldCheck size={16} className="text-[#a8cc3b]" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-mono-cyber font-bold text-[#0A0A0A] truncate"><TypeReveal text={c.name} faint={0.15} charDelay={0.02} /></h4>
                <p className="text-[10px] text-[#0A0A0A]/50">{c.issuer} · {c.year}</p>
              </div>
              <button onClick={() => downloadCertificate(c, developer)} className="neu-pressed rounded-lg p-1.5 text-[#0A0A0A]/50 hover:text-[#a8cc3b] transition-all active:scale-90">
                <Download size={12} />
              </button>
            </motion.div>
          ))}
        </motion.div>
      </CollapsibleSection>

      {/* ============ TESTIMONIALS ============ */}
      {testimonials?.length > 0 && (
        <CollapsibleSection title={<span className="text-2xl">{t("home.voices")}</span>} subtitle="What clients say about working with me">
          <HomeTestimonials testimonials={testimonials} />
        </CollapsibleSection>
      )}

      {/* ============ CONTACT ============ */}
      <CollapsibleSection title={<span className="text-2xl">{t("home.letsBuild")}</span>} subtitle="Have a project in mind? Let's talk." defaultOpen={false}>
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="space-y-3 mb-6">
          <motion.div variants={fadeUp} whileHover={{ scale: 1.02 }} className="glass rounded-2xl p-4 flex items-center gap-3">
            <div className="neu-pressed w-10 h-10 rounded-xl flex items-center justify-center"><Mail size={16} className="text-[#a8cc3b]" /></div>
            <div><p className="text-[9px] font-mono-cyber text-[#0A0A0A]/40 tracking-wider">EMAIL</p><p className="text-sm font-mono-cyber text-[#0A0A0A]"><TypeReveal text={contact?.email || ""} faint={0.15} charDelay={0.02} /></p></div>
          </motion.div>
          <motion.div variants={fadeUp} whileHover={{ scale: 1.02 }} className="glass rounded-2xl p-4 flex items-center gap-3">
            <div className="neu-pressed w-10 h-10 rounded-xl flex items-center justify-center"><MapPin size={16} className="text-[#a8cc3b]" /></div>
            <div><p className="text-[9px] font-mono-cyber text-[#0A0A0A]/40 tracking-wider">LOCATION</p><p className="text-sm font-mono-cyber text-[#0A0A0A]"><TypeReveal text={contact?.location || ""} faint={0.15} charDelay={0.02} /></p></div>
          </motion.div>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex gap-3 mb-6">
          {socials.map((s) => {
            const Icon = getSocialIcon(s.label);
            return (
              <motion.a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.9 }}
                className="neu-raised rounded-2xl w-12 h-12 flex items-center justify-center hover:bg-[#D8FF4F] text-[#0A0A0A] transition-colors"
              >
                <Icon size={18} />
              </motion.a>
            );
          })}
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate("/contact")}
          className="w-full bg-[#D8FF4F] text-[#0A0A0A] font-mono-cyber font-black text-sm py-4 rounded-2xl flex items-center justify-center gap-2 hover:shadow-[0_0_40px_rgba(216,255,79,0.6)] transition-all"
        >
          {t("home.startConversation")} <Send size={16} />
        </motion.button>
      </CollapsibleSection>

      {/* ============ FOOTER ============ */}
      <footer className="py-10 px-5 max-w-md sm:max-w-xl lg:max-w-3xl xl:max-w-5xl mx-auto text-center">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div className="relative w-16 h-16 mx-auto mb-3 flex items-center justify-center">
            <motion.div
              className="absolute -inset-1 rounded-2xl blur-[2px]"
              style={{ background: "conic-gradient(from 0deg, rgba(216,255,79,0.7), transparent 30%, transparent 70%, rgba(216,255,79,0.7))" }}
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
            <div className="relative w-14 h-14 neu-surface rounded-2xl flex items-center justify-center overflow-hidden" style={{ boxShadow: "6px 6px 12px #c8c8c8, -6px -6px 12px #ffffff" }}>
              <motion.div
                className="absolute inset-0"
                style={{ background: "linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.55) 50%, transparent 70%)" }}
                animate={{ x: ["-120%", "120%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              <svg viewBox="0 0 100 100" className="relative w-9 h-9">
                <defs>
                  <linearGradient id="footerA" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#0A0A0A" />
                    <stop offset="100%" stopColor="#a8cc3b" />
                  </linearGradient>
                </defs>
                <motion.path d="M 28 88 L 50 18 L 72 88" fill="none" stroke="url(#footerA)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease: "easeInOut" }} />
                <motion.path d="M 38 64 L 62 64" fill="none" stroke="url(#footerA)" strokeWidth="8" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: 0.4, duration: 0.4, ease: "easeInOut" }} />
              </svg>
            </div>
          </div>
          <p className="text-xs font-mono-cyber text-[#0A0A0A]/50"><TypeReveal text={`${content?.brand?.logoText || "DEV//AYAN"} · ${developer.role}`} faint={0.15} charDelay={0.015} /></p>
          <Link to="/portal" className="inline-block text-[10px] font-mono-cyber text-[#0A0A0A]/40 hover:text-[#a8cc3b] transition-colors mt-2">CLIENT PORTAL →</Link>
          <p className="text-[10px] font-mono-cyber text-[#0A0A0A]/25 mt-1"><TypeReveal text={`© ${content?.brand?.year || "2026"} — ${content?.brand?.motto || "BUILT WITH PRECISION"}`} faint={0.15} charDelay={0.01} /></p>
        </motion.div>
      </footer>
    </div>
  );
}
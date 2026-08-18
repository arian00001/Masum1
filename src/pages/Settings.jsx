import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Moon, Sun, Globe, Zap, Eye, Info, ChevronRight, Github } from "lucide-react";
import TypeReveal from "@/components/ui/TypeReveal";
import LanguagePicker from "@/components/settings/LanguagePicker";
import { useNavigate } from "react-router-dom";
import { useI18n } from "@/lib/i18n";
import { useSiteContent } from "@/hooks/useSiteContent";

export default function Settings() {
  const [darkMode, setDarkMode] = useState(() => {
    try { return localStorage.getItem("ayan_dark") === "1"; } catch { return false; }
  });
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add("dark"); else root.classList.remove("dark");
    try { localStorage.setItem("ayan_dark", darkMode ? "1" : "0"); } catch {}
  }, [darkMode]);
  const [animations, setAnimations] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);

  const navigate = useNavigate();
  const { t } = useI18n();
  const { content } = useSiteContent();

  const Toggle = ({ on, onClick }) => (
    <button onClick={onClick} className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-300 ${on ? "bg-[#D8FF4F]" : "neu-pressed"}`}>
      <motion.div animate={{ x: on ? 20 : 0 }} transition={{ type: "spring", stiffness: 400, damping: 25 }} className={`w-5 h-5 rounded-full ${on ? "bg-[#0A0A0A]" : "bg-[#0A0A0A]/40"}`} />
    </button>
  );

  const Section = ({ title, children }) => (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="mb-6">
      <h2 className="text-xs font-mono-cyber tracking-wider text-[#a8cc3b] mb-3">{title}</h2>
      <div className="neu-raised rounded-2xl divide-y divide-black/5 overflow-hidden">{children}</div>
    </motion.div>
  );

  const Row = ({ icon: Icon, label, children }) => (
    <div className="flex items-center justify-between px-4 py-3.5">
      <div className="flex items-center gap-3">
        <Icon size={16} className="text-[#0A0A0A]/40" />
        <span className="text-sm font-mono-cyber text-[#0A0A0A]">{label}</span>
      </div>
      {children}
    </div>
  );

  return (
    <div className="px-5 pt-16 max-w-md mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} className="mb-8">
        <h1 className="text-4xl font-mono-cyber font-black tracking-tighter text-[#0A0A0A]">
          <TypeReveal text={t("settings.title")} faint={0.15} /><span className="text-[#a8cc3b]">.</span>
        </h1>
        <p className="text-[#0A0A0A]/50 text-sm mt-1"><TypeReveal text={t("settings.subtitle")} faint={0.15} charDelay={0.02} /></p>
      </motion.div>

      <Section title={`/ ${t("settings.appearance")}`}>
        <Row icon={darkMode ? Moon : Sun} label={t("settings.darkMode")}>
          <Toggle on={darkMode} onClick={() => setDarkMode(!darkMode)} />
        </Row>
        <Row icon={Globe} label={t("settings.language")}>
          <LanguagePicker />
        </Row>
      </Section>

      <Section title={`/ ${t("settings.motion")}`}>
        <Row icon={Zap} label={t("settings.animations")}>
          <Toggle on={animations} onClick={() => setAnimations(!animations)} />
        </Row>
        <Row icon={Eye} label={t("settings.reduceMotion")}>
          <Toggle on={reduceMotion} onClick={() => setReduceMotion(!reduceMotion)} />
        </Row>
      </Section>

      <Section title={`/ ${t("settings.about")}`}>
        <Row icon={Info} label={t("settings.version")}>
          <span className="text-xs font-mono-cyber text-[#0A0A0A]/50">v2.0.1</span>
        </Row>
        <div className="flex items-center justify-between px-4 py-3.5 cursor-pointer hover:bg-black/5 transition-colors">
          <div className="flex items-center gap-3">
            <Github size={16} className="text-[#0A0A0A]/40" />
            <span className="text-sm font-mono-cyber text-[#0A0A0A]">{t("settings.sourceCode")}</span>
          </div>
          <ChevronRight size={16} className="text-[#0A0A0A]/40" />
        </div>
      </Section>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-6">
        <motion.button onClick={() => navigate("/admin")} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full bg-[#D8FF4F] text-[#0A0A0A] font-mono-cyber font-bold text-sm py-4 rounded-2xl flex items-center justify-center gap-2">
          ⚙ {t("settings.adminPanel")}
        </motion.button>
      </motion.div>


    </div>
  );
}
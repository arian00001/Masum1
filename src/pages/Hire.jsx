import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, Wallet, MessageSquare, Check, Send, ArrowUpRight, Handshake, Clock, ShieldCheck } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import TypeReveal from "@/components/ui/TypeReveal";
import useSEO from "@/hooks/useSEO";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const BUDGETS = ["< $500", "$500 – $1.5K", "$1.5K – $5K", "$5K – $15K", "$15K+", "Let's discuss"];
const TYPES = ["Web App", "Landing Page", "Mobile App", "Portfolio", "Dashboard", "AI / Automation", "Other"];

export default function Hire() {
  const navigate = useNavigate();
  const { content } = useSiteContent();
  const { developer, contact } = content;
  useSEO({
    title: "Hire Me — Full Stack Developer for Freelance & Remote",
    description: "Hire Ariyan Ahamed Ayan for freelance and remote full stack development — web apps, landing pages, portfolios, dashboards, and AI integrations.",
    path: "/hire",
  });

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState(TYPES[0]);
  const [budget, setBudget] = useState(BUDGETS[0]);
  const [timeline, setTimeline] = useState("");
  const [details, setDetails] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const points = [
    { icon: Handshake, title: "Built around your requirements", text: "Every app is crafted from scratch to fit exactly what you need — no templates, no shortcuts." },
    { icon: Wallet, title: "Price isn't fixed", text: "Pricing is flexible. Chat with the admin to negotiate a fair deal that works for your scope." },
    { icon: MessageSquare, title: "Tell us your budget", text: "Share your budget upfront and we'll shape the scope to match — transparency first." },
    { icon: ShieldCheck, title: "Quality guaranteed", text: "Premium design, smooth motion, and clean code — delivered on time, every time." },
  ];

  const field = "w-full neu-raised rounded-2xl bg-transparent text-sm font-mono-cyber text-[#0A0A0A] px-4 py-3 outline-none focus:neu-pressed transition-all";

  return (
    <div className="px-5 sm:px-8 pt-16 max-w-md sm:max-w-xl lg:max-w-3xl xl:max-w-5xl mx-auto pb-32">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} className="mb-8">
        <span className="text-[10px] font-mono-cyber tracking-[0.2em] text-[#a8cc3b]">/ HIRE ME</span>
        <h1 className="text-4xl sm:text-5xl font-mono-cyber font-black tracking-tighter text-[#0A0A0A] mt-1">
          <TypeReveal text="LET'S BUILD" /><span className="text-[#a8cc3b]">.</span>
        </h1>
        <p className="text-[#0A0A0A]/50 text-sm mt-2 max-w-md">
          <TypeReveal text="I build apps tailored to your requirements. Pricing isn't fixed — we'll negotiate a fair deal together, and you can always tell me your budget." faint={0.15} charDelay={0.012} />
        </p>
      </motion.div>

      {/* How it works */}
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
        {points.map((p) => {
          const Icon = p.icon;
          return (
            <motion.div key={p.title} variants={fadeUp} whileHover={{ y: -4, scale: 1.01 }} className="neu-raised rounded-3xl p-5 relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-[#D8FF4F]/10 group-hover:bg-[#D8FF4F]/20 transition-colors" />
              <div className="neu-pressed w-11 h-11 rounded-2xl flex items-center justify-center mb-3 relative">
                <Icon size={20} className="text-[#a8cc3b]" />
              </div>
              <h3 className="text-sm font-mono-cyber font-black tracking-tight text-[#0A0A0A] relative"><TypeReveal text={p.title} faint={0.15} /></h3>
              <p className="text-[#0A0A0A]/55 text-xs mt-1.5 leading-relaxed relative"><TypeReveal text={p.text} faint={0.15} charDelay={0.012} /></p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Form / success */}
      {sent ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 180, damping: 18 }}
          className="neu-raised rounded-3xl p-8 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.1 }}
            className="w-16 h-16 rounded-3xl bg-[#D8FF4F] mx-auto flex items-center justify-center mb-4 neon-glow"
          >
            <Check size={30} className="text-[#0A0A0A]" />
          </motion.div>
          <h2 className="text-xl font-mono-cyber font-black text-[#0A0A0A]">Request sent!</h2>
          <p className="text-[#0A0A0A]/55 text-xs mt-2 max-w-sm mx-auto">
            Thanks {name || "there"} — I'll review your brief and reach out at {email || "your email"} to negotiate the details & price.
          </p>
          <div className="flex gap-3 justify-center mt-6">
            <button onClick={() => navigate("/max")} className="bg-[#D8FF4F] text-[#0A0A0A] font-mono-cyber font-bold text-xs px-5 py-3 rounded-xl flex items-center gap-1.5 active:scale-95 transition-transform">
              CHAT WITH MAX <ArrowUpRight size={14} />
            </button>
            <button onClick={() => setSent(false)} className="neu-pressed text-[#0A0A0A] font-mono-cyber font-bold text-xs px-5 py-3 rounded-xl active:scale-95 transition-transform">
              SEND ANOTHER
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="neu-raised rounded-3xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <Sparkles size={14} className="text-[#a8cc3b]" />
            <h2 className="text-xs font-mono-cyber tracking-wider text-[#a8cc3b]">/ SEND YOUR BRIEF</h2>
          </div>
          <form onSubmit={submit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-mono-cyber tracking-wider text-[#0A0A0A]/50 mb-1">NAME</label>
                <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="Your name" className={field} />
              </div>
              <div>
                <label className="block text-[10px] font-mono-cyber tracking-wider text-[#0A0A0A]/50 mb-1">EMAIL</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" className={field} />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono-cyber tracking-wider text-[#0A0A0A]/50 mb-2">PROJECT TYPE</label>
              <div className="flex flex-wrap gap-2">
                {TYPES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setType(t)}
                    className={`px-3 py-2 rounded-full text-[11px] font-mono-cyber font-bold transition-all ${type === t ? "bg-[#D8FF4F] text-[#0A0A0A]" : "neu-raised text-[#0A0A0A]/55"}`}
                  >
                    {t.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono-cyber tracking-wider text-[#0A0A0A]/50 mb-2">YOUR BUDGET</label>
              <div className="flex flex-wrap gap-2">
                {BUDGETS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBudget(b)}
                    className={`px-3 py-2 rounded-full text-[11px] font-mono-cyber font-bold transition-all flex items-center gap-1 ${budget === b ? "bg-[#D8FF4F] text-[#0A0A0A]" : "neu-raised text-[#0A0A0A]/55"}`}
                  >
                    <Wallet size={10} /> {b}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono-cyber tracking-wider text-[#0A0A0A]/50 mb-1">TIMELINE</label>
              <div className="relative">
                <Clock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0A0A0A]/40" />
                <input value={timeline} onChange={(e) => setTimeline(e.target.value)} placeholder="e.g. 2 weeks, flexible" className={field + " pl-10"} />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono-cyber tracking-wider text-[#0A0A0A]/50 mb-1">REQUIREMENTS</label>
              <textarea value={details} onChange={(e) => setDetails(e.target.value)} rows={4} placeholder="Describe what you want built…" className={field + " resize-none"} />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
              className="w-full bg-[#D8FF4F] text-[#0A0A0A] font-mono-cyber font-black text-sm py-4 rounded-2xl flex items-center justify-center gap-2 hover:shadow-[0_0_40px_rgba(216,255,79,0.6)] transition-all"
            >
              SEND BRIEF & START THE DEAL <Send size={16} />
            </motion.button>
          </form>

          <p className="text-center text-[10px] text-[#0A0A0A]/40 mt-4 font-mono-cyber">
            Prefer to talk? Email {contact?.email} or chat with Max.
          </p>
        </motion.div>
      )}
    </div>
  );
}
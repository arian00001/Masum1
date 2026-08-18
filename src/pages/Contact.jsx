import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, MessageSquare } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { getSocialIcon } from "@/lib/socialIcons";
import TypeReveal from "@/components/ui/TypeReveal";
import useSEO from "@/hooks/useSEO";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  useSEO({
    title: "Contact — Hire Ariyan Ahamed Ayan",
    description: "Contact Ariyan Ahamed Ayan for freelance, remote, and full stack development projects. Available for clients worldwide.",
    path: "/contact",
  });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState(null);
  const { content } = useSiteContent();
  const contact = content.contact || {};

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: "", email: "", message: "" });
    }, 2500);
  };

  const socials = (contact?.socials || []).filter((s) => s.url);

  const inputClass = (field) =>
    `w-full bg-transparent text-[#0A0A0A] font-mono-cyber text-sm py-3 px-4 rounded-2xl transition-all outline-none ${
      focused === field ? "neu-pressed" : "neu-raised"
    }`;

  return (
    <div className="px-5 sm:px-8 pt-16 max-w-md sm:max-w-xl lg:max-w-3xl xl:max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} className="mb-8">
        <h1 className="text-4xl font-mono-cyber font-black tracking-tighter text-[#0A0A0A]">
          <TypeReveal text="CONTACT" /><span className="text-[#a8cc3b]">.</span>
        </h1>
        <p className="text-[#0A0A0A]/50 text-sm mt-1">Let's create something extraordinary</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} transition={{ delay: 0.1 }} className="space-y-3 mb-6">
        <div className="neu-raised rounded-2xl p-4 flex items-center gap-3">
          <div className="neu-pressed w-10 h-10 rounded-xl flex items-center justify-center"><Mail size={16} className="text-[#a8cc3b]" /></div>
          <div><p className="text-[10px] font-mono-cyber text-[#0A0A0A]/40 tracking-wider">EMAIL</p><p className="text-sm font-mono-cyber text-[#0A0A0A]"><TypeReveal text={contact.email || ""} faint={0.15} charDelay={0.02} /></p></div>
        </div>
        <div className="neu-raised rounded-2xl p-4 flex items-center gap-3">
          <div className="neu-pressed w-10 h-10 rounded-xl flex items-center justify-center"><MapPin size={16} className="text-[#a8cc3b]" /></div>
          <div><p className="text-[10px] font-mono-cyber text-[#0A0A0A]/40 tracking-wider">LOCATION</p><p className="text-sm font-mono-cyber text-[#0A0A0A]"><TypeReveal text={contact.location || ""} faint={0.15} charDelay={0.02} /></p></div>
        </div>
      </motion.div>

      <motion.form initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} transition={{ delay: 0.2 }} onSubmit={handleSubmit} className="space-y-3 mb-6">
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} onFocus={() => setFocused("name")} onBlur={() => setFocused(null)} placeholder="Your name" required className={inputClass("name")} />
        <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} onFocus={() => setFocused("email")} onBlur={() => setFocused(null)} placeholder="Your email" required className={inputClass("email")} />
        <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} onFocus={() => setFocused("message")} onBlur={() => setFocused(null)} placeholder="Tell me about your project..." rows={4} required className={`${inputClass("message")} resize-none`} />
        <motion.button type="submit" whileTap={{ scale: 0.97 }} whileHover={{ scale: 1.01 }} className="w-full bg-[#D8FF4F] text-[#0A0A0A] font-mono-cyber font-bold text-sm py-4 rounded-2xl flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(216,255,79,0.6)] transition-all">
          {sent ? (
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-2">✓ MESSAGE SENT</motion.span>
          ) : (
            <><Send size={16} /> SEND MESSAGE</>
          )}
        </motion.button>
      </motion.form>

      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: false, margin: "-40px" }} transition={{ delay: 0.3 }}>
        <div className="flex items-center gap-2 mb-3">
          <MessageSquare size={12} className="text-[#a8cc3b]" />
          <span className="text-xs font-mono-cyber tracking-wider text-[#a8cc3b]">/ FOLLOW</span>
        </div>
        <div className="flex gap-3">
          {socials.map((s, i) => {
            const Icon = getSocialIcon(s.label);
            return (
              <motion.a key={s.label} href={s.url} target="_blank" rel="noreferrer" initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: false, margin: "-40px" }} transition={{ delay: 0.4 + i * 0.05 }} whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.9 }} className="neu-raised rounded-2xl w-12 h-12 flex items-center justify-center hover:bg-[#D8FF4F] text-[#0A0A0A] transition-colors">
                <Icon size={18} />
              </motion.a>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
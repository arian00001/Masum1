import { useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2, Send, User, Mail, Phone } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useSiteContent } from "@/hooks/useSiteContent";
import { useToast } from "@/components/ui/use-toast";

export default function LeadForm({ open, onClose, defaultEmail }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState(defaultEmail || "");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();
  const { content } = useSiteContent();

  const submit = async () => {
    if (!name.trim() || !email.trim() || !phone.trim()) {
      toast({ variant: "destructive", title: "Required fields missing", description: "Name, email and phone are required." });
      return;
    }
    setSaving(true);
    try {
      await base44.entities.Lead.create({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        message: message.trim(),
        source: "Max chat",
      });
      // Notify admin so the lead actually reaches Ayan
      const adminEmail = content?.contact?.email;
      if (adminEmail) {
        base44.integrations.Core.SendEmail({
          to: adminEmail,
          subject: "New lead from Max chat",
          body: `Name: ${name.trim()}\nEmail: ${email.trim()}\nPhone: ${phone.trim()}\nMessage: ${message.trim() || "(none)"}`,
        }).catch(() => {});
      }
      toast({ title: "Details sent", description: "Ayan will get back to you soon." });
      onClose();
      setName("");
      setPhone("");
      setMessage("");
    } catch (e) {
      toast({ variant: "destructive", title: "Failed to send", description: e?.message || "Please try again." });
    } finally {
      setSaving(false);
    }
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-start justify-center bg-black/40 px-4 pt-6 sm:pt-12"
        >
          <div className="flex flex-col items-center w-full sm:max-w-md" onClick={(e) => e.stopPropagation()}>
            <div className="flex flex-col items-center mb-1 pointer-events-none">
              <div className="w-px h-6 bg-gradient-to-b from-transparent to-[#0A0A0A]/25" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#0A0A0A]/20 ring-2 ring-black/5 mb-1" />
            </div>
            <motion.div
              initial={{ y: -48, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -48, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="neu-surface w-full rounded-3xl p-6 max-h-[78vh] overflow-y-auto cyber-scroll relative shadow-[0_24px_70px_rgba(0,0,0,0.28)]"
            >
              <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-14 h-1.5 rounded-full bg-[#0A0A0A]/15" />
              <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-mono-cyber font-black text-[#0A0A0A]">Leave your details</h2>
                <p className="text-[10px] font-mono-cyber text-[#0A0A0A]/50">Ayan will reach out personally</p>
              </div>
              <button onClick={onClose} className="neu-raised rounded-full w-8 h-8 flex items-center justify-center text-[#0A0A0A]">
                <X size={15} />
              </button>
            </div>
            <div className="space-y-3">
              <div className="neu-raised rounded-2xl flex items-center gap-2 px-3">
                <User size={15} className="text-[#a8cc3b]" />
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="flex-1 bg-transparent text-sm font-mono-cyber py-3 outline-none placeholder:text-[#0A0A0A]/30" />
              </div>
              <div className="neu-raised rounded-2xl flex items-center gap-2 px-3">
                <Mail size={15} className="text-[#a8cc3b]" />
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="flex-1 bg-transparent text-sm font-mono-cyber py-3 outline-none placeholder:text-[#0A0A0A]/30" />
              </div>
              <div className="neu-raised rounded-2xl flex items-center gap-2 px-3">
                <Phone size={15} className="text-[#a8cc3b]" />
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone / WhatsApp" className="flex-1 bg-transparent text-sm font-mono-cyber py-3 outline-none placeholder:text-[#0A0A0A]/30" />
              </div>
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="What do you need? (optional)" rows={3} className="w-full neu-raised rounded-2xl bg-transparent text-sm font-mono-cyber p-3 outline-none placeholder:text-[#0A0A0A]/30 resize-none" />
              <button onClick={submit} disabled={saving} className="w-full bg-[#D8FF4F] text-[#0A0A0A] font-mono-cyber font-bold text-sm py-3.5 rounded-2xl flex items-center justify-center gap-2 disabled:opacity-60 active:scale-[0.98]">
                {saving ? <><Loader2 size={16} className="animate-spin" /> SENDING</> : <><Send size={15} /> SEND TO AYAN</>}
              </button>
            </div>
          </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
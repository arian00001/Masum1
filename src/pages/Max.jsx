import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { ArrowLeft, Send, Sparkles, Loader2, Phone } from "lucide-react";
import { base44 } from "@/api/base44Client";
import MaxAuthGate from "@/components/MaxAuthGate";
import LeadForm from "@/components/LeadForm";
import MaxAdminUnlock from "@/components/MaxAdminUnlock";

const mdComponents = {
  p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
  ul: ({ children }) => <ul className="list-disc pl-4 mb-2 space-y-1">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal pl-4 mb-2 space-y-1">{children}</ol>,
  li: ({ children }) => <li>{children}</li>,
  strong: ({ children }) => <strong className="font-bold text-[#0A0A0A]">{children}</strong>,
  a: ({ children, href }) => <a href={href} target="_blank" rel="noreferrer" className="text-[#a8cc3b] underline">{children}</a>,
};

export default function Max() {
  const navigate = useNavigate();
  const [conversation, setConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [authed, setAuthed] = useState(null);
  const [user, setUser] = useState(null);
  const [leadOpen, setLeadOpen] = useState(false);
  const [adminUnlockOpen, setAdminUnlockOpen] = useState(false);
  const scrollRef = useRef(null);
  const reportIdRef = useRef(null);
  const writeTimerRef = useRef(null);
  const messagesRef = useRef([]);
  const idleTimerRef = useRef(null);
  const leadAutoShownRef = useRef(false);

  useEffect(() => {
    base44.auth.isAuthenticated().then((a) => setAuthed(a)).catch(() => setAuthed(false));
  }, []);

  useEffect(() => {
    try { if (sessionStorage.getItem("ayan_lead_auto")) leadAutoShownRef.current = true; } catch {}
  }, []);

  useEffect(() => {
    if (authed !== true) return;
    let unsub = () => {};
    const conv = base44.agents.createConversation({ agent_name: "Max", metadata: { name: "Max · Visitor chat" } });
    const setup = async (c) => {
      setConversation(c);
      setMessages(c.messages || []);
      unsub = base44.agents.subscribeToConversation(c.id, (data) => setMessages(data.messages || []));
      try {
        const me = await base44.auth.me().catch(() => ({}));
        setUser(me);
        const rec = await base44.entities.ChatLog.create({
          user_email: me.email || "unknown",
          conversation_id: c.id,
          transcript: "[]",
          message_count: 0,
        });
        reportIdRef.current = rec.id;
      } catch {}
    };
    if (conv && typeof conv.then === "function") conv.then(setup);
    else setup(conv);
    return () => {
      unsub();
      if (writeTimerRef.current) clearTimeout(writeTimerRef.current);
      const m = messagesRef.current;
      if (reportIdRef.current && m.length) {
        const transcript = JSON.stringify(
          m.filter((x) => x.role === "user" || x.content).map((x) => ({ role: x.role, content: x.content }))
        );
        base44.entities.ChatLog.update(reportIdRef.current, { transcript, message_count: m.length }).catch(() => {});
      }
    };
  }, [authed]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, sending]);

  useEffect(() => {
    messagesRef.current = messages;
    if (!reportIdRef.current || !messages.length) return;
    if (writeTimerRef.current) clearTimeout(writeTimerRef.current);
    writeTimerRef.current = setTimeout(() => {
      const transcript = JSON.stringify(
        messages.filter((m) => m.role === "user" || m.content).map((m) => ({ role: m.role, content: m.content }))
      );
      base44.entities.ChatLog.update(reportIdRef.current, { transcript, message_count: messages.length }).catch(() => {});
    }, 2000);
  }, [messages]);

  // Auto-show lead form when the conversation goes idle after at least one exchange
  useEffect(() => {
    if (leadAutoShownRef.current || messages.length < 2) return;
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    idleTimerRef.current = setTimeout(() => {
      leadAutoShownRef.current = true;
      try { sessionStorage.setItem("ayan_lead_auto", "1"); } catch {}
      setLeadOpen(true);
    }, 15000);
    return () => { if (idleTimerRef.current) clearTimeout(idleTimerRef.current); };
  }, [messages]);

  if (authed === null) {
    return (
      <div className="min-h-screen flex items-center justify-center neu-surface">
        <Loader2 size={22} className="animate-spin text-[#a8cc3b]" />
      </div>
    );
  }
  if (!authed) return <MaxAuthGate />;

  const send = async () => {
    if (!input.trim() || !conversation || sending) return;
    const text = input.trim();
    if (/^\/?admin$/i.test(text)) {
      setInput("");
      setAdminUnlockOpen(true);
      return;
    }
    setInput("");
    setSending(true);
    await base44.agents.addMessage(conversation, { role: "user", content: text });
    setSending(false);
  };

  const typing = sending && messages[messages.length - 1]?.role === "user";

  return (
    <div className="min-h-screen flex flex-col neu-surface">
      {/* Header */}
      <div className="px-5 pt-14 pb-4 border-b border-black/5">
        <div className="max-w-md mx-auto flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="neu-raised rounded-full w-9 h-9 flex items-center justify-center text-[#0A0A0A]">
            <ArrowLeft size={16} />
          </button>
          <div className="relative">
            <div className="neu-pressed w-11 h-11 rounded-2xl flex items-center justify-center">
              <Sparkles size={18} className="text-[#a8cc3b]" />
            </div>
            <motion.div
              className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#D8FF4F] rounded-full border-2 border-[#EAEAEA]"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            />
          </div>
          <div>
            <h1 className="text-base font-mono-cyber font-black tracking-tight text-[#0A0A0A]">MAX</h1>
            <p className="text-[10px] font-mono-cyber text-[#a8cc3b]">Ayan's AI assistant · online</p>
          </div>
          <button onClick={() => setLeadOpen(true)} className="ml-auto neu-raised rounded-full h-9 px-3 flex items-center gap-1.5 text-[10px] font-mono-cyber font-bold text-[#0A0A0A] active:scale-95">
            <Phone size={12} className="text-[#a8cc3b]" /> LEAVE DETAILS
          </button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto cyber-scroll px-5 py-5">
        <div className="max-w-md mx-auto space-y-3">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-start">
            <div className="neu-raised rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%]">
              <p className="text-sm text-[#0A0A0A]/80 leading-relaxed">
                Hey! I'm <span className="font-bold text-[#0A0A0A]">Max</span> — Ayan's AI assistant. Ask me about his projects, skills, or experience, and I'll show you why he's the right dev for your next build. 🔥
              </p>
            </div>
          </motion.div>

          {messages.filter((m) => m.role === "user" || m.content).map((m, i) => {
            const isUser = m.role === "user";
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={isUser ? "flex justify-end" : "flex justify-start"}>
                <div className={isUser ? "bg-[#D8FF4F] text-[#0A0A0A] rounded-2xl rounded-br-sm px-4 py-3 max-w-[85%]" : "neu-raised rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%]"}>
                  {isUser ? (
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{m.content}</p>
                  ) : (
                    <div className="text-sm text-[#0A0A0A]/80 leading-relaxed">
                      <ReactMarkdown components={mdComponents}>{m.content}</ReactMarkdown>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}

          {typing && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
              <div className="neu-raised rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1">
                {[0, 1, 2].map((d) => (
                  <motion.span key={d} className="w-1.5 h-1.5 bg-[#a8cc3b] rounded-full" animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }} transition={{ duration: 0.8, repeat: Infinity, delay: d * 0.15 }} />
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Input */}
      <div className="px-5 pb-24 pt-3 border-t border-black/5">
        <div className="max-w-md mx-auto flex items-center gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
            placeholder="Ask Max about Ayan's work…"
            className="flex-1 neu-raised rounded-2xl bg-transparent text-sm font-mono-cyber text-[#0A0A0A] px-4 py-3 outline-none placeholder:text-[#0A0A0A]/30"
          />
          <motion.button
            onClick={send}
            disabled={!input.trim() || sending}
            whileTap={{ scale: 0.92 }}
            className="bg-[#D8FF4F] text-[#0A0A0A] rounded-2xl w-12 h-12 flex items-center justify-center disabled:opacity-40 hover:shadow-[0_0_24px_rgba(216,255,79,0.5)] transition-all"
          >
            {sending ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
          </motion.button>
        </div>
      </div>

      <LeadForm open={leadOpen} onClose={() => setLeadOpen(false)} defaultEmail={user?.email} />

      <AnimatePresence>
        {adminUnlockOpen && <MaxAdminUnlock onClose={() => setAdminUnlockOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MessageSquare, Trash2, Loader2, ChevronDown, User } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useToast } from "@/components/ui/use-toast";
import ConfirmDialog from "@/components/ui/ConfirmDialog";

export default function AdminReports() {
  const [leads, setLeads] = useState([]);
  const [chats, setChats] = useState([]);
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openChat, setOpenChat] = useState(null);
  const [confirmLead, setConfirmLead] = useState(null);
  const [confirmChat, setConfirmChat] = useState(null);
  const { toast } = useToast();

  const load = async () => {
    setLoading(true);
    try {
      const [l, c, v] = await Promise.all([
        base44.entities.Lead.list("-created_date", 100),
        base44.entities.ChatLog.list("-created_date", 100),
        base44.entities.Visit.list("-created_date", 500),
      ]);
      setLeads(l || []);
      setChats(c || []);
      setVisits(v || []);
    } catch (e) {
      toast({ variant: "destructive", title: "Load failed", description: e?.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const deleteLead = async () => {
    if (!confirmLead) return;
    try {
      await base44.entities.Lead.delete(confirmLead.id);
      setLeads((x) => x.filter((i) => i.id !== confirmLead.id));
      toast({ title: "Lead deleted" });
    } catch (e) {
      toast({ variant: "destructive", title: "Delete failed", description: e?.message });
    } finally {
      setConfirmLead(null);
    }
  };

  const deleteChat = async () => {
    if (!confirmChat) return;
    try {
      await base44.entities.ChatLog.delete(confirmChat.id);
      setChats((x) => x.filter((i) => i.id !== confirmChat.id));
      toast({ title: "Chat log deleted" });
    } catch (e) {
      toast({ variant: "destructive", title: "Delete failed", description: e?.message });
    } finally {
      setConfirmChat(null);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-10">
        <Loader2 size={20} className="animate-spin text-[#0A0A0A]/40" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Visit stats */}
      <div>
        <h2 className="text-xs font-mono-cyber tracking-wider text-[#a8cc3b] mb-3">/ VISITS</h2>
        <div className="grid grid-cols-3 gap-2">
          <div className="neu-raised rounded-2xl p-3 text-center">
            <p className="text-2xl font-mono-cyber font-black text-[#0A0A0A]">{visits.length}</p>
            <p className="text-[9px] font-mono-cyber tracking-wider text-[#0A0A0A]/40">TOTAL</p>
          </div>
          <div className="neu-raised rounded-2xl p-3 text-center">
            <p className="text-2xl font-mono-cyber font-black text-[#0A0A0A]">{(() => { const s = new Date(); s.setHours(0,0,0,0); return visits.filter((x) => new Date(x.created_date) >= s).length; })()}</p>
            <p className="text-[9px] font-mono-cyber tracking-wider text-[#0A0A0A]/40">TODAY</p>
          </div>
          <div className="neu-raised rounded-2xl p-3 text-center">
            <p className="text-2xl font-mono-cyber font-black text-[#0A0A0A]">{new Set(visits.map((x) => x.session_id)).size}</p>
            <p className="text-[9px] font-mono-cyber tracking-wider text-[#0A0A0A]/40">UNIQUE</p>
          </div>
        </div>
      </div>

      {/* Leads */}
      <div>
        <h2 className="text-xs font-mono-cyber tracking-wider text-[#a8cc3b] mb-3">/ LEADS ({leads.length})</h2>
        {leads.length === 0 ? (
          <p className="text-[11px] font-mono-cyber text-[#0A0A0A]/40">No leads yet.</p>
        ) : (
          <div className="space-y-2">
            {leads.map((l) => (
              <div key={l.id} className="neu-raised rounded-2xl p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className="neu-pressed w-9 h-9 rounded-xl flex items-center justify-center">
                      <User size={15} className="text-[#a8cc3b]" />
                    </div>
                    <div>
                      <p className="text-sm font-mono-cyber font-bold text-[#0A0A0A]">{l.name}</p>
                      <p className="text-[10px] text-[#0A0A0A]/40">{new Date(l.created_date).toLocaleString()}</p>
                    </div>
                  </div>
                  <button onClick={() => setConfirmLead(l)} className="text-[#0A0A0A]/40 hover:text-red-500 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
                <div className="mt-2 space-y-1 text-[11px] font-mono-cyber text-[#0A0A0A]/70">
                  <p className="flex items-center gap-1.5"><Mail size={11} className="text-[#a8cc3b]" /> {l.email}</p>
                  <p className="flex items-center gap-1.5"><Phone size={11} className="text-[#a8cc3b]" /> {l.phone}</p>
                  {l.message && <p className="flex items-start gap-1.5"><MessageSquare size={11} className="text-[#a8cc3b] mt-0.5" /> {l.message}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Max chat logs */}
      <div>
        <h2 className="text-xs font-mono-cyber tracking-wider text-[#a8cc3b] mb-3">/ MAX CHATS ({chats.length})</h2>
        {chats.length === 0 ? (
          <p className="text-[11px] font-mono-cyber text-[#0A0A0A]/40">No chats yet.</p>
        ) : (
          <div className="space-y-2">
            {chats.map((c) => {
              let transcript = [];
              try { transcript = JSON.parse(c.transcript || "[]"); } catch {}
              return (
                <div key={c.id} className="neu-raised rounded-2xl p-4">
                  <div className="flex items-start justify-between">
                    <button onClick={() => setOpenChat(openChat === c.id ? null : c.id)} className="flex-1 text-left flex items-center gap-2">
                      <div className="neu-pressed w-9 h-9 rounded-xl flex items-center justify-center">
                        <MessageSquare size={15} className="text-[#a8cc3b]" />
                      </div>
                      <div>
                        <p className="text-sm font-mono-cyber font-bold text-[#0A0A0A]">{c.user_email}</p>
                        <p className="text-[10px] text-[#0A0A0A]/40">{transcript.length} messages · {new Date(c.created_date).toLocaleString()}</p>
                      </div>
                      <ChevronDown size={14} className={`text-[#0A0A0A]/40 ml-auto transition-transform ${openChat === c.id ? "rotate-180" : ""}`} />
                    </button>
                    <button onClick={() => setConfirmChat(c)} className="text-[#0A0A0A]/40 hover:text-red-500 ml-2 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                  {openChat === c.id && (
                    <div className="mt-3 space-y-2 max-h-60 overflow-y-auto cyber-scroll">
                      {transcript.map((m, i) => (
                        <div key={i} className={`text-[11px] leading-relaxed ${m.role === "user" ? "text-right" : ""}`}>
                          <span className={`inline-block px-3 py-2 rounded-xl max-w-[85%] ${m.role === "user" ? "bg-[#D8FF4F] text-[#0A0A0A]" : "neu-pressed text-[#0A0A0A]/80"}`}>
                            <span className="block text-[9px] font-mono-cyber opacity-50 mb-0.5">{m.role === "user" ? "USER" : "MAX"}</span>
                            {m.content}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <ConfirmDialog open={!!confirmLead} title="Delete lead?" message="This permanently removes the lead." confirmLabel="Delete" onConfirm={deleteLead} onCancel={() => setConfirmLead(null)} />
      <ConfirmDialog open={!!confirmChat} title="Delete chat log?" message="This permanently removes the chat log." confirmLabel="Delete" onConfirm={deleteChat} onCancel={() => setConfirmChat(null)} />
    </div>
  );
}
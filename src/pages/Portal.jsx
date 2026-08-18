import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { Loader2, Lock, Download, FileText, CheckCircle2, Clock, Eye, FolderOpen, LogOut } from "lucide-react";
import useSEO from "@/hooks/useSEO";

const STATUS_STYLE = {
  "Not Started": { icon: Clock, color: "text-[#0A0A0A]/60", bg: "bg-black/5" },
  "In Progress": { icon: FolderOpen, color: "text-[#a8cc3b]", bg: "bg-[#D8FF4F]/15" },
  "In Review": { icon: Eye, color: "text-[#a8cc3b]", bg: "bg-[#D8FF4F]/15" },
  "Completed": { icon: CheckCircle2, color: "text-[#a8cc3b]", bg: "bg-[#D8FF4F]/25" },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Portal() {
  const { user, isAuthenticated, authChecked, logout } = useAuth();
  const [projects, setProjects] = useState(null);
  const [loading, setLoading] = useState(true);
  useSEO({ title: "Client Portal", path: "/portal" });

  useEffect(() => {
    if (!isAuthenticated) { setLoading(false); return; }
    (async () => {
      try {
        setProjects(await base44.entities.ClientProject.list("-updated_date", 100));
      } catch {
        setProjects([]);
      } finally {
        setLoading(false);
      }
    })();
  }, [isAuthenticated]);

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 size={24} className="animate-spin text-[#0A0A0A]/40" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="neu-raised rounded-3xl p-8 max-w-sm w-full text-center"
        >
          <div className="neu-pressed w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-5">
            <Lock size={26} className="text-[#a8cc3b]" />
          </div>
          <h1 className="font-display font-extrabold text-2xl text-[#0A0A0A]">Client Portal</h1>
          <p className="text-[#0A0A0A]/50 text-sm mt-2 leading-relaxed">
            Log in to view your project status and download your delivered files.
          </p>
          <Link
            to="/login"
            className="mt-6 inline-flex bg-[#D8FF4F] text-[#0A0A0A] font-mono-cyber font-bold text-xs px-6 py-3 rounded-xl hover:shadow-[0_0_30px_rgba(216,255,79,0.5)] transition-all"
          >
            LOG IN
          </Link>
          <p className="text-[10px] font-mono-cyber text-[#0A0A0A]/40 mt-5">
            Don't have access? Ask your developer to invite you.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="px-5 pt-20 max-w-md mx-auto pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-start justify-between gap-3 mb-6"
      >
        <div>
          <h1 className="font-display font-extrabold text-3xl text-[#0A0A0A] tracking-tight">My Projects</h1>
          <p className="text-[#0A0A0A]/50 text-sm mt-1">Welcome back{user?.email ? `, ${user.email}` : ""}.</p>
        </div>
        <button
          onClick={() => logout()}
          className="neu-pressed rounded-xl p-2.5 text-[#0A0A0A]/50 hover:text-[#a8cc3b] transition-colors"
          title="Log out"
        >
          <LogOut size={16} />
        </button>
      </motion.div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 size={22} className="animate-spin text-[#0A0A0A]/40" />
        </div>
      ) : !projects?.length ? (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="neu-raised rounded-3xl p-10 text-center"
        >
          <FolderOpen size={32} className="text-[#0A0A0A]/30 mx-auto mb-3" />
          <p className="text-[#0A0A0A]/50 text-sm">No projects assigned to you yet.</p>
          <p className="text-[10px] font-mono-cyber text-[#0A0A0A]/30 mt-1">Check back soon.</p>
        </motion.div>
      ) : (
        <div className="space-y-4">
          {projects.map((p, i) => {
            const st = STATUS_STYLE[p.status] || STATUS_STYLE["In Progress"];
            const StIcon = st.icon;
            return (
              <motion.div
                key={p.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.05 }}
                className="neu-raised rounded-3xl p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="font-display font-bold text-lg text-[#0A0A0A] leading-tight">{p.title}</h2>
                    {p.client_name && <p className="text-[#0A0A0A]/50 text-xs mt-0.5">{p.client_name}</p>}
                  </div>
                  <span className={`inline-flex items-center gap-1 text-[10px] font-mono-cyber font-bold px-2.5 py-1 rounded-full flex-shrink-0 ${st.bg} ${st.color}`}>
                    <StIcon size={11} /> {p.status}
                  </span>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between text-[10px] font-mono-cyber text-[#0A0A0A]/50 mb-1.5">
                    <span>PROGRESS</span>
                    <span>{p.progress || 0}%</span>
                  </div>
                  <div className="h-2 neu-pressed rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${p.progress || 0}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                      className="h-full bg-[#D8FF4F] rounded-full"
                    />
                  </div>
                </div>

                {p.notes && (
                  <p className="text-[#0A0A0A]/60 text-xs mt-4 leading-relaxed whitespace-pre-wrap">{p.notes}</p>
                )}

                {p.files?.length > 0 && (
                  <div className="mt-5">
                    <p className="text-[10px] font-mono-cyber tracking-wider text-[#0A0A0A]/40 mb-2">DELIVERABLES</p>
                    <div className="space-y-2">
                      {p.files.map((f, idx) => (
                        <a
                          key={idx}
                          href={f.url}
                          download={f.name || "file"}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-3 neu-pressed rounded-xl p-3 hover:bg-[#D8FF4F]/10 transition-colors group"
                        >
                          <div className="neu-raised w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0">
                            <FileText size={15} className="text-[#a8cc3b]" />
                          </div>
                          <span className="text-xs text-[#0A0A0A] font-medium truncate flex-1">{f.name || "Untitled file"}</span>
                          <Download size={15} className="text-[#0A0A0A]/40 group-hover:text-[#a8cc3b] transition-colors flex-shrink-0" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
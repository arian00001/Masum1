import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, Loader2, Users, Eye, Shield, Crown } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useToast } from "@/components/ui/use-toast";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const load = async () => {
      try {
        const [u, v] = await Promise.all([
          base44.entities.User.list("-created_date", 200),
          base44.entities.Visit.list("-created_date", 500),
        ]);
        setUsers(u || []);
        setVisits(v || []);
      } catch (e) {
        toast({ variant: "destructive", title: "Load failed", description: e?.message });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-10">
        <Loader2 size={20} className="animate-spin text-[#0A0A0A]/40" />
      </div>
    );
  }

  // Unique logged-in visitors (visits with an email)
  const loggedInVisits = visits
    .filter((v) => v.user_email)
    .reduce((acc, v) => {
      if (!acc.find((x) => x.user_email === v.user_email)) acc.push(v);
      return acc;
    }, []);

  return (
    <div className="space-y-6">
      {/* Registered users */}
      <div>
        <h2 className="text-xs font-mono-cyber tracking-wider text-[#a8cc3b] mb-3 flex items-center gap-1.5">
          <Users size={12} /> / REGISTERED USERS ({users.length})
        </h2>
        {users.length === 0 ? (
          <p className="text-[11px] font-mono-cyber text-[#0A0A0A]/40">No registered users yet.</p>
        ) : (
          <div className="space-y-2">
            {users.map((u) => (
              <motion.div
                key={u.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="neu-raised rounded-2xl p-4 flex items-center gap-3"
              >
                <div className="neu-pressed w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0">
                  {u.role === "admin" ? (
                    <Crown size={16} className="text-[#a8cc3b]" />
                  ) : (
                    <Shield size={16} className="text-[#0A0A0A]/50" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-mono-cyber font-bold text-[#0A0A0A] truncate">
                    {u.full_name || u.email}
                  </p>
                  <p className="text-[10px] text-[#0A0A0A]/40 flex items-center gap-1 truncate">
                    <Mail size={9} className="text-[#a8cc3b]" /> {u.email}
                  </p>
                </div>
                <div className="flex-shrink-0 text-right">
                  <span className={`text-[9px] font-mono-cyber font-bold px-2 py-1 rounded-full ${
                    u.role === "admin" ? "bg-[#D8FF4F] text-[#0A0A0A]" : "neu-pressed text-[#0A0A0A]/50"
                  }`}>
                    {u.role || "user"}
                  </span>
                  <p className="text-[9px] text-[#0A0A0A]/30 mt-1">
                    {u.created_date ? new Date(u.created_date).toLocaleDateString() : ""}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Logged-in visitors */}
      <div>
        <h2 className="text-xs font-mono-cyber tracking-wider text-[#a8cc3b] mb-3 flex items-center gap-1.5">
          <Eye size={12} /> / LOGGED-IN VISITORS ({loggedInVisits.length})
        </h2>
        {loggedInVisits.length === 0 ? (
          <p className="text-[11px] font-mono-cyber text-[#0A0A0A]/40">No logged-in visitors tracked yet.</p>
        ) : (
          <div className="space-y-2">
            {loggedInVisits.map((v, i) => (
              <motion.div
                key={v.id || i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="neu-raised rounded-2xl p-4 flex items-center gap-3"
              >
                <div className="neu-pressed w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail size={16} className="text-[#a8cc3b]" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-mono-cyber font-bold text-[#0A0A0A] truncate">{v.user_email}</p>
                  <p className="text-[10px] text-[#0A0A0A]/40 truncate">
                    Last: {v.path || "/"} · {v.referrer || "direct"}
                  </p>
                </div>
                <p className="text-[9px] text-[#0A0A0A]/30 flex-shrink-0">
                  {v.created_date ? new Date(v.created_date).toLocaleString() : ""}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
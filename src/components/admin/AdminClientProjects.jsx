import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { Plus, Trash2, Loader2, Save, X, Upload, FileText, Pencil } from "lucide-react";
import Field from "./Field";
import { useToast } from "@/components/ui/use-toast";

const STATUSES = ["Not Started", "In Progress", "In Review", "Completed"];

const empty = {
  client_email: "",
  client_name: "",
  title: "",
  status: "In Progress",
  progress: 0,
  notes: "",
  files: [],
};

export default function AdminClientProjects() {
  const { toast } = useToast();
  const [items, setItems] = useState(null);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef(null);

  const load = async () => {
    try {
      setItems(await base44.entities.ClientProject.list("-updated_date", 200));
    } catch {
      setItems([]);
    }
  };
  useEffect(() => {
    load();
  }, []);

  const set = (k, v) => setEditing((d) => ({ ...d, [k]: v }));

  const save = async () => {
    if (!editing.client_email || !editing.title) {
      toast({ variant: "destructive", title: "Missing fields", description: "Client email and project title are required." });
      return;
    }
    setSaving(true);
    try {
      if (editing.id) {
        await base44.entities.ClientProject.update(editing.id, editing);
      } else {
        await base44.entities.ClientProject.create(editing);
      }
      await load();
      setEditing(null);
      toast({ title: "Saved", description: "Client project updated." });
    } catch (e) {
      toast({
        variant: "destructive",
        title: "Save failed",
        description: e?.message || "Ensure your account has the admin role.",
      });
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    try {
      await base44.entities.ClientProject.delete(id);
      await load();
    } catch (e) {
      toast({ variant: "destructive", title: "Delete failed", description: e?.message });
    }
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      setEditing((d) => ({
        ...d,
        files: [...(d.files || []), { name: file.name, url: file_url }],
      }));
    } catch (err) {
      toast({ variant: "destructive", title: "Upload failed", description: err?.message });
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const removeFile = (i) =>
    setEditing((d) => ({ ...d, files: (d.files || []).filter((_, idx) => idx !== i) }));

  if (!items) {
    return (
      <div className="flex justify-center py-10">
        <Loader2 size={20} className="animate-spin text-[#0A0A0A]/40" />
      </div>
    );
  }

  if (editing) {
    return (
      <div className="neu-raised rounded-2xl p-4 space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-mono-cyber text-[#0A0A0A]/40">
            {editing.id ? "EDIT PROJECT" : "NEW PROJECT"}
          </span>
          <button onClick={() => setEditing(null)} className="text-[#0A0A0A]/40 hover:text-[#0A0A0A]">
            <X size={16} />
          </button>
        </div>

        <Field label="Client email (their login email)" value={editing.client_email} onChange={(v) => set("client_email", v)} />
        <Field label="Client name" value={editing.client_name} onChange={(v) => set("client_name", v)} />
        <Field label="Project title" value={editing.title} onChange={(v) => set("title", v)} />
        <Field label="Status" type="select" options={STATUSES} value={editing.status} onChange={(v) => set("status", v)} />
        <Field label="Progress (0-100)" type="number" value={editing.progress} onChange={(v) => set("progress", Number(v) || 0)} />
        <Field label="Notes (visible to client)" multiline value={editing.notes} onChange={(v) => set("notes", v)} />

        <div>
          <p className="text-[10px] font-mono-cyber tracking-wider text-[#0A0A0A]/60 mb-2">DELIVERABLE FILES</p>
          <div className="space-y-2">
            {(editing.files || []).map((f, i) => (
              <div key={i} className="flex items-center gap-2 neu-pressed rounded-xl p-2.5">
                <FileText size={13} className="text-[#a8cc3b] flex-shrink-0" />
                <span className="text-[11px] text-[#0A0A0A] truncate flex-1">{f.name}</span>
                <button onClick={() => removeFile(i)} className="text-[#0A0A0A]/40 hover:text-red-500">
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
          </div>
          <input ref={fileRef} type="file" className="hidden" onChange={handleUpload} />
          <button
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className="w-full neu-pressed rounded-xl py-2.5 text-[11px] font-mono-cyber text-[#0A0A0A]/60 flex items-center justify-center gap-1.5 hover:text-[#0A0A0A] disabled:opacity-50 mt-2"
          >
            {uploading ? (
              <><Loader2 size={13} className="animate-spin" /> UPLOADING</>
            ) : (
              <><Upload size={13} /> UPLOAD FILE</>
            )}
          </button>
        </div>

        <button
          onClick={save}
          disabled={saving}
          className="w-full bg-[#D8FF4F] text-[#0A0A0A] font-mono-cyber font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-1.5 disabled:opacity-50"
        >
          {saving ? <><Loader2 size={14} className="animate-spin" /> SAVING</> : <><Save size={14} /> SAVE</>}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <button
        onClick={() => setEditing({ ...empty })}
        className="w-full neu-pressed rounded-2xl py-3 text-xs font-mono-cyber text-[#0A0A0A]/60 flex items-center justify-center gap-1.5 hover:text-[#0A0A0A] active:scale-95 transition-all"
      >
        <Plus size={14} /> ADD CLIENT PROJECT
      </button>

      <AnimatePresence initial={false}>
        {items.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="neu-raised rounded-2xl p-4"
          >
            <div className="flex justify-between items-start gap-2">
              <div className="min-w-0">
                <p className="text-sm font-display font-bold text-[#0A0A0A] truncate">{p.title || "Untitled"}</p>
                <p className="text-[10px] text-[#0A0A0A]/50 truncate">{p.client_email}{p.client_name ? ` · ${p.client_name}` : ""}</p>
                <p className="text-[10px] text-[#a8cc3b] font-mono-cyber mt-1">
                  {p.status} · {p.progress || 0}% · {(p.files || []).length} files
                </p>
              </div>
              <div className="flex gap-1.5 flex-shrink-0">
                <button onClick={() => setEditing(p)} className="neu-pressed rounded-lg p-2 text-[#0A0A0A]/60 hover:text-[#0A0A0A]">
                  <Pencil size={12} />
                </button>
                <button onClick={() => remove(p.id)} className="neu-pressed rounded-lg p-2 text-[#0A0A0A]/40 hover:text-red-500">
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {!items.length && (
        <p className="text-center text-[10px] font-mono-cyber text-[#0A0A0A]/30 py-6">No client projects yet.</p>
      )}
    </div>
  );
}
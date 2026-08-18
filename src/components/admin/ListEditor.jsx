import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, GripVertical } from "lucide-react";
import Field from "./Field";
import ImageInput from "./ImageInput";
import ImageListInput from "./ImageListInput";
import VideoInput from "./VideoInput";
import FileInput from "./FileInput";
import ConfirmDialog from "@/components/ui/ConfirmDialog";

/**
 * Generic editor for a list of object items. `fields` describes each
 * editable property (key, label, type, options, multiline, placeholder).
 * `template` is the default shape for a new item.
 */
export default function ListEditor({ items = [], onChange, fields, template, addLabel = "Add" }) {
  const [pendingDelete, setPendingDelete] = useState(null);
  const update = (i, key, val) => onChange(items.map((it, idx) => (idx === i ? { ...it, [key]: val } : it)));
  const remove = (i) => onChange(items.filter((_, idx) => idx !== i));
  const add = () => onChange([...items, { ...template }]);

  return (
    <div className="space-y-3">
      <AnimatePresence initial={false}>
        {items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="neu-raised rounded-2xl p-4 space-y-3 relative"
          >
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-1 text-[10px] font-mono-cyber text-[#0A0A0A]/40">
                <GripVertical size={12} /> #{i + 1}
              </span>
              <button onClick={() => setPendingDelete(i)} className="text-[#0A0A0A]/40 hover:text-red-500 transition-colors">
                <Trash2 size={14} />
              </button>
            </div>
            {fields.map((f) =>
              f.type === "image" ? (
                <ImageInput key={f.key} label={f.label} value={item[f.key]} onChange={(v) => update(i, f.key, v)} />
              ) : f.type === "images" ? (
                <ImageListInput key={f.key} label={f.label} value={item[f.key]} onChange={(v) => update(i, f.key, v)} />
              ) : f.type === "video" ? (
                <VideoInput key={f.key} label={f.label} value={item[f.key]} onChange={(v) => update(i, f.key, v)} />
              ) : f.type === "file" ? (
                <FileInput key={f.key} label={f.label} value={item[f.key]} onChange={(v) => update(i, f.key, v)} accept={f.accept} />
              ) : (
                <Field
                  key={f.key}
                  label={f.label}
                  type={f.type}
                  options={f.options}
                  multiline={f.multiline}
                  value={item[f.key]}
                  onChange={(v) => update(i, f.key, v)}
                  placeholder={f.placeholder}
                />
              )
            )}
          </motion.div>
        ))}
      </AnimatePresence>
      <button
        onClick={add}
        className="w-full neu-pressed rounded-2xl py-3 text-xs font-mono-cyber text-[#0A0A0A]/60 flex items-center justify-center gap-1.5 hover:text-[#0A0A0A] transition-colors active:scale-95"
      >
        <Plus size={14} /> {addLabel.toUpperCase()}
      </button>

      <ConfirmDialog
        open={pendingDelete !== null}
        title="Delete this item?"
        message="This removes the item from your draft. Save to apply the change."
        confirmLabel="Delete"
        danger
        onConfirm={() => {
          remove(pendingDelete);
          setPendingDelete(null);
        }}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
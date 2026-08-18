import { useState } from "react";
import { Plus, Trash2, Upload, Loader2, Link as LinkIcon } from "lucide-react";
import { base44 } from "@/api/base44Client";

/**
 * Edits an array of image URLs (e.g. a project's gallery). Each row has a
 * preview, a URL text field, an upload button (UploadFile), and a remove
 * button. An "ADD IMAGE" row appends a blank entry.
 */
export default function ImageListInput({ label, value = [], onChange }) {
  const [uploadingIdx, setUploadingIdx] = useState(null);
  const list = Array.isArray(value) ? value : [];

  const update = (i, val) => onChange(list.map((v, idx) => (idx === i ? val : v)));
  const remove = (i) => onChange(list.filter((_, idx) => idx !== i));
  const add = () => onChange([...list, ""]);

  const handleFile = async (e, i) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingIdx(i);
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      update(i, file_url);
    } finally {
      setUploadingIdx(null);
    }
  };

  return (
    <div>
      {label && <label className="block text-[10px] font-mono-cyber tracking-wider text-[#0A0A0A]/50 mb-1">{label}</label>}
      <div className="space-y-2">
        {list.map((url, i) => (
          <div key={i} className="flex gap-2 items-center">
            <div className="neu-raised rounded-xl w-12 h-12 overflow-hidden flex-shrink-0 bg-black/5">
              {url ? (
                <img src={url} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[#0A0A0A]/30">
                  <LinkIcon size={14} />
                </div>
              )}
            </div>
            <input
              value={url}
              onChange={(e) => update(i, e.target.value)}
              placeholder="Paste image URL"
              className="flex-1 neu-raised rounded-xl bg-transparent text-xs font-mono-cyber text-[#0A0A0A] px-3 py-2.5 outline-none min-w-0"
            />
            <label className="neu-raised rounded-xl px-3 py-2.5 cursor-pointer text-xs font-mono-cyber text-[#0A0A0A] flex items-center gap-1 hover:bg-[#D8FF4F] transition-colors flex-shrink-0">
              {uploadingIdx === i ? <Loader2 size={12} className="animate-spin" /> : <Upload size={12} />}
              <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e, i)} disabled={uploadingIdx !== null} />
            </label>
            <button onClick={() => remove(i)} className="text-[#0A0A0A]/40 hover:text-red-500 transition-colors flex-shrink-0">
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
      <button
        onClick={add}
        className="w-full neu-pressed rounded-2xl py-2.5 text-xs font-mono-cyber text-[#0A0A0A]/60 flex items-center justify-center gap-1.5 hover:text-[#0A0A0A] transition-colors mt-2 active:scale-95"
      >
        <Plus size={14} /> ADD IMAGE
      </button>
    </div>
  );
}
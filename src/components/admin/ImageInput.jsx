import { useState } from "react";
import { Upload, Link as LinkIcon, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";

/**
 * Image picker: shows a preview, a URL text field, and an upload button that
 * stores the file via the UploadFile integration and fills the URL.
 */
export default function ImageInput({ label, value, onChange }) {
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      onChange(file_url);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      {label && <label className="block text-[10px] font-mono-cyber tracking-wider text-[#0A0A0A]/50 mb-1">{label}</label>}
      <div className="flex gap-2 items-center">
        <div className="neu-raised rounded-xl w-14 h-14 overflow-hidden flex-shrink-0 bg-black/5">
          {value ? (
            <img src={value} alt="" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#0A0A0A]/30">
              <LinkIcon size={16} />
            </div>
          )}
        </div>
        <input
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste image URL"
          className="flex-1 neu-raised rounded-xl bg-transparent text-xs font-mono-cyber text-[#0A0A0A] px-3 py-2.5 outline-none min-w-0"
        />
        <label className="neu-raised rounded-xl px-3 py-2.5 cursor-pointer text-xs font-mono-cyber text-[#0A0A0A] flex items-center gap-1 hover:bg-[#D8FF4F] transition-colors flex-shrink-0">
          {uploading ? <Loader2 size={12} className="animate-spin" /> : <Upload size={12} />}
          <span>{uploading ? "..." : "Upload"}</span>
          <input type="file" accept="image/*" className="hidden" onChange={handleFile} disabled={uploading} />
        </label>
      </div>
    </div>
  );
}
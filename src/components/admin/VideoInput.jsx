import { useState } from "react";
import { Upload, Loader2, Film } from "lucide-react";
import { base44 } from "@/api/base44Client";

/**
 * Video picker: shows a preview frame, a URL text field, and an upload button
 * that stores the file via the UploadFile integration. `capture` hints mobile
 * browsers to offer the camera/gallery so admins can upload from their phone.
 */
export default function VideoInput({ label, value, onChange }) {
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
        <div className="neu-raised rounded-xl w-14 h-14 overflow-hidden flex-shrink-0 bg-black/5 flex items-center justify-center">
          {value ? (
            <video src={value} className="w-full h-full object-cover" muted />
          ) : (
            <Film size={16} className="text-[#0A0A0A]/30" />
          )}
        </div>
        <input
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste video URL"
          className="flex-1 neu-raised rounded-xl bg-transparent text-xs font-mono-cyber text-[#0A0A0A] px-3 py-2.5 outline-none min-w-0"
        />
        <label className="neu-raised rounded-xl px-3 py-2.5 cursor-pointer text-xs font-mono-cyber text-[#0A0A0A] flex items-center gap-1 hover:bg-[#D8FF4F] transition-colors flex-shrink-0">
          {uploading ? <Loader2 size={12} className="animate-spin" /> : <Upload size={12} />}
          <span>{uploading ? "..." : "Upload"}</span>
          <input type="file" accept="video/*" capture="environment" className="hidden" onChange={handleFile} disabled={uploading} />
        </label>
      </div>
    </div>
  );
}
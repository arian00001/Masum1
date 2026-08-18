import { useState } from "react";
import { Upload, Link as LinkIcon, Loader2, FileArchive } from "lucide-react";
import { base44 } from "@/api/base44Client";

/**
 * File picker (for source code / zip / docs): shows a file-type icon, a URL
 * text field, and an upload button that stores the file via the UploadFile
 * integration and fills the URL. Users can either paste a URL (e.g. GitHub)
 * or upload a file/zip directly from their device.
 */
export default function FileInput({ label, value, onChange, accept = ".zip,.rar,.7z,.tar,.gz,.pdf,.doc,.docx,.txt,.apk" }) {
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

  const fileName = value ? decodeURIComponent(value.split("/").pop().split("?")[0]) : "";

  return (
    <div>
      {label && <label className="block text-[10px] font-mono-cyber tracking-wider text-[#0A0A0A]/50 mb-1">{label}</label>}
      <div className="flex gap-2 items-center">
        <div className="neu-raised rounded-xl w-14 h-14 flex-shrink-0 flex items-center justify-center bg-black/5">
          {value ? (
            <FileArchive size={18} className="text-[#a8cc3b]" />
          ) : (
            <LinkIcon size={16} className="text-[#0A0A0A]/30" />
          )}
        </div>
        <input
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste URL or upload file"
          className="flex-1 neu-raised rounded-xl bg-transparent text-xs font-mono-cyber text-[#0A0A0A] px-3 py-2.5 outline-none min-w-0"
        />
        <label className="neu-raised rounded-xl px-3 py-2.5 cursor-pointer text-xs font-mono-cyber text-[#0A0A0A] flex items-center gap-1 hover:bg-[#D8FF4F] transition-colors flex-shrink-0">
          {uploading ? <Loader2 size={12} className="animate-spin" /> : <Upload size={12} />}
          <span>{uploading ? "..." : "Upload"}</span>
          <input type="file" accept={accept} className="hidden" onChange={handleFile} disabled={uploading} />
        </label>
      </div>
      {value && fileName && (
        <p className="text-[9px] font-mono-cyber text-[#0A0A0A]/40 mt-1 truncate">📎 {fileName}</p>
      )}
    </div>
  );
}
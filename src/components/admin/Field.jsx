import { motion } from "framer-motion";

/**
 * Labeled form field supporting text, number, multiline, toggle, select,
 * and tags (comma-separated → array) types. Neumorphic styled.
 */
export default function Field({ label, value, onChange, type = "text", options, placeholder, multiline }) {
  const cls = "w-full neu-raised rounded-xl bg-transparent text-xs font-mono-cyber text-[#0A0A0A] px-3 py-2.5 outline-none focus:neu-pressed transition-all";
  return (
    <div>
      {label && <label className="block text-[10px] font-mono-cyber tracking-wider text-[#0A0A0A]/50 mb-1">{label}</label>}
      {type === "toggle" ? (
        <button type="button" onClick={() => onChange(!value)} className="flex items-center gap-2">
          <span className={`w-9 h-5 rounded-full p-0.5 transition-colors ${value ? "bg-[#D8FF4F]" : "neu-pressed"}`}>
            <motion.span layout className={`block w-4 h-4 rounded-full ${value ? "bg-[#0A0A0A] ml-4" : "bg-[#0A0A0A]/40"}`} />
          </span>
          <span className="text-xs font-mono-cyber text-[#0A0A0A]/60">{value ? "Yes" : "No"}</span>
        </button>
      ) : type === "select" ? (
        <select value={value ?? ""} onChange={(e) => onChange(e.target.value)} className={cls}>
          {options.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      ) : type === "tags" ? (
        <input value={(value || []).join(", ")} onChange={(e) => onChange(e.target.value.split(",").map((s) => s.trim()).filter(Boolean))} placeholder={placeholder} className={cls} />
      ) : multiline ? (
        <textarea value={value ?? ""} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={3} className={`${cls} resize-none`} />
      ) : (
        <input type={type === "number" ? "number" : "text"} value={value ?? ""} onChange={(e) => onChange(type === "number" ? Number(e.target.value) : e.target.value)} placeholder={placeholder} className={cls} />
      )}
    </div>
  );
}
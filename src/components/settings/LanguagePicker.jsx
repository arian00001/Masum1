import { Select, SelectTrigger, SelectContent, SelectItem } from "@/components/ui/select";
import { Globe } from "lucide-react";
import { LANGUAGES, useI18n } from "@/lib/i18n";

/** Premium multilingual picker. Reads/writes the shared i18n language. */
export default function LanguagePicker() {
  const { lang, setLang } = useI18n();
  const current = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  return (
    <Select value={lang} onValueChange={setLang}>
      <SelectTrigger className="w-[130px] h-8 text-xs font-mono-cyber text-[#a8cc3b] bg-[#D8FF4F]/15 border-none rounded-full px-3 shadow-none focus:ring-0">
        <span className="flex items-center gap-1.5">
          <Globe size={12} /> {current.label}
        </span>
      </SelectTrigger>
      <SelectContent className="max-h-64 font-mono-cyber">
        {LANGUAGES.map((l) => (
          <SelectItem key={l.code} value={l.code} className="text-xs">
            {l.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { Image } from "@/components/ui/image";
import TypeReveal from "@/components/ui/TypeReveal";
import useSEO from "@/hooks/useSEO";

export default function Testimonials() {
  const { content } = useSiteContent();
  const testimonials = content.testimonials || [];
  useSEO({
    title: "Testimonials — Client Reviews & Feedback",
    description: "Client testimonials and reviews for Ariyan Ahamed Ayan — full stack developer and creative coder trusted by clients worldwide.",
    path: "/testimonials",
  });
  const featured = testimonials[0];
  const rest = testimonials.slice(1);

  const Avatar = ({ t, size = "w-11 h-11 text-base" }) => (
    <div className={`${size.split(" ")[0]} ${size.split(" ")[1]} rounded-full overflow-hidden neu-pressed flex items-center justify-center`}>
      {t.avatar ? (
        <Image src={t.avatar} className="w-full h-full object-cover" fittingType="fill" />
      ) : (
        <span className="text-[#a8cc3b] font-mono-cyber font-black" style={{ fontSize: size.includes("w-8") ? "11px" : "15px" }}>
          {t.author?.[0]}
        </span>
      )}
    </div>
  );

  return (
    <div className="px-5 sm:px-8 pt-16 max-w-md sm:max-w-xl lg:max-w-3xl xl:max-w-5xl mx-auto pb-10">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-40px" }} className="mb-8">
        <h1 className="text-4xl font-mono-cyber font-black tracking-tighter text-[#0A0A0A]">
          <TypeReveal text="PRAISE" /><span className="text-[#a8cc3b]">.</span>
        </h1>
        <p className="text-[#0A0A0A]/50 text-sm mt-1">What clients say</p>
      </motion.div>

      {featured && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: false, margin: "-40px" }} className="neu-raised rounded-3xl p-6 mb-6 relative overflow-hidden">
          <Quote size={56} className="absolute -top-2 -right-2 text-[#D8FF4F]/40" />
          <div className="flex gap-0.5 mb-3 relative z-10">
            {[...Array(5)].map((_, j) => (
              <Star key={j} size={14} className={j < (featured.rating || 5) ? "text-[#a8cc3b] fill-[#a8cc3b]" : "text-[#0A0A0A]/15"} />
            ))}
          </div>
          <p className="text-lg font-mono-cyber font-bold text-[#0A0A0A] leading-snug relative z-10"><TypeReveal text={`"${featured.quote}"`} faint={0.15} charDelay={0.012} /></p>
          <div className="flex items-center gap-3 mt-5 relative z-10">
            <Avatar t={featured} />
            <div>
              <p className="text-sm font-mono-cyber font-bold text-[#0A0A0A]"><TypeReveal text={featured.author} faint={0.15} charDelay={0.02} /></p>
              <p className="text-[11px] text-[#0A0A0A]/50"><TypeReveal text={featured.role} faint={0.15} charDelay={0.02} /></p>
            </div>
          </div>
        </motion.div>
      )}

      <div className="space-y-3">
        {rest.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-40px" }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -2 }}
            className="neu-raised rounded-2xl p-5"
          >
            <div className="flex gap-0.5 mb-2">
              {[...Array(5)].map((_, j) => (
                <Star key={j} size={12} className={j < (t.rating || 5) ? "text-[#a8cc3b] fill-[#a8cc3b]" : "text-[#0A0A0A]/15"} />
              ))}
            </div>
            <p className="text-[#0A0A0A]/70 text-xs leading-relaxed"><TypeReveal text={`"${t.quote}"`} faint={0.15} charDelay={0.015} /></p>
            <div className="flex items-center gap-2.5 mt-3">
              <Avatar t={t} size="w-8 h-8" />
              <div>
                <p className="text-xs font-mono-cyber font-bold text-[#0A0A0A]">{t.author}</p>
                <p className="text-[10px] text-[#0A0A0A]/50">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
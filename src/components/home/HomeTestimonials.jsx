import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { Image } from "@/components/ui/image";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function HomeTestimonials({ testimonials }) {
  if (!testimonials?.length) return null;

  return (
    <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-50px" }} className="space-y-3">
      {testimonials.map((t, i) => (
        <motion.div
          key={i}
          variants={fadeUp}
          whileHover={{ scale: 1.02 }}
          className="glass rounded-3xl p-5 relative overflow-hidden"
        >
          <Quote size={26} className="text-[#a8cc3b]/40 absolute top-4 right-4" />
          <div className="flex items-center gap-3 mb-3">
            <div className="w-11 h-11 rounded-2xl overflow-hidden border border-[#a8cc3b]/40 flex-shrink-0">
              {t.avatar ? (
                <Image src={t.avatar} className="w-full h-full object-cover" fittingType="fill" />
              ) : (
                <div className="w-full h-full neu-pressed flex items-center justify-center">
                  <span className="font-mono-cyber font-black text-sm text-[#0A0A0A]/50">
                    {(t.author || "?").charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
            </div>
            <div className="min-w-0">
              <p className="font-mono-cyber font-bold text-sm text-[#0A0A0A] truncate">{t.author}</p>
              {t.role && <p className="text-[10px] font-mono-cyber text-[#a8cc3b] truncate">{t.role}</p>}
            </div>
            {t.rating > 0 && (
              <div className="flex gap-0.5 ml-auto">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star
                    key={s}
                    size={10}
                    className={s < t.rating ? "fill-[#D8FF4F] text-[#D8FF4F]" : "text-[#0A0A0A]/15"}
                  />
                ))}
              </div>
            )}
          </div>
          <p className="text-[#0A0A0A]/70 text-xs leading-relaxed">"{t.quote}"</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
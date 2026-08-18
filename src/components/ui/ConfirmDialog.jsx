import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle } from "lucide-react";

/**
 * Centered confirmation modal with a neumorphic look. Click backdrop or
 * cancel to dismiss; onConfirm proceeds. `danger` styles the confirm button
 * red for destructive actions (delete).
 */
export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
  danger = false,
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onCancel}
          className="fixed inset-0 z-[100] flex items-center justify-center p-5 bg-black/40 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
            className="neu-raised rounded-3xl p-6 max-w-sm w-full text-center"
          >
            <div
              className={`neu-pressed w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 ${
                danger ? "text-red-500" : "text-[#a8cc3b]"
              }`}
            >
              <AlertTriangle size={24} />
            </div>
            <h3 className="text-lg font-mono-cyber font-black tracking-tight text-[#0A0A0A]">
              {title}
            </h3>
            {message && (
              <p className="text-[#0A0A0A]/60 text-xs mt-2 leading-relaxed">{message}</p>
            )}
            <div className="grid grid-cols-2 gap-3 mt-6">
              <button
                onClick={onCancel}
                className="neu-pressed rounded-2xl py-3 text-xs font-mono-cyber font-bold text-[#0A0A0A]/70 hover:text-[#0A0A0A] transition-colors"
              >
                {cancelLabel.toUpperCase()}
              </button>
              <button
                onClick={onConfirm}
                className={`rounded-2xl py-3 text-xs font-mono-cyber font-bold transition-all active:scale-95 ${
                  danger ? "bg-red-500 text-white" : "bg-[#D8FF4F] text-[#0A0A0A]"
                }`}
              >
                {confirmLabel.toUpperCase()}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
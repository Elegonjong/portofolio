import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import './Toast.css';

export default function Toast({ toast, onClose }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          className="ui-toast"
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="ui-toast__icon">
            <CheckCircle2 size={20} />
          </span>
          <div className="ui-toast__content">
            <strong className="ui-toast__title">{toast.title}</strong>
            {toast.message && <span className="ui-toast__message">{toast.message}</span>}
          </div>
          <button
            type="button"
            className="ui-toast__close"
            onClick={onClose}
            aria-label="Tutup notifikasi"
          >
            <X size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

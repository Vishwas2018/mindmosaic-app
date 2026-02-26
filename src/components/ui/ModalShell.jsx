import { motion } from "motion/react";

export function ModalShell({ children, onBackdropClick, className = "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={className}
      onClick={onBackdropClick}
    >
      {children}
    </motion.div>
  );
}


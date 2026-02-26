import { motion } from "motion/react";

export default function EmptyState({ title, description, action }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-center py-16 px-4 bg-white rounded-2xl border border-[#E4E8F1] shadow-sm">
      <h3 className="text-lg font-bold text-[#1A1F36] mb-2">{title}</h3>
      <p className="text-sm text-[#6B7194] mb-4">{description}</p>
      {action}
    </motion.div>
  );
}

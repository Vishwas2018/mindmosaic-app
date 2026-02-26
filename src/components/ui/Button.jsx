import { motion } from "motion/react";

export function Button({ children, variant = "primary", size = "md", onClick, disabled, className = "", type = "button", ...props }) {
  const base = "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer tracking-tight";
  const variants = {
    primary: "bg-indigo-600 text-white border border-indigo-600 hover:bg-indigo-700 hover:border-indigo-700 focus:ring-indigo-500 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0",
    secondary: "bg-white text-slate-800 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 focus:ring-indigo-500 shadow-sm hover:-translate-y-0.5",
    ghost: "text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:ring-indigo-500 shadow-none",
    danger: "bg-rose-600 text-white border border-rose-600 hover:bg-rose-700 hover:border-rose-700 focus:ring-rose-500 shadow-sm",
    accent: "bg-amber-500 text-slate-900 border border-amber-500 hover:bg-amber-400 hover:border-amber-400 focus:ring-amber-500 shadow-sm hover:-translate-y-0.5",
  };
  const sizes = {
    sm: "px-4 py-2 text-sm gap-2",
    md: "px-5 py-2.5 text-sm gap-2",
    lg: "px-6 py-3 text-base gap-2.5",
  };
  return (
    <motion.button
      type={type}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

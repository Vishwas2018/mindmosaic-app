export function Badge({ children, color = "#6366F1", bgColor = "#E0E7FF" }) {
  return (
    <span
      className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold tracking-tight border"
      style={{ color, backgroundColor: bgColor, borderColor: color + "30" }}
    >
      {children}
    </span>
  );
}

// Button.jsx
// Task 4 — Reusable Button
// Accepts: text, variant ("primary" | "secondary" | "ghost"), size ("sm" | "md" | "lg")
// One component, reused everywhere a call-to-action is needed.

const VARIANT_STYLES = {
  primary:
    "bg-terracotta-500 text-pine-950 hover:bg-terracotta-400 shadow-[0_0_0_1px_rgba(226,112,63,0.4)]",
  secondary:
    "bg-transparent text-cream-200 border border-emerald-500/60 hover:border-emerald-400 hover:text-emerald-400",
  ghost:
    "bg-plum-700/40 text-cream-100 hover:bg-plum-700/70",
};

const SIZE_STYLES = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

export default function Button({
  text,
  variant = "primary",
  size = "md",
  onClick,
  type = "button",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`
        font-body font-semibold tracking-wide rounded-full
        transition-all duration-200 ease-out
        focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-400
        active:scale-95
        ${VARIANT_STYLES[variant] || VARIANT_STYLES.primary}
        ${SIZE_STYLES[size] || SIZE_STYLES.md}
      `}
    >
      {text}
    </button>
  );
}

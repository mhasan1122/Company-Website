interface BadgeProps {
  label: string;
  variant?: "default" | "accent" | "violet" | "muted" | "success" | "warning";
  size?: "sm" | "md";
  className?: string;
}

const variantMap: Record<string, string> = {
  default: "bg-white/5 text-white/70 border border-white/10",
  accent: "bg-accent/10 text-accent border border-accent/20",
  violet: "bg-violet/10 text-violet border border-violet/20",
  muted: "bg-white/5 text-muted border border-white/5",
  success: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
  warning: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
};

const sizeMap: Record<string, string> = {
  sm: "text-[10px] px-2 py-0.5",
  md: "text-xs px-3 py-1",
};

export default function Badge({
  label,
  variant = "default",
  size = "md",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full font-body font-medium ${variantMap[variant]} ${sizeMap[size]} ${className}`}
    >
      {label}
    </span>
  );
}

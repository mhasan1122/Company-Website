interface BadgeProps {
  label: string;
  variant?: "default" | "accent" | "violet" | "muted" | "success" | "warning";
  size?: "sm" | "md";
  className?: string;
}

const variantMap: Record<string, string> = {
  default: "bg-gray-100 text-gray-600 border border-gray-200",
  accent: "bg-accent/10 text-accent border border-accent/20",
  violet: "bg-violet/10 text-violet border border-violet/20",
  muted: "bg-gray-100 text-muted border border-gray-200",
  success: "bg-emerald-50 text-emerald-600 border border-emerald-200",
  warning: "bg-amber-50 text-amber-600 border border-amber-200",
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

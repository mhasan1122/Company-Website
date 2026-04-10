import { deptBadgeClass, deptColors, type DeptType } from "@/lib/data/team";

interface DepartmentBadgeProps {
  dept: DeptType;
  size?: "sm" | "md";
}

export default function DepartmentBadge({ dept, size = "md" }: DepartmentBadgeProps) {
  const classes = deptColors[dept] ?? deptBadgeClass;
  const sizeClasses = size === "sm" ? "text-[10px] px-2 py-0.5" : "text-xs px-3 py-1";
  return (
    <span className={`inline-flex items-center rounded-full border font-body font-medium ${classes} ${sizeClasses}`}>
      {dept}
    </span>
  );
}

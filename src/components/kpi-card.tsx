import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface KPICardProps {
  title: string;
  value: string | number;
  change?: string;
  icon?: ReactNode;
  className?: string;
}

export default function KPICard({
  title,
  value,
  change,
  icon,
  className,
}: KPICardProps) {
  return (
    <div className={cn("bg-card rounded-lg border border-border shadow-card p-3 hover:shadow-card-hover transition-all duration-150", className)}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs text-text-muted uppercase tracking-wider font-medium">{title}</p>
          <h2 className="text-2xl font-bold text-text-primary mt-1">{value}</h2>
          {change && <p className="text-xs text-success mt-1">{change}</p>}
        </div>
        {icon && (
          <div className="p-2.5 rounded-lg bg-accent/10 text-accent">{icon}</div>
        )}
      </div>
    </div>
  );
}

import { ReactNode, useRef } from "react";
import { cn } from "@/lib/utils";
import { DownloadChartButton } from "./charts/DownloadChartButton";

interface SectionCardProps {
  title: string;
  children: ReactNode;
  className?: string;
  action?: ReactNode;
  accentColor?: string;
  downloadable?: boolean;
}

const COLORS: Record<string, string> = {
  purple: "var(--primary)",
  cyan: "var(--accent)",
  green: "var(--success)",
  amber: "var(--warning)",
};

export function SectionCard({ title, children, className, action, accentColor = "purple", downloadable = true }: SectionCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const color = COLORS[accentColor] || COLORS.purple;
  return (
    <div
      ref={cardRef}
      className={cn("rounded-xl overflow-hidden chart-export-container relative", className)}
      style={{
        background: "var(--card)",
        backdropFilter: "blur(16px)",
        border: "1px solid var(--card-border)",
      }}
    >
      <div className="flex items-center justify-between px-5 py-3.5"
        style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="flex items-center gap-2.5">
          <div className="h-4 w-0.5 rounded-full" style={{ background: color }} />
          <h3 className="text-sm font-bold text-foreground/90">{title}</h3>
        </div>
        <div className="flex items-center gap-2">
          {action}
          {downloadable && <DownloadChartButton targetRef={cardRef} title={title} variant="icon" />}
        </div>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}


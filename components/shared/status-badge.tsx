import { Badge } from "@/components/ui/badge";
import type { ReportStatus } from "@/lib/api/types";
import { REPORT_STATUS_LABELS } from "@/lib/domain/labels";
import { cn } from "@/lib/utils";

const STATUS_CLASS: Record<ReportStatus, string> = {
  OPEN: "bg-zinc-200 text-zinc-800",
  REVIEWING: "bg-zinc-100 text-zinc-700 ring-1 ring-zinc-300",
  RESOLVED: "bg-zinc-900 text-zinc-50",
  DISMISSED: "bg-muted text-muted-foreground",
};

type StatusBadgeProps = {
  status: ReportStatus;
  className?: string;
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <Badge
      variant="secondary"
      className={cn("border-0", STATUS_CLASS[status], className)}
    >
      {REPORT_STATUS_LABELS[status]}
    </Badge>
  );
}

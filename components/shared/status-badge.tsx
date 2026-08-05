import { Badge } from "@/components/ui/badge";
import type { ReportStatus } from "@/lib/api/types";
import { REPORT_STATUS_LABELS } from "@/lib/domain/labels";
import { cn } from "@/lib/utils";

const STATUS_CLASS: Record<ReportStatus, string> = {
  OPEN: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
  REVIEWING: "bg-sky-500/15 text-sky-800 dark:text-sky-300",
  RESOLVED: "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300",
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

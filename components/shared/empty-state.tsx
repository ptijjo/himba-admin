import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type EmptyStateProps = {
  icon?: LucideIcon;
  title: string;
  description?: string;
  className?: string;
};

export function EmptyState({
  icon: Icon,
  title,
  description,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "himba-glass flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-ember/25 px-6 py-16 text-center",
        className,
      )}
    >
      {Icon ? (
        <span className="flex size-12 items-center justify-center rounded-2xl bg-ember/15 text-ember">
          <Icon className="size-6" />
        </span>
      ) : null}
      <p className="font-heading text-lg font-semibold">{title}</p>
      {description ? (
        <p className="max-w-sm text-sm text-mist">{description}</p>
      ) : null}
    </div>
  );
}

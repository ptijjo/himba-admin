import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PaginationProps = {
  page: number;
  totalPages: number;
  total: number;
  prevHref: string;
  nextHref: string;
  className?: string;
};

export function Pagination({
  page,
  totalPages,
  total,
  prevHref,
  nextHref,
  className,
}: PaginationProps) {
  if (total === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        "mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <p className="text-sm text-muted-foreground">
        Page {page} / {totalPages}
        <span className="text-muted-foreground/80"> · {total} au total</span>
      </p>
      <div className="flex flex-wrap gap-2">
        {page <= 1 ? (
          <Button size="sm" variant="outline" disabled>
            Précédent
          </Button>
        ) : (
          <Button
            size="sm"
            variant="outline"
            render={<Link href={prevHref} />}
            nativeButton={false}
          >
            Précédent
          </Button>
        )}
        {page >= totalPages ? (
          <Button size="sm" variant="outline" disabled>
            Suivant
          </Button>
        ) : (
          <Button
            size="sm"
            variant="outline"
            render={<Link href={nextHref} />}
            nativeButton={false}
          >
            Suivant
          </Button>
        )}
      </div>
    </div>
  );
}

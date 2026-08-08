"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import type { ModerationTrackItem } from "@/lib/api/types";

type SampleListProps = {
  items: ModerationTrackItem[];
};

export function SampleList({ items }: SampleListProps) {
  const router = useRouter();

  if (items.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-border bg-card p-8 text-center text-sm text-muted-foreground">
        Aucun titre à contrôler pour ces critères. Élargis la période ou
        réessaie plus tard.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-border rounded-lg border border-border bg-card">
      {items.map((t) => (
        <li key={t.id}>
          <Link
            href={`/controles?trackId=${t.id}`}
            onClick={() => router.refresh()}
            className="flex items-center gap-3 px-4 py-3 hover:bg-muted/60"
          >
            {t.coverUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={t.coverUrl}
                alt=""
                className="size-10 rounded object-cover"
              />
            ) : (
              <div className="size-10 rounded bg-muted" />
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{t.title}</p>
              <p className="truncate text-xs text-muted-foreground">
                {t.artist.displayName}
                {t.price == null ? " · Gratuit" : ` · ${t.price.toFixed(2)} €`}
                {` · ${t.genre}`}
              </p>
            </div>
            <span className="text-xs text-muted-foreground">Écouter</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

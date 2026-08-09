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
      <p className="himba-glass rounded-2xl border border-dashed border-ember/25 p-8 text-center text-sm text-mist">
        Aucun titre à contrôler pour ces critères. Élargis la période ou
        réessaie plus tard.
      </p>
    );
  }

  return (
    <ul className="himba-glass divide-y divide-border rounded-2xl border border-border/80">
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
                {t.album ? ` · ${t.album.title}` : ""}
                {t.price == null ? " · Gratuit" : ` · ${t.price.toFixed(2)} €`}
                {` · ${t.genre}`}
              </p>
            </div>
            <span className="hidden shrink-0 text-xs text-muted-foreground sm:inline">
              Écouter
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

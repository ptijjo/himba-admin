"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import type { ModerationAlbumItem } from "@/lib/api/types";

type AlbumSearchListProps = {
  items: ModerationAlbumItem[];
};

export function AlbumSearchList({ items }: AlbumSearchListProps) {
  const router = useRouter();

  if (items.length === 0) {
    return null;
  }

  return (
    <ul className="himba-glass divide-y divide-border rounded-2xl border border-border/80">
      {items.map((a) => (
        <li key={a.id}>
          <Link
            href={`/controles?albumId=${a.id}`}
            onClick={() => router.refresh()}
            className="flex items-center gap-3 px-4 py-3 hover:bg-muted/60"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={a.coverUrl}
              alt=""
              className="size-10 rounded object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{a.title}</p>
              <p className="truncate text-xs text-muted-foreground">
                {a.artist.displayName}
                {` · Album · ${a.trackCount} titre${a.trackCount > 1 ? "s" : ""}`}
                {a.price == null
                  ? " · Bundle non vendu"
                  : ` · ${a.price.toFixed(2)} €`}
              </p>
            </div>
            <span className="hidden shrink-0 text-xs text-muted-foreground sm:inline">
              Ouvrir
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

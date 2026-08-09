"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { ContentReviewActions } from "@/components/content/content-review-actions";
import type { ModerationAlbumDetail } from "@/lib/api/types";
import { cn } from "@/lib/utils";

type AlbumPreviewProps = {
  album: ModerationAlbumDetail;
};

export function AlbumPreview({ album }: AlbumPreviewProps) {
  const router = useRouter();
  const [activeId, setActiveId] = useState(album.tracks[0]?.id ?? null);
  const active = album.tracks.find((t) => t.id === activeId) ?? album.tracks[0];

  return (
    <div className="himba-glass space-y-4 rounded-2xl border border-border/80 p-4">
      <div className="flex flex-col gap-4 sm:flex-row">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={album.coverUrl}
          alt=""
          className="size-28 shrink-0 rounded-md object-cover"
        />
        <div className="min-w-0 flex-1 space-y-2">
          <div>
            <p className="text-lg font-semibold">{album.title}</p>
            <p className="text-sm text-muted-foreground">
              {album.artist.displayName}
              {album.price == null
                ? " · Bundle non vendu"
                : ` · ${album.price.toFixed(2)} €`}
              {` · ${album.tracks.length} titre(s)`}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground">Album</p>
            <ContentReviewActions
              targetType="ALBUM"
              targetId={album.id}
              mode="audio"
              onDone={() => router.refresh()}
            />
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground">Cover</p>
            <ContentReviewActions
              targetType="ALBUM_COVER"
              targetId={album.id}
              mode="cover"
              onDone={() => router.refresh()}
            />
          </div>        </div>
      </div>

      {album.tracks.length === 0 ? (
        <p className="text-sm text-muted-foreground">Aucun titre dans l’album.</p>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
          <ul className="divide-y divide-border rounded-md border border-border">
            {album.tracks.map((t, i) => (
              <li key={t.id}>
                <button
                  type="button"
                  onClick={() => setActiveId(t.id)}
                  className={cn(
                    "flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-muted",
                    active?.id === t.id && "bg-muted font-medium",
                  )}
                >
                  <span className="w-6 text-muted-foreground">{i + 1}</span>
                  <span className="truncate">{t.title}</span>
                </button>
              </li>
            ))}
          </ul>
          {active ? (
            <div className="space-y-3">
              <p className="text-sm font-medium">{active.title}</p>
              <audio
                key={active.id}
                controls
                src={active.streamUrl}
                className="w-full"
                preload="metadata"
              >
                Lecture audio non supportée
              </audio>
              <ContentReviewActions
                targetType="TRACK"
                targetId={active.id}
                onDone={() => router.refresh()}
              />
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

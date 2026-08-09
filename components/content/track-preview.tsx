"use client";

import { useRouter } from "next/navigation";

import { ContentReviewActions } from "@/components/content/content-review-actions";
import type { ModerationTrackDetail } from "@/lib/api/types";

type TrackPreviewProps = {
  track: ModerationTrackDetail;
};

export function TrackPreview({ track }: TrackPreviewProps) {
  const router = useRouter();

  return (
    <div className="himba-glass rounded-2xl border border-border/80 p-4">
      <div className="flex flex-col gap-4 sm:flex-row">
        {track.coverUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={track.coverUrl}
            alt=""
            className="size-28 shrink-0 rounded-md object-cover"
          />
        ) : (
          <div className="flex size-28 shrink-0 items-center justify-center rounded-md bg-muted text-xs text-muted-foreground">
            Pas de cover
          </div>
        )}
        <div className="min-w-0 flex-1 space-y-2">
          <div>
            <p className="text-lg font-semibold">{track.title}</p>
            <p className="text-sm text-muted-foreground">
              {track.artist.displayName}
              {track.album ? ` · ${track.album.title}` : ""}
              {` · ${track.genre}`}
              {track.price == null
                ? " · Gratuit"
                : ` · ${track.price.toFixed(2)} €`}
            </p>
            <p className="text-xs text-muted-foreground">
              Publié le {new Date(track.createdAt).toLocaleString("fr-FR")}
            </p>
          </div>
          <audio
            controls
            src={track.streamUrl}
            className="w-full"
            preload="metadata"
          >
            Lecture audio non supportée
          </audio>
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground">Audio</p>
            <ContentReviewActions
              targetType="TRACK"
              targetId={track.id}
              mode="audio"
              onDone={() => router.refresh()}
            />
          </div>
          {track.ownCoverUrl ? (
            <div className="space-y-1 border-t border-border pt-3">
              <p className="text-xs font-medium text-muted-foreground">
                Cover du titre
              </p>
              <ContentReviewActions
                targetType="TRACK_COVER"
                targetId={track.id}
                mode="cover"
                onDone={() => router.refresh()}
              />
            </div>
          ) : null}
          {track.recentReviews.length > 0 ? (
            <div className="border-t border-border pt-3">
              <p className="mb-1 text-xs font-medium text-muted-foreground">
                Derniers contrôles
              </p>
              <ul className="space-y-1 text-xs text-muted-foreground">
                {track.recentReviews.map((r) => (
                  <li key={r.id}>
                    {new Date(r.createdAt).toLocaleString("fr-FR")} ·{" "}
                    {r.outcome} · {r.reviewer.username}
                    {r.note ? ` — ${r.note}` : ""}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

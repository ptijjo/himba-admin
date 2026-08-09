"use client";

import { useRouter } from "next/navigation";

import { ContentReviewActions } from "@/components/content/content-review-actions";
import type { ModerationCoverItem } from "@/lib/api/types";

type CoverSampleGridProps = {
  items: ModerationCoverItem[];
};

export function CoverSampleGrid({ items }: CoverSampleGridProps) {
  const router = useRouter();

  if (items.length === 0) {
    return (
      <p className="himba-glass rounded-2xl border border-dashed border-ember/25 p-8 text-center text-sm text-mist">
        Aucune cover à contrôler pour ces critères.
      </p>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((item) => (
        <li
          key={`${item.targetType}-${item.targetId}`}
          className="himba-glass overflow-hidden rounded-2xl border border-border/80"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.coverUrl}
            alt=""
            className="aspect-square w-full object-cover"
          />
          <div className="space-y-2 p-3">
            <div>
              <p className="truncate text-sm font-medium">{item.title}</p>
              <p className="truncate text-xs text-muted-foreground">
                {item.artist.displayName}
                {item.targetType === "TRACK_COVER" ? " · Titre" : " · Album"}
              </p>
            </div>
            <ContentReviewActions
              targetType={item.targetType}
              targetId={item.targetId}
              mode="cover"
              onDone={() => router.refresh()}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

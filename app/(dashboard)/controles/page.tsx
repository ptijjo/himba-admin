import Link from "next/link";
import { Headphones, ImageIcon } from "lucide-react";

import { AlbumPreview } from "@/components/content/album-preview";
import { CoverSampleGrid } from "@/components/content/cover-sample-grid";
import { SampleList } from "@/components/content/sample-list";
import { TrackPreview } from "@/components/content/track-preview";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import {
  getModerationAlbum,
  getModerationTrack,
  listContentReviews,
  sampleContent,
  sampleCovers,
} from "@/lib/api/moderation";
import { CONTENT_REVIEW_OUTCOME_LABELS } from "@/lib/domain/labels";

type ControlesPageProps = {
  searchParams: Promise<{
    trackId?: string;
    albumId?: string;
    limit?: string;
    days?: string;
    pricing?: string;
    focus?: string;
    kind?: string;
  }>;
};

export default async function ControlesPage({
  searchParams,
}: ControlesPageProps) {
  const params = await searchParams;
  const trackId = params.trackId?.trim() || undefined;
  const albumId = params.albumId?.trim() || undefined;
  const focus = params.focus === "covers" ? "covers" : "audio";
  const limit = Number(params.limit) || (focus === "covers" ? 12 : 10);
  const days = Number(params.days) || 30;
  const pricing =
    params.pricing === "paid" || params.pricing === "free"
      ? params.pricing
      : "all";
  const kind =
    params.kind === "track" || params.kind === "album" ? params.kind : "all";

  const showSample = !trackId && !albumId;

  const soft = <T,>(p: Promise<T>): Promise<T | null> =>
    p.catch(() => null);

  const [audioSample, coverSample, reviews, trackDetail, albumDetail] =
    await Promise.all([
      showSample && focus === "audio"
        ? soft(sampleContent({ limit, days, pricing }))
        : Promise.resolve(null),
      showSample && focus === "covers"
        ? soft(sampleCovers({ limit, days, kind }))
        : Promise.resolve(null),
      soft(listContentReviews({ limit: 20 })),
      trackId ? soft(getModerationTrack(trackId)) : Promise.resolve(null),
      albumId ? soft(getModerationAlbum(albumId)) : Promise.resolve(null),
    ]);

  const reviewsItems = reviews?.items ?? [];
  const loadError =
    showSample &&
    ((focus === "audio" && !audioSample) ||
      (focus === "covers" && !coverSample)) &&
    reviewsItems.length === 0;
  return (
    <div className="space-y-8">
      <PageHeader
        title="Contrôles"
        description="Vérifie l’audio et les covers du catalogue (gratuit et payant), hors signalement."
        actions={
          <div className="flex flex-wrap gap-2">
            <Button
              variant={focus === "audio" ? "default" : "outline"}
              render={<Link href="/controles" />}
              nativeButton={false}
            >
              Audio
            </Button>
            <Button
              variant={focus === "covers" ? "default" : "outline"}
              render={<Link href="/controles?focus=covers" />}
              nativeButton={false}
            >
              Covers
            </Button>
            {focus === "audio" ? (
              <>
                <Button
                  variant="outline"
                  render={
                    <Link
                      href={`/controles?limit=${limit}&days=${days}&pricing=${pricing}`}
                    />
                  }
                  nativeButton={false}
                >
                  Nouveau tirage
                </Button>
                <Button
                  variant="outline"
                  render={<Link href="/controles?pricing=paid&limit=10" />}
                  nativeButton={false}
                >
                  Payants
                </Button>
                <Button
                  variant="outline"
                  render={<Link href="/controles?pricing=free&limit=10" />}
                  nativeButton={false}
                >
                  Gratuits
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="outline"
                  render={
                    <Link
                      href={`/controles?focus=covers&limit=${limit}&days=${days}&kind=${kind}`}
                    />
                  }
                  nativeButton={false}
                >
                  Nouveau tirage
                </Button>
                <Button
                  variant="outline"
                  render={
                    <Link href="/controles?focus=covers&kind=track" />
                  }
                  nativeButton={false}
                >
                  Titres
                </Button>
                <Button
                  variant="outline"
                  render={
                    <Link href="/controles?focus=covers&kind=album" />
                  }
                  nativeButton={false}
                >
                  Albums
                </Button>
              </>
            )}
          </div>
        }
      />

      {loadError ? (
        <p className="rounded-lg border border-border bg-card p-4 text-sm text-muted-foreground">
          Impossible de charger les contrôles (limite de requêtes API ou erreur
          temporaire). Attends quelques secondes puis rafraîchis.
        </p>
      ) : null}

      {trackId ? (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-medium">Écoute du titre</h2>
            <Button
              size="sm"
              variant="outline"
              render={<Link href="/controles" />}
              nativeButton={false}
            >
              Retour
            </Button>
          </div>
          {trackDetail ? (
            <TrackPreview track={trackDetail} />
          ) : (
            <EmptyState
              icon={Headphones}
              title="Titre introuvable"
              description="Le contenu a peut-être déjà été retiré."
            />
          )}
        </section>
      ) : null}

      {albumId ? (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-medium">Écoute de l’album</h2>
            <Button
              size="sm"
              variant="outline"
              render={<Link href="/controles" />}
              nativeButton={false}
            >
              Retour
            </Button>
          </div>
          {albumDetail ? (
            <AlbumPreview album={albumDetail} />
          ) : (
            <EmptyState
              icon={ImageIcon}
              title="Album introuvable"
              description="Le contenu a peut-être déjà été retiré."
            />
          )}
        </section>
      ) : null}

      {showSample && focus === "audio" ? (
        <section className="space-y-3">
          <h2 className="text-sm font-medium">
            Échantillon audio ({audioSample?.items.length ?? 0})
          </h2>
          <SampleList items={audioSample?.items ?? []} />
        </section>
      ) : null}

      {showSample && focus === "covers" ? (
        <section className="space-y-3">
          <h2 className="text-sm font-medium">
            Échantillon covers ({coverSample?.items.length ?? 0})
          </h2>
          <CoverSampleGrid items={coverSample?.items ?? []} />
        </section>
      ) : null}

      <section className="space-y-3">
        <h2 className="text-sm font-medium">Historique récent</h2>
        {reviewsItems.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Aucun contrôle enregistré pour le moment.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-border bg-card">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="px-3 py-2 font-medium">Date</th>
                  <th className="px-3 py-2 font-medium">Cible</th>
                  <th className="px-3 py-2 font-medium">Décision</th>
                  <th className="px-3 py-2 font-medium">Modérateur</th>
                </tr>
              </thead>
              <tbody>
                {reviewsItems.map((r) => {
                  const href =
                    r.targetType === "ALBUM" ||
                    r.targetType === "ALBUM_COVER"
                      ? `/controles?albumId=${r.targetId}`
                      : `/controles?trackId=${r.targetId}`;
                  return (
                    <tr
                      key={r.id}
                      className="border-b border-border last:border-0"
                    >
                      <td className="px-3 py-2 whitespace-nowrap text-muted-foreground">
                        {new Date(r.createdAt).toLocaleString("fr-FR")}
                      </td>
                      <td className="px-3 py-2">
                        <Link
                          href={href}
                          className="underline-offset-2 hover:underline"
                        >
                          {r.targetType} · {r.targetId.slice(0, 8)}…
                        </Link>
                      </td>
                      <td className="px-3 py-2">
                        {CONTENT_REVIEW_OUTCOME_LABELS[r.outcome]}
                        {r.note ? (
                          <span className="block text-xs text-muted-foreground">
                            {r.note}
                          </span>
                        ) : null}
                      </td>
                      <td className="px-3 py-2">{r.reviewer.username}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

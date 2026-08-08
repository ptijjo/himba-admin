import Link from "next/link";
import { Headphones, ImageIcon } from "lucide-react";

import { AlbumPreview } from "@/components/content/album-preview";
import { CoverSampleGrid } from "@/components/content/cover-sample-grid";
import { SampleList } from "@/components/content/sample-list";
import { TrackPreview } from "@/components/content/track-preview";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Pagination } from "@/components/shared/pagination";
import { Button } from "@/components/ui/button";
import {
  getModerationAlbum,
  getModerationTrack,
  listContentCatalog,
  listContentReviews,
  listCoversCatalog,
} from "@/lib/api/moderation";
import { CONTENT_REVIEW_OUTCOME_LABELS } from "@/lib/domain/labels";
import {
  PAGE_SIZE,
  parsePageParam,
  withPage,
  withQuery,
} from "@/lib/navigation";

type ControlesPageProps = {
  searchParams: Promise<{
    trackId?: string;
    albumId?: string;
    page?: string;
    historyPage?: string;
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
  const page = parsePageParam(params.page);
  const historyPage = parsePageParam(params.historyPage);
  const pricing =
    params.pricing === "paid" || params.pricing === "free"
      ? params.pricing
      : "all";
  const kind =
    params.kind === "track" || params.kind === "album" ? params.kind : "all";

  const showSample = !trackId && !albumId;

  const soft = <T,>(p: Promise<T>): Promise<T | null> =>
    p.catch(() => null);

  const [audioCatalog, coverCatalog, reviews, trackDetail, albumDetail] =
    await Promise.all([
      showSample && focus === "audio"
        ? soft(
            listContentCatalog({
              page,
              limit: PAGE_SIZE,
              pricing,
            }),
          )
        : Promise.resolve(null),
      showSample && focus === "covers"
        ? soft(
            listCoversCatalog({
              page,
              limit: PAGE_SIZE,
              kind,
            }),
          )
        : Promise.resolve(null),
      soft(listContentReviews({ page: historyPage, limit: PAGE_SIZE })),
      trackId ? soft(getModerationTrack(trackId)) : Promise.resolve(null),
      albumId ? soft(getModerationAlbum(albumId)) : Promise.resolve(null),
    ]);

  const reviewsItems = reviews?.items ?? [];
  const loadError =
    showSample &&
    ((focus === "audio" && !audioCatalog) ||
      (focus === "covers" && !coverCatalog)) &&
    reviewsItems.length === 0;

  const catalogQuery = {
    focus: focus === "covers" ? "covers" : undefined,
    pricing: focus === "audio" && pricing !== "all" ? pricing : undefined,
    kind: focus === "covers" && kind !== "all" ? kind : undefined,
    historyPage: historyPage > 1 ? String(historyPage) : undefined,
  };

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
                  render={<Link href="/controles?pricing=paid" />}
                  nativeButton={false}
                >
                  Payants
                </Button>
                <Button
                  variant="outline"
                  render={<Link href="/controles?pricing=free" />}
                  nativeButton={false}
                >
                  Gratuits
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="outline"
                  render={<Link href="/controles?focus=covers&kind=track" />}
                  nativeButton={false}
                >
                  Titres
                </Button>
                <Button
                  variant="outline"
                  render={<Link href="/controles?focus=covers&kind=album" />}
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
            Catalogue audio ({audioCatalog?.total ?? 0})
          </h2>
          <SampleList items={audioCatalog?.items ?? []} />
          {audioCatalog ? (
            <Pagination
              page={audioCatalog.page}
              totalPages={audioCatalog.totalPages}
              total={audioCatalog.total}
              prevHref={withPage("/controles", catalogQuery, audioCatalog.page - 1)}
              nextHref={withPage("/controles", catalogQuery, audioCatalog.page + 1)}
            />
          ) : null}
        </section>
      ) : null}

      {showSample && focus === "covers" ? (
        <section className="space-y-3">
          <h2 className="text-sm font-medium">
            Catalogue covers ({coverCatalog?.total ?? 0})
          </h2>
          <CoverSampleGrid items={coverCatalog?.items ?? []} />
          {coverCatalog ? (
            <Pagination
              page={coverCatalog.page}
              totalPages={coverCatalog.totalPages}
              total={coverCatalog.total}
              prevHref={withPage("/controles", catalogQuery, coverCatalog.page - 1)}
              nextHref={withPage("/controles", catalogQuery, coverCatalog.page + 1)}
            />
          ) : null}
        </section>
      ) : null}

      <section className="space-y-3">
        <h2 className="text-sm font-medium">Historique des contrôles</h2>
        {reviewsItems.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Aucun contrôle enregistré pour le moment.
          </p>
        ) : (
          <>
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
            {reviews ? (
              <Pagination
                page={reviews.page}
                totalPages={reviews.totalPages}
                total={reviews.total}
                prevHref={withQuery("/controles", {
                  focus: focus === "covers" ? "covers" : undefined,
                  pricing:
                    focus === "audio" && pricing !== "all"
                      ? pricing
                      : undefined,
                  kind:
                    focus === "covers" && kind !== "all" ? kind : undefined,
                  page: page > 1 ? String(page) : undefined,
                  historyPage: String(reviews.page - 1),
                })}
                nextHref={withQuery("/controles", {
                  focus: focus === "covers" ? "covers" : undefined,
                  pricing:
                    focus === "audio" && pricing !== "all"
                      ? pricing
                      : undefined,
                  kind:
                    focus === "covers" && kind !== "all" ? kind : undefined,
                  page: page > 1 ? String(page) : undefined,
                  historyPage: String(reviews.page + 1),
                })}
              />
            ) : null}
          </>
        )}
      </section>
    </div>
  );
}

import Link from "next/link";
import { Headphones, ImageIcon } from "lucide-react";

import { AlbumPreview } from "@/components/content/album-preview";
import { AlbumSearchList } from "@/components/content/album-search-list";
import { ControlesSearch } from "@/components/content/controles-search";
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
  listAlbumsCatalog,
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
    q?: string;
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
  const q = params.q?.trim() || undefined;
  const pricing =
    params.pricing === "paid" || params.pricing === "free"
      ? params.pricing
      : "all";
  const kind =
    params.kind === "track" || params.kind === "album" ? params.kind : "all";

  const showSample = !trackId && !albumId;
  const backHref = withQuery("/controles", {
    focus: focus === "covers" ? "covers" : undefined,
    pricing: focus === "audio" && pricing !== "all" ? pricing : undefined,
    kind: focus === "covers" && kind !== "all" ? kind : undefined,
    q,
    historyPage: historyPage > 1 ? String(historyPage) : undefined,
  });

  const soft = <T,>(p: Promise<T>): Promise<T | null> =>
    p.catch(() => null);

  const [
    audioCatalog,
    albumCatalog,
    coverCatalog,
    reviews,
    trackDetail,
    albumDetail,
  ] = await Promise.all([
    showSample && focus === "audio"
      ? soft(
          listContentCatalog({
            page,
            limit: PAGE_SIZE,
            pricing,
            q,
          }),
        )
      : Promise.resolve(null),
    showSample && focus === "audio" && q
      ? soft(listAlbumsCatalog({ page: 1, limit: PAGE_SIZE, q }))
      : Promise.resolve(null),
    showSample && focus === "covers"
      ? soft(
          listCoversCatalog({
            page,
            limit: PAGE_SIZE,
            kind,
            q,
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
    q,
    historyPage: historyPage > 1 ? String(historyPage) : undefined,
  };

  const filterHref = (overrides: Record<string, string | undefined>) =>
    withQuery("/controles", {
      ...catalogQuery,
      page: undefined,
      ...overrides,
    });

  return (
    <div className="space-y-8">
      <PageHeader
        title="Contrôles"
        description="Vérifie l’audio et les covers du catalogue (gratuit et payant), hors signalement."
        actions={
          <div className="flex flex-wrap gap-2">
            <Button
              variant={focus === "audio" ? "default" : "outline"}
              render={
                <Link
                  href={filterHref({
                    focus: undefined,
                    kind: undefined,
                    pricing: pricing !== "all" ? pricing : undefined,
                  })}
                />
              }
              nativeButton={false}
            >
              Audio
            </Button>
            <Button
              variant={focus === "covers" ? "default" : "outline"}
              render={
                <Link
                  href={filterHref({
                    focus: "covers",
                    pricing: undefined,
                    kind: kind !== "all" ? kind : undefined,
                  })}
                />
              }
              nativeButton={false}
            >
              Covers
            </Button>
            {focus === "audio" ? (
              <>
                <Button
                  variant={pricing === "paid" ? "default" : "outline"}
                  render={<Link href={filterHref({ pricing: "paid" })} />}
                  nativeButton={false}
                >
                  Payants
                </Button>
                <Button
                  variant={pricing === "free" ? "default" : "outline"}
                  render={<Link href={filterHref({ pricing: "free" })} />}
                  nativeButton={false}
                >
                  Gratuits
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant={kind === "track" ? "default" : "outline"}
                  render={
                    <Link href={filterHref({ focus: "covers", kind: "track" })} />
                  }
                  nativeButton={false}
                >
                  Titres
                </Button>
                <Button
                  variant={kind === "album" ? "default" : "outline"}
                  render={
                    <Link href={filterHref({ focus: "covers", kind: "album" })} />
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

      {showSample ? (
        <ControlesSearch
          q={q}
          focus={focus}
          pricing={pricing}
          kind={kind}
          historyPage={historyPage}
        />
      ) : null}

      {loadError ? (
        <p className="himba-glass rounded-2xl border border-border/80 p-4 text-sm text-mist">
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
              render={<Link href={backHref} />}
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
              render={<Link href={backHref} />}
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

      {showSample && focus === "audio" && q && albumCatalog ? (
        <section className="space-y-3">
          <h2 className="text-sm font-medium">
            Albums ({albumCatalog.total})
          </h2>
          {albumCatalog.items.length === 0 ? (
            <p className="text-sm text-mist">Aucun album pour cette recherche.</p>
          ) : (
            <AlbumSearchList items={albumCatalog.items} />
          )}
        </section>
      ) : null}

      {showSample && focus === "audio" ? (
        <section className="space-y-3">
          <h2 className="text-sm font-medium">
            Catalogue audio ({audioCatalog?.total ?? 0})
            {q ? (
              <span className="font-normal text-mist"> · « {q} »</span>
            ) : null}
          </h2>
          <SampleList items={audioCatalog?.items ?? []} />
          {audioCatalog ? (
            <Pagination
              page={audioCatalog.page}
              totalPages={audioCatalog.totalPages}
              total={audioCatalog.total}
              prevHref={withPage(
                "/controles",
                catalogQuery,
                audioCatalog.page - 1,
              )}
              nextHref={withPage(
                "/controles",
                catalogQuery,
                audioCatalog.page + 1,
              )}
            />
          ) : null}
        </section>
      ) : null}

      {showSample && focus === "covers" ? (
        <section className="space-y-3">
          <h2 className="text-sm font-medium">
            Catalogue covers ({coverCatalog?.total ?? 0})
            {q ? (
              <span className="font-normal text-mist"> · « {q} »</span>
            ) : null}
          </h2>
          <CoverSampleGrid items={coverCatalog?.items ?? []} />
          {coverCatalog ? (
            <Pagination
              page={coverCatalog.page}
              totalPages={coverCatalog.totalPages}
              total={coverCatalog.total}
              prevHref={withPage(
                "/controles",
                catalogQuery,
                coverCatalog.page - 1,
              )}
              nextHref={withPage(
                "/controles",
                catalogQuery,
                coverCatalog.page + 1,
              )}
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
            <div className="himba-glass overflow-x-auto rounded-2xl border border-border/80">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-mist">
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
                  ...catalogQuery,
                  page: page > 1 ? String(page) : undefined,
                  historyPage: String(reviews.page - 1),
                })}
                nextHref={withQuery("/controles", {
                  ...catalogQuery,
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

import { KycActions } from "@/components/kyc/kyc-actions";
import { KycStatusBadge } from "@/components/kyc/kyc-status-badge";
import type { ArtistKycDetail, ArtistKycDocType } from "@/lib/api/types";
import { ARTIST_KYC_DOC_LABELS } from "@/lib/domain/labels";

const DOC_ORDER: ArtistKycDocType[] = ["ID_FRONT", "ID_BACK", "SELFIE"];

type KycDetailProps = {
  detail: ArtistKycDetail;
};

export function KycDetail({ detail }: KycDetailProps) {
  const docs = [...detail.documents].sort(
    (a, b) => DOC_ORDER.indexOf(a.docType) - DOC_ORDER.indexOf(b.docType),
  );

  return (
    <div className="space-y-6">
      <div className="himba-glass space-y-3 rounded-2xl border border-border/80 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="font-heading text-xl font-bold">{detail.displayName}</h2>
          <KycStatusBadge status={detail.kycStatus} />
        </div>
        <p className="text-sm text-mist">
          @{detail.username} · {detail.email}
        </p>
        <p className="text-xs text-mist">
          Soumis le{" "}
          {detail.manualKycSubmittedAt
            ? new Date(detail.manualKycSubmittedAt).toLocaleString("fr-FR")
            : "—"}
        </p>
        {detail.kycRejectReason ? (
          <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
            Motif de refus : {detail.kycRejectReason}
          </p>
        ) : null}
        <KycActions
          artistId={detail.id}
          alreadyVerified={detail.kycStatus === "VERIFIED"}
        />
        <p className="text-xs text-mist">
          Les aperçus des documents expirent rapidement (~2 min). Recharge la
          page si une image ne s’affiche plus.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {docs.map((doc) => {
          const isImage = doc.mimeType.startsWith("image/");
          const isPdf =
            doc.mimeType === "application/pdf" ||
            doc.signedUrl.toLowerCase().includes(".pdf");

          return (
            <figure
              key={doc.docType}
              className="himba-glass overflow-hidden rounded-2xl border border-border/80"
            >
              <figcaption className="border-b border-border px-3 py-2 text-sm font-medium">
                {ARTIST_KYC_DOC_LABELS[doc.docType]}
                <span className="mt-0.5 block text-xs font-normal text-mist">
                  {doc.mimeType} ·{" "}
                  {new Date(doc.createdAt).toLocaleString("fr-FR")}
                </span>
              </figcaption>
              <div className="bg-night/40 p-2">
                {isImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={doc.signedUrl}
                    alt={ARTIST_KYC_DOC_LABELS[doc.docType]}
                    className="mx-auto max-h-[28rem] w-full rounded-lg object-contain"
                  />
                ) : isPdf ? (
                  <iframe
                    title={ARTIST_KYC_DOC_LABELS[doc.docType]}
                    src={doc.signedUrl}
                    className="h-[28rem] w-full rounded-lg bg-card"
                  />
                ) : (
                  <a
                    href={doc.signedUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block px-3 py-8 text-center text-sm text-ember underline-offset-2 hover:underline"
                  >
                    Ouvrir le document
                  </a>
                )}
              </div>
            </figure>
          );
        })}
      </div>

      {docs.length === 0 ? (
        <p className="text-sm text-mist">Aucun document dans ce dossier.</p>
      ) : null}
    </div>
  );
}

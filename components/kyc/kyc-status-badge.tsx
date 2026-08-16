import { Badge } from "@/components/ui/badge";
import type { ArtistKycStatus } from "@/lib/api/types";
import { ARTIST_KYC_STATUS_LABELS } from "@/lib/domain/labels";
import { cn } from "@/lib/utils";

const STATUS_CLASS: Record<ArtistKycStatus, string> = {
  PENDING: "bg-ember/20 text-ember",
  RESTRICTED: "bg-destructive/20 text-destructive",
  VERIFIED: "bg-[#2A9D8F]/20 text-[#2A9D8F]",
};

type KycStatusBadgeProps = {
  status: ArtistKycStatus;
  className?: string;
};

export function KycStatusBadge({ status, className }: KycStatusBadgeProps) {
  return (
    <Badge
      variant="secondary"
      className={cn("border-0", STATUS_CLASS[status], className)}
    >
      {ARTIST_KYC_STATUS_LABELS[status]}
    </Badge>
  );
}

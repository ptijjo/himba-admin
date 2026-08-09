"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Bell, CheckCheck } from "lucide-react";

import {
  markAllNotificationsReadAction,
  markNotificationReadAction,
} from "@/app/actions/moderation";
import { Button } from "@/components/ui/button";
import type { AppNotification } from "@/lib/api/types";
import {
  REPORT_REASON_LABELS,
  REPORT_TARGET_LABELS,
} from "@/lib/domain/labels";
import { cn } from "@/lib/utils";

type AlertsListProps = {
  items: AppNotification[];
};

export function AlertsList({ items }: AlertsListProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={pending}
          onClick={() => {
            startTransition(async () => {
              await markAllNotificationsReadAction();
              router.refresh();
            });
          }}
        >
          <CheckCheck className="size-4" />
          Tout marquer comme lu
        </Button>
      </div>
      <ul className="space-y-2">
        {items.map((n) => {
          const unread = !n.readAt;
          const reportId = n.data.reportId;
          const targetType = n.data.targetType;
          const reason = n.data.reason;

          return (
            <li
              key={n.id}
              className={cn(
                "himba-glass rounded-2xl border p-4",
                unread
                  ? "border-ember/35 himba-glow-ember"
                  : "border-border/80 opacity-70",
              )}
            >
              <div className="flex flex-wrap items-start gap-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-ember/15 text-ember">
                  <Bell className="size-4" />
                </span>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-medium">{n.title}</p>
                    {unread ? (
                      <span className="rounded-md bg-ember/20 px-1.5 py-0.5 text-xs font-medium text-ember">
                        Nouveau
                      </span>
                    ) : null}
                  </div>
                  <p className="text-sm text-mist">{n.body}</p>
                  <p className="text-xs text-mist">
                    {new Date(n.createdAt).toLocaleString("fr-FR")}
                    {targetType
                      ? ` · ${REPORT_TARGET_LABELS[targetType] ?? targetType}`
                      : ""}
                    {reason
                      ? ` · ${REPORT_REASON_LABELS[reason] ?? reason}`
                      : ""}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {reportId ? (
                    <Button
                      render={
                        <Link
                          href="/signalements"
                          onClick={() => {
                            if (unread) {
                              void markNotificationReadAction(n.id);
                            }
                          }}
                        />
                      }
                      nativeButton={false}
                      size="sm"
                    >
                      Traiter
                    </Button>
                  ) : null}
                  {unread ? (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={pending}
                      onClick={() => {
                        startTransition(async () => {
                          await markNotificationReadAction(n.id);
                          router.refresh();
                        });
                      }}
                    >
                      Lu
                    </Button>
                  ) : null}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

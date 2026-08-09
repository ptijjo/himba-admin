import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { withQuery } from "@/lib/navigation";

type ControlesSearchProps = {
  q?: string;
  focus: "audio" | "covers";
  pricing: "all" | "paid" | "free";
  kind: "all" | "track" | "album";
  historyPage?: number;
};

export function ControlesSearch({
  q,
  focus,
  pricing,
  kind,
  historyPage,
}: ControlesSearchProps) {
  const hiddenFocus = focus === "covers" ? "covers" : undefined;
  const hiddenPricing =
    focus === "audio" && pricing !== "all" ? pricing : undefined;
  const hiddenKind = focus === "covers" && kind !== "all" ? kind : undefined;
  const clearHref = withQuery("/controles", {
    focus: hiddenFocus,
    pricing: hiddenPricing,
    kind: hiddenKind,
    historyPage: historyPage && historyPage > 1 ? String(historyPage) : undefined,
  });

  return (
    <form
      method="get"
      className="flex flex-col gap-2 sm:flex-row sm:items-end"
    >
      {hiddenFocus ? (
        <input type="hidden" name="focus" value={hiddenFocus} />
      ) : null}
      {hiddenPricing ? (
        <input type="hidden" name="pricing" value={hiddenPricing} />
      ) : null}
      {hiddenKind ? (
        <input type="hidden" name="kind" value={hiddenKind} />
      ) : null}
      {historyPage && historyPage > 1 ? (
        <input type="hidden" name="historyPage" value={String(historyPage)} />
      ) : null}
      <div className="min-w-0 flex-1 space-y-1">
        <label htmlFor="q" className="text-xs text-mist">
          Rechercher
        </label>
        <Input
          id="q"
          name="q"
          type="search"
          placeholder="Titre, artiste ou album…"
          defaultValue={q ?? ""}
          className="w-full"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="submit" size="sm" className="flex-1 sm:flex-none">
          Chercher
        </Button>
        {q ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="flex-1 sm:flex-none"
            render={<Link href={clearHref} />}
            nativeButton={false}
          >
            Effacer
          </Button>
        ) : null}
      </div>
    </form>
  );
}

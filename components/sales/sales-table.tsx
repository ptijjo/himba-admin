import type { SaleListItem } from "@/lib/api/types";

type SalesTableProps = {
  items: SaleListItem[];
};

export function SalesTable({ items }: SalesTableProps) {
  return (
    <div className="himba-glass overflow-x-auto rounded-2xl border border-border/80">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-muted-foreground">
            <th className="px-3 py-2 font-medium">Date</th>
            <th className="px-3 py-2 font-medium">Type</th>
            <th className="px-3 py-2 font-medium">Produit</th>
            <th className="px-3 py-2 font-medium">Artiste</th>
            <th className="px-3 py-2 font-medium">Acheteur</th>
            <th className="px-3 py-2 font-medium text-right">Montant</th>
          </tr>
        </thead>
        <tbody>
          {items.map((row) => (
            <tr key={`${row.kind}-${row.id}`} className="border-b border-border last:border-0">
              <td className="px-3 py-2 whitespace-nowrap text-muted-foreground">
                {new Date(row.createdAt).toLocaleString("fr-FR")}
              </td>
              <td className="px-3 py-2">
                {row.kind === "TRACK" ? "Titre" : "Album"}
              </td>
              <td className="px-3 py-2 font-medium">{row.productTitle}</td>
              <td className="px-3 py-2 text-muted-foreground">
                {row.artistName}
              </td>
              <td className="px-3 py-2">
                <span className="block">{row.buyer.username}</span>
                <span className="block text-xs text-muted-foreground">
                  {row.buyer.email}
                </span>
              </td>
              <td className="px-3 py-2 text-right tabular-nums">
                {row.amount.toFixed(2)} €
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

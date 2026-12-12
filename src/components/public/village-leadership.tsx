import { Landmark, Users } from "lucide-react";
import { getPublishedDusuns } from "@/services/public-content";

export function VillageLeaderCard({ leader }: { leader: { positionTitle: string; fullName: string } | null }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-surface p-5 sm:p-6">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-sage text-primary"><Landmark size={22} strokeWidth={1.8} aria-hidden="true" /></span>
      <div>
        <p className="text-xs font-semibold text-secondary">{leader?.positionTitle ?? "Kepala Desa"}</p>
        <h2 className="font-heading mt-1 text-lg font-semibold text-ink">{leader?.fullName ?? "Informasi belum tersedia"}</h2>
      </div>
    </div>
  );
}

export async function PunduhDirectory() {
  const dusuns = await getPublishedDusuns();
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {dusuns.map((dusun) => (
        <li key={dusun.slug} className="flex items-center gap-3 rounded-lg border border-border bg-surface p-4">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-background text-secondary"><Users size={17} aria-hidden="true" /></span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink">{dusun.punduh || "Informasi punduh belum tersedia"}</p>
            <p className="mt-0.5 truncate text-xs text-muted">{dusun.name}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

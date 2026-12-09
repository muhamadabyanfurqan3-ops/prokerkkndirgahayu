import { Landmark } from "lucide-react";

type VillageBrandProps = { compact?: boolean; inverse?: boolean };

export function VillageBrand({ compact = false, inverse = false }: VillageBrandProps) {
  return (
    <span className={`flex min-w-0 items-center gap-3 ${inverse ? "text-white" : "text-ink"}`}>
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-sm" aria-hidden="true">
        <Landmark size={22} strokeWidth={1.8} />
      </span>
      {!compact && (
        <span className="min-w-0 leading-tight">
          <span className="font-heading block truncate text-[15px] font-bold tracking-[-0.03em]">Desa Dirgahayu</span>
          <span className={`mt-1 block truncate text-[11px] ${inverse ? "text-white/70" : "text-muted"}`}>Kecamatan Kadipaten, Jawa Barat</span>
        </span>
      )}
    </span>
  );
}

import Image from "next/image";

type VillageBrandProps = { compact?: boolean; inverse?: boolean };

export function VillageBrand({ compact = false, inverse = false }: VillageBrandProps) {
  return (
    <span className={`flex min-w-0 items-center gap-3 ${inverse ? "text-white" : "text-ink"}`}>
      <span className="flex h-[54px] w-12 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-white p-0.5 shadow-sm">
        <Image
          src="/images/logo-pemkab-tasikmalaya-no-background.png"
          alt="Lambang Kabupaten Tasikmalaya"
          width={590}
          height={800}
          priority
          className="h-full w-full object-contain"
        />
      </span>
      {!compact && (
        <span className="min-w-0 leading-tight">
          <span className="font-heading block truncate text-[15px] font-bold tracking-[-0.03em]">Desa Dirgahayu</span>
          <span className={`mt-1 block truncate text-[11px] ${inverse ? "text-white/70" : "text-muted"}`}>Kecamatan Kadipaten, Kabupaten Tasikmalaya</span>
        </span>
      )}
    </span>
  );
}

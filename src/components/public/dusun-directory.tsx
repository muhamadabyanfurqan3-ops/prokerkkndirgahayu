import Link from "next/link";
import { ArrowRight, MapPinned } from "lucide-react";

export function DusunDirectory({ dusuns }: { dusuns: { slug: string; name: string; punduh: string }[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {dusuns.map((dusun) => (
        <li key={dusun.slug}>
          <Link href={`/wilayah/${dusun.slug}`} className="group flex h-full min-h-48 flex-col rounded-xl border border-border bg-surface p-5 transition-colors hover:border-secondary/50 hover:bg-white sm:p-6">
            <span className="flex size-10 items-center justify-center rounded-lg bg-sage text-primary"><MapPinned size={19} strokeWidth={1.8} aria-hidden="true" /></span>
            <h2 className="font-heading mt-4 text-lg font-semibold text-ink">{dusun.name}</h2>
            <p className="mt-1 text-sm text-muted"><span className="font-medium text-ink/80">Punduh:</span> {dusun.punduh}</p>
            <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold text-primary">Lihat informasi dusun<ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

import Link from "next/link";
import { ArrowRight, MapPinned } from "lucide-react";

export function DusunDirectory({ dusuns }: { dusuns: { slug: string; name: string; punduh: string }[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {dusuns.map((dusun) => (
        <li key={dusun.slug}>
          <Link href={`/wilayah/${dusun.slug}`} className="group flex h-full min-h-48 flex-col rounded-2xl border border-[#dce5dc] bg-white p-6 shadow-[0_8px_30px_rgba(21,63,45,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#9bb59f] hover:shadow-[0_18px_45px_rgba(21,63,45,0.10)] sm:p-7">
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

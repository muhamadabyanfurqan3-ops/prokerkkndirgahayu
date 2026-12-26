"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

type HomeGalleryItem = {
  id: string;
  imageUrl: string;
  altText: string;
  title: string;
  description: string | null;
  eyebrow?: string;
};

export function HomeGalleryCarousel({ items, compact = false, label = "Galeri Desa Dirgahayu" }: { items: HomeGalleryItem[]; compact?: boolean; label?: string }) {
  const trackRef = useRef<HTMLDivElement>(null);

  function move(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-gallery-card]");
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({ left: direction * ((card?.getBoundingClientRect().width ?? track.clientWidth) + gap), behavior: "smooth" });
  }

  return (
    <div>
      <div className="mb-4 flex justify-end gap-2">
        <button type="button" onClick={() => move(-1)} aria-label="Geser galeri ke kiri" className="flex size-11 items-center justify-center rounded-full border border-[#dce5dc] text-[#204b34] transition-colors hover:bg-[#f1f2ec] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <button type="button" onClick={() => move(1)} aria-label="Geser galeri ke kanan" className="flex size-11 items-center justify-center rounded-full border border-[#dce5dc] text-[#204b34] transition-colors hover:bg-[#f1f2ec] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>
      <div ref={trackRef} role="region" aria-label={label} tabIndex={0} className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary [scrollbar-width:thin]">
        {items.map((item) => (
          <figure key={item.id} data-gallery-card className={`group relative snap-start overflow-hidden rounded-xl bg-[#dce5d8] ${compact ? "aspect-[16/10] min-w-[72%] sm:min-w-[calc(40%-0.6rem)] lg:min-w-[calc(25%-0.75rem)]" : "aspect-[4/3] min-w-[86%] sm:min-w-[calc(50%-0.5rem)] lg:min-w-[calc(33.333%-0.67rem)]"}`}>
            <Image src={item.imageUrl} alt={item.altText} fill sizes="(max-width: 640px) 86vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" unoptimized />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10291e]/75 via-transparent to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
              {item.eyebrow && <span className="mb-2 inline-flex rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em]">{item.eyebrow}</span>}
              <p className="font-heading text-lg font-semibold">{item.title}</p>
              {item.description && <p className="mt-1 line-clamp-2 text-xs leading-5 text-white/80">{item.description}</p>}
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-2 text-xs text-[#718076]">Geser ke samping atau gunakan tombol panah untuk melihat dokumentasi lainnya.</p>
    </div>
  );
}

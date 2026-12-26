"use client";

import { useRef } from "react";
import Image from "next/image";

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

  return (
    <div>
      <div ref={trackRef} role="region" aria-label={label} tabIndex={0} className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary [scrollbar-width:thin]">
        {items.map((item) => (
          <figure key={item.id} data-gallery-card className={`group relative snap-start overflow-hidden rounded-xl bg-[#dce5d8] ${compact ? "aspect-[16/10] min-w-[72%] sm:min-w-[calc(40%-0.6rem)] lg:min-w-[calc(25%-0.75rem)]" : "aspect-[4/3] min-w-[86%] sm:min-w-[calc(50%-0.5rem)] lg:min-w-[calc(33.333%-0.67rem)]"}`}>
            <Image src={item.imageUrl} alt={item.altText} fill sizes="(max-width: 640px) 86vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" unoptimized />
            <figcaption className="sr-only">{item.altText}</figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-2 text-xs text-[#718076]">Geser ke samping untuk melihat dokumentasi lainnya.</p>
    </div>
  );
}

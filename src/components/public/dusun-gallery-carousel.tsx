"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Images } from "lucide-react";

type GalleryPhoto = {
  id: string;
  imagePath: string;
  altText: string;
  caption: string | null;
};

export function DusunGalleryCarousel({
  dusunName,
  photos,
}: {
  dusunName: string;
  photos: GalleryPhoto[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (photos.length === 0) {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl border border-border bg-sage">
          <div className="flex flex-col items-center gap-4 px-6 text-center text-secondary">
            <span className="flex size-16 items-center justify-center rounded-full border border-secondary/20 bg-surface/70">
              <Images size={28} strokeWidth={1.4} aria-hidden="true" />
            </span>
            <p className="max-w-xs text-sm font-medium leading-6">
              Foto galeri Dusun {dusunName} akan ditambahkan setelah tersedia.
            </p>
          </div>
        </div>
        <p className="mt-3 text-center text-xs font-medium text-muted">0 foto</p>
      </div>
    );
  }

  const activePhoto = photos[activeIndex];
  const showPrevious = () => setActiveIndex((index) => (index - 1 + photos.length) % photos.length);
  const showNext = () => setActiveIndex((index) => (index + 1) % photos.length);

  return (
    <div className="mx-auto max-w-2xl">
      <figure>
        <div className="relative aspect-square overflow-hidden rounded-3xl border border-border bg-sage shadow-[0_14px_42px_rgba(21,63,45,0.08)]">
          <Image
            key={activePhoto.id}
            src={activePhoto.imagePath}
            alt={activePhoto.altText}
            fill
            sizes="(max-width: 768px) 100vw, 672px"
            className="object-cover"
            unoptimized
            priority={activeIndex === 0}
          />
          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={showPrevious}
                aria-label={`Foto sebelumnya di Galeri ${dusunName}`}
                className="absolute left-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-[#153f2d]/80 text-white shadow-lg transition-colors hover:bg-[#153f2d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-5"
              >
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label={`Foto berikutnya di Galeri ${dusunName}`}
                className="absolute right-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-[#153f2d]/80 text-white shadow-lg transition-colors hover:bg-[#153f2d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-5"
              >
                <ChevronRight size={22} aria-hidden="true" />
              </button>
              <span className="absolute right-4 top-4 rounded-full bg-[#153f2d]/85 px-3 py-1.5 text-xs font-semibold text-white">
                {activeIndex + 1} / {photos.length}
              </span>
            </>
          )}
        </div>
        {activePhoto.caption && (
          <figcaption className="mt-4 text-center text-sm text-muted">
            {activePhoto.caption}
          </figcaption>
        )}
      </figure>
      {photos.length > 1 && (
        <div className="mt-4 flex items-center justify-center gap-2" aria-label={`Pilih foto Galeri ${dusunName}`}>
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Tampilkan foto ${index + 1} dari ${photos.length}`}
              aria-current={index === activeIndex ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                index === activeIndex ? "w-8 bg-primary" : "w-2.5 bg-primary/25 hover:bg-primary/50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

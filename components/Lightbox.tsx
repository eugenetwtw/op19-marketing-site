"use client";

import Image from "next/image";
import { useEffect } from "react";
import type { BookImage } from "@/lib/content";

type LightboxProps = {
  image: BookImage | null;
  images: BookImage[];
  onClose: () => void;
  onChange: (image: BookImage) => void;
};

export function Lightbox({ image, images, onClose, onChange }: LightboxProps) {
  useEffect(() => {
    if (!image) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        const index = images.findIndex((item) => item.src === image.src);
        if (index < 0) return;
        const delta = event.key === "ArrowRight" ? 1 : -1;
        const next = images[(index + delta + images.length) % images.length];
        onChange(next);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [image, images, onChange, onClose]);

  if (!image) return null;

  const index = images.findIndex((item) => item.src === image.src);

  return (
    <div
      className="lightbox-backdrop fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={image.caption}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-full w-full max-w-5xl flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between gap-4 text-cream">
          <p className="text-sm tracking-wide">
            {index + 1} / {images.length}　{image.chapter}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/30 px-3 py-1 text-sm hover:bg-white/10"
          >
            關閉
          </button>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto rounded-sm bg-[#101826] p-3">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className="max-h-[72vh] w-auto max-w-full object-contain"
            sizes="100vw"
          />
        </div>
        <p className="mt-4 font-serif text-base leading-8 text-cream sm:text-lg">
          {image.caption}
        </p>
        <div className="mt-4 flex justify-between">
          <button
            type="button"
            className="rounded-full border border-white/30 px-4 py-2 text-sm text-cream hover:bg-white/10"
            onClick={() =>
              onChange(images[(index - 1 + images.length) % images.length])
            }
          >
            上一張
          </button>
          <button
            type="button"
            className="rounded-full border border-white/30 px-4 py-2 text-sm text-cream hover:bg-white/10"
            onClick={() => onChange(images[(index + 1) % images.length])}
          >
            下一張
          </button>
        </div>
      </div>
    </div>
  );
}

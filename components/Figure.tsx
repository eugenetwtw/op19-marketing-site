"use client";

import Image from "next/image";
import type { BookImage } from "@/lib/content";

type FigureProps = {
  image: BookImage;
  onOpen: (image: BookImage) => void;
  className?: string;
  priority?: boolean;
  framed?: boolean;
  tone?: "light" | "dark";
};

export function Figure({
  image,
  onOpen,
  className = "",
  priority = false,
  framed = true,
  tone = "light",
}: FigureProps) {
  const maxWidth = image.src.includes("03_cover_front_flap_author")
    ? 280
    : image.lowRes
      ? Math.min(image.width, 480)
      : undefined;

  return (
    <figure className={`group ${className}`}>
      <button
        type="button"
        onClick={() => onOpen(image)}
        className={`block w-full overflow-hidden text-left ${
          framed
            ? "rounded-sm border border-[rgba(53,102,179,0.18)] bg-white p-2 shadow-[0_12px_30px_rgba(26,51,92,0.08)]"
            : ""
        }`}
        style={maxWidth ? { maxWidth } : undefined}
        aria-label={`放大檢視：${image.caption}`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          priority={priority}
          className="h-auto w-full object-contain transition duration-300 group-hover:opacity-95"
          sizes={
            image.lowRes
              ? "(max-width: 480px) 100vw, 480px"
              : "(max-width: 768px) 100vw, 560px"
          }
        />
      </button>
      <figcaption
        className={`mt-3 max-w-xl text-sm leading-7 ${
          tone === "dark" ? "text-cream/85" : "text-ink-soft"
        }`}
      >
        {image.caption}
        <span
          className={`mt-1 block text-xs tracking-wide ${
            tone === "dark" ? "text-cream" : "text-brand"
          }`}
        >
          點擊放大檢視
        </span>
      </figcaption>
    </figure>
  );
}

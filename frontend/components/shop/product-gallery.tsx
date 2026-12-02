"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Product photography, one frame at a time.
 *
 * The first photo is the one the card promised, so it opens selected and every
 * other photo the shop uploaded is one tap (or arrow) away instead of sitting
 * there as a dead thumbnail. Frames are stacked and cross-faded rather than
 * unmounted, so stepping through them never flashes an empty box while the next
 * one decodes.
 */
export function ProductGallery({
  images,
  name,
  category,
}: {
  images: string[];
  name: string;
  category?: string | null;
}) {
  const [index, setIndex] = useState(0);
  const total = images.length;
  const current = total > 0 ? Math.min(index, total - 1) : 0;

  const step = (delta: number) => setIndex((value) => (value + delta + total) % total);

  return (
    <div>
      <div className="group/frame relative aspect-[4/3] overflow-hidden border border-white/10 bg-ink-900/60">
        {total === 0 ? (
          <span className="absolute inset-0 grid place-items-center">
            <Image
              src="/hunterz-logo.png"
              alt=""
              width={882}
              height={784}
              className="h-16 w-auto opacity-25"
            />
          </span>
        ) : (
          images.map((src, frame) => (
            <Image
              // the same photo can legitimately be uploaded twice
              key={`${src}-${frame}`}
              src={src}
              alt={frame === current ? name : ""}
              aria-hidden={frame !== current}
              fill
              priority={frame === 0}
              sizes="(max-width: 1024px) 100vw, 58vw"
              className={`object-cover transition-opacity duration-500 ${
                frame === current ? "opacity-100" : "opacity-0"
              }`}
            />
          ))
        )}

        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent"
        />

        {category && (
          <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-ink-950/60 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.2em] text-white/65 backdrop-blur-sm">
            {category}
          </span>
        )}

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-ink-950/65 text-[13px] text-white/70 opacity-0 backdrop-blur-sm transition-[opacity,color,border-color] duration-300 hover:border-flame-500/55 hover:text-white focus-visible:opacity-100 group-hover/frame:opacity-100"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-ink-950/65 text-[13px] text-white/70 opacity-0 backdrop-blur-sm transition-[opacity,color,border-color] duration-300 hover:border-flame-500/55 hover:text-white focus-visible:opacity-100 group-hover/frame:opacity-100"
            >
              →
            </button>
            <span
              aria-live="polite"
              className="absolute bottom-3 right-3 rounded-full border border-white/15 bg-ink-950/65 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.18em] text-white/60 backdrop-blur-sm"
            >
              {current + 1} / {total}
            </span>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
          {images.map((src, frame) => (
            <button
              key={`${src}-${frame}-thumb`}
              type="button"
              onClick={() => setIndex(frame)}
              aria-label={`Show photo ${frame + 1} of ${total}`}
              aria-current={frame === current ? "true" : undefined}
              className={`relative aspect-square overflow-hidden border transition-colors duration-300 ${
                frame === current
                  ? "border-flame-500/70"
                  : "border-white/10 hover:border-white/30"
              }`}
            >
              <Image src={src} alt="" fill sizes="120px" className="object-cover" />
              <span
                aria-hidden
                className={`absolute inset-0 transition-colors duration-300 ${
                  frame === current ? "bg-transparent" : "bg-ink-950/50"
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

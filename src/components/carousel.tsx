"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePrefs } from "./providers";

type Props = {
  children: React.ReactNode[];
  label: string;
  /** Tailwind basis classes for each slide */
  slideClass?: string;
};

export function Carousel({ children, label, slideClass = "basis-[86%] sm:basis-1/2 lg:basis-1/3" }: Props) {
  const { t } = usePrefs();
  const [ref, api] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps", dragFree: false });
  const [snaps, setSnaps] = useState<number[]>([]);
  const [selected, setSelected] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const sync = useCallback(() => {
    if (!api) return;
    setSnaps(api.scrollSnapList());
    setSelected(api.selectedScrollSnap());
    setCanPrev(api.canScrollPrev());
    setCanNext(api.canScrollNext());
  }, [api]);

  useEffect(() => {
    if (!api) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the initial state of the external carousel
    sync();
    api.on("select", sync).on("reInit", sync);
    return () => {
      api.off("select", sync).off("reInit", sync);
    };
  }, [api, sync]);

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className="relative">
      <div ref={ref} className="-mx-4 overflow-hidden px-4 py-3 sm:-mx-2 sm:px-2">
        <div className="-ml-5 flex touch-pan-y">
          {children.map((child, i) => (
            <div
              key={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${children.length}`}
              className={`min-w-0 shrink-0 grow-0 pl-5 pr-2 ${slideClass}`}
            >
              {child}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {snaps.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`${i + 1}`}
              aria-current={i === selected}
              onClick={() => api?.scrollTo(i)}
              className={`h-2.5 rounded-full border-2 border-line transition-all ${i === selected ? "w-8 bg-brand" : "w-2.5 bg-surface"}`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => api?.scrollPrev()}
            disabled={!canPrev}
            aria-label={t.a11y.prev}
            className="toon-btn h-11 w-11 bg-surface disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => api?.scrollNext()}
            disabled={!canNext}
            aria-label={t.a11y.next}
            className="toon-btn h-11 w-11 bg-brand text-brand-fg disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

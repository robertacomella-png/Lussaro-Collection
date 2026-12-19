import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Expand } from "lucide-react";
import { track } from "@/lib/track";
import { getImageKitSrc, getImageKitSrcSet } from "@/lib/imageKit";

// Full-screen viewer with a download button. Fetched only when a photo is
// tapped, so the carousel itself stays as light as it was.
const PhotoLightbox = lazy(() => import("./PhotoLightbox.jsx"));

// Swipeable photo carousel for a car's images (dots, snap, morph target on first image).
// `alts` is optional, one string per image in the same order. Car pages pass
// the descriptions from image-alt.js so Google Images reads what is in the
// photo; without it the alt falls back to "<name> — photo N".
export default function CarGallery({ images = [], name = "", slug = "", alts = [] }) {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  // Index of the photo open full screen, or null.
  const [openAt, setOpenAt] = useState(null);
  const openerRef = useRef(null);
  const open = (i) => {
    openerRef.current = document.activeElement;
    setOpenAt(i);
    track("car_photos_expanded", { car: slug });
  };
  const close = () => {
    setOpenAt(null);
    openerRef.current?.focus?.();
  };
  const imgs = images.length ? images : [];
  // car_photos_browsed: the first swipe past the first photo, once per page.
  const browsedRef = useRef(false);
  useEffect(() => {
    if (active > 0 && !browsedRef.current) {
      browsedRef.current = true;
      track("car_photos_browsed", { car: slug });
    }
  }, [active, slug]);

  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    let f = 0;
    const onScroll = () => {
      cancelAnimationFrame(f);
      f = requestAnimationFrame(() => setActive(Math.round(t.scrollLeft / t.clientWidth)));
    };
    t.addEventListener("scroll", onScroll, { passive: true });
    return () => { t.removeEventListener("scroll", onScroll); cancelAnimationFrame(f); };
  }, []);

  const go = (i) => {
    const t = trackRef.current;
    if (t) t.scrollTo({ left: i * t.clientWidth, behavior: "smooth" });
  };

  return (
    <div className="relative rounded-[24px] overflow-hidden bg-[#111] shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
      <div ref={trackRef} className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar">
        {imgs.map((img, i) => (
          <img
            key={img}
            src={getImageKitSrc(img, 1200)}
            srcSet={getImageKitSrcSet(img)}
            sizes="(min-width:768px) 1000px, 100vw"
            alt={alts[i] || `${name} — photo ${i + 1}`}
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "low"}
            decoding={i === 0 ? "sync" : "async"}
            width="1200"
            height="825"
            onClick={() => open(i)}
            className="shrink-0 w-full aspect-[16/11] object-cover snap-center cursor-zoom-in"
          />
        ))}
      </div>

      {imgs.length > 0 && (
        <button
          type="button"
          onClick={() => open(active)}
          aria-label={`View ${name} photos full screen`}
          title="View full screen"
          className="absolute top-3 left-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/50 backdrop-blur text-white/90 hover:bg-black/70 transition"
        >
          <Expand className="w-4 h-4" aria-hidden="true" />
        </button>
      )}

      {openAt !== null && (
        <Suspense fallback={null}>
          <PhotoLightbox images={imgs} alts={alts} name={name} start={openAt} car={slug} onClose={close} />
        </Suspense>
      )}

      {imgs.length > 1 && (
        <>
          {/* desktop click-through arrows */}
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => go(Math.max(0, active - 1))}
            disabled={active === 0}
            className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 items-center justify-center rounded-full bg-black/45 backdrop-blur text-white text-lg hover:bg-black/70 transition disabled:opacity-0"
          >‹</button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => go(Math.min(imgs.length - 1, active + 1))}
            disabled={active === imgs.length - 1}
            className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 items-center justify-center rounded-full bg-black/45 backdrop-blur text-white text-lg hover:bg-black/70 transition disabled:opacity-0"
          >›</button>
          <div className="absolute bottom-3 inset-x-0 flex items-center justify-center gap-2">
            {imgs.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={`Photo ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-white" : "w-1.5 bg-white/45 hover:bg-white/70"}`}
              />
            ))}
          </div>
          <div className="absolute top-3 right-3 bg-black/50 backdrop-blur text-white/80 text-[11px] px-2.5 py-1 rounded-full">
            {active + 1} / {imgs.length}
          </div>
        </>
      )}
    </div>
  );
}

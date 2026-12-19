import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X, ChevronLeft, ChevronRight, Download } from "lucide-react";
import { track } from "@/lib/track";
import { getImageKitSrc, getImageKitSrcSet } from "@/lib/imageKit";

// Full-screen viewer for a car's photos, opened from CarGallery. Loaded on
// demand (React.lazy in CarGallery), so a car page ships none of this until
// someone taps a photo.
//
// Swiping uses the same native scroll-snap track as the carousel, so it feels
// identical on a phone and needs no gesture library. Download saves the
// ORIGINAL file (full-size JPEG, SEO filename), not the 1200w WebP on screen.
// Every car photo is same-origin, which the `download` attribute requires.

// The site's liquid-glass recipe (CLAUDE.md), verbatim.
const GLASS =
  "bg-white/[0.12] backdrop-blur-2xl backdrop-saturate-[180%] backdrop-brightness-[0.78] ring-1 ring-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-1px_0_rgba(255,255,255,0.06),0_10px_40px_rgba(0,0,0,0.28)]";

const fileName = (src) => src.split("/").pop().split("?")[0];

export default function PhotoLightbox({ images, alts = [], name = "", start = 0, car = "", onClose }) {
  const trackRef = useRef(null);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const [active, setActive] = useState(start);
  const n = images.length;

  // Open on the photo that was tapped, with no scroll animation.
  useEffect(() => {
    const t = trackRef.current;
    if (t) t.scrollLeft = start * t.clientWidth;
    closeRef.current?.focus();
  }, [start]);

  // Lock the page behind the viewer.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);

  // Which photo is in view.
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

  const go = useCallback((i) => {
    const t = trackRef.current;
    if (!t) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollTo({ left: Math.max(0, Math.min(n - 1, i)) * t.clientWidth, behavior: reduce ? "auto" : "smooth" });
  }, [n]);

  // Keyboard: Escape closes, arrows move, Tab stays inside the dialog.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") { e.preventDefault(); onClose(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); go(active - 1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); go(active + 1); }
      else if (e.key === "Tab") {
        const els = dialogRef.current?.querySelectorAll("button:not([disabled]), a[href]");
        if (!els?.length) return;
        const first = els[0], last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, go, onClose]);

  const current = images[active] || images[0];
  const btn = `inline-flex items-center justify-center w-11 h-11 rounded-full text-white transition-colors hover:bg-white/20 ${GLASS}`;

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${name} photos`}
      className="fixed inset-0 z-[200] bg-[#0a0a0a] flex flex-col"
    >
      {/* Top bar: counter, download, close. Clears the iPhone notch. */}
      <div className="relative z-10 flex items-center justify-between gap-3 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-3">
        <span className={`rounded-full px-3 py-1.5 text-[13px] tabular-nums text-white ${GLASS}`} aria-live="polite">
          {active + 1} / {n}
        </span>
        <div className="flex items-center gap-2">
          <a
            href={current}
            download={fileName(current)}
            onClick={() => track("car_photo_download", { car, photo: fileName(current), position: active + 1 })}
            aria-label={`Download photo ${active + 1} of the ${name}`}
            title="Download photo"
            className={`inline-flex items-center gap-2 h-11 rounded-full px-4 text-[14px] font-medium text-white transition-colors hover:bg-white/20 ${GLASS}`}
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Download
          </a>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close photos" title="Close" className={btn}>
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Photos. Tapping the dark space around a photo closes the viewer. */}
      <div
        ref={trackRef}
        className="flex-1 min-h-0 flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
        onClick={(e) => { if (e.target.tagName !== "IMG") onClose(); }}
      >
        {images.map((img, i) => (
          <div key={img} className="shrink-0 w-full h-full snap-center flex items-center justify-center px-2 md:px-20">
            <img
              src={getImageKitSrc(img, 1200)}
              srcSet={getImageKitSrcSet(img)}
              sizes="100vw"
              alt={alts[i] || `${name} — photo ${i + 1}`}
              loading={Math.abs(i - start) <= 1 ? "eager" : "lazy"}
              decoding="async"
              width="1200"
              height="900"
              className="max-w-full max-h-full w-auto h-auto object-contain rounded-xl select-none"
              draggable="false"
            />
          </div>
        ))}
      </div>

      {n > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(active - 1)}
            disabled={active === 0}
            aria-label="Previous photo"
            title="Previous photo"
            className={`hidden md:inline-flex absolute left-5 top-1/2 -translate-y-1/2 ${btn} disabled:opacity-0`}
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(active + 1)}
            disabled={active === n - 1}
            aria-label="Next photo"
            title="Next photo"
            className={`hidden md:inline-flex absolute right-5 top-1/2 -translate-y-1/2 ${btn} disabled:opacity-0`}
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </>
      )}

      {/* Bottom padding so the photo clears the home indicator. */}
      <div className="h-[max(1rem,env(safe-area-inset-bottom))]" aria-hidden="true" />
    </div>,
    document.body,
  );
}

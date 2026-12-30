"use client";
import { useCallback, useEffect, useRef, useState } from "react";

type Photo = { id: string; title: string; tag: string; alt: string; w: number; h: number; sizes: [number, number][]; fallback: number };
const HD: [number, number][] = [[640, 640], [1080, 1080], [1600, 1600]];
const PHOTOS: Photo[] = [
  { id: "coil", title: "Finished coil", tag: "Ready to dispatch", alt: "A finished coil of insulated copper winding wire from Shilpan, bound and ready to dispatch", w: 3, h: 4, sizes: HD, fallback: 1080 },
  { id: "winding", title: "Winding in progress", tag: "Hands-on quality", alt: "A Shilpan operator winding insulated copper wire onto a reel at the factory in Dahegam", w: 3, h: 4, sizes: HD, fallback: 1080 },
  { id: "coils", title: "Even, tight layers", tag: "Every turn checked", alt: "Three coils of white insulated copper winding wire with copper ends showing", w: 3, h: 4, sizes: HD, fallback: 1080 },
  { id: "machine", title: "Our winding line", tag: "Dahegam, Gandhinagar", alt: "Winding machine at the Shilpan factory with a full reel of insulated copper wire", w: 3, h: 4, sizes: HD, fallback: 1080 },
  { id: "boxes", title: "Packed for dispatch", tag: "Sealed in Shilpan boxes", alt: "Stacks of green and gold Shilpan boxes of insulated copper winding wire, sealed and ready to ship", w: 4, h: 3, sizes: [[640, 640], [1280, 1280]], fallback: 1280 },
  { id: "labels", title: "Every box labelled", tag: "Size · Batch · Weight · Length", alt: "Shilpan winding wire boxes, each label showing size, batch number, weight and length", w: 4, h: 3, sizes: [[640, 640], [1280, 1280]], fallback: 1280 },
  { id: "stock", title: "Stock ready to ship", tag: "Fresh off the winding line", alt: "Stacked Shilpan boxes in front of freshly wound reels of insulated copper wire", w: 3, h: 4, sizes: [[640, 640], [1280, 960]], fallback: 1280 },
];

const src = (p: Photo, ext: string) => p.sizes.map(([file, w]) => `/gallery/${p.id}-${file}.${ext} ${w}w`).join(", ");
const SIZES = "(max-width: 600px) 80vw, (max-width: 1080px) 46vw, 25vw";
const SIZES2 = "(max-width: 600px) 92vw, (max-width: 1080px) 46vw, 33vw";

function Pic({ p, sizes, eager }: { p: Photo; sizes: string; eager?: boolean }) {
  return (
    <picture>
      <source type="image/avif" srcSet={src(p, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={src(p, "webp")} sizes={sizes} />
      <img src={`/gallery/${p.id}-${p.fallback}.jpg`} alt={p.alt} width={p.w * 300} height={p.h * 300} loading={eager ? undefined : "lazy"} decoding="async" />
    </picture>
  );
}

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);

  const show = useCallback((i: number) => { setOpen(i); document.documentElement.style.overflow = "hidden"; dlg.current?.showModal(); }, []);
  const close = useCallback(() => dlg.current?.close(), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + PHOTOS.length) % PHOTOS.length)), []);

  useEffect(() => {
    const d = dlg.current; if (!d) return;
    const onClose = () => { setOpen(null); document.documentElement.style.overflow = ""; };
    const onKey = (e: KeyboardEvent) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    d.addEventListener("close", onClose); d.addEventListener("keydown", onKey);
    return () => { d.removeEventListener("close", onClose); d.removeEventListener("keydown", onKey); };
  }, [step]);

  const p = open === null ? null : PHOTOS[open];

  return (
    <section className="gallery" id="factory" aria-labelledby="gal-h">
      <div className="container">
        <div className="sec-head">
          <div className="rv"><span className="eyebrow">Inside Our Factory</span><h2 id="gal-h">Made by hand, <span className="grad">checked turn by turn</span></h2></div>
          <p className="rv">A look inside our factory at Vibrant Eureka Industrial Park (Zak), Dahegam, where every coil of copper winding wire is wound, bound and checked before it leaves.</p>
        </div>
        <div className="gal-grid">
          {PHOTOS.slice(0, 4).map((ph, i) => (
            <button key={ph.id} type="button" className={`gal-item rv g${i + 1}`} style={{ transitionDelay: `${i * 0.08}s` }} onClick={() => show(i)} aria-label={`View photo: ${ph.title}`}>
              <Pic p={ph} sizes={SIZES} />
              <span className="gal-cap"><small>{ph.tag}</small><b>{ph.title}</b></span>
              <span className="gal-zoom" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
            </button>
          ))}
        </div>
        <p className="gal-hint" aria-hidden="true">Swipe to see more <span>→</span></p>
        <div className="gal-row2">
          {PHOTOS.slice(4).map((ph, k) => (
            <button key={ph.id} type="button" className="gal-item wide rv" style={{ transitionDelay: `${k * 0.08}s` }} onClick={() => show(k + 4)} aria-label={`View photo: ${ph.title}`}>
              <Pic p={ph} sizes={SIZES2} />
              <span className="gal-cap"><small>{ph.tag}</small><b>{ph.title}</b></span>
              <span className="gal-zoom" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
            </button>
          ))}
        </div>
      </div>

      <dialog ref={dlg} className="lightbox" aria-label="Factory photo" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
        {p && (
          <figure key={p.id}>
            <Pic p={p} sizes="92vw" eager />
            <figcaption><b>{p.title}</b> · {p.tag}</figcaption>
          </figure>
        )}
        <button type="button" className="lb-btn lb-close" onClick={close} aria-label="Close">✕</button>
        <button type="button" className="lb-btn lb-prev" onClick={() => step(-1)} aria-label="Previous photo">‹</button>
        <button type="button" className="lb-btn lb-next" onClick={() => step(1)} aria-label="Next photo">›</button>
      </dialog>
    </section>
  );
}

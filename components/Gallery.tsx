"use client";
import { useCallback, useEffect, useRef, useState } from "react";

const PHOTOS = [
  { id: "coil", title: "Finished coil", tag: "Ready to dispatch", alt: "A finished coil of insulated copper winding wire from Shilpan, bound and ready to dispatch" },
  { id: "winding", title: "Winding in progress", tag: "Hands-on quality", alt: "A Shilpan operator winding insulated copper wire onto a reel at the factory in Dahegam" },
  { id: "coils", title: "Even, tight layers", tag: "Every turn checked", alt: "Three coils of white insulated copper winding wire with copper ends showing" },
  { id: "machine", title: "Our winding line", tag: "Dahegam, Gandhinagar", alt: "Winding machine at the Shilpan factory with a full reel of insulated copper wire" },
];

const src = (id: string, ext: string) => `/gallery/${id}-640.${ext} 640w, /gallery/${id}-1080.${ext} 1080w, /gallery/${id}-1600.${ext} 1600w`;
const SIZES = "(max-width: 600px) 80vw, (max-width: 1080px) 46vw, 25vw";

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
          {PHOTOS.map((ph, i) => (
            <button key={ph.id} type="button" className={`gal-item rv g${i + 1}`} style={{ transitionDelay: `${i * 0.08}s` }} onClick={() => show(i)} aria-label={`View photo: ${ph.title}`}>
              <picture>
                <source type="image/avif" srcSet={src(ph.id, "avif")} sizes={SIZES} />
                <source type="image/webp" srcSet={src(ph.id, "webp")} sizes={SIZES} />
                <img src={`/gallery/${ph.id}-1080.jpg`} alt={ph.alt} width={1080} height={1440} loading="lazy" decoding="async" />
              </picture>
              <span className="gal-cap"><small>{ph.tag}</small><b>{ph.title}</b></span>
              <span className="gal-zoom" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
            </button>
          ))}
        </div>
        <p className="gal-hint" aria-hidden="true">Swipe to see more <span>→</span></p>
      </div>

      <dialog ref={dlg} className="lightbox" aria-label="Factory photo" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
        {p && (
          <figure key={p.id}>
            <picture>
              <source type="image/avif" srcSet={src(p.id, "avif")} sizes="92vw" />
              <source type="image/webp" srcSet={src(p.id, "webp")} sizes="92vw" />
              <img src={`/gallery/${p.id}-1080.jpg`} alt={p.alt} width={1080} height={1440} />
            </picture>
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

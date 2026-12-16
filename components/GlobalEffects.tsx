"use client";

import { useEffect } from "react";

export const toast = (msg: string) => window.dispatchEvent(new CustomEvent("shilpan:toast", { detail: msg }));

/** Effects that live for the whole visit: loader, scroll progress, back-to-top, cursor glow, toast. */
export default function GlobalEffects() {
  useEffect(() => {
    const loader = document.getElementById("loader");
    const hideLoader = setTimeout(() => loader?.classList.add("done"), 1300);

    const prog = document.getElementById("progress")!;
    const top = document.getElementById("top")!;
    const ring = top.querySelector<SVGCircleElement>(".ring circle")!;
    const onScroll = () => {
      const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight, p = h > 0 ? Math.min(y / h, 1) : 0;
      prog.style.transform = `scaleX(${p})`;
      top.classList.toggle("show", y > 600);
      ring.style.strokeDashoffset = String(138 - 138 * p);
    };
    const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
    window.addEventListener("scroll", onScroll, { passive: true });
    top.addEventListener("click", toTop);
    onScroll();

    const el = document.getElementById("toast")!;
    let tt: ReturnType<typeof setTimeout>;
    const onToast = (e: Event) => {
      el.textContent = (e as CustomEvent<string>).detail;
      el.classList.add("show");
      clearTimeout(tt);
      tt = setTimeout(() => el.classList.remove("show"), 1900);
    };
    window.addEventListener("shilpan:toast", onToast);

    const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const glow = document.getElementById("glow")!;
    const onMove = (e: MouseEvent) => {
      document.body.classList.add("mouse");
      glow.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
    };
    const onLeave = () => document.body.classList.remove("mouse");
    if (fine && !reduce) {
      window.addEventListener("mousemove", onMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onLeave);
    }

    // re-measure progress when a new page is swapped in
    const mo = new MutationObserver(onScroll);
    mo.observe(document.getElementById("main") ?? document.body, { childList: true, subtree: false });

    return () => {
      clearTimeout(hideLoader);
      clearTimeout(tt);
      window.removeEventListener("scroll", onScroll);
      top.removeEventListener("click", toTop);
      window.removeEventListener("shilpan:toast", onToast);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      mo.disconnect();
    };
  }, []);

  return null;
}

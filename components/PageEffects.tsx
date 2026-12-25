"use client";

import { useEffect } from "react";
import { toast } from "./GlobalEffects";

const WA = "919925195506";

/** Per-page interactivity. Mounted inside app/template.tsx, so it re-runs on every route. */
export default function PageEffects() {
  useEffect(() => {
    const qa = <T extends Element = HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s));
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
    const offs: (() => void)[] = [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const on = (t: EventTarget, ev: string, handler: (e: any) => void, o?: AddEventListenerOptions) => {
      const fn = handler as EventListener;
      t.addEventListener(ev, fn, o);
      offs.push(() => t.removeEventListener(ev, fn, o));
    };

    // ---- scroll reveal + counters
    const count = (el: HTMLElement) => {
      const end = Number(el.dataset.count);
      if (reduce) return void (el.textContent = String(end));
      const t0 = performance.now();
      const f = (t: number) => {
        const p = Math.min((t - t0) / 1800, 1);
        el.textContent = String(Math.round(end * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    };
    const touchy = matchMedia("(max-width: 860px), (pointer: coarse)").matches;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        e.target.querySelectorAll<HTMLElement>("[data-count]").forEach(count);
        io.unobserve(e.target);
      }),
      touchy
        ? { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
        : { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    qa(".rv").forEach((el) => io.observe(el));
    offs.push(() => io.disconnect());

    // ---- hero slider (home only)
    const slides = qa(".slide");
    const dotsWrap = document.getElementById("dots");
    if (slides.length && dotsWrap) {
      dotsWrap.innerHTML = "";
      let cur = slides.findIndex((s) => s.classList.contains("active"));
      if (cur < 0) cur = 0;
      let timer: ReturnType<typeof setInterval> | undefined;
      const counter = document.getElementById("cur");
      const dots = slides.map((_, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", `Go to slide ${i + 1}`);
        b.addEventListener("click", () => go(i));
        dotsWrap.appendChild(b);
        return b;
      });
      const go = (i: number) => {
        slides[cur].classList.remove("active");
        dots[cur].classList.remove("active");
        cur = (i + slides.length) % slides.length;
        slides[cur].classList.add("active");
        void dots[cur].offsetWidth;
        dots[cur].classList.add("active");
        if (counter) counter.textContent = String(cur + 1).padStart(2, "0");
        if (timer) clearInterval(timer);
        timer = setInterval(() => go(cur + 1), 6000);
      };
      const next = document.getElementById("next"), prev = document.getElementById("prev");
      if (next) on(next, "click", () => go(cur + 1));
      if (prev) on(prev, "click", () => go(cur - 1));
      on(window, "keydown", (e: KeyboardEvent) => {
        if (window.scrollY > innerHeight * 0.6) return;
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        if (e.key === "ArrowRight") go(cur + 1);
        if (e.key === "ArrowLeft") go(cur - 1);
      });
      // pause when tab hidden
      on(document, "visibilitychange", () => {
        if (document.hidden && timer) clearInterval(timer);
        else go(cur);
      });
      go(cur);
      offs.push(() => timer && clearInterval(timer));

      const hero = document.querySelector<HTMLElement>(".hero");
      if (hero) {
        let sx: number | null = null;
        on(hero, "touchstart", (e: TouchEvent) => (sx = e.touches[0].clientX), { passive: true });
        on(hero, "touchend", (e: TouchEvent) => {
          if (sx === null) return;
          const dx = e.changedTouches[0].clientX - sx;
          if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1));
          sx = null;
        });
        if (fine && !reduce)
          on(hero, "mousemove", (e: MouseEvent) => {
            const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
            qa<HTMLElement>(".par").forEach((p) => {
              const d = Number(p.dataset.depth || 0);
              p.style.transform = `translate(${-x * d}px,${-y * d}px)`;
            });
          });
      }
    }

    // ---- pointer effects (desktop)
    if (fine && !reduce) {
      qa<HTMLElement>(".feat").forEach((c) =>
        on(c, "mousemove", (e: MouseEvent) => {
          const r = c.getBoundingClientRect();
          c.style.setProperty("--mx", `${e.clientX - r.left}px`);
          c.style.setProperty("--my", `${e.clientY - r.top}px`);
        })
      );
      const tilt = (el: HTMLElement, amt: number) => {
        on(el, "mousemove", (e: MouseEvent) => {
          const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          el.style.transform = `perspective(900px) rotateY(${(x - 0.5) * amt}deg) rotateX(${-(y - 0.5) * amt}deg)`;
          el.style.setProperty("--gx", `${x * 100}%`);
          el.style.setProperty("--gy", `${y * 100}%`);
        });
        on(el, "mouseleave", () => (el.style.transform = ""));
      };
      qa<HTMLElement>("#tilt").forEach((t) => tilt(t, 14));
      qa<HTMLElement>(".card").forEach((c) => tilt(c, 10));
      qa<HTMLElement>("main .mag").forEach((b) => {
        on(b, "mousemove", (e: MouseEvent) => {
          const r = b.getBoundingClientRect();
          b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
        });
        on(b, "mouseleave", () => (b.style.transform = ""));
      });
    }

    // ---- brand colour swatches
    qa<HTMLButtonElement>(".sw").forEach((s) =>
      on(s, "click", () => {
        const hex = s.dataset.hex || "";
        const done = () => toast(`${hex} copied`);
        if (navigator.clipboard) navigator.clipboard.writeText(hex).then(done, () => toast(hex));
        else toast(hex);
      })
    );

    // ---- quote form → WhatsApp
    const form = document.getElementById("form") as HTMLFormElement | null;
    if (form) {
      on(form, "submit", (e) => {
        e.preventDefault();
        const val = (id: string) => ((form.querySelector(`#${id}`) as HTMLInputElement)?.value || "").trim();
        // only include the fields the visitor actually filled in
        const lines = [
          ["Name", val("n")], ["Phone", val("p")], ["Company / City", val("c")],
          ["Wire size", val("s")], ["Quantity & requirements", val("m")],
        ].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
        const text = `Hello Shilpan Wire & Cable, I would like a quote.\n\n${lines.join("\n")}`;
        window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
        form.reset();
        toast("Opening WhatsApp…");
      });
    }

    return () => offs.forEach((f) => f());
  }, []);

  return null;
}

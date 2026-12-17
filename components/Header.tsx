"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import TLink from "./TLink";
import { NAV } from "@/lib/site";


type VTDoc = Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const apply = () => {
      root.dataset.theme = next;
      try { localStorage.setItem("shilpan-theme", next); } catch {}
    };
    const doc = document as VTDoc;
    if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
    const x = e.clientX, y = e.clientY;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    doc.startViewTransition(apply).ready.then(() =>
      root.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 700, easing: "cubic-bezier(.2,.8,.2,1)", pseudoElement: "::view-transition-new(root)" }
      )
    ).catch(() => {});
  };

  return (
    <header id="header" className={[scrolled && "scrolled", open && "open"].filter(Boolean).join(" ")}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="container nav">
        <TLink href="/" className="logo" aria-label="Shilpan Wire & Cable – home">
          <svg className="mark" aria-hidden="true"><use href="#sMark" /></svg>
          <span><b className="wm">SHILPAN</b><span className="sub"><i></i>Wire &amp; Cable</span></span>
        </TLink>
        <nav aria-label="Main">
          <ul className="menu" id="menu">
            {NAV.map((n, i) => (
              <li key={n.href} style={{ "--i": i } as React.CSSProperties}>
                <TLink href={n.href} className={pathname === n.href ? "active" : undefined} aria-current={pathname === n.href ? "page" : undefined}>
                  <span className="mi" aria-hidden="true">0{i + 1}</span>
                  {n.label}
                </TLink>
              </li>
            ))}
            <li className="menu-extra" style={{ "--i": NAV.length } as React.CSSProperties}>
              <p className="m-tag">Powering a Better Tomorrow</p>
              <div className="m-contacts">
                <a href="tel:+919925195506"><small>Darshan Patel</small>+91 99251 95506</a>
                <a href="tel:+919724055318"><small>Smit Darji</small>+91 97240 55318</a>
                <a href="mailto:shilpanwiresandcables@gmail.com" className="m-mail"><small>Email</small>shilpanwiresandcables@gmail.com</a>
              </div>
              <div className="m-btns">
                <TLink href="/contact" className="btn btn-gold"><span>Get a Quote</span></TLink>
                <a href="https://wa.me/919925195506" target="_blank" rel="noopener" className="btn m-wa"><span>WhatsApp</span></a>
              </div>
            </li>
          </ul>
        </nav>
        <div className="actions">
          <button className="theme" id="theme" type="button" aria-label="Switch light or dark theme" onClick={toggleTheme}>
            <svg className="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
            <svg className="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          </button>
          <TLink href="/contact" className="btn btn-gold mag"><span>Get a Quote</span></TLink>
          <button className="burger" id="burger" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
            <i></i><i></i><i></i>
          </button>
        </div>
      </div>
      <div className="backdrop" onClick={() => setOpen(false)} aria-hidden="true" />
    </header>
  );
}

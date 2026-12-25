"use client";

import Link, { type LinkProps } from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";

const EASE = "cubic-bezier(.76,0,.24,1)";

/** Runs the curtain "cover" animation, then navigates. The curtain is revealed again in app/template.tsx. */
export function navigateWithCurtain(href: string, push: (h: string) => void) {
  const curtain = document.getElementById("curtain");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!curtain || reduce) return push(href);
  const layers = Array.from(curtain.children) as HTMLElement[];
  layers.forEach((l) => l.getAnimations().forEach((a) => a.cancel()));
  (window as unknown as { __curtain?: boolean }).__curtain = true;
  curtain.classList.add("on");
  const anims = layers.map((l, i) =>
    l.animate([{ transform: "translateY(100%)" }, { transform: "translateY(0)" }], { duration: (matchMedia("(max-width: 860px)").matches ? 400 : 550), delay: i * (matchMedia("(max-width: 860px)").matches ? 60 : 90), easing: EASE, fill: "forwards" })
  );
  Promise.all(anims.map((a) => a.finished)).then(() => push(href), () => push(href));
}

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & LinkProps & { children: ReactNode };

export default function TLink({ href, children, onClick, ...rest }: Props) {
  const router = useRouter();
  const pathname = usePathname();

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const url = new URL(String(href), window.location.href);
    if (url.origin !== window.location.origin) return;
    e.preventDefault();
    if (url.pathname === pathname) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    navigateWithCurtain(url.pathname + url.hash, router.push);
  };

  return (
    <Link href={href} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}

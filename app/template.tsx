"use client";

import { useEffect } from "react";
import PageEffects from "@/components/PageEffects";

/** Re-mounts on every navigation: reveals the curtain and animates the new page in. */
export default function Template({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const w = window as unknown as { __curtain?: boolean };
    const curtain = document.getElementById("curtain");
    if (!curtain || !w.__curtain) return;
    w.__curtain = false;
    window.scrollTo(0, 0);
    // top layer (navy) leaves first, gold follows
    const layers = Array.from(curtain.children).reverse() as HTMLElement[];
    layers.forEach((l) => {
      l.getAnimations().forEach((a) => a.cancel());
      l.style.transform = "translateY(0)";
    });
    const anims = layers.map((l, i) =>
      l.animate([{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }], {
        duration: (matchMedia("(max-width: 860px)").matches ? 480 : 650), delay: (matchMedia("(max-width: 860px)").matches ? 60 + i * 70 : 120 + i * 110), easing: "cubic-bezier(.76,0,.24,1)", fill: "forwards",
      })
    );
    const finish = () => {
      layers.forEach((l) => {
        l.getAnimations().forEach((a) => a.cancel());
        l.style.transform = "";
      });
      curtain.classList.remove("on");
    };
    Promise.all(anims.map((a) => a.finished)).then(finish, finish);
  }, []);

  return (
    <div className="page">
      {children}
      <PageEffects />
    </div>
  );
}

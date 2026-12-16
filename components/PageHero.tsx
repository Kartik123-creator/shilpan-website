import { Fragment } from "react";
import TLink from "./TLink";

export default function PageHero({ title, text, crumb }: { title: string; text: string; crumb: string }) {
  return (
    <section className="ph" aria-labelledby="ph-title">
      <svg className="ph-wires" viewBox="0 0 1440 420" preserveAspectRatio="none" aria-hidden="true">
        <g fill="none" stroke="#d9a93b" strokeWidth="1.5" opacity=".45">
          <path id="phw" d="M0 320 C300 220 520 400 820 270 S 1220 140 1440 220" />
          <path d="M0 360 C300 260 520 440 820 310 S 1220 180 1440 260" opacity=".5" />
        </g>
        <circle r="4" fill="#f2c75c"><animateMotion dur="5s" repeatCount="indefinite"><mpath href="#phw" /></animateMotion></circle>
      </svg>
      <svg className="ph-mark" aria-hidden="true"><use href="#sMark" /></svg>
      <div className="container ph-in">
        <nav aria-label="Breadcrumb" className="crumbs">
          <TLink href="/">Home</TLink><span aria-hidden="true">/</span><span aria-current="page">{crumb}</span>
        </nav>
        <h1 id="ph-title">
          {title.split(" ").map((w, i) => (
            <Fragment key={i}>
              {i > 0 && " "}
              <span className="w"><span style={{ animationDelay: `${0.25 + i * 0.08}s` }}>{w}</span></span>
            </Fragment>
          ))}
        </h1>
        <p>{text}</p>
      </div>
    </section>
  );
}

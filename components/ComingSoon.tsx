import TLink from "./TLink";

const ITEMS = [
  {
    title: "Aluminium & Copper Wires and Cables",
    text: "Wires and cables in both aluminium and copper, for a wider range of electrical work.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
        <path d="M6 30c8-14 14 6 22-6s10-6 14-4" stroke="#c4713a" />
        <path d="M6 22c8-14 14 6 22-6s10-6 14-4" stroke="#9aa5bf" />
        <circle cx="6" cy="30" r="3" fill="#c4713a" stroke="none" />
        <circle cx="6" cy="22" r="3" fill="#9aa5bf" stroke="none" />
      </svg>
    ),
  },
  {
    title: "Electronic Components",
    text: "Components to go alongside the wire you already trust from Shilpan.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
        <rect x="14" y="14" width="20" height="20" rx="3" stroke="#c4713a" />
        <path d="M19 8v6M24 8v6M29 8v6M19 34v6M24 34v6M29 34v6M8 19h6M8 24h6M8 29h6M34 19h6M34 24h6M34 29h6" stroke="#9aa5bf" />
      </svg>
    ),
  },
  {
    title: "Switches",
    text: "Electrical switches, made with the same focus on quality as our winding wire.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
        <rect x="11" y="6" width="26" height="36" rx="6" stroke="#9aa5bf" />
        <rect x="18" y="13" width="12" height="22" rx="4" stroke="#c4713a" />
        <path d="M24 17v7" stroke="#c4713a" />
      </svg>
    ),
  },
];

export default function ComingSoon() {
  return (
    <section className="soon" id="coming-soon" aria-labelledby="soon-title">
      <div className="container">
        <div className="center rv">
          <span className="eyebrow">Coming Soon</span>
          <h2 id="soon-title">Expanding the <span className="grad">Shilpan range</span></h2>
          <p>New product lines are on the way. Interested already? Let us know and we&apos;ll keep you posted.</p>
        </div>
        <div className="soon-grid">
          {ITEMS.map((it, i) => (
            <article className="soon-card rv" key={it.title} style={{ transitionDelay: `${i * 0.1}s` }}>
              <span className="soon-badge"><i aria-hidden="true" />Coming soon</span>
              <div className="ic">{it.icon}</div>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </article>
          ))}
        </div>
        <div className="soon-cta rv">
          <TLink href="/contact" className="btn btn-gold mag"><span>Tell me when it launches</span></TLink>
        </div>
      </div>
    </section>
  );
}

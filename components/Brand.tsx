export default function Brand() {
  return (
    <>
<section id="brand">
  <div className="container">
    <div className="sec-head">
      <div className="rv"><span className="eyebrow">Our Identity</span><h2>The <span className="grad">Shilpan</span> mark</h2></div>
      <p className="rv">The double-strand S, the serif wordmark and the navy-and-gold palette that appear on our cards, coils and packaging. Tap a colour to copy it.</p>
    </div>
    <div className="brand-grid">
      <div className="b-hero rv z" id="bhero">
        <svg className="lg" viewBox="0 0 320 300" role="img" aria-label="Shilpan Wire &amp; Cable logo">
          <path className="draw" d="M200 28H130a30 30 0 0 0 0 60h60a30 30 0 0 1 0 60H112" fill="none" stroke="#f2c75c" strokeWidth="3" strokeLinecap="round" />
          <rect className="fillS" width="320" height="200" fill="url(#gd)" mask="url(#sMask)" />
          <g className="txt">
            <text x="160" y="222" textAnchor="middle" fontFamily="Libre Baskerville, Georgia, serif" fontWeight="700" fontSize="54" fill="#fff">SHILPAN</text>
            <g stroke="#fff" strokeWidth="4"><line x1="58" y1="238" x2="140" y2="238" /><line x1="58" y1="247" x2="140" y2="247" /><line x1="58" y1="256" x2="140" y2="256" /></g>
            <text x="148" y="258" fontFamily="Libre Baskerville, Georgia, serif" fontSize="24" fill="#f2c75c">Wire &amp; Cable</text>
            <text x="160" y="288" textAnchor="middle" fontFamily="Plus Jakarta Sans, Arial, sans-serif" fontWeight="800" fontSize="14.5" letterSpacing="1" fill="#fff">POWERING A BETTER TOMORROW</text>
          </g>
        </svg>
      </div>
      <div className="b-side">
        <div className="b-card rv r">
          <h4>Brand colours</h4><p>Navy for trust, gold for the copper inside.</p>
          <div className="swatches">
            <button className="sw" data-hex="#0E1A3A" style={{background:'#0e1a3a',color:'#fff'}}>Shilpan Navy<small>#0E1A3A</small></button>
            <button className="sw" data-hex="#D9A93B" style={{background:'#d9a93b',color:'#0e1a3a'}}>Shilpan Gold<small>#D9A93B</small></button>
            <button className="sw" data-hex="#1F4A3A" style={{background:'#1f4a3a',color:'#fff'}}>Pack Green<small>#1F4A3A</small></button>
          </div>
        </div>
        <div className="b-card rv r" style={{transitionDelay:'.12s'}}>
          <h4>On light backgrounds</h4><p>The full lock-up, as printed on the visiting card.</p>
          <div className="light-logo"><img src="/logo.svg" alt="Shilpan Wire &amp; Cable logo – Powering a Better Tomorrow" width="190" height="178" loading="lazy" decoding="async" /></div>
        </div>
      </div>
    </div>
    <div className="pack rv">
      <div>
        <span className="eyebrow" style={{color:'var(--gold-2)'}}>Traceable Packing</span>
        <h3 style={{marginTop:'12px'}}>Every coil carries its own record</h3>
        <p>Each Shilpan pack is labelled with its size, batch number, weight and length, so you know exactly what you are winding with, and every reorder matches the last.</p>
      </div>
      <div className="ltable">
        <div>SIZE <span>As per order</span></div>
        <div>BATCH NO <span>Printed per coil</span></div>
        <div>WEIGHT <span>Net kg</span></div>
        <div>LENGTH <span>Metres</span></div>
      </div>
    </div>
  </div>
</section>
    </>
  );
}

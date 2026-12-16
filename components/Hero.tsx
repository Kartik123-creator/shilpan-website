import TLink from "./TLink";

export default function Hero() {
  return (
    <>
<section className="hero" id="home" style={{padding:'0'}} aria-label="Shilpan Wire &amp; Cable highlights">
  {/* slide 1: brand */}
  <div className="slide active">
    <div className="s-top"><svg className="wires" viewBox="0 0 1440 420" preserveAspectRatio="none"><g fill="none" stroke="#d9a93b" strokeWidth="1.5" opacity=".5"><path id="w1" d="M0 300 C300 200 500 380 800 250 S 1200 120 1440 200" /><path d="M0 340 C300 240 500 420 800 290 S 1200 160 1440 240" opacity=".5" /></g><circle r="4" fill="#f2c75c"><animateMotion dur="5s" repeatCount="indefinite"><mpath href="#w1" /></animateMotion></circle><circle r="3" fill="#fff"><animateMotion dur="5s" begin="2.5s" repeatCount="indefinite"><mpath href="#w1" /></animateMotion></circle></svg></div>
    <div className="s-bot"></div><div className="s-panel"></div>
    <div className="s-tag">Powering a Better Tomorrow</div>
    <div className="s-art"><div className="par" data-depth="18"><div className="float">
      <svg className="big-logo" viewBox="0 0 400 400" role="img" aria-label="Shilpan S logo">
        <ellipse cx="200" cy="370" rx="120" ry="14" fill="rgba(0,0,0,.25)" />
        <circle cx="200" cy="190" r="170" fill="rgba(217,169,59,.08)" stroke="rgba(217,169,59,.25)" strokeDasharray="4 10" className="spin" style={{animationDuration:'40s'}} />
        <circle cx="200" cy="190" r="130" fill="rgba(14,26,58,.6)" stroke="rgba(255,255,255,.08)" />
        <g transform="translate(200 190) scale(1.15) translate(-156 -88)">
          <path className="draw" d="M200 28H130a30 30 0 0 0 0 60h60a30 30 0 0 1 0 60H112" fill="none" stroke="#f2c75c" strokeWidth="3" strokeLinecap="round" />
          <rect className="fillS" width="320" height="200" fill="url(#gd)" mask="url(#sMask)" />
        </g>
      </svg>
    </div></div></div>
    <div className="s-content">
      <h1 className="ht"><span className="w"><span style={{transitionDelay:'0.35s'}}>Copper</span></span> <span className="w"><span style={{transitionDelay:'0.44s'}}>Winding</span></span> <span className="w"><span style={{transitionDelay:'0.53s'}}>Wire</span></span> <span className="w"><span style={{transitionDelay:'0.62s'}}>Manufacturer</span></span> <span className="w"><span style={{transitionDelay:'0.71s'}}>in</span></span> <span className="w"><span style={{transitionDelay:'0.80s'}}>Gujarat</span></span></h1>
      <p>Shilpan Wire &amp; Cable makes insulated copper winding wires in Dahegam, Gandhinagar. Pure copper, powering a better tomorrow.</p>
      <TLink href="/about" className="btn btn-line"><span>Discover Shilpan</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6" /></svg></TLink>
    </div>
  </div>
  {/* slide 2: product */}
  <div className="slide">
    <div className="s-top"></div><div className="s-bot"></div><div className="s-panel"></div>
    <div className="s-tag">Pure Copper</div>
    <div className="s-art"><div className="par" data-depth="18"><div className="float"><svg viewBox="0 0 400 400"><use href="#spool" /></svg></div></div></div>
    <div className="s-content">
      <h2 className="ht"><span className="w"><span style={{transitionDelay:'0.35s'}}>Pure</span></span> <span className="w"><span style={{transitionDelay:'0.44s'}}>Copper.</span></span> <span className="w"><span style={{transitionDelay:'0.53s'}}>Superior</span></span> <span className="w"><span style={{transitionDelay:'0.62s'}}>Performance.</span></span></h2>
      <p>Winding wires engineered for the motors and pumps that simply have to keep running.</p>
      <TLink href="/services" className="btn btn-line"><span>Explore Products</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6" /></svg></TLink>
    </div>
  </div>
  {/* slide 3: heat */}
  <div className="slide">
    <div className="s-top"></div><div className="s-bot"></div><div className="s-panel"></div>
    <div className="s-tag">Built for the Heat</div>
    <div className="s-art"><div className="par" data-depth="18"><div className="float">
      <svg viewBox="0 0 400 400">
        <ellipse cx="200" cy="360" rx="140" ry="16" fill="rgba(0,0,0,.22)" />
        <path d="M40 260 C120 180 160 320 240 220 S 340 160 380 200" fill="none" stroke="url(#cu2)" strokeWidth="20" strokeLinecap="round" />
        <path d="M40 260 C120 180 160 320 240 220 S 340 160 380 200" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" strokeDasharray="40 400"><animate attributeName="stroke-dashoffset" from="440" to="0" dur="2.4s" repeatCount="indefinite" /></path>
        <path d="M30 170 C110 90 170 230 250 130 S 350 80 390 110" fill="none" stroke="url(#cu2)" strokeWidth="14" strokeLinecap="round" opacity=".75" />
        <circle cx="200" cy="120" r="72" fill="rgba(217,169,59,.15)" />
        <text x="200" y="132" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontWeight="800" fontSize="46" fill="#f2c75c">125°C</text>
        <text x="200" y="158" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontWeight="700" fontSize="11" letterSpacing="2" fill="#fff">HEAT RESISTANCE</text>
      </svg>
    </div></div></div>
    <div className="s-content">
      <h2 className="ht"><span className="w"><span style={{transitionDelay:'0.35s'}}>Heat-Resistant</span></span> <span className="w"><span style={{transitionDelay:'0.44s'}}>Up</span></span> <span className="w"><span style={{transitionDelay:'0.53s'}}>to</span></span> <span className="w"><span style={{transitionDelay:'0.62s'}}>125°C</span></span></h2>
      <p>High-resistance polyester insulation, built to withstand high and low voltage fluctuation.</p>
      <TLink href="/services" className="btn btn-line"><span>See Features</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6" /></svg></TLink>
    </div>
  </div>
  <div className="h-nav">
    <button className="arrow" id="prev" aria-label="Previous slide"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6" /></svg></button>
    <div className="dots" id="dots"></div>
    <span className="counter"><b id="cur">01</b> / 03</span>
    <button className="arrow" id="next" aria-label="Next slide"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 6l6 6-6 6" /></svg></button>
  </div>
</section>
    </>
  );
}

import TLink from "./TLink";

export default function Products() {
  return (
    <>
<section className="alt" id="products">
  <div className="container">
    <div className="sec-head">
      <div className="rv"><span className="eyebrow">Our Products</span><h2>Everything inside a <span className="grad">reliable winding</span></h2></div>
      <p className="rv">Insulated copper winding wires for the machines that power farms, factories and homes, packed and labelled with size, batch number, weight and length on every coil.</p>
    </div>
    <div className="prod-grid">
      <TLink href="/contact" className="card rv">
        <div className="bg" style={{background:'radial-gradient(circle at 70% 30%,#e8955a,#8a4520 55%,#3a1d0d)'}}></div>
        <svg className="art" viewBox="0 0 400 400"><use href="#spool" /></svg>
        <span className="glare"></span><span className="num">01</span>
        <h3>Insulated Copper Winding Wire</h3>
        <p>Pure copper conductor with high-resistance polyester insulation, our core product for motor and pump winding.</p>
        <span className="more">Enquire now →</span>
      </TLink>
      <TLink href="/contact" className="card rv" style={{transitionDelay:'.12s'}}>
        <div className="bg" style={{background:'radial-gradient(circle at 30% 30%,#3a5fb0,#16264f 60%,#09122a)'}}></div>
        <svg className="art" style={{width:'46%'}} viewBox="0 0 200 220"><rect x="60" y="10" width="80" height="170" rx="16" fill="#2a4280" /><rect x="72" y="30" width="56" height="110" rx="8" fill="url(#cu)" /><g stroke="rgba(255,220,180,.6)" strokeWidth="2"><line x1="72" y1="50" x2="128" y2="50" /><line x1="72" y1="70" x2="128" y2="70" /><line x1="72" y1="90" x2="128" y2="90" /><line x1="72" y1="110" x2="128" y2="110" /></g><rect x="84" y="150" width="32" height="40" rx="6" fill="url(#gd)" /><path d="M100 190v25" stroke="#d9a93b" strokeWidth="4" /></svg>
        <span className="glare"></span><span className="num">02</span>
        <h3>Submersible Pump Winding Wire</h3>
        <p>Built to withstand high and low voltage fluctuation, the conditions submersible pumps face every day in the field.</p>
        <span className="more">Enquire now →</span>
      </TLink>
      <TLink href="/contact" className="card rv" style={{transitionDelay:'.24s'}}>
        <div className="bg" style={{background:'radial-gradient(circle at 60% 30%,#3e7a60,#1f4a3a 60%,#0c2219)'}}></div>
        <svg className="art" style={{width:'66%'}} viewBox="0 0 300 200"><rect x="30" y="35" width="240" height="135" rx="14" fill="#2b5f4b" stroke="#d9a93b" strokeWidth="3" /><use href="#sMark" x="125" y="47" width="50" height="38" /><text x="150" y="114" textAnchor="middle" fontFamily="Tinos, Times New Roman, serif" fontWeight="700" fontSize="27" letterSpacing="1" fill="#f2c75c">SHILPAN</text><text x="150" y="131" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="600" fontSize="8.5" letterSpacing=".6" fill="#fff">PURE COPPER · SUPERIOR PERFORMANCE</text><rect x="85" y="143" width="130" height="12" rx="3" fill="#fff" opacity=".9" /></svg>
        <span className="glare"></span><span className="num">03</span>
        <h3>Custom Sizes &amp; Packing</h3>
        <p>Tell us the gauge, weight and length you need. Every coil ships in Shilpan packaging with full traceability.</p>
        <span className="more">Enquire now →</span>
      </TLink>
    </div>
  </div>
</section>
    </>
  );
}

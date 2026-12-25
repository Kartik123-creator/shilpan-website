import TLink from "./TLink";

export default function About() {
  return (
    <>
<section id="about">
  <div className="container about-grid">
    <div className="about-copy rv l">
      <span className="eyebrow">About Shilpan</span>
      <h2 className="h2" style={{marginBottom:'22px'}}>Copper you can trust, <span className="grad">wound for performance</span></h2>
      <div className="story">
        <span className="since">Since 2025</span>
        <p>Founded in 2025 by <b>Darshan Zalavadiya</b>, <b>Shilpan Wire &amp; Cable</b> makes copper winding wire for motor and pump makers from its factory in Dahegam, Gandhinagar. Under Darshan&apos;s leadership, every coil is built on pure winding-grade copper and consistent quality, Powering a Better Tomorrow™.</p>
      </div>
      <p>Shilpan Wire &amp; Cable makes insulated copper winding wires at Vibrant Eureka Industrial Park (Zak), Dahegam, Gandhinagar. Every coil is made from special winding-grade copper and finished with high-resistance polyester insulation.</p>
      <p>As a copper winding wire manufacturer in Gujarat, we supply motor rewinders, pump makers and electrical workshops with insulated winding wire built to Shilpan standards.</p>
      <p>A motor or pump is only as reliable as the wire inside it. That is why we build for heat, flexibility and long service life, so your equipment keeps running and your customers keep trusting you.</p>
      <ul className="checks">
        <li>Pure copper conductor</li>
        <li>Up to 125°C heat resistance</li>
        <li>Enhanced flexibility</li>
        <li>Latest production technology</li>
      </ul>
      <div className="founder">
        <span className="f-av" aria-hidden="true">DZ</span>
        <span><b>Darshan Zalavadiya</b><small>CEO &amp; Founder, Shilpan Wire &amp; Cable</small></span>
      </div>
      <TLink href="/contact" className="btn btn-navy mag"><span>Talk to Our Team</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6" /></svg></TLink>
    </div>
    <div className="a-vis rv r">
      <div className="tilt" id="tilt"><svg viewBox="0 0 400 400" role="img" aria-label="Spool of Shilpan insulated copper winding wire"><use href="#spool" /></svg></div>
      <div className="badge b1"><div className="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" /></svg></div><div><b>125°C</b><small>Heat resistance</small></div></div>
      <div className="badge b2"><div className="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" /></svg></div><div><b>100%</b><small>Pure copper</small></div></div>
    </div>
  </div>
</section>
    </>
  );
}

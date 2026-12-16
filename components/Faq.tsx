import { FAQS } from "@/lib/site";

export default function Faq() {
  return (
    <>
<section id="faq">
  <div className="container faq-wrap">
    <div className="rv l">
      <span className="eyebrow">FAQ</span>
      <h2 className="h2" style={{marginBottom:'18px'}}>Questions about <span className="grad">our winding wire</span></h2>
      <p className="lead">Can't find what you need? Call us on <a href="tel:+919925195506" style={{color:'var(--copper)',fontWeight:'600'}}>+91 99251 95506</a>.</p>
    </div>
    <div className="faqs rv r">
      {FAQS.map((f, i) => (
        <details key={f.q} open={i === 0}>
          <summary>{f.q}</summary>
          <div className="ans"><p>{f.a}</p></div>
        </details>
      ))}
    </div>
  </div>
</section>
    </>
  );
}

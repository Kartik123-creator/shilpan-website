export default function Contact() {
  return (
    <>
<section className="contact" id="contact">
  <div className="container contact-grid">
    <div className="rv l">
      <span className="eyebrow">Contact Us</span>
      <h2 className="h2" style={{marginBottom:'30px'}}>Let's power <span className="grad">your next build</span></h2>
      <div className="info">
        <a href="tel:+919925195506"><span className="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg></span><span><small>For any inquiries or further information, please contact us at this number.</small><b>+91 99251 95506</b></span></a>
        <a href="mailto:shilpanwiresandcables@gmail.com"><span className="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 6l-10 7L2 6" /></svg></span><span><small>Email</small><b className="mail">shilpanwiresandcables@<wbr />gmail.com</b></span></a>
        <div className="i"><span className="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg></span><span><small>Factory</small><b>Plot No. 30, Vibrant Eureka Industrial Park (Zak), Zak Kadadra Rd., Dahegam, Gandhinagar – 382330, Gujarat</b></span></div>
      </div>
      <div className="map">
        <iframe width="100%" height="100%" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Map: Shilpan Wire & Cable, Zak, Dahegam, Gandhinagar" src="https://maps.google.com/maps?q=Zak%2C%20Gujarat%20382330&z=14&output=embed"></iframe>
        <a className="map-btn" href="https://www.google.com/maps/dir/?api=1&destination=23.0988802,72.7473981" target="_blank" rel="noopener">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M3 11l18-8-8 18-2-8z" /></svg>
          Get directions
        </a>
      </div>
    </div>
    <form className="rv r" id="form">
      <h3>Request a Quote</h3>
      <p>Tell us what you need. This opens WhatsApp with your details filled in.</p>
      <div className="row">
        <div className="field"><input id="n" name="name" required placeholder=" " autoComplete="name" /><label htmlFor="n">Your name</label></div>
        <div className="field"><input id="p" name="phone" required placeholder=" " inputMode="tel" autoComplete="tel" /><label htmlFor="p">Phone number</label></div>
      </div>
      <div className="row">
        <div className="field"><input id="c" name="company" placeholder=" " /><label htmlFor="c">Company / City</label></div>
        <div className="field"><input id="s" name="size" placeholder=" " /><label htmlFor="s">Wire size (SWG / mm)</label></div>
      </div>
      <div className="field"><textarea id="m" name="msg" placeholder=" "></textarea><label htmlFor="m">Quantity &amp; requirements</label></div>
      <button className="btn btn-gold" type="submit"><span>Send on WhatsApp</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
    </form>
  </div>
</section>
    </>
  );
}

import TLink from "./TLink";
import { NAV } from "@/lib/site";

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="foot">
          <div>
            <TLink href="/" className="logo" style={{ marginBottom: 18 }} aria-label="Shilpan Wire & Cable – home">
              <svg className="mark" aria-hidden="true"><use href="#sMark" /></svg>
              <span><b className="wm">SHILPAN</b><span className="sub">WIRES &amp; CABLES</span></span>
            </TLink>
            <p style={{ maxWidth: 340 }}>Insulated copper winding wires from Gandhinagar, Gujarat. Pure copper, superior performance, Powering a Better Tomorrow™.</p>
            <p className="f-founder">Founded by <b>Darshan Zalavadiya</b>, CEO &amp; Founder</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>{NAV.map((n) => <li key={n.href}><TLink href={n.href}>{n.label}</TLink></li>)}</ul>
          </div>
          <div>
            <h4>Reach Us</h4>
            <ul>
              <li><a href="tel:+919925195506">+91 99251 95506</a></li>
              <li><a href="mailto:shilpanwiresandcables@gmail.com" style={{ overflowWrap: "anywhere" }}>shilpanwiresandcables@<wbr />gmail.com</a></li>
            </ul>
            <address style={{ fontStyle: "normal", marginTop: 10 }}>Plot No. 30, Vibrant Eureka Industrial Park (Zak), Zak Kadadra Rd., Dahegam, Gandhinagar – 382330, Gujarat, India</address>
          </div>
        </div>
        <div className="giant" aria-hidden="true">SHILPAN</div>
        <div className="copy"><span>© {new Date().getFullYear()} Shilpan Wire &amp; Cable. All rights reserved.</span><span>Powering a Better Tomorrow™</span></div>
      </div>
    </footer>
  );
}

export default function Overlays() {
  return (
    <>
<div id="loader" aria-hidden="true">
  <div>
    <svg className="lm" viewBox="82 10 156 156"><path className="draw" d="M200 28H130a30 30 0 0 0 0 60h60a30 30 0 0 1 0 60H112" fill="none" stroke="#d9a93b" strokeWidth="26" strokeLinecap="round" /></svg>
    <div className="wm">SHILPAN</div><small>WIRE &amp; CABLE</small>
  </div>
</div>
<div id="progress"></div>
<div id="glow"></div>
<div className="toast" id="toast" role="status" aria-live="polite"></div>
<div id="curtain" aria-hidden="true">
  <div className="c-gold"></div>
  <div className="c-navy">
    <svg aria-hidden="true"><use href="#sMark" /></svg>
    <span>SHILPAN</span>
  </div>
</div>
    </>
  );
}

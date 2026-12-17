export default function Overlays() {
  return (
    <>
<div id="loader" aria-hidden="true">
  <div>
    <svg className="lm" aria-hidden="true"><use href="#sMark" /></svg>
    <div className="wm">SHILPAN</div><small>WIRES &amp; CABLES</small>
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

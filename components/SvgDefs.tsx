export default function SvgDefs() {
  return (
    <>
{/* SVG defs: the Shilpan "S" mark (double-strand, from the visiting card) */}
<svg width="0" height="0" style={{position:'absolute'}} aria-hidden="true">
  <defs>
    <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3cf6e" /><stop offset=".55" stopColor="#d9a93b" /><stop offset="1" stopColor="#b8861f" /></linearGradient>
    <linearGradient id="cu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6b27a" /><stop offset=".45" stopColor="#c4713a" /><stop offset="1" stopColor="#8a4520" /></linearGradient>
    <linearGradient id="cu2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd2a6" /><stop offset=".5" stopColor="#d9874b" /><stop offset="1" stopColor="#9b4f24" /></linearGradient>
    <mask id="sMask" maskUnits="userSpaceOnUse" x="0" y="0" width="320" height="200">
      <path d="M200 28H130a30 30 0 0 0 0 60h60a30 30 0 0 1 0 60H112" fill="none" stroke="#fff" strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M200 28H130a30 30 0 0 0 0 60h60a30 30 0 0 1 0 60H112" fill="none" stroke="#000" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </mask>
    <symbol id="sMark" viewBox="82 10 156 156"><rect width="320" height="200" fill="url(#gd)" mask="url(#sMask)" /></symbol>
    <symbol id="spool" viewBox="0 0 400 400">
      <ellipse cx="200" cy="362" rx="150" ry="18" fill="rgba(0,0,0,.25)" />
      <rect x="70" y="70" width="260" height="260" rx="130" fill="#1b2b57" />
      <g className="spin">
        <circle cx="200" cy="200" r="122" fill="url(#cu)" />
        <g fill="none" stroke="rgba(255,220,180,.55)" strokeWidth="2"><circle cx="200" cy="200" r="114" /><circle cx="200" cy="200" r="104" /><circle cx="200" cy="200" r="94" /><circle cx="200" cy="200" r="84" /><circle cx="200" cy="200" r="74" /><circle cx="200" cy="200" r="64" /></g>
        <g fill="none" stroke="rgba(110,50,15,.45)" strokeWidth="1.5"><circle cx="200" cy="200" r="109" /><circle cx="200" cy="200" r="99" /><circle cx="200" cy="200" r="89" /><circle cx="200" cy="200" r="79" /><circle cx="200" cy="200" r="69" /></g>
        <path d="M120 120 A114 114 0 0 1 280 110" stroke="rgba(255,255,255,.5)" strokeWidth="6" fill="none" strokeLinecap="round" />
        <circle cx="200" cy="200" r="56" fill="#0e1a3a" />
        <use href="#sMark" x="164" y="164" width="72" height="72" />
      </g>
    </symbol>
  </defs>
</svg>
    </>
  );
}

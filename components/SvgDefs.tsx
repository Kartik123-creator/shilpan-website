export default function SvgDefs() {
  return (
    <>
{/* SVG defs: the Shilpan "S" mark (double-strand, from the visiting card) */}
<svg width="0" height="0" style={{position:'absolute'}} aria-hidden="true">
  <defs>
    <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3cf6e" /><stop offset=".55" stopColor="#d9a93b" /><stop offset="1" stopColor="#b8861f" /></linearGradient>
    <linearGradient id="cu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6b27a" /><stop offset=".45" stopColor="#c4713a" /><stop offset="1" stopColor="#8a4520" /></linearGradient>
    <linearGradient id="cu2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd2a6" /><stop offset=".5" stopColor="#d9874b" /><stop offset="1" stopColor="#9b4f24" /></linearGradient>
    {/* Shilpan S mark, vector rebuild of the client logo */}
    <linearGradient id="sg" gradientUnits="userSpaceOnUse" x1="8" y1="6" x2="224" y2="170"><stop offset="0" stopColor="#ecc87f" /><stop offset=".55" stopColor="#d4a55a" /><stop offset="1" stopColor="#b8873a" /></linearGradient>
    <symbol id="sMark" viewBox="8 6 216 164"><g fill="url(#sg)"><path d="M222 9L95 9C54 9 31 37 31 66C31 98 54 120 95 120L150 120C161 120 169 123 175 127C171 106 162 98 150 98L95 98C72 98 59 86 59 66C59 47 72 34 98 34L210 34Z" /><path d="M66 68C67 56 80 48 102 48L160 48C190 48 209 68 209 99C209 135 185 166 150 166L174 131C179 129 184 120 184 108C184 95 176 86 160 86L90 86C76 86 67 79 66 68Z" /><path d="M36 131L178 131L178 138L30 138Z" /><path d="M24 144L170 144L170 152L18 152Z" /><path d="M17 157L160 157L160 166L11 166Z" /></g></symbol>
    <symbol id="spool" viewBox="0 0 400 400">
      <ellipse cx="200" cy="362" rx="150" ry="18" fill="rgba(0,0,0,.25)" />
      <rect x="70" y="70" width="260" height="260" rx="130" fill="#1b2b57" />
      <g className="spin">
        <circle cx="200" cy="200" r="122" fill="url(#cu)" />
        <g fill="none" stroke="rgba(255,220,180,.55)" strokeWidth="2"><circle cx="200" cy="200" r="114" /><circle cx="200" cy="200" r="104" /><circle cx="200" cy="200" r="94" /><circle cx="200" cy="200" r="84" /><circle cx="200" cy="200" r="74" /><circle cx="200" cy="200" r="64" /></g>
        <g fill="none" stroke="rgba(110,50,15,.45)" strokeWidth="1.5"><circle cx="200" cy="200" r="109" /><circle cx="200" cy="200" r="99" /><circle cx="200" cy="200" r="89" /><circle cx="200" cy="200" r="79" /><circle cx="200" cy="200" r="69" /></g>
        <path d="M120 120 A114 114 0 0 1 280 110" stroke="rgba(255,255,255,.5)" strokeWidth="6" fill="none" strokeLinecap="round" />
        <circle cx="200" cy="200" r="56" fill="#0e1a3a" />
        <use href="#sMark" x="162" y="176" width="76" height="58" />
      </g>
    </symbol>
  </defs>
</svg>
    </>
  );
}

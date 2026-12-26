import './caravan.css';

// Each leg has a separate shoulder/hip and lower joint. Near and far legs have different landing phases.
function limb(front, far) {
    const x = front ? 61 : 30;
    const joint = front ? -2 : 9;
    const heel = front ? -3 : -9;
    const coat = far ? '#583d37' : '#945b3d';
    return `<g transform="translate(${x} 49)">
        <g class="stride ${front ? 'fore' : 'hind'} ${far ? 'far' : 'near'}">
            <path fill="${coat}" d="M-6 -2 Q-5 8 ${joint - 2} 16 L${joint + 2} 16 Q6 6 7 -2Z"/>
            <g transform="translate(${joint} 15)">
                <g class="hock">
                    <path d="M0 0 L${heel} 9 L${heel + 2} 22" fill="none" stroke="${coat}" stroke-width="3.7" stroke-linejoin="round" stroke-linecap="round"/>
                    <path transform="translate(${heel + 2} 21)" d="M-2 -1L2 -1L6 3H-3Z" fill="#372f31"/>
                </g>
            </g>
        </g>
    </g>`;
}
function deer(n) {
    return `<g class="caribou" style="--lag:${-0.17 * n}s">
      <g class="deer-body">
        ${limb(false, true)}${limb(true, true)}
        <path fill="#f5ebd7" d="M24 42Q19 34 11 35Q13 44 23 46"/>
        <path fill="#a76541" d="M18 47Q19 34 39 37Q61 41 69 27L76 30Q71 53 61 56Q51 60 32 55Q16 58 18 47"/>
        <path fill="#dfb68a" d="M24 39Q38 33 57 40Q37 38 24 42"/>
        <path fill="#ebd9bb" d="M75 29Q74 51 60 55Q50 59 39 56Q64 55 68 31"/>
        ${limb(false, false)}${limb(true, false)}
        <g class="deer-head">
          <path d="M72 26Q58 21 56 5M60 16L51 10M60 17L64 6M76 24Q69 13 74 2M72 12L68 6M72 17L81 8" fill="none" stroke="#d0a475" stroke-width="2.4" stroke-linecap="round"/>
          <path fill="#965a3a" d="M68 31L60 21L71 23Q80 16 86 26L95 30Q96 37 83 36L74 34Z"/>
          <path d="M81 33L94 31Q94 39 81 35" fill="#f4e3cb"/>
          <circle cx="82" cy="26" r="1.8" fill="#211f23"/>
          <circle cx="94" cy="31" r="2.9" fill="${n === 3 ? '#ec5944' : '#352b2d'}"/>
        </g>
        <path d="M62 34L73 40" stroke="#992f37" stroke-width="4"/>
        <circle cx="71" cy="42" r="2.7" fill="#ffd374"/>
      </g></g>`;
}
export function grazingDeer() {
    return `<svg class="pasture" viewBox="0 0 102 94" aria-hidden="true">${deer(0)}</svg>`;
}
export function sleigh() {
    return `<svg class="wx-sled caravan" viewBox="0 0 535 132" aria-hidden="true">
      <path class="reins" d="M95 57Q160 83 223 62Q284 74 350 58Q408 71 477 54" stroke="#efc676" stroke-width="2.2" fill="none"/>
      <g class="runners">
        <path d="M32 88L44 106M98 86L91 106M15 107H121Q143 105 141 90" stroke="#efc676" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M15 78Q-2 53 22 40L18 30L40 33L33 40Q61 44 62 78" fill="#87263c"/>
        <g class="driver">
          <path d="M39 74Q47 27 77 36L94 77Z" fill="#c1363c"/>
          <circle cx="72" cy="31" r="14" fill="#f5bc88"/>
          <path d="M61 30Q74 39 87 32Q90 51 78 57Q58 50 61 30" fill="#fff6e6"/>
          <path d="M48 24Q66 -9 85 23L57 24Z" fill="#bd2539"/>
          <path d="M57 24H85" stroke="#fff7ef" stroke-width="7" stroke-linecap="round"/>
          <circle cx="46" cy="25" r="5" fill="#fff"/>
          <circle cx="79" cy="29" r="1.9" fill="#382823"/>
          <path d="M60 49Q70 72 95 57" stroke="#a72235" stroke-width="12" fill="none" stroke-linecap="round"/>
          <circle cx="95" cy="57" r="6" fill="#24453b"/>
        </g>
        <path d="M6 54Q56 78 111 68Q132 38 142 60L123 67Q118 98 48 94Q19 93 6 54" fill="#af2535"/>
        <path d="M6 54Q56 78 111 68Q132 38 142 60M32 85Q76 99 114 81" stroke="#f0be67" stroke-width="3" fill="none"/>
      </g>
      ${[1, 2, 3].map((n) => `<g transform="translate(${152 + 127 * (n - 1)} ${24 - 4 * n})">${deer(n)}</g>`).join('')}
    </svg>`;
}

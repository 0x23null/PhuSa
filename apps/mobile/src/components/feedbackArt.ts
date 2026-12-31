// Small original vector objects, rendered directly by SVG on the web and SvgXml in Expo.
const svg = (body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="108" height="74" viewBox="0 0 108 74" fill="none">${body}</svg>`;
const plate = (x: number, y: number, r: number) => `<g transform="translate(${x} ${y})">
 <rect x="0" y="-${r}" width="11" height="${2 * r}" fill="url(#copper)"/>
 <ellipse rx="${r * 0.48}" ry="${r}" fill="url(#copper)"/>
 <ellipse cx="11" rx="${r * 0.49}" ry="${r}" fill="url(#face)" stroke="#F4B477" stroke-width=".8"/>
 <ellipse cx="11" rx="${r * 0.36}" ry="${r * 0.79}" stroke="#FCD2A0" stroke-opacity=".6"/>
 </g>`;
const shadow = '<ellipse cx="55" cy="67" rx="37" ry="3.4" fill="#25140E" opacity=".17"/>';
export const feedbackArt = {
  equipment: svg(`<defs>
  <linearGradient id="copper" x1="0" y1="0%" x2="0" y2="100%">
    <stop stop-color="#FFE3B9"/><stop offset=".25" stop-color="#F8B574"/><stop offset=".64" stop-color="#CF6431"/><stop offset="1" stop-color="#813718"/>
  </linearGradient>
  <linearGradient id="face" x1="0" y1="0" x2="0" y2="100%"><stop stop-color="#ED9961"/><stop offset="1" stop-color="#A6411E"/></linearGradient>
  <linearGradient id="bar" x1="0" y1="0%" x2="0" y2="100%"><stop stop-color="#F9CE9F"/><stop offset=".33" stop-color="#FFEFDB"/><stop offset="1" stop-color="#AC7955"/></linearGradient>
 </defs>${shadow}<g transform="rotate( -24 54 37 )">
 ${plate(17, 37, 14)}${plate(26, 37, 21)}
 <rect x="36" y="31" width="41" height="12" rx="5" fill="url(#bar)"/>
 <path d="M46 34v7m4-7v7m4-7v7m4-7v7" stroke="#A27C60" opacity=".5"/>
 ${plate(65, 37, 21)}${plate(76, 37, 14)}
 <rect x="85" y="32" width="10" height="10" rx="4" fill="url(#bar)"/><ellipse cx="94" cy="37" rx="2.6" ry="4.7" fill="#A7714B"/>
 </g>`),
  general: svg(`<defs>
  <linearGradient id="paper" x1="0" y1="0%" x2="0" y2="100%"><stop stop-color="#FFFBEE"/><stop offset="1" stop-color="#F1C699"/></linearGradient>
  <linearGradient id="clay" x1="0" y1="0%" x2="0" y2="100%"><stop stop-color="#FFC280"/><stop offset="1" stop-color="#DA6736"/></linearGradient>
 </defs>${shadow}<g transform="rotate(10 69 40)">
 <path d="M59 22H78A19 19 0 0 1 87 58L88 67L73 60H59A19 19 0 0 1 59 22" fill="#BB5629"/>
 <path d="M59 19H78A19 19 0 0 1 87 55L88 64L73 57H59A19 19 0 0 1 59 19" fill="url(#clay)"/>
 </g><g transform="rotate(-10 46 33)">
 <path d="M39 15H57A22 22 0 0 1 57 59H41L25 66L26 54A22 22 0 0 1 39 15" fill="#C99369"/>
 <path d="M39 11H57A22 22 0 0 1 57 55H41L25 62L26 50A22 22 0 0 1 39 11" fill="url(#paper)" stroke="#FFF5D9"/>
 <g fill="#743E2A"><circle cx="34" cy="33" r="3.8"/><circle cx="47" cy="33" r="3.8"/><circle cx="60" cy="33" r="3.8"/></g></g>`),
};
export const cameraIcon =
  '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#894826" stroke-width="1.8"><path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/></svg>';

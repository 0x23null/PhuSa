import React from 'react';
import { View } from 'react-native';
import { parse, SvgAst } from 'react-native-svg';

// Same landscape artwork as public/images/alluvium.svg in the web app.
const sky = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1440 900" preserveAspectRatio="none">
  <defs>
    <linearGradient id="sky" x2="0" y2="1">
      <stop stop-color="#f8efe1"/><stop offset=".45" stop-color="#f9e4cb"/><stop offset=".78" stop-color="#ffdab4"/>
    </linearGradient>
    <linearGradient id="mist" x2="0" y2="1">
      <stop stop-color="#e9b88b"/><stop offset=".85" stop-color="#f9dec4"/>
    </linearGradient>
    <linearGradient id="light" x2=".1" y2="1">
      <stop stop-color="#fffae7"/><stop offset="1" stop-color="#ffefce" stop-opacity=".35"/>
    </linearGradient>
    <linearGradient id="clay" x2=".15" y2=".9">
      <stop stop-color="#da9666"/><stop offset="1" stop-color="#f7cfac"/>
    </linearGradient>
    <linearGradient id="soil" x2=".15" y2=".95">
      <stop stop-color="#b7603e"/><stop offset="1" stop-color="#e89e71"/>
    </linearGradient>
    <linearGradient id="bank" x2=".48" y2="1">
      <stop stop-color="#843f2a"/><stop offset="1" stop-color="#c26e49"/>
    </linearGradient>
    <path id="bird" d="M0 1Q6 -1 11 4Q15 -2 25 -1Q15 1 11 7Q6 3 0 1" fill="#8f573c"/>
    <path id="fold" d="M-40 617C119 635 199 779 475 705S872 682 1064 700S1300 588 1490 563"/>
    <g id="lines" fill="none" stroke="#ffe8bf" stroke-width="1">
      <use xlink:href="#fold"/><use xlink:href="#fold" x="2" y="7"/><use xlink:href="#fold" x="4" y="14"/>
      <use xlink:href="#fold" x="6" y="21"/><use xlink:href="#fold" x="8" y="28"/><use xlink:href="#fold" x="10" y="35"/>
    </g>
  </defs>
  <rect width="1440" height="900" fill="url(#sky)"/>
  <circle cx="1140" cy="370" r="99" fill="url(#light)"/>
  <g fill="none" stroke="#fff9e5" stroke-opacity=".68">
    <circle cx="1140" cy="370" r="122"/><circle cx="1140" cy="370" r="133"/>
  </g>
  <g opacity=".8">
    <use xlink:href="#bird" transform="translate(226 338) rotate(-7)"/>
    <use xlink:href="#bird" transform="translate(271 311) rotate(11) scale(.78)"/>
    <use xlink:href="#bird" transform="translate(304 347) rotate(-10) scale(.52)"/>
    <use xlink:href="#bird" transform="translate(1233 271) rotate(-15) scale(.68)"/>
    <use xlink:href="#bird" transform="translate(1260 281) rotate(-6) scale(.48)"/>
  </g>
  <path fill="url(#mist)" opacity=".58" d="M0 349C68 348 139 446 230 436S424 374 532 434S785 486 894 425S1049 445 1119 444S1322 345 1440 338V900H0Z"/>
  <path fill="url(#mist)" d="M0 406C65 396 149 508 252 498S408 453 516 480S683 529 818 518C980 505 1027 406 1175 424S1332 480 1440 418V900H0Z"/>
  <path fill="url(#clay)" opacity=".68" d="M0 474C142 492 178 573 372 553S634 528 752 569C931 631 979 477 1150 484S1293 413 1440 391V900H0Z"/>
  <path fill="url(#light)" d="M0 607C262 580 396 643 617 583S923 571 1107 563S1294 533 1440 555V900H0Z"/>
  <path fill="url(#clay)" d="M0 459C107 493 141 557 335 574S525 576 637 600C436 589 250 644 485 696L0 816Z"/>
  <path fill="url(#clay)" d="M1440 456C1320 484 1245 573 1067 594C990 603 970 628 1090 630C1233 632 1311 655 1144 676L1440 739Z"/>
  <path fill="url(#soil)" opacity=".85" d="M0 566C114 561 250 684 483 662S773 648 942 684C1121 722 1221 559 1440 556V900H0Z"/>
  <g opacity=".55"><use xlink:href="#lines"/><use xlink:href="#lines" x="12" y="42"/><use xlink:href="#lines" x="24" y="84"/></g>
  <path fill="url(#soil)" d="M0 761C211 751 257 641 482 696S702 808 940 724S1187 781 1440 675V900H0Z"/>
  <path fill="url(#bank)" d="M0 669C168 682 288 870 625 786S1048 834 1204 790S1349 684 1440 665V900H0Z"/>
  <g opacity=".34"><use xlink:href="#lines" y="171"/><use xlink:href="#lines" x="12" y="213"/><use xlink:href="#lines" x="24" y="255"/></g>
</svg>
`;
// The landscape is immutable across auth/register/reset routes. Parse once
// at module load rather than while the fluid animation is covering navigation.
const skyAst = parse(sky);
export const Alluvium = React.memo(function Alluvium() {
  return (
    <View
      pointerEvents="none"
      style={{ position: 'absolute', top: 0, bottom: 0, left: '-21%', width: '142%' }}
    >
      <SvgAst ast={skyAst} override={{ width: "100%", height: "100%" }} />
    </View>
  );
});

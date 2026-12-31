import { launchBatch } from '../../apps/mobile/src/components/launchBatch.ts';
import { loadScreenGroup } from '../screens/registry.js';
import landscape from '../brand/alluvium.svg';
import paper from '../brand/paper.svg';
import avatar from '../../apps/mobile/assets/images/member_avatar_hai.webp';
import hero from '../../apps/mobile/assets/images/abcgym_strength_workout.webp';
import companion from '../../apps/mobile/assets/images/login-companion.webp';
import memberQr from '../../apps/mobile/assets/qr/member-demo.png';
import paymentQr from '../../apps/mobile/assets/qr/payment-demo.png';

// Keep these small decoded images reachable throughout the demo. Use the
// same URLs as the consuming screens so a new release gets its own assets.
const images = new Map();
async function decode(src) {
  const img = new Image();
  img.src = src;
  await img.decode();
  images.set(src, img);
}

const frame = () => new Promise(resolve => requestAnimationFrame(resolve));

export function prepareLaunch(navigation, viewport, desktop) {
  const sources = [hero, avatar, companion, memberQr, paymentQr, landscape];
  if (desktop) sources.push(paper);
  const fonts = [
    ...[400, 500, 600, 700].map(w => w + ' 16px Inter'),
    ...[600, 700, 800].map(w => w + ' 16px "Plus Jakarta Sans"'),
    '400 24px "Material Symbols Outlined"',
  ];
  return launchBatch([
    () => loadScreenGroup('member'),
    ...(desktop ? [() => loadScreenGroup('admin')] : []),
    ...sources.map(src => () => decode(src)),
    ...fonts.map(font => () => document.fonts.load(font, 'Phù Sa Đặng Nguyễn Ắ ơ ư 0123 arrow_forward')),
    async () => {
      await navigation;
      await frame();
      const visible = [...viewport.querySelectorAll('img')].filter(img =>
        img.getClientRects().length && img.loading !== 'lazy');
      await Promise.all([document.fonts.ready, ...visible.map(img => img.decode())]);
      await frame();
    },
  ]);
}

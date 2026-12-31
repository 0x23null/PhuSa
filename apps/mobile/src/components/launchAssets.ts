import { Image, type ImageRef } from 'expo-image';
import { loadData, Skia, type SkFont, type SkImage } from '@shopify/react-native-skia';
import { Dimensions } from 'react-native';
import { runOnUIAsync } from 'react-native-worklets';
import { advance, liquidShape, still, tabMotion } from './liquidMotion';
import { fluidRibbonTransform } from './skia/fluidRevealGeometry';
import { sedimentWaveTransform } from './skia/sedimentMotion';
import { launchBatch } from './launchBatch';

// These are local, versioned Expo assets. Keep only the images used by the
// member experience, not a second copy of every file from the OTA package.
const memberQr = require('../../assets/qr/member-demo.png');
const pictures: number[] = [
  require('../../assets/images/login-companion.webp'),
  require('../../assets/images/abcgym_strength_workout.webp'),
  require('../../assets/images/member_avatar_hai.webp'),
  memberQr,
  require('../../assets/qr/payment-demo.png'),
];
const images = new Map<number, ImageRef>();
export function preparedImage(asset: number) {
  return images.get(asset) ?? asset;
}

// Skia uses a separate decoder and typeface store from Expo Image and Font.
export const drawingAssets: { qr: SkImage | null; highlight: SkFont | null } = {
  qr: null,
  highlight: null,
};

// Exercise the actual shared worklets on the UI runtime before the first
// gesture, without starting any visible animation or leaving a frame loop.
function warmMotion() {
  const { width, height } = Dimensions.get('window');
  return runOnUIAsync(() => {
    'worklet';
    const shape = liquidShape(advance(still(0), 1, 16), Math.max(200, width - 100), 48);
    const origin = { x: 20, y: height - 80, width: width - 40, height: 56 };
    const wave = fluidRibbonTransform(width, height, origin, .25, 0);
    const sediment = sedimentWaveTransform(height, 34, 16, .25);
    if (![wave.translateY, sediment[1].translateY, tabMotion(shape, 1, 1).offset].every(Number.isFinite)) {
      throw new Error('Invalid animation geometry');
    }
  });
}

export const launchAssets = launchBatch([
  warmMotion,
  ...pictures.map(asset => async () => {
    const ref = await Image.loadAsync(asset);
    if (!ref?.width || !ref.height) throw new Error('Missing local image');
    images.set(asset, ref);
  }),
  async () => {
    const qr = await loadData(memberQr, data => Skia.Image.MakeImageFromEncoded(data));
    if (!qr) throw new Error('Missing QR image');
    drawingAssets.qr = qr;
  },
  async () => {
    const typeface = await loadData(
      require('@expo-google-fonts/inter/500Medium/Inter_500Medium.ttf'),
      data => Skia.Typeface.MakeFreeTypeFaceFromData(data)
    );
    if (!typeface) throw new Error('Missing assistant typeface');
    drawingAssets.highlight = Skia.Font(typeface, 13.5);
  },
]);

import React, { memo, useCallback, useEffect, useRef } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { useAppState } from '@/state/AppStateContext';
import { colors } from '@/theme/tokens';
import { PhusaLogo } from '../PhusaLogo';

export function AppSplashOverlay({ nativeReady = true }: { nativeReady?: boolean }) {
  const { hydrated, splashVisible, dismissSplash } = useAppState();
  return splashVisible ? <OpeningMark ready={hydrated && nativeReady} dismiss={dismissSplash} /> : null;
}

// Keep this geometry aligned with the installed APK's expo-splash-screen
// imageWidth (180dp), and the transparent logo bounds in splash-icon.png
// (416 × 224 of 512 × 512, centered). Android's native mask can vary by OS.
const NATIVE_IMAGE_WIDTH = 180;
const MARK_FRACTION = 416 / 512;
const RASTER_SCALE = 3;
const FRAME_WIDTH = NATIVE_IMAGE_WIDTH * RASTER_SCALE;
const MARK_WIDTH = FRAME_WIDTH * MARK_FRACTION;
const MARK_HEIGHT = MARK_WIDTH * 136 / 256;
const SPLASH_ASSET = require('../../../assets/splash-icon.png');

// Vector keeps the logo crisp during the zoom, while the original bundled
// PNG matches the OS artwork during the initial stationary beat.
const SplashLogo = memo(function SplashLogo() {
  return <PhusaLogo stacked width={MARK_WIDTH} color={colors.warmIvory} />;
});

function OpeningMark({ ready, dismiss }: { ready: boolean; dismiss: () => void }) {
  const reduced = useReducedMotion();
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);
  const dismissed = useRef(false);
  const skipping = useRef(false);
  const dismissOnce = useCallback(() => {
    if (!mounted.current || dismissed.current) return;
    dismissed.current = true;
    dismiss();
  }, [dismiss]);
  const opacity = useSharedValue(1);
  const scale = useSharedValue(1);
  const handoff = useSharedValue(0);
  const bitmapReady = useSharedValue(false);

  useEffect(() => {
    if (!ready) return;
    if (reduced) {
      dismissOnce();
      return;
    }
    // An effect replay must never restart a skip animation.
    if (skipping.current || dismissed.current) return;
    scale.value = 1;
    opacity.value = 1;
    handoff.value = 0;
    handoff.value = withDelay(100, withTiming(1, { duration: 150, easing: Easing.inOut(Easing.sin) }));
    // Keep the 910ms brand timing consistent with src/animations/splashReveal.js.
    scale.value = withDelay(300, withSequence(
      withTiming(0.84, { duration: 170, easing: Easing.inOut(Easing.sin) }),
      withTiming(18, { duration: 440, easing: Easing.poly(4) })
    ));
    opacity.value = withDelay(650, withTiming(0, {
      duration: 260, easing: Easing.inOut(Easing.sin),
    }, finished => {
      if (finished) scheduleOnRN(dismissOnce);
    }));
    return () => {
      cancelAnimation(scale);
      cancelAnimation(opacity);
      cancelAnimation(handoff);
    };
  }, [ready, reduced, dismissOnce, scale, opacity, handoff]);

  const rootStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));
  const logoStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value / RASTER_SCALE }] }));
  // Never show a blank frame while local image decoding is pending. If the
  // PNG arrives late, the already-aligned vector remains in place.
  const bitmapStyle = useAnimatedStyle(() => ({ opacity: bitmapReady.value ? 1 - handoff.value : 0 }));
  const vectorStyle = useAnimatedStyle(() => ({ opacity: bitmapReady.value ? handoff.value : 1 }));

  function skip() {
    if (!ready || skipping.current || dismissed.current) return;
    skipping.current = true;
    cancelAnimation(scale);
    cancelAnimation(opacity);
    cancelAnimation(handoff);
    opacity.value = withTiming(0, { duration: 120 }, finished => {
      if (finished) scheduleOnRN(dismissOnce);
    });
  }

  return (
    <Animated.View style={[styles.overlay, rootStyle]}>
      <StatusBar style="light" />
      <Pressable style={styles.press} disabled={!ready} onPress={skip} accessibilityRole="button" accessibilityLabel="Bỏ qua màn mở Phù Sa">
        <Animated.View style={[styles.logoFrame, logoStyle]}>
          <Animated.Image
            source={SPLASH_ASSET}
            resizeMode="contain"
            fadeDuration={0}
            onLoad={() => { bitmapReady.value = true; }}
            accessible={false}
            style={[styles.bitmap, bitmapStyle]}
          />
          <Animated.View renderToHardwareTextureAndroid shouldRasterizeIOS style={[styles.vector, vectorStyle]}>
            <SplashLogo />
          </Animated.View>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    zIndex: 95,
    backgroundColor: colors.deepEarth,
  },
  logoFrame: { width: FRAME_WIDTH, height: FRAME_WIDTH },
  bitmap: { position: 'absolute', width: FRAME_WIDTH, height: FRAME_WIDTH, top: 0, left: 0 },
  vector: {
    position: 'absolute',
    left: (FRAME_WIDTH - MARK_WIDTH) / 2,
    top: (FRAME_WIDTH - MARK_HEIGHT) / 2,
    width: MARK_WIDTH,
    height: MARK_HEIGHT,
  },
  press: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});

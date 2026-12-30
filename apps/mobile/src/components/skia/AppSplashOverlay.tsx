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

export function AppSplashOverlay() {
  const { hydrated, splashVisible, dismissSplash } = useAppState();
  return splashVisible ? <OpeningMark ready={hydrated} dismiss={dismissSplash} /> : null;
}

// Static vector mark rasterized once at 4x; the wrapper alone is animated.
const SplashLogo = memo(function SplashLogo() {
  return <PhusaLogo stacked width={424} color={colors.warmIvory} />;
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
    // Keep in sync with src/animations/splashReveal.js.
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
    };
  }, [ready, reduced, dismissOnce, scale, opacity]);

  const rootStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));
  const logoStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value / 4 }] }));

  function skip() {
    if (!ready || skipping.current || dismissed.current) return;
    skipping.current = true;
    cancelAnimation(scale);
    cancelAnimation(opacity);
    opacity.value = withTiming(0, { duration: 120 }, finished => {
      if (finished) scheduleOnRN(dismissOnce);
    });
  }

  return (
    <Animated.View style={[styles.overlay, rootStyle]}>
      <StatusBar style="light" />
      <Pressable style={styles.press} disabled={!ready} onPress={skip} accessibilityRole="button" accessibilityLabel="Bỏ qua màn mở Phù Sa">
        <Animated.View renderToHardwareTextureAndroid shouldRasterizeIOS style={logoStyle}>
          <SplashLogo />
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
  press: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});

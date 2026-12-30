import React, { useEffect } from 'react';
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

function OpeningMark({ ready, dismiss }: { ready: boolean; dismiss: () => void }) {
  const reduced = useReducedMotion();
  const opacity = useSharedValue(1);
  const scale = useSharedValue(1);

  useEffect(() => {
    if (!ready) return;
    if (reduced) {
      dismiss();
      return;
    }
    // Keep in sync with src/animations/splashReveal.js.
    scale.value = withDelay(300, withSequence(
      withTiming(0.84, { duration: 170, easing: Easing.inOut(Easing.sin) }),
      withTiming(18, { duration: 440, easing: Easing.poly(4) })
    ));
    opacity.value = withDelay(650, withTiming(0, {
      duration: 260, easing: Easing.inOut(Easing.sin),
    }, finished => {
      if (finished) scheduleOnRN(dismiss);
    }));
    return () => {
      cancelAnimation(scale);
      cancelAnimation(opacity);
    };
  }, [ready, reduced, dismiss, scale, opacity]);

  const rootStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));
  const logoStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value / 4 }] }));

  function skip() {
    cancelAnimation(scale);
    opacity.value = withTiming(0, { duration: 120 }, finished => {
      if (finished) scheduleOnRN(dismiss);
    });
  }

  return (
    <Animated.View style={[styles.overlay, rootStyle]}>
      <StatusBar style="light" />
      <Pressable style={styles.press} disabled={!ready} onPress={skip} accessibilityLabel="Đang mở Phù Sa">
        <Animated.View style={logoStyle}>
          <PhusaLogo stacked width={424} color={colors.warmIvory} />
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

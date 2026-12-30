import { Canvas, Circle, RadialGradient, vec } from '@shopify/react-native-skia';
import React, { useEffect } from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useDerivedValue,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useAppState } from '@/state/AppStateContext';

/**
 * Skia Natural Clay radial ripple expanding from the Ask! button
 * before opening Trợ lý Phù Sa (ported from playAskRipple in transitions.js).
 */
export function AskRippleOverlay() {
  const { width, height } = useWindowDimensions();
  const reduced = useReducedMotion();
  const { askRipple, clearAskRipple } = useAppState();

  const progress = useSharedValue(0);
  const fade = useSharedValue(1);

  useEffect(() => {
    if (!askRipple) return;
    if (reduced) {
      askRipple.onMidpoint?.();
      clearAskRipple();
      return;
    }

    progress.value = 0;
    fade.value = 1;
    progress.value = withTiming(1, { duration: 360, easing: Easing.inOut(Easing.cubic) });

    const mid = setTimeout(() => {
      askRipple.onMidpoint?.();
    }, 210);
    const startFade = setTimeout(() => {
      fade.value = withTiming(0, { duration: 220, easing: Easing.out(Easing.quad) });
    }, 300);
    const done = setTimeout(() => {
      clearAskRipple();
    }, 540);

    return () => {
      clearTimeout(mid);
      clearTimeout(startFade);
      clearTimeout(done);
    };
  }, [askRipple, reduced, progress, fade, clearAskRipple]);

  const cx = askRipple?.cx ?? width - 44;
  const cy = askRipple?.cy ?? height - 52;
  const maxR = Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy)) * 1.12;
  const radiusVal = useDerivedValue(() => 14 + progress.value * maxR);

  const wrapStyle = useAnimatedStyle(() => ({
    opacity: fade.value,
  }));

  if (!askRipple) return null;

  return (
    <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.wrap, wrapStyle]}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Circle cx={cx} cy={cy} r={radiusVal}>
          <RadialGradient
            c={vec(cx, cy)}
            r={Math.max(120, maxR)}
            colors={['#D49A73', '#C68A62', '#986446']}
          />
        </Circle>
      </Canvas>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    zIndex: 85,
  },
});

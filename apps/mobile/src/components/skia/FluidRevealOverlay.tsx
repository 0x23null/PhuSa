import { Canvas, Path, Skia } from '@shopify/react-native-skia';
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

const STRATA = ['#41291c', '#cb5c2d', '#f6995d', '#ffddaf'];

function clamp01(v: number) {
  'worklet';
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number) {
  'worklet';
  return 1 - Math.pow(1 - clamp01(t), 3);
}

function range(t: number, a: number, b: number) {
  'worklet';
  return clamp01((t - a) / (b - a));
}

function mix(a: number, b: number, p: number) {
  'worklet';
  return a + (b - a) * p;
}

function buildRibbonPath(
  w: number,
  h: number,
  left: number,
  y0: number,
  btnH: number,
  t: number,
  layerIndex: number
) {
  'worklet';
  const path = Skia.PathBuilder.Make();
  const open = easeOutCubic(range(t, 0.045, 0.21));
  const x = mix(left, -4, open);
  const r = (btnH / 2) * (1 - open);
  const lower = easeOutCubic(range(t, 0.33, 1.03));
  const base = mix(y0 + btnH, h + 6, open) - lower * (h * 1.18 + 6);
  const tail = Math.sin(lower * Math.PI) * h * 0.11;

  const p = easeOutCubic(range(t, 0.09 + layerIndex * 0.054, 0.79 + layerIndex * 0.054));
  const y = mix(y0, -h * 0.18, p);
  const swell = Math.sin(p * Math.PI) * (0.14 * h) * open;
  const phase = p * 5 + layerIndex * 1.24;
  const a = y + swell * Math.sin(phase);
  const b = y - swell * Math.cos(phase);

  path.moveTo(x, y + r);
  path.quadTo(x, y, x + r, y);
  path.cubicTo(w * 0.28, a, w * 0.31, b, w * 0.5, y);
  path.cubicTo(w * 0.69, y, w * 0.8, y, w - x - r, y);
  path.quadTo(w - x, y, w - x, y + r);
  path.lineTo(w - x, base - r);
  path.quadTo(w - x, base, w - x - r, base);
  path.cubicTo(w * 0.63, base - tail, w * 0.29, base + tail, x + r, base);
  path.quadTo(x, base, x, base - r);
  path.close();
  return path.detach();
}

/**
 * Skia Fluid Reveal ported from src/animations/fluidReveal.js.
 * Expands the onboarding CTA button into a 4-strata alluvial wave ribbon.
 */
export function FluidRevealOverlay() {
  const { width, height } = useWindowDimensions();
  const reduced = useReducedMotion();
  const { fluidReveal, clearFluidReveal } = useAppState();
  const clock = useSharedValue(0);
  const opacity = useSharedValue(1);

  useEffect(() => {
    if (!fluidReveal) return;
    if (reduced) {
      fluidReveal.onComplete?.();
      clearFluidReveal();
      return;
    }

    clock.value = 0;
    opacity.value = 1;
    clock.value = withTiming(1.03, { duration: 1020, easing: Easing.linear });

    const mid = setTimeout(() => {
      fluidReveal.onComplete?.();
    }, 520);
    const done = setTimeout(() => {
      opacity.value = withTiming(0, { duration: 180 });
      setTimeout(clearFluidReveal, 190);
    }, 1000);

    return () => {
      clearTimeout(mid);
      clearTimeout(done);
    };
  }, [fluidReveal, reduced, clock, opacity, clearFluidReveal]);

  const left = fluidReveal?.x ?? width / 2 - 70;
  const y0 = fluidReveal?.y ?? height - 96;
  const btnH = fluidReveal?.height ?? 52;

  const p0 = useDerivedValue(() => buildRibbonPath(width, height, left, y0, btnH, clock.value, 0));
  const p1 = useDerivedValue(() => buildRibbonPath(width, height, left, y0, btnH, clock.value, 1));
  const p2 = useDerivedValue(() => buildRibbonPath(width, height, left, y0, btnH, clock.value, 2));
  const p3 = useDerivedValue(() => buildRibbonPath(width, height, left, y0, btnH, clock.value, 3));

  const o1 = useDerivedValue(() => range(clock.value, 0.19, 0.26));
  const o2 = useDerivedValue(() => range(clock.value, 0.23, 0.30));
  const o3 = useDerivedValue(() => range(clock.value, 0.27, 0.34));

  const wrapStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  if (!fluidReveal) return null;

  return (
    <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.wrap, wrapStyle]}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Path path={p0} color={STRATA[0]} />
        <Path path={p1} color={STRATA[1]} opacity={o1} />
        <Path path={p2} color={STRATA[2]} opacity={o2} />
        <Path path={p3} color={STRATA[3]} opacity={o3} />
      </Canvas>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    zIndex: 88,
  },
});

import { Canvas, Path, Skia, type SkPath } from '@shopify/react-native-skia';
import React, { useEffect, useMemo, useRef } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import {
  cancelAnimation,
  Easing,
  useDerivedValue,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { type FluidOrigin, useRevealState } from '@/state/AppStateContext';
import { FLUID_COVER, FLUID_STEPS, fluidRibbon } from './fluidRevealGeometry';

const STRATA = ['#41291c', '#cb5c2d', '#f6995d', '#ffddaf'];
const COVER_DURATION = 420;
// Allow the native stack's auth fade to finish while the ribbon fully occludes it.
const ROUTE_HOLD = 340;
const RELEASE_DURATION = 440;

function range(t: number, a: number, b: number) {
  'worklet';
  return Math.max(0, Math.min(1, (t - a) / (b - a)));
}

function useRibbonPath(clock: SharedValue<number>, paths: SkPath[]) {
  return useDerivedValue(() => {
    const sample = Math.max(0, Math.min(FLUID_STEPS, clock.value * FLUID_STEPS));
    const lo = Math.floor(sample);
    const hi = Math.min(FLUID_STEPS, lo + 1);
    // At keyframes (including the fully covered hold) reuse the cached object.
    if (sample === lo || lo === hi) return paths[lo];
    // One native SkPath interpolation replaces ten builder calls in every layer/frame.
    return paths[hi].interpolate(paths[lo], sample - lo) ?? paths[Math.round(sample)];
  });
}

/** Render and allocate paths only for an active onboarding reveal. */
export function FluidRevealOverlay() {
  const { fluidReveal, clearFluidReveal } = useRevealState();
  const reduced = useReducedMotion();

  // A replacement origin unmounts the previous transaction and cancels its callbacks.
  const generation = useRef({ origin: fluidReveal, key: 0 });
  if (generation.current.origin !== fluidReveal) {
    generation.current = { origin: fluidReveal, key: generation.current.key + 1 };
  }
  if (!fluidReveal) return null;
  return <ActiveReveal key={generation.current.key} origin={fluidReveal} clear={clearFluidReveal} reduced={reduced}/>;
}

function ActiveReveal({ origin, clear, reduced }: {
  origin: FluidOrigin;
  clear: () => void;
  reduced: boolean;
}) {
  const { width, height } = useWindowDimensions();
  const clock = useSharedValue(0);
  const initial = useRef({ width, height });
  const redirected = useRef(false);

  // Build a fixed set of compatible paths once, and rebuild only on a viewport resize.
  // Reproject geometry from the original window so orientation changes remain covered.
  const frames = useMemo(() => {
    if (reduced) return null;
    const sx = width / Math.max(1, initial.current.width);
    const sy = height / Math.max(1, initial.current.height);
    const scaled = {
      x: origin.x * sx, y: origin.y * sy,
      width: origin.width * sx, height: origin.height * sy,
    };
    return STRATA.map((_, layer) =>
      Array.from({ length: FLUID_STEPS + 1 }, (_, frame) => {
        const geometry = fluidRibbon(width, height, scaled, frame / FLUID_STEPS, layer);
        return Skia.Path.MakeFromSVGString(geometry.path)!;
      })
    );
  }, [width, height, origin, reduced]);

  useEffect(() => {
    let active = true;
    const navigate = () => {
      if (!redirected.current) {
        redirected.current = true;
        origin.onComplete?.();
      }
    };
    const done = () => {
      if (active) clear();
    };
    const covered = () => {
      if (!active) return;
      navigate();
      // The UI clock is parked on an actually opaque keyframe during navigation.
      // No JS midpoint timer can reveal the previous or unmounted route.
      clock.value = withDelay(ROUTE_HOLD, withTiming(1, {
        duration: RELEASE_DURATION, easing: Easing.linear,
      }, finished => {
        if (finished) scheduleOnRN(done);
      }));
    };
    if (reduced) {
      navigate();
      clear();
    } else {
      clock.value = 0;
      clock.value = withTiming(FLUID_COVER, {
        duration: COVER_DURATION, easing: Easing.linear,
      }, finished => {
        if (finished) scheduleOnRN(covered);
      });
    }
    return () => {
      active = false;
      cancelAnimation(clock);
    };
  }, [origin, reduced, clock, clear]);

  if (!frames) return null;
  return <View style={[StyleSheet.absoluteFill, styles.wrap]} pointerEvents="auto">
    <RibbonCanvas clock={clock} frames={frames}/>
  </View>;
}

function RibbonCanvas({ clock, frames }: {clock: SharedValue<number>; frames: SkPath[][]}) {
  const p0 = useRibbonPath(clock, frames[0]);
  const p1 = useRibbonPath(clock, frames[1]);
  const p2 = useRibbonPath(clock, frames[2]);
  const p3 = useRibbonPath(clock, frames[3]);
  const o1 = useDerivedValue(() => range(clock.value, .15, .22));
  const o2 = useDerivedValue(() => range(clock.value, .19, .26));
  const o3 = useDerivedValue(() => range(clock.value, .23, .30));

  return <Canvas style={StyleSheet.absoluteFill} pointerEvents="none">
    <Path path={p0} color={STRATA[0]}/>
    <Path path={p1} color={STRATA[1]} opacity={o1}/>
    <Path path={p2} color={STRATA[2]} opacity={o2}/>
    <Path path={p3} color={STRATA[3]} opacity={o3}/>
  </Canvas>;
}

const styles = StyleSheet.create({
  wrap: { zIndex: 88 },
});

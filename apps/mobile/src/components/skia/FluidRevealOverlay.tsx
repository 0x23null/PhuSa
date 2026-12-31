import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { usePathname } from 'expo-router';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { type FluidOrigin, useRevealState } from '@/state/AppStateContext';
import { FLUID_COVER, fluidRibbonTransform, fluidSilhouette } from './fluidRevealGeometry';

const STRATA = ['#41291c', '#cb5c2d', '#f6995d', '#ffddaf'];
const COVER_DURATION = 470;
const TRAVEL_DURATION = COVER_DURATION / FLUID_COVER;
const RELEASE_DURATION = TRAVEL_DURATION - COVER_DURATION;
const ROUTE_FRAME_SETTLE = 32; // roughly two 60 Hz frames after native layout
const ROUTE_TIMEOUT = 2500;

export function FluidRevealOverlay() {
  const { fluidReveal, fluidDestinationReady, clearFluidReveal } = useRevealState();
  const reduced = useReducedMotion();
  const generation = useRef({ origin: fluidReveal, key: 0 });
  if (generation.current.origin !== fluidReveal) {
    generation.current = { origin: fluidReveal, key: generation.current.key + 1 };
  }
  if (!fluidReveal) return null;
  return <ActiveReveal key={generation.current.key} origin={fluidReveal} destinationReady={fluidDestinationReady} clear={clearFluidReveal} reduced={reduced}/>;
}

function ActiveReveal({ origin, destinationReady, clear, reduced }: {
  origin: FluidOrigin;
  destinationReady: boolean;
  clear: () => void;
  reduced: boolean;
}) {
  const { width, height } = useWindowDimensions();
  const pathname = usePathname();
  const fromPath = useRef(pathname);
  const clock = useSharedValue(0);
  const travel = useSharedValue(0);
  const initial = useRef({ width, height });
  const redirected = useRef(false);
  const alive = useRef(false);
  const releaseStarted = useRef(false);
  const [covered, setCovered] = useState(false);

  // Reproject measured CTA bounds if the viewport rotates before the reveal completes.
  const scaled = useMemo(() => {
    const sx = width / Math.max(1, initial.current.width);
    const sy = height / Math.max(1, initial.current.height);
    return { x: origin.x * sx, y: origin.y * sy, width: origin.width * sx, height: origin.height * sy };
  }, [width, height, origin]);

  useEffect(() => {
    let active = true;
    alive.current = true;
    const navigate = () => {
      if (redirected.current || !active) return;
      redirected.current = true;
      origin.onComplete?.();
    };
    const onCovered = () => {
      if (!active) return;
      navigate();
      setCovered(true);
    };
    if (reduced) {
      navigate();
      clear();
    } else {
      // One uninterrupted UI animation carries the three visible waves
      // past the route change. No layout event restarts their trailing edges.
      travel.value = 0;
      travel.value = withTiming(1, { duration: TRAVEL_DURATION, easing: Easing.linear });
      clock.value = 0;
      clock.value = withTiming(FLUID_COVER, {
        duration: COVER_DURATION, easing: Easing.linear,
      }, finished => {
        if (finished) scheduleOnRN(onCovered);
      });
    }
    return () => {
      active = false;
      alive.current = false;
      cancelAnimation(clock);
      cancelAnimation(travel);
    };
  }, [origin, reduced, clock, travel, clear]);

  const clearIfAlive = useCallback(() => {
    if (alive.current) clear();
  }, [clear]);

  const release = useCallback(() => {
    if (!alive.current || releaseStarted.current) return;
    releaseStarted.current = true;
    // Auth has laid out its static content; allow a short compositing settle,
    // then release the opaque back layer. No second native stack fade.
    clock.value = withDelay(ROUTE_FRAME_SETTLE, withTiming(1, {
      duration: RELEASE_DURATION, easing: Easing.linear,
    }, finished => {
      if (finished) scheduleOnRN(clearIfAlive);
    }));
  }, [clock, clearIfAlive]);

  useEffect(() => {
    if (!covered || reduced) return;
    // One bounded timeout for the whole covered transaction. Route changes
    // must not restart this deadline or strand an opaque overlay.
    const timeout = setTimeout(release, ROUTE_TIMEOUT);
    return () => clearTimeout(timeout);
  }, [covered, reduced, release]);

  useEffect(() => {
    if (!covered || reduced || pathname === fromPath.current) return;
    if (pathname === '/auth' && !destinationReady) return;
    // If the user/system redirected elsewhere, recover that route directly.
    release();
  }, [covered, reduced, pathname, destinationReady, release]);

  if (reduced) return null;
  return <View pointerEvents="auto" style={[StyleSheet.absoluteFill, styles.wrap]}>
    {STRATA.map((color, layer) => (
      <Ribbon
        key={color}
        color={color}
        layer={layer}
        width={width}
        height={height}
        origin={scaled}
        clock={layer === 0 ? clock : travel}
        cover={layer === 1 ? clock : undefined}
      />
    ))}
  </View>;
}

const Ribbon = React.memo(function Ribbon({ color, layer, width, height, origin, clock, cover }: {
  color: string; layer: number; width: number; height: number;
  origin: Pick<FluidOrigin, 'x' | 'y' | 'width' | 'height'>;
  clock: SharedValue<number>;
  cover?: SharedValue<number>;
}) {
  const silhouette = useMemo(() => fluidSilhouette(width, height, layer), [width, height, layer]);
  const motion = useAnimatedStyle(() => {
    const t = fluidRibbonTransform(width, height, origin, clock.value, layer, cover?.value);
    return {
      transform: [{ translateX: t.translateX }, { translateY: t.translateY }, { scaleX: t.scaleX }, { scaleY: t.scaleY }],
      opacity: t.opacity,
    };
  });
  const { wave, width: spriteWidth, height: spriteHeight, topPath, bottomPath, left, top } = silhouette;

  // Unlike a Skia Canvas mounted over the outgoing native stack, these are normal
  // RN views. Only their render-node transforms change. Each SVG has one static
  // Bézier path and occupies just a narrow strip, not a full-screen drawing surface.
  return <Animated.View pointerEvents="none" style={[styles.ribbon, { left, top, width: spriteWidth, height: spriteHeight }, motion]}>
    <View style={[styles.body, { top: wave - 1, bottom: wave - 1, backgroundColor: color }]}/>
    <Svg width={spriteWidth} height={wave} style={styles.top} pointerEvents="none">
      <Path d={topPath} fill={color}/>
    </Svg>
    <Svg width={spriteWidth} height={wave} style={styles.bottom} pointerEvents="none">
      <Path d={bottomPath} fill={color}/>
    </Svg>
  </Animated.View>;
});

const styles = StyleSheet.create({
  wrap: { zIndex: 88, overflow: 'hidden' },
  ribbon: { position: 'absolute' },
  body: { position: 'absolute', left: 0, right: 0 },
  top: { position: 'absolute', left: 0, top: 0 },
  bottom: { position: 'absolute', left: 0, bottom: 0 },
});

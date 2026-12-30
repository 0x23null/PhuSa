import React, { memo, useEffect, useRef } from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';
import { scheduleOnRN } from 'react-native-worklets';
import { type RippleOrigin, useRevealState } from '@/state/AppStateContext';

const DISC_SIZE = 192;
const DISC_RADIUS = DISC_SIZE / 2;
// This gradient has no changing geometry. Rasterize a small disc and scale its
// native layer instead of rebuilding/redrawing a transparent full-screen Canvas.
const RippleDisc = memo(function RippleDisc() {
  return (
    <Svg width={DISC_SIZE} height={DISC_SIZE} viewBox="0 0 192 192">
      <Defs>
        <RadialGradient id="ask-disc" cx="50%" cy="50%" rx="50%" ry="50%">
          <Stop offset="0%" stopColor="#D49A73" />
          <Stop offset="68%" stopColor="#C68A62" />
          <Stop offset="100%" stopColor="#986446" />
        </RadialGradient>
      </Defs>
      <Circle cx={96} cy={96} r={96} fill="url(#ask-disc)" />
    </Svg>
  );
});

export function AskRippleOverlay() {
  const { askRipple, clearAskRipple } = useRevealState();
  return askRipple ? <ActiveRipple request={askRipple} clear={clearAskRipple} /> : null;
}

function ActiveRipple({ request, clear }: { request: RippleOrigin; clear: () => void }) {
  const { width, height } = useWindowDimensions();
  const reduced = useReducedMotion();
  const routed = useRef<RippleOrigin | null>(null);
  const progress = useSharedValue(0);
  const fade = useSharedValue(1);
  const { cx, cy } = request;
  const maxR = Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy)) * 1.12;

  useEffect(() => {
    let active = true;
    let frame = 0;
    function openOnce() {
      if (!active || routed.current === request) return;
      routed.current = request;
      request.onMidpoint?.();
    }
    if (reduced) {
      openOnce();
      clear();
      return;
    }

    function done() {
      if (active) clear();
    }
    function covered() {
      if (!active) return;
      openOnce();
      // Keep the full screen covered through route dispatch and the next frame.
      // JS may be busy mounting the assistant; it must never race a timer-based fade.
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          if (!active) return;
          fade.value = withTiming(0, { duration: 220, easing: Easing.out(Easing.quad) }, finished => {
            if (finished) scheduleOnRN(done);
          });
        });
      });
    }
    progress.value = 0;
    fade.value = 1;
    progress.value = withTiming(1, { duration: 300, easing: Easing.inOut(Easing.cubic) }, finished => {
      if (finished) scheduleOnRN(covered);
    });
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      cancelAnimation(progress);
      cancelAnimation(fade);
    };
  }, [request, reduced, progress, fade, clear]);

  const discStyle = useAnimatedStyle(() => ({
    opacity: fade.value,
    transform: [{ scale: (14 + progress.value * maxR) / DISC_RADIUS }],
  }));

  if (reduced) return null;
  return (
    <Animated.View
      style={styles.wrap}
      pointerEvents="auto"
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
    >
      <Animated.View
        pointerEvents="none"
        renderToHardwareTextureAndroid
        shouldRasterizeIOS
        style={[styles.disc, { left: cx - DISC_RADIUS, top: cy - DISC_RADIUS }, discStyle]}
      >
        <RippleDisc />
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    ...StyleSheet.absoluteFill,
    zIndex: 85,
    overflow: 'hidden',
  },
  disc: {
    position: 'absolute',
    width: DISC_SIZE,
    height: DISC_SIZE,
  },
});

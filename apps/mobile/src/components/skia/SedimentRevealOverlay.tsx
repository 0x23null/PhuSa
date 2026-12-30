import { Canvas, Circle, Group, Path, Skia } from '@shopify/react-native-skia';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { type LayoutChangeEvent, StyleSheet, Text, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useDerivedValue,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { type SedimentRevealConfig, useRevealState } from '@/state/AppStateContext';
import { colors, fonts, radius, tabularNums } from '@/theme/tokens';
import { PressableScale } from '../MotionPrimitives';
import { sedimentTiming, sedimentWaveGeometry, sedimentWaveTransform } from './sedimentMotion';

// Allocate paths only when the viewport dimensions change, never on animation frames.
function staticWavePath(width: number, height: number, amplitude: number, frequency: number, phase: number, drift: number) {
  const geometry = sedimentWaveGeometry(width, height, amplitude, frequency, phase, drift);
  const path = Skia.PathBuilder.Make();
  const first = geometry.points[0];
  path.moveTo(first.x, first.y);
  for (const point of geometry.points.slice(1)) path.lineTo(point.x, point.y);
  path.lineTo(geometry.right, geometry.bottom);
  path.lineTo(geometry.left, geometry.bottom);
  path.close();
  return path.detach();
}

/**
 * Signature Skia Sediment Fluid Reveal ported from src/animations/sedimentReveal.js.
 * Drives three rising alluvial strata waves (#D49A73 -> #986446 -> #35251D),
 * fluid-filled checkmark disc, and stroke draw on the UI thread via Reanimated + Skia.
 */
export function SedimentRevealOverlay() {
  const { sedimentReveal, dismissSedimentReveal } = useRevealState();
  return sedimentReveal
    ? <ActiveReveal config={sedimentReveal} dismiss={dismissSedimentReveal} />
    : null;
}

function ActiveReveal({ config: sedimentReveal, dismiss: dismissSedimentReveal }: {
  config: SedimentRevealConfig;
  dismiss: (runCta?: boolean) => void;
}) {
  // Measure the actual root overlay (including Android edge-to-edge insets).
  const [viewport, setViewport] = useState<{ width: number; height: number } | null>(null);
  const width = viewport?.width ?? 0;
  const height = viewport?.height ?? 0;
  const laidOut = width > 0 && height > 0;
  const measure = useCallback((event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    if (width > 0 && height > 0) setViewport(prev => prev?.width === width && prev?.height === height ? prev : { width, height });
  }, []);
  const reduced = useReducedMotion();
  const closing = useRef(false);
  const generation = useRef(0);
  // Only the payment flow needs the shorter variant; QR check-in keeps the original signature reveal.
  const compact = sedimentReveal.motion === 'compact';

  const overlayOpacity = useSharedValue(1);
  const t = useSharedValue(reduced ? 1 : 0);
  const discP = useSharedValue(reduced ? 1 : 0);
  const checkEnd = useSharedValue(reduced ? 1 : 0);
  const contentP = useSharedValue(reduced ? 1 : 0);
  const [filled, setFilled] = useState(reduced);
  const [ready, setReady] = useState(reduced);
  const markFilled = useCallback((id: number) => {
    if (generation.current === id) setFilled(true);
  }, []);
  const markReady = useCallback((id: number) => {
    if (generation.current === id) setReady(true);
  }, []);
  const finishDismiss = useCallback((id: number) => {
    if (generation.current === id && closing.current) dismissSedimentReveal(true);
  }, [dismissSedimentReveal]);

  useEffect(() => {
    if (!laidOut && !reduced) return;
    const id = ++generation.current;
    closing.current = false;
    setFilled(reduced);
    setReady(reduced);

    overlayOpacity.value = 1;
    t.value = reduced ? 1 : 0;
    discP.value = reduced ? 1 : 0;
    checkEnd.value = reduced ? 1 : 0;
    contentP.value = reduced ? 1 : 0;

    if (!reduced) {
      const timing = sedimentTiming(compact);
      t.value = withTiming(1, { duration: timing.waves, easing: Easing.inOut(Easing.sin) }, done => {
        if (!done) return;
        // The last stratum now covers every pixel. Swap the canvas for a solid backdrop
        // in one React commit, and start the small disc/text animation on the UI thread.
        scheduleOnRN(markFilled, id);
        discP.value = withTiming(1, { duration: timing.disc, easing: Easing.inOut(Easing.sin) });
        checkEnd.value = withDelay(timing.checkDelay, withTiming(1, { duration: timing.check, easing: Easing.out(Easing.quad) }));
        contentP.value = withTiming(1, { duration: timing.content, easing: Easing.out(Easing.cubic) }, done => {
          if (done) scheduleOnRN(markReady, id);
        });
      });
    }

    return () => {
      generation.current++;
      [overlayOpacity, t, discP, checkEnd, contentP].forEach(value => cancelAnimation(value));
    };
  }, [sedimentReveal, compact, reduced, laidOut, overlayOpacity, t, discP, checkEnd, contentP, markFilled, markReady]);

  const wave1 = useMemo(() => laidOut && !filled ? staticWavePath(width, height, 34, 1.5, 0.4, 16) : null, [width, height, laidOut, filled]);
  const wave2 = useMemo(() => laidOut && !filled ? staticWavePath(width, height, 30, 1.85, 2.1, -18) : null, [width, height, laidOut, filled]);
  const wave3 = useMemo(() => laidOut && !filled ? staticWavePath(width, height, 26, 1.35, 3.8, 12) : null, [width, height, laidOut, filled]);
  const discWave = useMemo(() => staticWavePath(64, 64, 5.5, 1, 0, 4), []);

  const layer1 = useDerivedValue(() => sedimentWaveTransform(height, 34, 16, t.value / 0.72));
  const layer2 = useDerivedValue(() => sedimentWaveTransform(height, 30, -18, (t.value - 0.13) / 0.74));
  const layer3 = useDerivedValue(() => sedimentWaveTransform(height, 26, 12, (t.value - 0.26) / 0.74));
  const discTransform = useDerivedValue(() => sedimentWaveTransform(64, 5.5, 4, discP.value));

  const checkPath = useMemo(
    () => Skia.Path.MakeFromSVGString('M21 33.5 L28.5 41 L44 25.5')!,
    []
  );
  const discClip = useMemo(
    () => Skia.PathBuilder.Make().addCircle(32, 32, 30).detach(),
    []
  );

  const rootStyle = useAnimatedStyle(() => ({
    opacity: overlayOpacity.value,
  }));

  const itemStyle = useAnimatedStyle(() => ({
    opacity: contentP.value,
    transform: [{ translateY: (1 - contentP.value) * 14 }],
  }));

  const handleCta = () => {
    if (!ready || closing.current) return;
    closing.current = true;
    if (reduced) {
      dismissSedimentReveal(true);
      return;
    }
    const id = generation.current;
    overlayOpacity.value = withTiming(0, { duration: 200, easing: Easing.out(Easing.quad) }, done => {
      if (done) scheduleOnRN(finishDismiss, id);
    });
  };

  return (
    <Animated.View style={[styles.overlay, filled && styles.filled, rootStyle]} onLayout={measure} accessibilityRole="alert" accessibilityViewIsModal>
      {!filled && wave1 && wave2 && wave3 && <Canvas style={StyleSheet.absoluteFill}>
        <Group transform={layer1}><Path path={wave1} color="#D49A73" /></Group>
        <Group transform={layer2}><Path path={wave2} color="#986446" /></Group>
        <Group transform={layer3}><Path path={wave3} color={colors.deepEarth} /></Group>
      </Canvas>}

      <Animated.View style={[styles.content, itemStyle]} pointerEvents={ready ? 'auto' : 'none'} accessibilityElementsHidden={!ready} importantForAccessibility={ready ? 'auto' : 'no-hide-descendants'}>
        <View style={styles.discWrap}>
          <Canvas style={styles.discCanvas}>
            <Circle cx={32} cy={32} r={30} color="#503626" />
            <Circle
              cx={32}
              cy={32}
              r={29.25}
              style="stroke"
              strokeWidth={1.5}
              color="rgba(212, 154, 115, 0.42)"
            />
            <Group clip={discClip}>
              <Group transform={discTransform}><Path path={discWave} color="#D49A73" /></Group>
            </Group>
            <Path
              path={checkPath}
              color="#35251D"
              style="stroke"
              strokeWidth={3.2}
              strokeCap="round"
              strokeJoin="round"
              start={0}
              end={checkEnd}
            />
          </Canvas>
        </View>

        <View style={styles.textBlock}>
          <Text style={styles.badge}>{sedimentReveal.badge}</Text>
          <Text style={styles.title}>{sedimentReveal.title}</Text>
          <Text style={[styles.desc, tabularNums]}>{sedimentReveal.description}</Text>
        </View>

        <View style={styles.ctaWrap}>
          <PressableScale onPress={handleCta} style={styles.cta}>
            <Text style={styles.ctaText}>{sedimentReveal.ctaLabel}</Text>
          </PressableScale>
        </View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    zIndex: 90,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filled: { backgroundColor: colors.deepEarth },
  content: {
    width: '100%',
    maxWidth: 320,
    paddingHorizontal: 24,
    alignItems: 'center',
    gap: 20,
  },
  discWrap: {
    width: 64,
    height: 64,
  },
  discCanvas: {
    width: 64,
    height: 64,
  },
  textBlock: {
    alignItems: 'center',
    gap: 6,
  },
  badge: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
    color: colors.sageGreen,
  },
  title: {
    fontFamily: fonts.displayBold,
    fontSize: 26,
    lineHeight: 32,
    color: colors.warmIvory,
    textAlign: 'center',
  },
  desc: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    lineHeight: 20,
    color: colors.softSand,
    textAlign: 'center',
  },
  ctaWrap: {
    width: '100%',
    marginTop: 4,
  },
  cta: {
    width: '100%',
    minHeight: 48,
    borderRadius: radius.full,
    backgroundColor: colors.warmIvory,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  ctaText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 15,
    color: colors.deepEarth,
  },
});

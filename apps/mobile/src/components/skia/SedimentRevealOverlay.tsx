import { Canvas, Circle, Group, Path, Skia } from '@shopify/react-native-skia';
import React, { useEffect, useMemo, useRef } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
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
import { type SedimentRevealConfig, useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, tabularNums } from '@/theme/tokens';
import { PressableScale } from '../MotionPrimitives';

function buildWavePath(
  w: number,
  h: number,
  t: number,
  start: number,
  span: number,
  freq: number,
  phase: number,
  maxAmp: number,
  steps: number
) {
  'worklet';
  const path = Skia.PathBuilder.Make();
  const raw = (t - start) / span;
  const p = Math.max(0, Math.min(1, raw));
  if (p <= 0) return path.detach();
  // Once this stratum has crossed the viewport, no wave samples are visible.
  if (p >= 1) {
    path.addRect(Skia.XYWHRect(0, -32, w, h + 40));
    return path.detach();
  }

  const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  const baseY = h + 32 - eased * (h + 64);
  const amp = maxAmp * Math.sin(p * Math.PI);
  const drift = t * 4.8;

  path.moveTo(0, h + 8);
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const x = u * w;
    const wave1 = Math.sin(u * Math.PI * 2 * freq + phase + drift);
    const wave2 = 0.35 * Math.sin(u * Math.PI * 4 * freq - drift * 0.7 + phase);
    const y = baseY + (wave1 + wave2) * amp;
    path.lineTo(x, y);
  }
  path.lineTo(w, h + 8);
  path.close();
  return path.detach();
}

/**
 * Signature Skia Sediment Fluid Reveal ported from src/animations/sedimentReveal.js.
 * Drives three rising alluvial strata waves (#D49A73 -> #986446 -> #35251D),
 * fluid-filled checkmark disc, and stroke draw on the UI thread via Reanimated + Skia.
 */
export function SedimentRevealOverlay() {
  const { sedimentReveal, dismissSedimentReveal } = useAppState();
  return sedimentReveal
    ? <ActiveReveal config={sedimentReveal} dismiss={dismissSedimentReveal} />
    : null;
}

function ActiveReveal({ config: sedimentReveal, dismiss: dismissSedimentReveal }: {
  config: SedimentRevealConfig;
  dismiss: (runCta?: boolean) => void;
}) {
  const { width, height } = useWindowDimensions();
  const reduced = useReducedMotion();
  const closing = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Only the payment flow needs the shorter variant; QR check-in keeps the original signature reveal.
  const compact = sedimentReveal.motion === 'compact';

  const overlayOpacity = useSharedValue(1);
  const t = useSharedValue(0);
  const discP = useSharedValue(0);
  const checkEnd = useSharedValue(0);
  const contentP = useSharedValue(0);

  useEffect(() => {
    closing.current = false;
    if (reduced) {
      overlayOpacity.value = 1;
      t.value = 1;
      discP.value = 1;
      checkEnd.value = 1;
      contentP.value = 1;
      return;
    }

    overlayOpacity.value = 1;
    t.value = 0;
    discP.value = 0;
    checkEnd.value = 0;
    contentP.value = 0;

    t.value = withTiming(1, { duration: compact ? 960 : 1480, easing: Easing.inOut(Easing.sin) });
    discP.value = withDelay(
      compact ? 610 : 1020,
      withTiming(1, { duration: compact ? 320 : 460, easing: Easing.inOut(Easing.sin) })
    );
    checkEnd.value = withDelay(
      compact ? 810 : 1280,
      withTiming(1, { duration: compact ? 190 : 260, easing: Easing.out(Easing.quad) })
    );
    contentP.value = withDelay(
      compact ? 610 : 1020,
      withTiming(1, { duration: compact ? 240 : 360, easing: Easing.out(Easing.cubic) })
    );
  }, [sedimentReveal, compact, reduced, overlayOpacity, t, discP, checkEnd, contentP]);

  useEffect(() => () => {
    if (timer.current !== null) clearTimeout(timer.current);
    [overlayOpacity, t, discP, checkEnd, contentP].forEach(value => cancelAnimation(value));
  }, [sedimentReveal, overlayOpacity, t, discP, checkEnd, contentP]);

  const layer1 = useDerivedValue(() => buildWavePath(width, height, t.value, 0.0, 0.72, 1.5, 0.4, 34, compact ? 28 : 48));
  const layer2 = useDerivedValue(() => buildWavePath(width, height, t.value, 0.13, 0.74, 1.85, 2.1, 30, compact ? 28 : 48));
  const layer3 = useDerivedValue(() => buildWavePath(width, height, t.value, 0.26, 0.74, 1.35, 3.8, 26, compact ? 28 : 48));

  const discWavePath = useDerivedValue(() => {
    const path = Skia.PathBuilder.Make();
    const p = discP.value;
    const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    const baseY = 66 - eased * 72;
    const amp = 5.5 * Math.sin(p * Math.PI);
    const drift = p * 5.2;
    path.moveTo(0, 68);
    const samples = compact ? 16 : 24;
    for (let i = 0; i <= samples; i++) {
      const u = i / samples;
      const x = u * 64;
      const y = baseY + Math.sin(u * Math.PI * 2 + drift) * amp;
      path.lineTo(x, y);
    }
    path.lineTo(64, 68);
    path.close();
    return path.detach();
  });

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
    if (closing.current) return;
    closing.current = true;
    if (reduced) {
      dismissSedimentReveal(true);
      return;
    }
    overlayOpacity.value = withTiming(0, { duration: 200, easing: Easing.out(Easing.quad) });
    timer.current = setTimeout(() => dismissSedimentReveal(true), 210);
  };

  return (
    <Animated.View style={[styles.overlay, rootStyle]} accessibilityRole="alert" accessibilityViewIsModal>
      <Canvas style={StyleSheet.absoluteFill}>
        <Path path={layer1} color="#D49A73" />
        <Path path={layer2} color="#986446" />
        <Path path={layer3} color="#35251D" />
      </Canvas>

      <View style={styles.content}>
        <Animated.View style={[styles.discWrap, itemStyle]}>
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
              <Path path={discWavePath} color="#D49A73" />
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
        </Animated.View>

        <Animated.View style={[styles.textBlock, itemStyle]}>
          <Text style={styles.badge}>{sedimentReveal.badge}</Text>
          <Text style={styles.title}>{sedimentReveal.title}</Text>
          <Text style={[styles.desc, tabularNums]}>{sedimentReveal.description}</Text>
        </Animated.View>

        <Animated.View style={[styles.ctaWrap, itemStyle]}>
          <PressableScale onPress={handleCta} style={styles.cta}>
            <Text style={styles.ctaText}>{sedimentReveal.ctaLabel}</Text>
          </PressableScale>
        </Animated.View>
      </View>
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

import React, { createContext, memo, useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { usePathname } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedReaction,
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
import { launchAssets } from '../launchAssets';
import { SLOW_LAUNCH_MS } from '../launchBatch';
import { PhusaLogo } from '../PhusaLogo';

// Report from the actual first screen. A cached URI alone does not guarantee
// the hero has decoded or the initial native layout exists.
type StartScreen = '/' | '/onboarding' | '/auth';
export const FirstFrame = createContext<(screen: StartScreen) => void>(() => {});

export function AppSplashOverlay({ nativeReady, children }: {
  nativeReady: boolean;
  children: React.ReactNode;
}) {
  const { hydrated, demoResetOnLaunch, splashVisible, dismissSplash } = useAppState();
  const path = usePathname();
  const [painted, setPainted] = useState<Partial<Record<StartScreen, boolean>>>({});
  const assets = useSyncExternalStore(launchAssets.subscribe, launchAssets.snapshot, launchAssets.snapshot);
  const [prepared, setPrepared] = useState(false);
  const [slow, setSlow] = useState(false);
  const [bypass, setBypass] = useState(false);
  const [finished, setFinished] = useState(false);
  const [cycle, setCycle] = useState(0);
  const previousSplash = useRef(splashVisible);
  useEffect(() => {
    const replay = splashVisible && !previousSplash.current;
    previousSplash.current = splashVisible;
    if (replay) {
      // Settings can replay the introduction without restarting the app.
      // Remount only the mark, never the navigation tree or first-frame cache.
      setFinished(false);
      setCycle(value => value + 1);
    }
  }, [splashVisible]);
  const report = useCallback((screen: StartScreen) => setPainted(previous => previous[screen] ? previous : { ...previous, [screen]: true }), []);
  const finish = useCallback(() => {
    dismissSplash(); // Also handles reduced motion, when there is no fade.
    setFinished(true);
  }, [dismissSplash]);
  // Gate the first reveal on the actual target route. A reset may start
  // with a restored settings/deep-link path or a stale Home image callback.
  const target = demoResetOnLaunch ? '/onboarding' : path;
  const routeWaiting = demoResetOnLaunch && path !== '/onboarding';
  const contentWaiting = (target === '/' || target === '/onboarding' || target === '/auth') && !painted[target];
  const canReveal = nativeReady && hydrated && !routeWaiting;
  useEffect(() => {
    if (!canReveal || prepared || (!assets.ready && !bypass)) return;
    if (!contentWaiting) {
      setPrepared(true);
      return;
    }
    // Only recover a lost layout callback after all asset work has settled.
    const timer = setTimeout(() => setPrepared(true), 1200);
    return () => clearTimeout(timer);
  }, [canReveal, prepared, contentWaiting, assets.ready, bypass]);

  useEffect(() => {
    if (!nativeReady || assets.ready || prepared) return;
    const timer = setTimeout(() => setSlow(true), SLOW_LAUNCH_MS);
    return () => clearTimeout(timer);
  }, [nativeReady, assets.ready, prepared]);

  // Fonts settle before this layer mounts. Count actual hydration and layout
  // alongside the image and Skia jobs, not elapsed time or bytes downloaded.
  const completed = assets.completed + Number(hydrated) + Number(canReveal && !contentWaiting);
  return (
    <FirstFrame.Provider value={report}>
      {children}
      {!finished && (
        <OpeningMark key={cycle} ready={nativeReady && hydrated && prepared}
          reveal={dismissSplash} dismiss={finish}>
          {cycle === 0 && !bypass && (
            <LoadingMeter
              completed={completed} total={assets.total + 2} ready={prepared}
              recover={canReveal && !prepared && !assets.ready && (slow || assets.failed > 0)}
              retry={assets.failed > 0}
              onContinue={() => setBypass(true)}
            />
          )}
        </OpeningMark>
      )}
    </FirstFrame.Provider>
  );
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

function LoadingMeter({ completed, total, ready, recover, retry, onContinue }: {
  completed: number;
  total: number;
  ready: boolean;
  recover: boolean;
  retry: boolean;
  onContinue: () => void;
}) {
  const reduced = useReducedMotion();
  const fraction = completed / total;
  const fill = useSharedValue(fraction);
  const opacity = useSharedValue(1);
  useEffect(() => {
    fill.value = reduced ? fraction : withTiming(fraction, { duration: 135 });
  }, [fraction, reduced, fill]);
  useEffect(() => {
    if (ready) opacity.value = reduced ? 0 : withDelay(120, withTiming(0, { duration: 130 }));
  }, [ready, reduced, opacity]);
  const progress = useAnimatedStyle(() => ({ transform: [{ scaleX: fill.value }] }));
  const fade = useAnimatedStyle(() => ({ opacity: opacity.value }));
  return (
    <View style={styles.loading} pointerEvents="box-none">
      <Animated.View style={[styles.track, fade]} pointerEvents="none"
        accessible accessibilityRole="progressbar" accessibilityLabel="Đang tải"
        accessibilityValue={{ min: 0, max: total, now: completed }}>
        <Animated.View style={[styles.fill, progress]} />
      </Animated.View>
      {recover && (
        <View style={styles.actions}>
          {retry && (
            <Pressable accessibilityRole="button" onPress={launchAssets.start} style={[styles.action, styles.retry]}>
              <Text style={styles.retryText}>Thử lại</Text>
            </Pressable>
          )}
          <Pressable accessibilityRole="button" onPress={onContinue} style={styles.action}>
            <Text style={styles.actionText}>Tiếp tục</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

function OpeningMark({ ready, reveal, dismiss, children }: React.PropsWithChildren<{ ready: boolean; reveal: () => void; dismiss: () => void }>) {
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

  const revealIfMounted = useCallback(() => {
    if (mounted.current && !dismissed.current) reveal();
  }, [reveal]);

  // Begin the screen's own entrance as soon as it becomes visible (~650ms),
  // while the logo finishes fading, just like the web reveal event.
  useAnimatedReaction(
    () => opacity.value < 1,
    (fading, previous) => {
      if (fading && !previous) scheduleOnRN(revealIfMounted);
    },
    [revealIfMounted]
  );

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
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  loading: { position: 'absolute', top: '50%', marginTop: 68, alignSelf: 'center', alignItems: 'center' },
  track: { width: 116, height: 3, backgroundColor: '#fff2e421', overflow: 'hidden', borderRadius: 2 },
  fill: { ...StyleSheet.absoluteFill, backgroundColor: '#ffbf88', transformOrigin: 'left', borderRadius: 2 },
  actions: { marginTop: 20, flexDirection: 'row', gap: 12 },
  action: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 18, borderWidth: 1,
    borderRadius: 24, borderColor: '#fff2e44d' },
  retry: { backgroundColor: '#ffbf88' },
  actionText: { fontSize: 14, fontWeight: '600', color: '#fff2e4' },
  retryText: { fontSize: 14, fontWeight: '600', color: '#35251d' },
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

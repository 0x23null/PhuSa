import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useRef } from 'react';
import { BackHandler, StyleSheet, useWindowDimensions } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { scheduleOnRN } from 'react-native-worklets';
import { useAppState } from '@/state/AppStateContext';
import { colors } from '@/theme/tokens';
import { WorkoutBar, barHeight, barWidth, dockBottom } from './WorkoutBar';

export function WorkoutSheet({
  children,
  onFinish,
}: React.PropsWithChildren<{ onFinish: () => void }>) {
  const { origin } = useLocalSearchParams<{ origin?: string }>();
  const { minimizeWorkout } = useAppState();
  const router = useRouter();
  const closing = useRef(false);
  const reduced = useReducedMotion();
  const progress = useSharedValue(origin && !reduced ? 1 : 0);
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const top = insets.top + 14;
  const bottom = dockBottom(insets.bottom, origin || '/');
  const distance = height - top - bottom - barHeight;

  const leave = useCallback(() => {
    minimizeWorkout();
    if (router.canGoBack()) router.back();
    else router.replace('/workout');
  }, [minimizeWorkout, router]);

  const minimize = useCallback(() => {
    if (closing.current) return true;
    closing.current = true;
    if (reduced) leave();
    else
      progress.value = withTiming(
        1,
        { duration: 520, easing: Easing.bezier(0.32, 0.04, 0.12, 1) },
        (done) => {
          if (done) scheduleOnRN(leave);
        }
      );
    return true;
  }, [leave, progress, reduced]);

  useEffect(() => {
    if (origin && !closing.current)
      progress.value = withTiming(0, { duration: 490, easing: Easing.bezier(0.18, 0.78, 0.22, 1) });
  }, [origin, progress]);
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', minimize);
    return () => sub.remove();
  }, [minimize]);

  // Counter-translate inside a fixed clip so the list never changes height
  // or reflows while the bar travels to the dock. All work stays on the UI thread.
  const clip = useAnimatedStyle(() => ({
    transform: [{ translateY: -bottom * progress.value }],
  }));
  const sheet = useAnimatedStyle(() => ({
    transform: [{ translateY: (bottom + distance) * progress.value }],
  }));
  const paper = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0.7, 1], [1, 0], 'clamp'),
    borderRadius: progress.value * 32,
  }));
  const content = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0.2, 0.82], [1, 0], 'clamp'),
  }));
  return (
    <Animated.View style={[styles.clip, clip]}>
      <Animated.View style={[{ flex: 1, paddingTop: top }, sheet]}>
        <Animated.View
          style={[StyleSheet.absoluteFill, { backgroundColor: colors.warmIvory }, paper]}
        />
        <WorkoutBar
          width={barWidth(width)}
          progress={progress}
          onToggle={minimize}
          onFinish={() => {
            if (!closing.current) onFinish();
          }}
        />
        <Animated.View style={[{ flex: 1, marginTop: 18, paddingBottom: insets.bottom }, content]}>
          {children}
        </Animated.View>
      </Animated.View>
    </Animated.View>
  );
}
const styles = StyleSheet.create({ clip: { flex: 1, overflow: 'hidden' } });

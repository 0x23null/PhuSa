import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { interpolate, SharedValue, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { formatElapsed } from '@/data/demoData';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, shadows, tabularNums } from '@/theme/tokens';

export const barHeight = 64;
export const barWidth = (width: number) => Math.min(width - 28, 376);
export const dockBottom = (bottom: number, route: string) => {
  if (route === '/assistant-hub') return bottom + 128;
  return (
    Math.max(20, bottom) + (['/', '/workout', '/booking', '/profile'].includes(route) ? 76 : 0)
  );
};

type Props = {
  width: number;
  progress: SharedValue<number>;
  onToggle: () => void;
  onFinish?: () => void;
};

// Keep the one-second tick local so inactive tabs never re-render for the timer.
export function WorkoutClock({ start }: { start?: number }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    if (!start) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [start]);
  return <>{formatElapsed(start ? Math.max(0, Math.floor((now - start) / 1000)) : 0)}</>;
}

// The same geometry is used above the set list and at the bottom of a tab.
export function WorkoutBar({ width, progress, onToggle, onFinish }: Props) {
  const { activeWorkout, todayPlan } = useAppState();
  const cur = activeWorkout?.currentExerciseIndex || 0;
  const ex = todayPlan.exercises[cur];
  const arrow = useAnimatedStyle(() => ({
    transform: [{ rotate: progress.value * 180 + 'deg' }],
  }));
  const clock = useAnimatedStyle(() => {
    const t = interpolate(progress.value, [0.12, 0.8], [0, 1], 'clamp');
    return { transform: [{ translateX: (width - 66 - 21 - 56) * t }, { translateY: -10 * t }] };
  });
  const detail = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0.75, 1], [0, 1], 'clamp'),
    transform: [{ translateY: (1 - progress.value) * 10 }],
  }));
  const end = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 0.3], [1, 0], 'clamp'),
    transform: [{ translateX: progress.value * 10 }],
  }));
  return (
    <View style={[s.bar, { width }]}>
      <LinearGradient
        colors={['#35251d', '#503326']}
        start={{ x: 0.3, y: 0 }}
        end={{ x: 1, y: 0.4 }}
        style={s.background}
      />
      <Pressable
        style={s.toggle}
        onPress={onToggle}
        accessibilityRole="button"
        accessibilityLabel={onFinish ? 'Thu gọn buổi tập' : 'Mở lại buổi tập đang diễn ra'}
      >
        <Animated.View style={[s.circle, arrow]}>
          <Svg width={22} height={22} viewBox="0 0 24 24">
            <Path
              d="M6 9L12 15L18 9"
              fill="none"
              stroke="#ffd6af"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </Animated.View>
        <View style={s.copy}>
          <Text numberOfLines={1} style={s.name}>
            {activeWorkout?.routineTitle || todayPlan.title}
          </Text>
          <Animated.Text numberOfLines={1} style={[s.exercise, detail]}>
            {ex?.name} · Bài {cur + 1}/{todayPlan.exercises.length}
          </Animated.Text>
        </View>
        <Animated.View style={[s.timer, clock]}>
          <View style={s.dot} />
          <Text style={[s.time, tabularNums]}>
            <WorkoutClock start={activeWorkout?.startedAt} />
          </Text>
        </Animated.View>
      </Pressable>
      {onFinish && (
        <Animated.View style={[s.action, end]}>
          <Pressable accessibilityRole="button" onPress={onFinish} style={s.finish}>
            <Text style={s.endText}>Kết thúc</Text>
          </Pressable>
        </Animated.View>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  bar: {
    height: barHeight,
    alignSelf: 'center',
    borderRadius: 32,
    backgroundColor: colors.deepEarth,
    ...shadows.elevated,
  },
  background: { ...StyleSheet.absoluteFill, borderRadius: 32 },
  toggle: { flex: 1, paddingHorizontal: 11, flexDirection: 'row', alignItems: 'center', gap: 11 },
  circle: {
    height: 44,
    width: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffcd9f1a',
  },
  copy: { flex: 1, marginRight: 80 },
  name: {
    fontFamily: fonts.displayBold,
    fontSize: 15,
    lineHeight: 21,
    color: '#fff9ed',
    marginRight: 13,
  },
  exercise: { fontFamily: fonts.bodyRegular, fontSize: 12, lineHeight: 20, color: '#e4cebc' },
  timer: {
    position: 'absolute',
    bottom: 12,
    left: 66,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: { height: 6, width: 6, borderRadius: 3, backgroundColor: '#a6d7c4' },
  time: { fontFamily: fonts.displayBold, color: '#ffc38c', fontSize: 14, lineHeight: 20 },
  action: { position: 'absolute', right: 11, top: 10 },
  finish: {
    height: 44,
    borderRadius: 22,
    backgroundColor: '#ffca99',
    paddingHorizontal: 15,
    justifyContent: 'center',
  },
  endText: { fontFamily: fonts.bodySemiBold, color: '#3d2519', fontSize: 13 },
});

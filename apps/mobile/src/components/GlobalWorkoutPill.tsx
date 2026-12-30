import { usePathname, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { formatElapsed } from '@/data/demoData';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, shadows, tabularNums } from '@/theme/tokens';
import { Icon } from './Icon';
import { PressableScale } from './MotionPrimitives';

const TAB_ROUTES = new Set(['/', '/workout', '/progress', '/profile']);
const HIDDEN_ROUTES = new Set([
  '/onboarding',
  '/auth',
  '/register',
  '/forgot-pin',
  '/active-workout',
  '/admin',
  '/admin-dashboard',
  '/admin-members',
  '/admin-member-detail',
  '/admin-schedule',
  '/admin-qr-scanner',
]);

export function GlobalWorkoutPill() {
  const pathname = usePathname();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { activeWorkout, todayPlan, resumeWorkout } = useAppState();

  if (!activeWorkout || !activeWorkout.minimized || HIDDEN_ROUTES.has(pathname)) {
    return null;
  }
  if (pathname.startsWith('/admin')) return null;

  const hasBottomNav = TAB_ROUTES.has(pathname);
  const bottomOffset = hasBottomNav
    ? Math.max(12, insets.bottom + 8) + 68
    : pathname === '/assistant-hub'
    ? Math.max(18, insets.bottom + 12) + 72
    : Math.max(16, insets.bottom + 10);

  const curIdx = Math.min(activeWorkout.currentExerciseIndex, todayPlan.exercises.length - 1);
  const curEx = todayPlan.exercises[curIdx];

  return (
    <View style={[styles.wrap, { bottom: bottomOffset }]} pointerEvents="box-none">
      <PressableScale
        onPress={() => {
          resumeWorkout();
          router.push('/active-workout');
        }}
        style={styles.pill}
        accessibilityRole="button"
        accessibilityLabel="Mở lại buổi tập đang diễn ra"
      >
        <View style={styles.left}>
          <View style={styles.liveDot} />
          <View style={styles.textCol}>
            <Text numberOfLines={1} style={styles.title}>
              {activeWorkout.routineTitle}
            </Text>
            <Text numberOfLines={1} style={styles.sub}>
              {curEx ? `${curEx.name} · Bài ${curIdx + 1}/${todayPlan.exercises.length}` : 'Đang tập'}
            </Text>
          </View>
        </View>
        <View style={styles.right}>
          <Text style={[styles.timer, tabularNums]}>{formatElapsed(activeWorkout.elapsedSec)}</Text>
          <View style={styles.expandBtn}>
            <Icon name="expand_less" size={19} color={colors.warmIvory} />
          </View>
        </View>
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 35,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    borderRadius: radius.full,
    backgroundColor: colors.deepEarth,
    paddingVertical: 10,
    paddingHorizontal: 16,
    ...shadows.elevated,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
    minWidth: 0,
  },
  liveDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.sageGreen,
  },
  textCol: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    fontFamily: fonts.displayBold,
    fontSize: 13.5,
    color: colors.warmIvory,
  },
  sub: {
    fontFamily: fonts.bodyMedium,
    fontSize: 11.5,
    color: colors.softSand,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  timer: {
    fontFamily: fonts.displayBold,
    fontSize: 14.5,
    color: colors.naturalClay,
  },
  expandBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.richSoil,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

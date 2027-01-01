import { usePathname, useRouter } from 'expo-router';
import React from 'react';
import { View, useWindowDimensions } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppState } from '@/state/AppStateContext';
import { WorkoutBar, barWidth, dockBottom } from './WorkoutBar';

const hidden = new Set([
  '/onboarding',
  '/auth',
  '/register',
  '/forgot-pin',
  '/active-workout',
  '/workout-plan',
  '/assistant-hub',
  '/renewal',
  '/pt-packages',
  '/qr-pass',
  '/feedback',
  '/staff-workspace',
]);

export function GlobalWorkoutPill() {
  const pathname = usePathname();
  const router = useRouter();
  const { bottom } = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const progress = useSharedValue(1);
  const { activeWorkout, resumeWorkout } = useAppState();
  if (!activeWorkout?.minimized || hidden.has(pathname) || pathname.startsWith('/admin'))
    return null;
  return (
    <View
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: dockBottom(bottom, pathname),
        zIndex: 35,
      }}
      pointerEvents="box-none"
    >
      <WorkoutBar
        width={barWidth(width)}
        progress={progress}
        onToggle={() => {
          resumeWorkout();
          router.push({ pathname: '/active-workout', params: { origin: pathname } });
        }}
      />
    </View>
  );
}

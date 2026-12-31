import { useIsFocused } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { fonts } from '@/theme/tokens';
import { bonusMotion, ember, flame } from './weeklyBonus';

export function WeeklyBonusBadge({ label, ready }: { label: string; ready: boolean }) {
  const focused = useIsFocused();
  const reduced = useReducedMotion();
  const celebrated = useRef('');
  const t = useSharedValue(1);
  useEffect(() => {
    if (!focused || !ready || reduced || celebrated.current === label) return;
    celebrated.current = label;
    t.value = 0;
    t.value = withDelay(
      bonusMotion.delay,
      withTiming(1, {
        duration: bonusMotion.duration,
        easing: Easing.linear,
      }),
    );
    return () => {
      cancelAnimation(t);
      t.value = 1;
    };
  }, [focused, ready, reduced, label, t]);

  const lift = useAnimatedStyle(() => ({
    transform: [
      { translateY: interpolate(t.value, [0, 0.4, 0.72, 1], [0, -5, 1, 0]) },
      { scale: interpolate(t.value, [0, 0.4, 0.72, 1], [1, 1.08, 0.985, 1]) },
    ],
  }));
  const burst = useAnimatedStyle(() => ({
    opacity: interpolate(t.value, [0, 0.27, 1], [0, 1, 0]),
    transform: [{ scaleX: 1 + t.value * 0.38 }, { scaleY: 1 + t.value * 1.4 }],
  }));
  return (
    <Animated.View style={[s.badge, lift]} pointerEvents="none">
      <Animated.View style={[s.halo, burst]} />
      <Svg width={16} height={16} viewBox="0 0 24 24">
        <Path d={flame} fill="#B54416" />
        <Path d={ember} fill="#FFF3BD" />
      </Svg>
      <Text numberOfLines={1} adjustsFontSizeToFit style={s.text}>
        {label}
      </Text>
    </Animated.View>
  );
}

const s = StyleSheet.create({
  badge: {
    marginHorizontal: 7,
    alignSelf: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    flexShrink: 1,
    gap: 4,
    paddingHorizontal: 9,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFDA98',
  },
  text: { fontFamily: fonts.bodySemiBold, fontSize: 12, color: '#52250F', flexShrink: 1 },
  halo: {
    ...StyleSheet.absoluteFill,
    borderWidth: 1,
    borderColor: '#FFDA98',
    borderRadius: 14,
  },
});

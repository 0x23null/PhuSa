import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  type SharedValue,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { fonts } from '@/theme/tokens';
import { THINKING_DURATION_MS } from './assistantTiming';

function Dot({ clock, index }: { clock: SharedValue<number>; index: number }) {
  const motion = useAnimatedStyle(() => {
    const t = Math.max(0, Math.min(1, (clock.value - index * 0.08) / 0.84));
    const lift = (1 - Math.cos(t * Math.PI * 4)) / 2;
    return { opacity: 0.48 + 0.52 * lift, transform: [{ translateY: -3 * lift }] };
  });
  return <Animated.View style={[styles.dot, motion]} />;
}

export function AssistantThinking() {
  const reduced = useReducedMotion();
  const clock = useSharedValue(0);
  useEffect(() => {
    if (reduced) return;
    clock.value = withTiming(1, { duration: THINKING_DURATION_MS, easing: Easing.linear });
    return () => cancelAnimation(clock);
  }, [clock, reduced]);

  return (
    <View style={styles.row}>
      <Text style={styles.label}>Đang suy nghĩ</Text>
      {[0, 1, 2].map((index) => (
        <Dot key={index} clock={clock} index={index} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', minHeight: 38, gap: 4 },
  label: { fontFamily: fonts.bodyMedium, fontSize: 13.5, color: '#795440', marginRight: 4 },
  dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#B25427' },
});

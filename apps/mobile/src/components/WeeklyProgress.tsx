import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';
import { colors, fonts, radius, tabularNums } from '@/theme/tokens';
import { PressableScale } from './MotionPrimitives';
import { weeklyContours, weeklyDial } from './weeklyDial';

type Props = { completed: number; goal: number; compact: boolean; onPress: () => void };

export function WeeklyProgress({ completed, goal, compact, onPress }: Props) {
  const reduced = useReducedMotion();
  const progress = useSharedValue(reduced ? 1 : 0);
  useEffect(() => {
    progress.value = reduced
      ? 1
      : withTiming(1, { duration: 540, easing: Easing.bezier(0.2, 0.8, 0.25, 1) });
    return () => cancelAnimation(progress);
  }, [progress, reduced]);
  const dialStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ rotate: `${-24 * (1 - progress.value)}deg` }, { scale: 0.88 + 0.12 * progress.value }],
  }));
  const size = compact ? 76 : 88;
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={`Tiến độ, ${completed} trên ${goal} buổi tuần này`}
      onPress={onPress}
      scaleTo={0.975}
    >
      <LinearGradient
        colors={['#F9E7D5', '#F6C18F']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0.4 }}
        style={[styles.card, compact && { paddingVertical: 10 }]}
      >
        <Svg width={200} height={116} style={styles.contours} pointerEvents="none">
          <Path d={weeklyContours} stroke="#AB451E" opacity={0.14} fill="none" />
        </Svg>
        <View style={{ flex: 1, gap: 6 }}>
          <Text style={styles.title}>Tiến độ</Text>
          <Text style={[styles.label, tabularNums]}>
            <Text style={styles.value}>{completed}</Text>
            <Text style={styles.goal}>/{goal}</Text> buổi tuần này
          </Text>
        </View>
        <View style={{ width: size, height: size }}>
          <Animated.View style={[StyleSheet.absoluteFill, dialStyle]}>
            <Svg width={size} height={size} viewBox="0 0 88 88" fill="none">
              {weeklyDial(completed, goal).map(({ d, filled }) => (
                <Path
                  key={d}
                  d={d}
                  stroke={filled ? '#AB451E' : '#DBA578'}
                  strokeWidth={8}
                  strokeLinecap="round"
                />
              ))}
            </Svg>
          </Animated.View>
          <Svg width={size} height={size} viewBox="0 0 88 88" fill="none">
            <Circle cx={44} cy={44} r={26} fill={colors.deepEarth} />
            <Path
              d="M36 52 52 36 M37 36H52V51"
              stroke="#FFF2E4"
              strokeWidth={2.6}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </View>
      </LinearGradient>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    borderRadius: radius.lg,
    paddingVertical: 14,
    paddingLeft: 20,
    paddingRight: 16,
  },
  contours: { position: 'absolute', right: 0 },
  title: { fontFamily: fonts.displayExtra, fontSize: 23, letterSpacing: -0.8, color: colors.deepEarth },
  label: { fontFamily: fonts.bodyMedium, fontSize: 14, color: '#63422D' },
  value: { fontFamily: fonts.displayExtra, fontSize: 34, letterSpacing: -1, color: colors.deepEarth },
  goal: { fontFamily: fonts.displayBold, fontSize: 21 },
});

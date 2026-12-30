import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  interpolate,
  type SharedValue,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { colors, fonts } from '@/theme/tokens';

export const THINKING_DURATION_MS = 1450;

const SOURCE_LABELS = [
  'Xem buổi tập',
  'Xem khung giờ vắng',
  'Đọc thông tin thẻ',
  'Xem giờ hoạt động',
  'Xem lượng người',
  'Xem tiến độ tuần',
  'Đối chiếu bài tập',
];
const FRAGMENTS = [
  { x: -16, y: -9, w: 13, h: 9, rotation: -24, color: '#CB9570' },
  { x: 15, y: -11, w: 10, h: 8, rotation: 28, color: '#A4B8A4' },
  { x: -5, y: 16, w: 14, h: 7, rotation: 18, color: '#E5BA94' },
] as const;
type Fragment = typeof FRAGMENTS[number];

function fragmentProgress(phase: number, index: number) {
  'worklet';
  const travel = Math.max(0, Math.min(1, (phase - index * 0.05 - 0.07) / 0.58));
  return 1 - Math.pow(1 - travel, 3);
}

function InformationFragment({ fragment, index, phase, reduced }: {
  fragment: Fragment;
  index: number;
  phase: SharedValue<number>;
  reduced: boolean;
}) {
  const motion = useAnimatedStyle(() => {
    const p = reduced ? 0 : fragmentProgress(phase.value, index);
    const fade = reduced ? 1 : 1 - interpolate(p, [0, 0.64, 1], [0, 0, 0.9]);
    return {
      opacity: fade,
      transform: [
        { translateX: fragment.x * (1 - p) },
        { translateY: fragment.y * (1 - p) },
        { rotate: `${fragment.rotation * (1 - p)}deg` },
        { scale: 1 - p * 0.6 },
      ],
    };
  });
  return (
    <Animated.View
      style={[
        styles.fragment,
        { width: fragment.w, height: fragment.h, marginLeft: -fragment.w / 2, marginTop: -fragment.h / 2, backgroundColor: fragment.color },
        motion,
      ]}
    >
      <View style={styles.fragmentLine} />
    </Animated.View>
  );
}

/**
 * One finite timeline gathers the local demo information into the amber mark.
 * The frosted look is made from static gradients and a narrow moving sheen,
 * not a background capture, blur filter, or continuously redrawn canvas.
 */
export function AssistantThinking({ topic }: { topic: number }) {
  const reduced = useReducedMotion();
  const phase = useSharedValue(0);
  const cardWidth = useSharedValue(250);
  useEffect(() => {
    phase.value = 0;
    if (!reduced) {
      phase.value = withTiming(1, { duration: THINKING_DURATION_MS, easing: Easing.linear });
    }
    return () => cancelAnimation(phase);
  }, [phase, reduced]);

  const sheen = useAnimatedStyle(() => ({
    opacity: reduced ? 0 : interpolate(phase.value, [0, 0.13, 0.8, 1], [0, 0.85, 0.85, 0]),
    transform: [{ translateX: -64 + (cardWidth.value + 92) * phase.value }, { rotate: '19deg' }],
  }));
  const core = useAnimatedStyle(() => {
    const p = reduced ? 0.7 : phase.value;
    return {
      opacity: interpolate(p, [0, 0.5, 0.7, 1], [0.52, 0.65, 1, 0.92]),
      transform: [
        { scale: interpolate(p, [0, 0.48, 0.7, 0.86, 1], [0.68, 0.8, 1.18, 0.96, 1]) },
        { rotate: '45deg' },
      ],
    };
  });
  const sourceCue = useAnimatedStyle(() => ({
    opacity: reduced ? 1 : interpolate(phase.value, [0, 0.43, 0.58, 1], [1, 1, 0, 0]),
    transform: [{ translateY: reduced ? 0 : interpolate(phase.value, [0, 0.43, 0.58, 1], [0, 0, -5, -5]) }],
  }));
  const synthesisCue = useAnimatedStyle(() => ({
    opacity: reduced ? 0 : interpolate(phase.value, [0, 0.51, 0.67, 1], [0, 0, 1, 1]),
    transform: [{ translateY: reduced ? 0 : interpolate(phase.value, [0, 0.51, 0.67, 1], [5, 5, 0, 0]) }],
  }));

  return (
    <LinearGradient
      onLayout={event => { cardWidth.value = Math.max(1, event.nativeEvent.layout.width); }}
      colors={['#FFF9F3', '#F1DECE', '#FBF4EA']}
      start={{ x: 0.04, y: 0.02 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <Animated.View pointerEvents="none" style={[styles.sheen, sheen]}>
        <LinearGradient
          colors={['#FFFFFF00', '#FFFFFFB8', '#FFFFFF00']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
      <View style={styles.gather} pointerEvents="none">
        <View style={styles.ring} />
        {FRAGMENTS.map((fragment, index) => (
          <InformationFragment key={index} fragment={fragment} index={index} phase={phase} reduced={reduced} />
        ))}
        <Animated.View style={[styles.core, core]}>
          <LinearGradient colors={['#F6C099', '#B97548']} style={StyleSheet.absoluteFill} />
          <View style={styles.coreGlint} />
        </Animated.View>
      </View>
      <View style={styles.copy}>
        <Text style={styles.title}>Đang suy nghĩ</Text>
        <View style={styles.cues}>
          <Animated.Text numberOfLines={1} style={[styles.cue, sourceCue]}>
            {SOURCE_LABELS[topic] ?? 'Xem thông tin liên quan'}
          </Animated.Text>
          <Animated.Text numberOfLines={1} style={[styles.cue, styles.overlayCue, synthesisCue]}>
            Tổng hợp câu trả lời
          </Animated.Text>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 66,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 9,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: '#E7CDB8',
    overflow: 'hidden',
  },
  sheen: { position: 'absolute', left: 0, top: -22, bottom: -22, width: 64 },
  gather: {
    width: 48, height: 48, flexShrink: 0,
    borderRadius: 15, borderWidth: 1,
    borderColor: '#FFF9F4',
    backgroundColor: '#FFF9F1CC',
    alignItems: 'center', justifyContent: 'center',
  },
  ring: { position: 'absolute', width: 37, height: 37, borderRadius: 20, borderWidth: 1, borderColor: '#E3D0BF' },
  fragment: { position: 'absolute', left: '50%', top: '50%', borderWidth: 0.5, borderColor: '#FFFDF4', borderRadius: 3, justifyContent: 'center', paddingHorizontal: 2 },
  fragmentLine: { backgroundColor: '#FFFFFFB0', height: 1.2, borderRadius: 1 },
  core: { width: 15, height: 15, borderRadius: 5, overflow: 'hidden', borderWidth: 1, borderColor: '#FCE1C5', alignItems: 'center', justifyContent: 'center' },
  coreGlint: { width: 5, height: 1.5, borderRadius: 1, backgroundColor: '#FFF5E3D0' },
  copy: { flex: 1, minWidth: 0, gap: 3 },
  title: { fontFamily: fonts.bodySemiBold, fontSize: 13.5, color: colors.deepEarth },
  cues: { minWidth: 0, position: 'relative' },
  cue: { fontFamily: fonts.bodyMedium, fontSize: 11.5, color: '#87654F', lineHeight: 17 },
  overlayCue: { position: 'absolute', left: 0, right: 0, top: 0 },
});

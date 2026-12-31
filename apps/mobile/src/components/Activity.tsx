import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedProps,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { LinearGradient as Background } from 'expo-linear-gradient';
import { colors, fonts, tabularNums } from '@/theme/tokens';
import { days, trendData, lifts, seriesFor, type Lift, type Metrics } from '@/data/progressMetrics';
import { Icon } from './Icon';
import { FadeSlideIn, PressableScale } from './MotionPrimitives';

const Ring = Animated.createAnimatedComponent(Circle);
const Stroke = Animated.createAnimatedComponent(Path);
function useDraw(length: number, ratio: number, delay: number, duration: number) {
  const reduced = useReducedMotion();
  const progress = useSharedValue(reduced ? ratio : 0);
  useEffect(() => {
    progress.value = reduced
      ? ratio
      : withDelay(delay, withTiming(ratio, { duration, easing: Easing.bezier(0.2, 0.78, 0.24, 1) }));
    return () => cancelAnimation(progress);
  }, [ratio, delay, duration, progress, reduced]);
  return useAnimatedProps(() => ({ strokeDashoffset: length * (1 - progress.value) }));
}
function Track({ ring, index }: { ring: Metrics['rings'][number]; index: number }) {
  const { color, r, ratio } = ring;
  const len = 2 * Math.PI * r;
  const animatedProps = useDraw(len, ratio, 110 + index * 80, 850);
  return (
    <>
      <Circle cx={73} cy={73} r={r} stroke={color} opacity={0.17} />
      <Ring
        cx={73}
        cy={73}
        r={r}
        stroke={color}
        strokeDasharray={[len, len]}
        strokeLinecap="round"
        transform="rotate(-90 73 73)"
        animatedProps={animatedProps}
      />
    </>
  );
}
export function ActivityWeek({ metrics: m }: { metrics: Metrics }) {
  const { width } = useWindowDimensions();
  const size = Math.min(166, (width - 80) * 0.48);
  const daySize = Math.max(26, Math.min(34, (width - 80) * 0.1));
  return (
    <FadeSlideIn>
      <Background colors={['#2E1E16', '#603921']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.card}>
        <View style={s.row}>
          <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
            <Svg
              width={size}
              height={size}
              viewBox="0 0 146 146"
              fill="none"
              strokeWidth={11}
              style={StyleSheet.absoluteFill}
            >
              {m.rings.map((ring, i) => (
                <Track key={ring.name} ring={ring} index={i} />
              ))}
            </Svg>
            <Text
              accessibilityLabel={`Hoàn thành trung bình ${m.percent}%`}
              style={[s.percent, { fontSize: Math.max(16, size * 0.135) }]}
            >
              {m.percent}%
            </Text>
          </View>
          <View style={{ width: '45%', gap: 10 }}>
            {m.rings.map((r) => (
              <View key={r.name}>
                <View style={s.legend}>
                  <View style={[s.key, { backgroundColor: r.color }]} />
                  <Text style={s.muted}>{r.name}</Text>
                </View>
                <Text style={[s.goal, tabularNums, { fontSize: Math.max(13, Math.min(17, size * 0.105)) }]}>
                  {r.text}
                </Text>
              </View>
            ))}
          </View>
        </View>
        <View style={[s.row, s.caption]}>
          <Text style={[s.muted, { color: '#FFF5E8', fontFamily: fonts.bodySemiBold }]}>Tuần 21 – 27/12</Text>
          <Text style={s.muted}>
            Tháng 12 · {m.monthCount} buổi · {m.monthTime}
          </Text>
        </View>
        <View style={s.row}>
          {days.map((d, i) => {
            const done = m.completedDays.includes(i);
            return (
              <View key={d} style={{ alignItems: 'center', gap: 6 }}>
                <Text style={[s.muted, { fontSize: 11 }]}>{d}</Text>
                <View
                  accessibilityLabel={done ? 'Đã tập' : undefined}
                  style={[
                    s.day,
                    { width: daySize, height: daySize },
                    done && { backgroundColor: '#FFA46B' },
                    i === 5 && { borderWidth: 1.5, borderColor: '#FFAE76' },
                  ]}
                >
                  {done ? (
                    <Icon name="check" size={17} color={colors.deepEarth} />
                  ) : (
                    <Text style={s.muted}>{21 + i}</Text>
                  )}
                </View>
              </View>
            );
          })}
        </View>
      </Background>
    </FadeSlideIn>
  );
}

function Spark({ metrics, series }: { metrics: Metrics; series: Lift | 'volume' }) {
  const [selected, select] = useState(3);
  const { d, fill, points, values, labels, delta } = seriesFor(metrics, series);
  const color = series === 'volume' ? '#B95424' : '#307468';
  const animatedProps = useDraw(272, 1, 0, 560);
  return (
    <>
      <View style={[s.row, s.facts]}>
        <Text style={[s.metric, tabularNums]}>{values[selected]}</Text>
        <Text style={s.delta}>{selected === 3 ? delta : labels[selected]}</Text>
      </View>
      <View style={{ marginTop: 4, flexDirection: 'row' }}>
        <Svg
          style={StyleSheet.absoluteFill}
          width="100%"
          height={78}
          viewBox="0 0 296 78"
          preserveAspectRatio="none"
          pointerEvents="none"
        >
          <Defs>
            <LinearGradient id="wash" x1="0" y1="0" x2="0" y2="100%">
              <Stop stopColor={color} stopOpacity={0.19} />
              <Stop offset={1} stopColor={color} stopOpacity={0} />
            </LinearGradient>
          </Defs>
          <Path d={fill} fill="url(#wash)" />
          <Stroke
            d={d}
            stroke={color}
            strokeLinecap="round"
            strokeWidth={3}
            strokeDasharray={[272, 272]}
            fill="none"
            animatedProps={animatedProps}
          />
        </Svg>
        {points.map(({ y }, i) => (
          <PressableScale
            key={i}
            accessibilityRole="button"
            accessibilityLabel={labels[i] + ', ' + values[i]}
            accessibilityState={{ selected: selected === i }}
            onPress={() => select(i)}
            style={s.point}
          >
            <View
              style={[
                s.halo,
                { top: y - 10, backgroundColor: selected === i ? color + '26' : 'transparent' },
              ]}
            >
              <View
                style={[
                  s.dot,
                  { borderColor: color, backgroundColor: selected === i ? color : colors.warmIvory },
                ]}
              />
            </View>
            <Text
              style={[
                s.muted,
                { color: '#756458' },
                i === selected && { color: colors.deepEarth, fontFamily: fonts.bodyBold },
              ]}
            >
              {labels[i]}
            </Text>
          </PressableScale>
        ))}
      </View>
    </>
  );
}
export function ActivityCharts({ metrics }: { metrics: Metrics }) {
  const [lift, setLift] = useState<Lift>('bench');
  return (
    <>
      <FadeSlideIn delay={70}>
        <Text style={s.title}>Khối lượng tạ</Text>
        <Spark metrics={metrics} series="volume" />
      </FadeSlideIn>
      <FadeSlideIn delay={130} style={s.strength}>
        <Text style={s.title}>Mức tạ cao nhất</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>
          {lifts.map((k) => (
            <PressableScale
              key={k}
              accessibilityRole="button"
              accessibilityState={{ selected: lift === k }}
              onPress={() => setLift(k)}
              style={[s.chip, k === lift && s.active]}
            >
              <Text style={[s.chipText, k === lift && { color: '#FFF4E6' }]}>{trendData[k].label}</Text>
            </PressableScale>
          ))}
        </ScrollView>
        <Spark key={lift} series={lift} metrics={metrics} />
      </FadeSlideIn>
    </>
  );
}
const s = StyleSheet.create({
  card: { padding: 20, borderRadius: 24 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  legend: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  key: { width: 8, height: 8, borderRadius: 4 },
  muted: { color: '#E9D8C5', fontFamily: fonts.bodyMedium, fontSize: 12 },
  goal: { color: '#FFF5E8', fontFamily: fonts.displayBold, letterSpacing: -0.3 },
  percent: { fontFamily: fonts.displayExtra, color: '#FFF5E8', letterSpacing: -1 },
  caption: {
    marginTop: 17,
    paddingTop: 13,
    marginBottom: 13,
    borderTopWidth: 1,
    borderColor: '#FFEFDB26',
    gap: 6,
    flexWrap: 'wrap',
  },
  day: { borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFAF015' },
  facts: { marginTop: 6, gap: 7, flexWrap: 'wrap', alignItems: 'baseline' },
  metric: { fontSize: 27, color: colors.deepEarth, fontFamily: fonts.displayExtra, letterSpacing: -1.25 },
  delta: { color: '#2F675C', fontSize: 13, fontFamily: fonts.bodySemiBold },
  point: { flex: 1, alignItems: 'center', paddingTop: 80 },
  halo: {
    position: 'absolute',
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  dot: { width: 10, height: 10, borderWidth: 2, borderRadius: 5 },
  title: { fontSize: 20, fontFamily: fonts.displayBold, color: colors.deepEarth, letterSpacing: -0.8 },
  strength: { paddingTop: 20, borderTopWidth: 1, borderColor: '#E0D6CA' },
  chips: { flexGrow: 1, gap: 6, paddingVertical: 12 },
  chip: {
    flexGrow: 1,
    minHeight: 39,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderRadius: 22,
    borderColor: '#DDCFC0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  active: { backgroundColor: colors.deepEarth, borderColor: colors.deepEarth },
  chipText: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.deepEarth },
});

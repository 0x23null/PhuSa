import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Animated, {
  Easing,
  FadeInRight,
  FadeInLeft,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Ellipse } from 'react-native-svg';
import { Icon } from '@/components/Icon';
import { FadeSlideIn, PressableScale } from '@/components/MotionPrimitives';
import TrainerPanel from '@/components/TrainerPanel';
import BookedPanel from '@/components/BookedPanel';
import { SCHEDULE_DAYS } from '@/data/demoData';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, tabularNums } from '@/theme/tokens';

const sections = ['Lớp nhóm', 'PT 1:1', 'Lịch của tôi'];
const sports = ['Tất cả', 'Yoga', 'Pilates', 'Nhảy'];
const curve = Easing.bezier(0.2, 0.82, 0.22, 1);
function Slider({
  count,
  index,
  calendar = false,
}: {
  count: number;
  index: number;
  calendar?: boolean;
}) {
  const track = useSharedValue(0);
  const activeIndex = useSharedValue(index);
  const reduced = useReducedMotion();
  useEffect(() => {
    activeIndex.value = reduced ? index : withTiming(index, {
      duration: calendar ? 260 : 240, easing: curve,
    });
  }, [activeIndex, calendar, index, reduced]);
  const position = useAnimatedStyle(() => ({
    width: track.value / count,
    transform: [{ translateX: (track.value / count) * activeIndex.value }],
  }));
  return (
    <View
      pointerEvents="none"
      style={StyleSheet.absoluteFill}
      onLayout={(e) => {
        track.value = e.nativeEvent.layout.width;
      }}
    >
      <Animated.View style={[styles.indicator, position]}>
        {calendar && (
          <LinearGradient colors={['#ffd3a7', '#f4a96d']} style={StyleSheet.absoluteFill} />
        )}
      </Animated.View>
    </View>
  );
}

export default function Booking() {
  const router = useRouter();
  const { section } = useLocalSearchParams<{ section?: string }>();
  const selected = section === '1' ? 1 : section === '2' ? 2 : 0;
  const [previous, setPrevious] = useState(selected);
  const [day, setDay] = useState(3);
  const [category, setCategory] = useState(0);
  const { classes, activeWorkout } = useAppState();
  const { width } = useWindowDimensions();
  const items = classes.filter(
    (c) => c.dayIndex === day && (!category || c.category === sports[category])
  );
  const enter = selected < previous ? FadeInLeft : FadeInRight;
  const reduced = useReducedMotion();
  return (
    <SafeAreaView edges={['top']} style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.heading}>Đặt lịch</Text>
        <View style={styles.rail}>
          <View style={styles.row}>
            <Slider count={sections.length} index={selected} />
            {sections.map((label, i) => (
              <Pressable
                key={label}
                style={styles.tab}
                accessibilityRole="tab"
                accessibilityState={{ selected: i === selected }}
                onPress={() => {
                  if (selected === i) return;
                  setPrevious(selected);
                  router.setParams({ section: String(i) });
                }}
              >
                <Text
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  style={[styles.label, { color: selected === i ? colors.deepEarth : '#715e52' }]}
                >
                  {label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </View>
      <Animated.View
        key={selected}
        style={{ flex: 1 }}
        entering={reduced ? undefined : enter
          .duration(240)
          .easing(curve)
          .withInitialValues({
            opacity: 0.45,
            transform: [{ translateX: selected < previous ? -16 : 16 }],
          })}
      >
        {selected === 2 ? (
          <BookedPanel />
        ) : selected === 1 ? (
          <TrainerPanel />
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 20,
              paddingBottom: activeWorkout?.minimized ? 206 : 124,
            }}
          >
            <LinearGradient
              colors={['#302018', '#482d20', '#754229']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0.6 }}
              style={styles.calendar}
            >
              <Svg
                style={StyleSheet.absoluteFill}
                width="100%"
                height="100%"
                viewBox="0 0 350 140"
                preserveAspectRatio="none"
              >
                {Array.from({ length: 18 }, (_, i) => (
                  <Ellipse
                    key={i}
                    cx="385"
                    cy="216"
                    rx={i * 22 + 10}
                    ry={i * 16 + 8}
                    stroke="#ffbd8326"
                    fill="none"
                  />
                ))}
              </Svg>
              <View style={styles.week}>
                <Icon name="calendar_month" size={18} color="#ffc189" />
                <Text style={styles.range}>28/12 – 03/01</Text>
                <Text style={styles.year}>2026 / 27</Text>
              </View>
              <View style={styles.row}>
                <Slider index={day} count={7} calendar />
                {SCHEDULE_DAYS.map((d, i) => (
                  <Pressable
                    key={d.date}
                    accessibilityRole="button"
                    accessibilityLabel={d.label + ' ' + d.date}
                    accessibilityState={{ selected: day === i }}
                    onPress={() => setDay(i)}
                    style={styles.date}
                  >
                    <Text style={[styles.weekday, i === day && styles.ink]}>{d.label}</Text>
                    <Text style={[styles.day, i === day && styles.ink]}>{d.day}</Text>
                  </Pressable>
                ))}
              </View>
            </LinearGradient>
            <View style={styles.filters}>
              {sports.map((sport, i) => (
                <PressableScale
                  key={sport}
                  accessibilityRole="button"
                  accessibilityState={{ selected: i === category }}
                  onPress={() => setCategory(i)}
                  style={[
                    styles.filter,
                    { paddingHorizontal: width < 365 ? 9 : 13 },
                    i === category && styles.active,
                  ]}
                >
                  <Text style={[styles.filterLabel, i === category && { color: colors.warmPaper }]}>
                    {sport}
                  </Text>
                </PressableScale>
              ))}
            </View>
            <View key={day + '-' + category}>
              {!items.length && (
                <FadeSlideIn>
                  <Text style={styles.empty}>
                    Ngày {SCHEDULE_DAYS[day].date} chưa có lớp {sports[category]}.
                  </Text>
                </FadeSlideIn>
              )}
              {items.map((c, i) => {
                const [start, end] = c.time.split(' – ');
                return (
                  <FadeSlideIn key={c.id} delay={Math.min(i * 22, 88)} offsetY={6}>
                    <PressableScale
                      accessibilityRole="button"
                      scaleTo={0.985}
                      onPress={() =>
                        router.push({ pathname: '/class-detail', params: { id: c.id } })
                      }
                      style={styles.session}
                    >
                      <View style={styles.time}>
                        <Text style={[styles.name, tabularNums]}>{start}</Text>
                        <Text style={[styles.detail, tabularNums]}>{end}</Text>
                      </View>
                      <View style={{ flex: 1, gap: 6 }}>
                        <Text style={styles.name}>{c.title}</Text>
                        <Text style={styles.detail}>
                          {c.instructor} · {c.room}
                        </Text>
                      </View>
                      <Text
                        style={[
                          styles.status,
                          c.isBooked && styles.booked,
                          c.isFull && { color: colors.alluvialBrown },
                        ]}
                      >
                        {c.isBooked
                          ? c.isFull
                            ? 'Đang chờ'
                            : 'Đã đặt'
                          : c.isFull
                            ? 'Đã đầy'
                            : 'Còn ' + c.spotsLeft + ' chỗ'}
                      </Text>
                      <Icon name="chevron_right" size={16} color={colors.mutedText} />
                    </PressableScale>
                  </FadeSlideIn>
                );
              })}
            </View>
          </ScrollView>
        )}
      </Animated.View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#f9f6f0' },
  header: { paddingHorizontal: 20, paddingTop: 18, paddingBottom: 18, gap: 20 },
  heading: {
    fontFamily: fonts.displayExtra,
    fontSize: 32,
    letterSpacing: -1.25,
    color: colors.deepEarth,
  },
  rail: { padding: 4, borderRadius: 30, backgroundColor: '#ede6dc' },
  row: { flexDirection: 'row', alignItems: 'center' },
  indicator: {
    borderRadius: 24,
    overflow: 'hidden',
    height: '100%',
    backgroundColor: '#fffcf7',
    boxShadow: '0 2px 7px #40230e15',
  },
  tab: { flex: 1, height: 42, justifyContent: 'center', alignItems: 'center' },
  label: { fontFamily: fonts.bodySemiBold, fontSize: 13 },
  calendar: {
    overflow: 'hidden',
    borderRadius: 25,
    paddingHorizontal: 13,
    paddingTop: 19,
    paddingBottom: 15,
    boxShadow: '0 12px 22px -16px #53281370',
  },
  week: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: 8,
    marginBottom: 17,
  },
  range: { fontFamily: fonts.bodySemiBold, fontSize: 15, color: '#fff5e6', flex: 1 },
  year: { fontFamily: fonts.bodyMedium, fontSize: 12, color: '#e4c8ad' },
  date: { flex: 1, height: 68, alignItems: 'center', justifyContent: 'center', gap: 4 },
  weekday: { fontFamily: fonts.bodyMedium, fontSize: 11, color: '#e7d4c7' },
  day: { fontFamily: fonts.bodyBold, fontSize: 16, color: '#fff5e9' },
  ink: { color: '#361f12' },
  filters: { flexDirection: 'row', gap: 7, marginTop: 23, marginBottom: 7, flexWrap: 'wrap' },
  filter: {
    height: 40,
    justifyContent: 'center',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#dfd5cb',
  },
  active: { backgroundColor: colors.deepEarth, borderColor: colors.deepEarth },
  filterLabel: { color: '#6f6056', fontSize: 13, fontFamily: fonts.bodyMedium },
  session: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 86,
    borderBottomColor: '#e5dbcd',
    borderBottomWidth: 1,
    paddingVertical: 17,
    gap: 5,
  },
  time: {
    width: 60,
    borderRightWidth: 2,
    borderRightColor: colors.copperBright,
    gap: 6,
    marginRight: 9,
    paddingVertical: 3,
  },
  name: { color: colors.deepEarth, fontFamily: fonts.bodySemiBold, fontSize: 15 },
  detail: { color: colors.mutedText, fontFamily: fonts.bodyRegular, fontSize: 12 },
  status: { fontFamily: fonts.bodySemiBold, fontSize: 12, color: colors.darkOlive },
  booked: {
    paddingVertical: 6,
    paddingHorizontal: 9,
    borderRadius: 16,
    backgroundColor: colors.oliveSoft,
  },
  empty: {
    paddingVertical: 40,
    color: colors.mutedText,
    fontFamily: fonts.bodyMedium,
    textAlign: 'center',
  },
});

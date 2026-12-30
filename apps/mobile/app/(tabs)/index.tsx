import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { Icon } from '@/components/Icon';
import { LazyMedia, LazyScrollProvider } from '@/components/LazyMedia';
import { FadeSlideIn, PressableScale } from '@/components/MotionPrimitives';
import { PhusaLogo } from '@/components/PhusaLogo';
import { SkiaBarChart } from '@/components/skia/SkiaBarChart';
import { OCCUPANCY_DATA } from '@/data/demoData';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, shadows, spacing, tabularNums } from '@/theme/tokens';

const HERO_IMG = require('../../assets/images/abcgym_strength_workout.webp');
const AVATAR_IMG = require('../../assets/images/member_avatar_hai.webp');

export default function HomeScreen() {
  const router = useRouter();
  const {
    member,
    weeklyGoal,
    completedThisWeek,
    ptRemaining,
    todayPlan,
    history,
    unreadCount,
    activeWorkout,
    setMascotMood,
    startWorkout,
  } = useAppState();

  const [selectedOccIdx, setSelectedOccIdx] = useState(3); // 18:00 default
  const [scrollY, setScrollY] = useState(0);
  const [viewportH, setViewportH] = useState(720);

  const selectedOcc = OCCUPANCY_DATA[selectedOccIdx] || OCCUPANCY_DATA[3];
  const estMinutes = Math.max(20, todayPlan.exercises.length * 7 + 3);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    setScrollY(e.nativeEvent.contentOffset.y);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Chào {member.name}.</Text>
        <View style={styles.headerActions}>
          <PressableScale
            onPress={() => router.push('/notifications')}
            style={styles.iconCircle}
            accessibilityLabel="Thông báo"
          >
            <Icon name="notifications" size={21} color={colors.charcoal} />
            {unreadCount > 0 ? <View style={styles.unreadDot} /> : null}
          </PressableScale>
          <PressableScale
            onPress={() => router.push('/profile')}
            style={styles.avatarWrap}
            accessibilityLabel="Hồ sơ thành viên"
          >
            <LazyMedia source={AVATAR_IMG} style={styles.avatarImg} eager />
          </PressableScale>
        </View>
      </View>

      <LazyScrollProvider scrollY={scrollY} viewportHeight={viewportH}>
        <ScrollView
          onScroll={onScroll}
          scrollEventThrottle={32}
          onLayout={(e) => setViewportH(e.nativeEvent.layout.height)}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* 02 — Signature Overlapping Hero */}
          <FadeSlideIn delay={0} style={styles.heroSection}>
            <View style={styles.heroPhotoWrap}>
              <LazyMedia source={HERO_IMG} style={styles.heroPhoto} eager />
            </View>

            <PressableScale
              onPress={() => router.push('/profile')}
              style={styles.passCard}
              scaleTo={0.985}
            >
              {/* Sediment contours */}
              <Svg
                viewBox="0 0 330 210"
                fill="none"
                style={[StyleSheet.absoluteFill, { opacity: 0.65 }]}
                pointerEvents="none"
              >
                <Path d="M-16 40C68 14 142 74 228 36C282 14 316 28 350 18" stroke="#503626" strokeWidth="1.5" />
                <Path d="M-16 112C72 84 156 150 244 108C296 84 326 98 350 88" stroke="#503626" strokeWidth="2" />
                <Path d="M-16 140C80 112 164 176 254 136C302 114 330 126 350 118" stroke="#986446" strokeWidth="1.25" />
                <Path d="M-16 170C88 142 174 198 264 162C308 144 334 154 350 146" stroke="#D49A73" strokeWidth="0.9" />
              </Svg>

              <View style={styles.passTopRow}>
                <PhusaLogo width={86} color={colors.warmIvory} />
                <Text style={styles.planLabel}>{member.planName}</Text>
              </View>

              <View style={styles.passMetricWrap}>
                <View style={styles.metricRow}>
                  <Text style={[styles.metricHero, tabularNums]}>{completedThisWeek}</Text>
                  <Text style={[styles.metricDenom, tabularNums]}>/{weeklyGoal}</Text>
                  <Text style={styles.metricSub}>buổi tuần này</Text>
                </View>
                <View style={styles.segments}>
                  {Array.from({ length: weeklyGoal }, (_, i) => (
                    <View
                      key={i}
                      style={[
                        styles.segment,
                        { backgroundColor: i < completedThisWeek ? colors.sageGreen : colors.richSoil },
                      ]}
                    />
                  ))}
                </View>
              </View>

              <View style={styles.passBottomRow}>
                <View>
                  <Text style={styles.passIdLabel}>Hội viên</Text>
                  <Text style={[styles.passIdVal, tabularNums]}>{member.memberId}</Text>
                </View>
                <PressableScale
                  onPress={() => router.push('/qr-pass')}
                  style={styles.qrBtn}
                  accessibilityRole="button"
                  accessibilityLabel="Hiện mã QR"
                >
                  <Icon name="qr_code_2" size={20} color={colors.deepEarth} />
                  <Text style={styles.qrBtnText}>Hiện mã QR</Text>
                </PressableScale>
              </View>
            </PressableScale>
          </FadeSlideIn>

          {/* 03 — Today's Workout */}
          <FadeSlideIn delay={60} style={styles.todayRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.todayTitle}>{todayPlan.title}</Text>
              <Text style={[styles.todayMeta, tabularNums]}>
                {todayPlan.exercises.length} bài · {estMinutes} phút
              </Text>
            </View>
            <PressableScale
              onPress={() => {
                startWorkout(!activeWorkout);
                router.push('/active-workout');
              }}
              style={styles.startBtn}
            >
              <Text style={styles.startBtnText}>
                {activeWorkout ? 'Tiếp tục' : 'Bắt đầu'}
              </Text>
              <Icon name="arrow_forward" size={17} color={colors.white} />
            </PressableScale>
          </FadeSlideIn>

          {/* 03B — Class & PT Booking Entry Point */}
          <FadeSlideIn delay={100}>
            <PressableScale
              onPress={() => router.push('/class-schedule')}
              style={styles.bookingEntry}
            >
              <View style={styles.bookingLeft}>
                <View style={styles.bookingIconCircle}>
                  <Icon name="calendar_month" size={18} color={colors.warmIvory} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.bookingTitle}>Đặt lịch</Text>
                  <Text style={styles.bookingSub} numberOfLines={1}>
                    Lớp nhóm · PT còn {ptRemaining}/10 buổi
                  </Text>
                </View>
              </View>
              <Icon name="chevron_right" size={20} color={colors.mutedText} />
            </PressableScale>
          </FadeSlideIn>

          {/* 03C — Live Gym Occupancy Skia Bar Chart */}
          <FadeSlideIn delay={140} style={styles.occCard}>
            <Text style={styles.occTitle}>Mức đông</Text>
            <SkiaBarChart
              height={64}
              gap={8}
              topRadius={4}
              selectedIndex={selectedOccIdx}
              onSelectBar={(idx) => {
                setSelectedOccIdx(idx);
                setMascotMood(OCCUPANCY_DATA[idx].isPeak ? 'crowded' : 'idle');
              }}
              data={OCCUPANCY_DATA.map((item, idx) => {
                const active = idx === selectedOccIdx;
                const barColor = active
                  ? item.isQuiet
                    ? colors.darkOlive
                    : colors.alluvialBrown
                  : item.isQuiet
                  ? colors.sageGreen
                  : colors.softSand;
                const lblColor = active
                  ? item.isQuiet
                    ? colors.darkOlive
                    : colors.alluvialBrown
                  : item.isQuiet
                  ? colors.darkOlive
                  : colors.mutedText;
                return {
                  label: item.hour,
                  value: item.ratio,
                  color: barColor,
                  labelColor: lblColor,
                  labelBold: active,
                };
              })}
              maxValue={1}
            />
            <View style={styles.occFooter}>
              <Text style={[styles.occDetail, tabularNums]}>
                {selectedOcc.hour} · {selectedOcc.count} lượt · {selectedOcc.note}
              </Text>
              <Text style={styles.occHint}>Vắng hơn từ 20:30</Text>
            </View>
          </FadeSlideIn>

          {/* 04 — Recent Activity */}
          <FadeSlideIn delay={180} style={styles.recentSection}>
            <Text style={styles.sectionTitle}>Gần đây</Text>
            <View style={styles.recentList}>
              {history.slice(0, 2).map((item, idx) => (
                <PressableScale
                  key={item.id}
                  onPress={() =>
                    router.push({ pathname: '/workout-detail', params: { session: item.id } })
                  }
                  style={[styles.recentRow, idx > 0 && styles.recentDivider]}
                >
                  <Text style={styles.recentName}>{item.title}</Text>
                  <View style={styles.recentRight}>
                    <Text style={[styles.recentMeta, tabularNums]}>
                      {item.dateLabel.split(' · ')[0]} · {item.durationMin} phút
                    </Text>
                    <Icon name="chevron_right" size={20} color={colors.mutedText} />
                  </View>
                </PressableScale>
              ))}
            </View>
          </FadeSlideIn>
        </ScrollView>
      </LazyScrollProvider>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.warmIvory,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 12,
  },
  greeting: {
    fontFamily: fonts.displayBold,
    fontSize: 30,
    lineHeight: 36,
    letterSpacing: -0.8,
    color: colors.charcoal,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmIvory,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  unreadDot: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.copperDeep,
  },
  avatarWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.outline,
    overflow: 'hidden',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: spacing.navClearance + 20,
    gap: 22,
  },
  heroSection: {
    position: 'relative',
  },
  heroPhotoWrap: {
    height: 228,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  heroPhoto: {
    width: '100%',
    height: '100%',
  },
  passCard: {
    marginTop: -62,
    marginHorizontal: 10,
    borderRadius: radius.lg,
    backgroundColor: colors.deepEarth,
    padding: 18,
    gap: 16,
    overflow: 'hidden',
    ...shadows.elevated,
  },
  passTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  planLabel: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13.5,
    color: colors.naturalClay,
  },
  passMetricWrap: {
    gap: 10,
  },
  metricRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 2,
  },
  metricHero: {
    fontFamily: fonts.displaySemiBold,
    fontSize: 52,
    lineHeight: 54,
    letterSpacing: -1.4,
    color: colors.warmIvory,
  },
  metricDenom: {
    fontFamily: fonts.displayMedium,
    fontSize: 30,
    lineHeight: 34,
    color: colors.softSand,
  },
  metricSub: {
    marginLeft: 8,
    fontFamily: fonts.bodyMedium,
    fontSize: 13.5,
    color: colors.softSand,
  },
  segments: {
    flexDirection: 'row',
    gap: 6,
  },
  segment: {
    flex: 1,
    height: 6,
    borderRadius: 99,
  },
  passBottomRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 12,
  },
  passIdLabel: {
    fontFamily: fonts.bodyRegular,
    fontSize: 11.5,
    color: colors.softSand,
    opacity: 0.78,
  },
  passIdVal: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
    color: colors.warmIvory,
    marginTop: 2,
  },
  qrBtn: {
    minHeight: 44,
    paddingHorizontal: 16,
    borderRadius: radius.full,
    backgroundColor: colors.warmIvory,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  qrBtnText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14,
    color: colors.deepEarth,
  },
  todayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
  },
  todayTitle: {
    fontFamily: fonts.displayBold,
    fontSize: 21,
    lineHeight: 27,
    letterSpacing: -0.4,
    color: colors.charcoal,
  },
  todayMeta: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13.5,
    color: colors.mutedText,
    marginTop: 2,
  },
  startBtn: {
    minHeight: 48,
    borderRadius: radius.full,
    backgroundColor: colors.alluvialBrown,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  startBtnText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14.5,
    color: colors.white,
  },
  bookingEntry: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmIvory,
    paddingHorizontal: 16,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  bookingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  bookingIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.deepEarth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookingTitle: {
    fontFamily: fonts.displayBold,
    fontSize: 14,
    color: colors.charcoal,
  },
  bookingSub: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    color: colors.mutedText,
    marginTop: 1,
  },
  occCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmIvory,
    padding: 16,
    gap: 12,
  },
  occTitle: {
    fontFamily: fonts.displayBold,
    fontSize: 15,
    color: colors.charcoal,
  },
  occFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  occDetail: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    color: colors.mutedText,
  },
  occHint: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.darkOlive,
  },
  recentSection: {
    gap: 6,
  },
  sectionTitle: {
    fontFamily: fonts.displayBold,
    fontSize: 18,
    color: colors.charcoal,
  },
  recentList: {
    backgroundColor: colors.warmIvory,
  },
  recentRow: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  recentDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.outlineSoft,
  },
  recentName: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15.5,
    color: colors.charcoal,
  },
  recentRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  recentMeta: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13.5,
    color: colors.mutedText,
  },
});

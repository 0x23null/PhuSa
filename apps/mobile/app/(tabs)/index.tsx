import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { Icon } from '@/components/Icon';
import { LazyMedia } from '@/components/LazyMedia';
import { FadeSlideIn, PressableScale } from '@/components/MotionPrimitives';
import { WeeklyBonusBadge } from '@/components/WeeklyBonusBadge';
import { weeklyBonus } from '@/components/weeklyBonus';
import { MemberBackdrop } from '@/components/MemberBackdrop';
import { PhusaLogo } from '@/components/PhusaLogo';
import { SkiaBarChart } from '@/components/skia/SkiaBarChart';
import { normalVisits, peakVisit, chartLabel, quietHint } from '@/data/visitDensity';
import { FirstFrame } from '@/components/skia/AppSplashOverlay';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, shadows, spacing, tabularNums } from '@/theme/tokens';

const HERO_IMG = require('../../assets/images/abcgym_strength_workout.webp');
const AVATAR_IMG = require('../../assets/images/member_avatar_hai.webp');

export default function HomeScreen() {
  const { width, height } = useWindowDimensions();
  const reportFrame = React.useContext(FirstFrame);
  const router = useRouter();
  const {
    member,
    hydrated,
    splashVisible,
    weeklyGoal,
    completedThisWeek,
    todayPlan,
    history,
    unreadCount,
    activeWorkout,
    setMascotMood,
    startWorkout,
  } = useAppState();

  const bonus = weeklyBonus(completedThisWeek, weeklyGoal);
  const entranceReady = hydrated && !splashVisible;
  const [selectedOccIdx, setSelectedOccIdx] = useState(normalVisits.indexOf(peakVisit));

  const selectedOcc = normalVisits[selectedOccIdx] || peakVisit;
  const estMinutes = Math.max(20, todayPlan.exercises.length * 7 + 3);


  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Header */}
      <FadeSlideIn ready={entranceReady} offsetY={6} style={styles.header}>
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
      </FadeSlideIn>

        <ScrollView
          contentContainerStyle={[styles.scrollContent,activeWorkout?.minimized && {paddingBottom:208}]}
          showsVerticalScrollIndicator={false}
        >
          {/* 02 — Signature Overlapping Hero */}
          <FadeSlideIn ready={entranceReady} delay={55} offsetY={18} style={styles.heroSection}>
            <View style={[styles.heroPhotoWrap, { height: Math.min(231, Math.max(165, height * .26)) }]}>
              <LazyMedia source={HERO_IMG} style={styles.heroPhoto} eager onSettled={() => reportFrame('/')} />
            </View>

            <View style={[styles.passCard, width <= 365 && { marginHorizontal: 6, padding: 16 }]}>
              {/* Sediment contours */}
              <MemberBackdrop />

              <View style={styles.passTopRow}>
                <PhusaLogo width={100} color={colors.warmIvory} />
                <Text style={styles.planLabel}>{member.planName}</Text>
              </View>

              <PressableScale
                style={styles.passMetricWrap}
                scaleTo={.975}
                accessibilityRole="button"
                accessibilityLabel={`Tiến độ, ${completedThisWeek} trên ${weeklyGoal} buổi tuần này`}
                onPress={() => router.push('/progress')}
              >
                <View style={styles.metricRow}>
                  <Text style={[styles.metricHero, tabularNums, bonus ? styles.high : null]}>{completedThisWeek}</Text>
                  <Text style={[styles.metricDenom, tabularNums]}>/{weeklyGoal}</Text>
                  {bonus ? (
                    <WeeklyBonusBadge label={bonus} ready={entranceReady} />
                  ) : (
                    <Text style={styles.metricSub}>buổi tuần này</Text>
                  )}
                  <View style={styles.weeklyArrow}>
                    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                      <Path d="M5 19 19 5 M6 5H19V18" stroke="#FFF2E4" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" />
                    </Svg>
                  </View>
                </View>
                <View style={styles.segments}>
                  {Array.from({ length: weeklyGoal }, (_, i) => (
                    <View
                      key={i}
                      style={[
                        styles.segment,
                        { backgroundColor: bonus ? '#FFCA7B' : i < completedThisWeek ? '#C0D4A1' : colors.richSoil },
                      ]}
                    />
                  ))}
                </View>
              </PressableScale>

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
          </FadeSlideIn>

          {/* 03 — Today's Workout */}
          <FadeSlideIn ready={entranceReady} delay={115} style={styles.todayRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.todayTitle}>{todayPlan.title}</Text>
              <Text style={[styles.todayMeta, tabularNums]}>
                {todayPlan.exercises.length} bài · {estMinutes} phút
              </Text>
            </View>
            <PressableScale
              onPress={() => {
                startWorkout(!activeWorkout);
                router.push(activeWorkout ? { pathname:'/active-workout', params:{ origin:'/' } } : '/active-workout');
              }}
              accessibilityRole="button"
              accessibilityLabel={activeWorkout ? 'Tiếp tục buổi tập' : 'Bắt đầu buổi tập'}
              style={styles.startBtn}
            >
              <Text style={styles.startBtnText}>
                {activeWorkout ? 'Tiếp tục' : 'Bắt đầu'}
              </Text>
              <Icon name="arrow_forward" size={17} color={colors.white} />
            </PressableScale>
          </FadeSlideIn>

          {/* Sample gym entries */}
          <FadeSlideIn ready={entranceReady} delay={180} style={styles.occCard}>
            <View style={styles.occFooter}>
              <Text style={styles.occTitle}>Mật độ phòng</Text>
              <Text style={styles.occDetail}>{chartLabel}</Text>
            </View>
            <SkiaBarChart
              animateWhen={entranceReady}
              height={64}
              gap={8}
              topRadius={4}
              selectedIndex={selectedOccIdx}
              onSelectBar={(idx) => {
                setSelectedOccIdx(idx);
                setMascotMood(normalVisits[idx].isPeak ? 'crowded' : 'idle');
              }}
              data={normalVisits.map((item, idx) => {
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
                {selectedOcc.detail}
              </Text>
              <Text style={styles.occHint}>{quietHint}</Text>
            </View>
          </FadeSlideIn>

          {/* 04 — Recent Activity */}
          <FadeSlideIn ready={entranceReady} delay={240} style={styles.recentSection}>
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
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  heroPhoto: {
    width: '100%',
    height: '100%',
  },
  passCard: {
    marginTop: -64,
    marginHorizontal: 12,
    borderRadius: radius.lg,
    backgroundColor: colors.deepEarth,
    padding: 20,
    gap: 14,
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
    color: '#FFCB99',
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
  high: { color: '#FFCA7B' },
  metricDenom: {
    fontFamily: fonts.displayMedium,
    fontSize: 30,
    lineHeight: 34,
    color: colors.softSand,
  },
  metricSub: {
    flexShrink: 1,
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
  weeklyArrow: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignSelf: 'center',
    marginLeft: 'auto',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff2e421',
  },
  qrBtn: {
    minHeight: 48,
    justifyContent: 'center',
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
    flexWrap: 'wrap',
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

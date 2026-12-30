import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { FadeSlideIn, PressableScale } from '@/components/MotionPrimitives';
import { SkiaBarChart } from '@/components/skia/SkiaBarChart';
import { formatNumberVN, STRENGTH_TRENDS, WEEKLY_VOLUME_DATA } from '@/data/demoData';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, shadows, spacing, tabularNums } from '@/theme/tokens';

type TrendKey = keyof typeof STRENGTH_TRENDS;

const WEEK_DAYS = [
  { label: 'T2', date: '21', done: true },
  { label: 'T3', date: '22', done: false },
  { label: 'T4', date: '23', done: true },
  { label: 'T5', date: '24', done: false },
  { label: 'T6', date: '25', done: true },
  { label: 'T7', date: '26', today: true },
  { label: 'CN', date: '27', future: true },
];

export default function ProgressScreen() {
  const router = useRouter();
  const { history, completedThisWeek, weeklyGoal } = useAppState();
  const [trendKey, setTrendKey] = useState<TrendKey>('bench');
  const trend = STRENGTH_TRENDS[trendKey];
  const minutes =
    760 +
    history
      .filter((item) => item.id.startsWith('session-'))
      .reduce((sum, item) => sum + item.durationMin, 0);
  const tonnes =
    14.8 +
    history.reduce((sum, s) => (s.id.startsWith('session-') ? sum + s.volumeKg / 1000 : sum), 0);
  const label = tonnes.toFixed(1).replace('.', ',');
  const trendMax = Math.max(...trend.points.map((p) => p.value)) * 1.08;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <PressableScale
          accessibilityLabel="Quay lại"
          style={{
            width: 42,
            height: 42,
            borderRadius: 21,
            borderWidth: 1,
            borderColor: colors.outline,
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/profile'))}
        >
          <Icon name="arrow_back" size={20} color={colors.deepEarth} />
        </PressableScale>
        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          style={[styles.title, { flex: 1, fontSize: 23, marginLeft: 10 }]}
        >
          Tiến độ
        </Text>
        <View style={styles.monthPill}>
          <Text style={[styles.monthText, tabularNums]}>Tháng 12/2026</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Monthly Summary Card */}
        <FadeSlideIn delay={0} style={styles.summaryCard}>
          <View style={styles.summaryTop}>
            <View>
              <Text style={styles.summaryLabel}>Tháng này</Text>
              <View style={styles.heroMetricRow}>
                <Text style={[styles.heroNumber, tabularNums]}>{13 + completedThisWeek}</Text>
                <Text style={styles.heroUnit}>buổi</Text>
              </View>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.summaryLabel}>Tổng thời gian</Text>
              <Text style={[styles.summaryTime, tabularNums]}>
                {Math.floor(minutes / 60)} giờ {minutes % 60} phút
              </Text>
            </View>
          </View>

          <View style={styles.weekBlock}>
            <View style={styles.weekHead}>
              <Text style={[styles.weekHeadText, tabularNums]}>Tuần 21/12 – 27/12</Text>
              <Text style={[styles.weekHeadText, tabularNums]}>
                {completedThisWeek} / {weeklyGoal} buổi
              </Text>
            </View>
            <View style={styles.weekGrid}>
              {WEEK_DAYS.map((day) =>
                day.today && completedThisWeek > 3 ? { ...day, done: true } : day
              ).map((d) => (
                <View key={d.label} style={styles.dayCol}>
                  <Text
                    style={[
                      styles.dayLabel,
                      d.today && { color: colors.naturalClay, fontFamily: fonts.bodySemiBold },
                    ]}
                  >
                    {d.label}
                  </Text>
                  <View
                    style={[
                      styles.dayDot,
                      d.done && styles.dayDotDone,
                      d.today && styles.dayDotToday,
                      d.future && styles.dayDotFuture,
                    ]}
                  >
                    {d.done ? (
                      <Icon name="check" size={18} color={colors.charcoal} />
                    ) : (
                      <Text
                        style={[
                          styles.dayNum,
                          tabularNums,
                          d.today && { color: colors.warmIvory, fontFamily: fonts.bodyBold },
                        ]}
                      >
                        {d.date}
                      </Text>
                    )}
                  </View>
                </View>
              ))}
            </View>
          </View>
        </FadeSlideIn>

        {/* Weekly Volume Skia Bar Chart */}
        <FadeSlideIn delay={70} style={styles.section}>
          <Text style={styles.sectionTitle}>Khối lượng tạ theo tuần</Text>
          <View style={styles.chartCard}>
            <View style={styles.chartHead}>
              <Text style={[styles.chartMetric, tabularNums]}>{label} tấn</Text>
              <Text style={[styles.chartDelta, tabularNums]}>
                +{Math.round((tonnes / 13.7 - 1) * 100)}% so với tuần trước
              </Text>
            </View>
            <SkiaBarChart
              height={112}
              gap={12}
              topRadius={8}
              showTopText
              showBottomAxis
              maxValue={Math.max(16, tonnes)}
              data={WEEKLY_VOLUME_DATA.map((w) => ({
                label: w.label,
                value: w.highlight ? tonnes : w.value,
                topText: w.highlight ? label : w.text,
                color: w.highlight ? colors.alluvialBrown : colors.softSand,
                labelColor: w.highlight ? colors.charcoal : colors.mutedText,
                labelBold: w.highlight,
              }))}
            />
          </View>
        </FadeSlideIn>

        {/* Strength Trend Skia Bar Chart */}
        <FadeSlideIn delay={130} style={styles.section}>
          <Text style={styles.sectionTitle}>Xu hướng sức mạnh</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chips}
          >
            {(Object.keys(STRENGTH_TRENDS) as TrendKey[]).map((key) => {
              const active = key === trendKey;
              return (
                <PressableScale
                  key={key}
                  onPress={() => setTrendKey(key)}
                  style={[styles.chip, active && styles.chipActive]}
                >
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>
                    {STRENGTH_TRENDS[key].label}
                  </Text>
                </PressableScale>
              );
            })}
          </ScrollView>
          <View style={styles.chartCard}>
            <View style={styles.chartHead}>
              <Text style={[styles.chartMetric, tabularNums]}>{trend.current}</Text>
              <Text style={[styles.chartDelta, tabularNums]}>{trend.delta}</Text>
            </View>
            <SkiaBarChart
              height={84}
              gap={12}
              topRadius={8}
              showTopText
              showBottomAxis
              maxValue={trendMax}
              data={trend.points.map((p) => {
                const isLast = 'highlight' in p && p.highlight;
                return {
                  label: p.label,
                  value: p.value,
                  topText: p.text,
                  color: isLast ? colors.alluvialBrown : colors.softSand,
                  labelColor: isLast ? colors.alluvialBrown : colors.mutedText,
                  labelBold: isLast,
                };
              })}
            />
          </View>
        </FadeSlideIn>

        {/* Workout History */}
        <FadeSlideIn delay={180} style={styles.section}>
          <Text style={styles.sectionTitle}>Lịch sử tập luyện</Text>
          <View style={styles.historyCard}>
            {history.map((item, idx) => (
              <PressableScale
                key={item.id}
                onPress={() =>
                  router.push({ pathname: '/workout-detail', params: { session: item.id } })
                }
                style={[styles.historyRow, idx > 0 && styles.divider]}
              >
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={styles.historyTitle}>{item.title}</Text>
                  <Text style={[styles.historySub, tabularNums]}>{item.shortDate}</Text>
                </View>
                <Text style={[styles.historyVol, tabularNums]}>
                  {formatNumberVN(item.volumeKg)} kg
                </Text>
                <Icon name="chevron_right" size={19} color={colors.mutedText} />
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
  title: {
    fontFamily: fonts.displayBold,
    fontSize: 30,
    lineHeight: 36,
    letterSpacing: -0.8,
    color: colors.charcoal,
  },
  monthPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.full,
    backgroundColor: 'rgba(233, 216, 197, 0.72)',
  },
  monthText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12.5,
    color: colors.charcoal,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: spacing.navClearance + 24,
    gap: 22,
  },
  summaryCard: {
    borderRadius: radius.lg,
    backgroundColor: colors.deepEarth,
    padding: 20,
    gap: 16,
    ...shadows.elevated,
  },
  summaryTop: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13.5,
    color: colors.softSand,
  },
  heroMetricRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  heroNumber: {
    fontFamily: fonts.displaySemiBold,
    fontSize: 50,
    lineHeight: 52,
    letterSpacing: -1.4,
    color: colors.warmIvory,
  },
  heroUnit: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: colors.naturalClay,
  },
  summaryTime: {
    fontFamily: fonts.displayBold,
    fontSize: 19,
    color: colors.warmIvory,
    marginTop: 4,
  },
  weekBlock: {
    borderTopWidth: 1,
    borderTopColor: colors.richSoil,
    paddingTop: 12,
    gap: 10,
  },
  weekHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  weekHeadText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.softSand,
  },
  weekGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayCol: {
    alignItems: 'center',
    gap: 6,
  },
  dayLabel: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.softSand,
  },
  dayDot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.richSoil,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayDotDone: {
    backgroundColor: colors.sageGreen,
  },
  dayDotToday: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: colors.naturalClay,
  },
  dayDotFuture: {
    backgroundColor: 'rgba(80, 54, 38, 0.5)',
  },
  dayNum: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: 'rgba(233, 216, 197, 0.78)',
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontFamily: fonts.displayBold,
    fontSize: 18,
    color: colors.charcoal,
  },
  chartCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmIvory,
    padding: 18,
    gap: 14,
  },
  chartHead: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  chartMetric: {
    fontFamily: fonts.displayBold,
    fontSize: 26,
    color: colors.charcoal,
  },
  chartDelta: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12.5,
    color: colors.darkOlive,
  },
  chips: {
    gap: 8,
    paddingVertical: 2,
  },
  chip: {
    minHeight: 38,
    paddingHorizontal: 14,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmIvory,
    justifyContent: 'center',
  },
  chipActive: {
    backgroundColor: colors.deepEarth,
    borderColor: colors.deepEarth,
  },
  chipText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.charcoal,
  },
  chipTextActive: {
    fontFamily: fonts.bodySemiBold,
    color: colors.warmIvory,
  },
  historyCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmPaper,
    overflow: 'hidden',
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  divider: {
    borderTopWidth: 1,
    borderTopColor: colors.outlineSoft,
  },
  historyTitle: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 15,
    color: colors.charcoal,
  },
  historySub: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12.5,
    color: colors.mutedText,
  },
  historyVol: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13.5,
    color: colors.deepEarth,
  },
});

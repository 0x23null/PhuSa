import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { FadeSlideIn, PressableScale } from '@/components/MotionPrimitives';
import { ActivityWeek, ActivityCharts } from '@/components/Activity';
import { weeklyMetrics } from '@/data/progressMetrics';
import { formatNumberVN } from '@/data/demoData';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, spacing, tabularNums } from '@/theme/tokens';

export default function ProgressScreen() {
  const router = useRouter();
  const { history, completedThisWeek, weeklyGoal } = useAppState();
  const sessions = history.filter(item => item.id.startsWith('session-'));
  const metrics = weeklyMetrics(
    completedThisWeek, weeklyGoal,
    sessions.reduce((sum, item) => sum + item.volumeKg, 0),
    sessions.reduce((sum, item) => sum + item.durationMin, 0)
  );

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
        <ActivityWeek metrics={metrics} />
        <ActivityCharts metrics={metrics} />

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
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontFamily: fonts.displayBold,
    fontSize: 18,
    color: colors.charcoal,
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

import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/MotionPrimitives';
import { formatNumberVN } from '@/data/demoData';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, tabularNums } from '@/theme/tokens';

export default function WorkoutDetailScreen() {
  const router = useRouter();
  const { session } = useLocalSearchParams<{ session?: string }>();
  const { history, startWorkout } = useAppState();
  const item = history.find((h) => h.id === session) || history[0];

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <PressableScale onPress={() => router.back()} style={styles.backBtn}>
          <Icon name="arrow_back" size={20} color={colors.charcoal} />
        </PressableScale>
        <Text style={styles.title}>Chi tiết buổi tập</Text>
        <View style={{ width: 42 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <Text style={[styles.date, tabularNums]}>{item.dateLabel}</Text>
          <Text style={styles.name}>{item.title}</Text>
          <View style={styles.metrics}>
            <View>
              <Text style={styles.metricLabel}>Thời lượng</Text>
              <Text style={[styles.metricVal, tabularNums]}>{item.durationMin} phút</Text>
            </View>
            <View>
              <Text style={styles.metricLabel}>Số bài</Text>
              <Text style={[styles.metricVal, tabularNums]}>{item.exercises.length} bài</Text>
            </View>
            <View>
              <Text style={styles.metricLabel}>Tổng tạ</Text>
              <Text style={[styles.metricVal, tabularNums]}>
                {formatNumberVN(item.volumeKg)} kg
              </Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Từng bài tập</Text>
        <View style={styles.card}>
          {item.exercises.map((ex, i) => (
            <View key={ex.name} style={[styles.row, i > 0 && styles.divider]}>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={styles.exName}>{ex.name}</Text>
                <Text style={[styles.exSub, tabularNums]}>{ex.summary}</Text>
              </View>
              <Text style={[styles.exVol, tabularNums]}>
                {formatNumberVN(ex.volumeKg)} kg
              </Text>
            </View>
          ))}
        </View>

        <PressableScale
          onPress={() => {
            startWorkout(true);
            router.replace('/active-workout');
          }}
          style={styles.replayBtn}
        >
          <Icon name="replay" size={19} color={colors.warmIvory} />
          <Text style={styles.replayText}>Tập lại</Text>
        </PressableScale>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.warmIvory },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: colors.outline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontFamily: fonts.displayBold, fontSize: 18, color: colors.charcoal },
  content: { paddingHorizontal: 20, paddingBottom: 32, gap: 16 },
  hero: { borderRadius: radius.lg, backgroundColor: colors.deepEarth, padding: 20, gap: 8 },
  date: { fontFamily: fonts.bodyMedium, fontSize: 13, color: colors.naturalClay },
  name: { fontFamily: fonts.displayBold, fontSize: 26, color: colors.warmIvory },
  metrics: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  metricLabel: { fontFamily: fonts.bodyRegular, fontSize: 12, color: colors.softSand },
  metricVal: { fontFamily: fonts.displayBold, fontSize: 18, color: colors.warmIvory, marginTop: 2 },
  sectionTitle: { fontFamily: fonts.displayBold, fontSize: 17, color: colors.charcoal },
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmPaper,
    overflow: 'hidden',
  },
  row: { flexDirection: 'row', alignItems: 'center', padding: 15, gap: 10 },
  divider: { borderTopWidth: 1, borderTopColor: colors.outlineSoft },
  exName: { fontFamily: fonts.bodySemiBold, fontSize: 14.5, color: colors.charcoal },
  exSub: { fontFamily: fonts.bodyRegular, fontSize: 12.5, color: colors.mutedText },
  exVol: { fontFamily: fonts.bodySemiBold, fontSize: 13.5, color: colors.deepEarth },
  replayBtn: {
    minHeight: 50,
    borderRadius: radius.full,
    backgroundColor: colors.deepEarth,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  replayText: { fontFamily: fonts.bodySemiBold, fontSize: 15, color: colors.warmIvory },
});

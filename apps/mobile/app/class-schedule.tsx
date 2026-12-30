import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/MotionPrimitives';
import { SCHEDULE_DAYS } from '@/data/demoData';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, tabularNums } from '@/theme/tokens';

const CATEGORIES = ['Tất cả', 'Yoga', 'Pilates', 'Nhảy'] as const;

export default function ClassScheduleScreen() {
  const router = useRouter();
  const { classes, showToast } = useAppState();
  const [selectedDay, setSelectedDay] = useState(3); // T5 31
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('Tất cả');

  const filtered = classes.filter((c) => category === 'Tất cả' || c.category === category);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <PressableScale onPress={() => router.back()} style={styles.backBtn}>
          <Icon name="arrow_back" size={20} color={colors.charcoal} />
        </PressableScale>
        <Text style={styles.title}>Đặt lịch</Text>
        <PressableScale onPress={() => router.push('/my-bookings')} style={styles.minePill}>
          <Icon name="event_note" size={16} color={colors.charcoal} />
          <Text style={styles.mineText}>Lịch của tôi</Text>
        </PressableScale>
      </View>

      <View style={styles.segmentWrap}>
        <View style={[styles.segBtn, styles.segActive]}>
          <Text style={[styles.segText, styles.segTextActive]}>Lịch lớp</Text>
        </View>
        <PressableScale onPress={() => router.replace('/pt-booking')} style={styles.segBtn}>
          <Text style={styles.segText}>PT 1:1</Text>
        </PressableScale>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Day Selector */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dayRow}>
          {SCHEDULE_DAYS.map((d, i) => {
            const active = i === selectedDay;
            return (
              <PressableScale
                key={d.label}
                onPress={() => setSelectedDay(i)}
                style={[styles.dayPill, active && styles.dayPillActive]}
              >
                <Text style={[styles.dayLbl, active && { color: colors.softSand }]}>{d.label}</Text>
                <Text style={[styles.dayNum, tabularNums, active && { color: colors.warmIvory }]}>
                  {d.day}
                </Text>
              </PressableScale>
            );
          })}
        </ScrollView>

        {/* Category Filter */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catRow}>
          {CATEGORIES.map((cat) => {
            const active = cat === category;
            return (
              <PressableScale
                key={cat}
                onPress={() => setCategory(cat)}
                style={[styles.catChip, active && styles.catChipActive]}
              >
                <Text style={[styles.catText, active && { color: colors.warmIvory }]}>{cat}</Text>
              </PressableScale>
            );
          })}
        </ScrollView>

        {/* Class List */}
        <View style={styles.list}>
          {filtered.map((cls) => (
            <PressableScale
              key={cls.id}
              onPress={() => {
                if (cls.isFull && !cls.isBooked) {
                  showToast('Đã thêm bạn vào danh sách chờ');
                } else {
                  router.push({ pathname: '/class-detail', params: { id: cls.id } });
                }
              }}
              style={styles.card}
            >
              <View style={styles.cardTop}>
                <Text style={[styles.time, tabularNums]}>{cls.time}</Text>
                <View
                  style={[
                    styles.statusPill,
                    cls.isBooked
                      ? styles.pillSage
                      : cls.isFull
                      ? styles.pillSand
                      : styles.pillOutline,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      cls.isBooked
                        ? { color: colors.darkOlive }
                        : cls.isFull
                        ? { color: colors.mutedText }
                        : { color: colors.alluvialBrown },
                    ]}
                  >
                    {cls.isBooked
                      ? 'Đã đặt chỗ'
                      : cls.isFull
                      ? 'Đã đầy'
                      : `Còn ${cls.spotsLeft}/${cls.capacity} chỗ`}
                  </Text>
                </View>
              </View>
              <View style={styles.cardBody}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.className}>{cls.title}</Text>
                  <Text style={styles.classMeta}>
                    {cls.instructor} · {cls.room}
                  </Text>
                </View>
                {cls.isFull && !cls.isBooked ? (
                  <View style={styles.waitlistBtn}>
                    <Text style={styles.waitlistText}>Vào danh sách chờ</Text>
                  </View>
                ) : (
                  <Icon name="chevron_right" size={20} color={colors.mutedText} />
                )}
              </View>
            </PressableScale>
          ))}
        </View>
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
  title: { fontFamily: fonts.displayBold, fontSize: 19, color: colors.charcoal },
  minePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.outline,
  },
  mineText: { fontFamily: fonts.bodySemiBold, fontSize: 12, color: colors.charcoal },
  segmentWrap: {
    marginHorizontal: 20,
    marginBottom: 12,
    flexDirection: 'row',
    padding: 4,
    borderRadius: radius.full,
    backgroundColor: 'rgba(233, 216, 197, 0.72)',
  },
  segBtn: {
    flex: 1,
    minHeight: 38,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segActive: { backgroundColor: colors.deepEarth },
  segText: { fontFamily: fonts.bodySemiBold, fontSize: 13.5, color: colors.mutedText },
  segTextActive: { color: colors.warmIvory },
  content: { paddingHorizontal: 20, paddingBottom: 32, gap: 14 },
  dayRow: { gap: 8 },
  dayPill: {
    width: 50,
    height: 62,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmPaper,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  dayPillActive: { backgroundColor: colors.deepEarth, borderColor: colors.deepEarth },
  dayLbl: { fontFamily: fonts.bodyMedium, fontSize: 11.5, color: colors.mutedText },
  dayNum: { fontFamily: fonts.displayBold, fontSize: 16, color: colors.charcoal },
  catRow: { gap: 8 },
  catChip: {
    minHeight: 36,
    paddingHorizontal: 14,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmPaper,
    justifyContent: 'center',
  },
  catChipActive: { backgroundColor: colors.alluvialBrown, borderColor: colors.alluvialBrown },
  catText: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.charcoal },
  list: { gap: 12 },
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmPaper,
    padding: 16,
    gap: 10,
  },
  cardTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  time: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.alluvialBrown },
  statusPill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.full },
  pillSage: { backgroundColor: colors.oliveSoft },
  pillSand: { backgroundColor: colors.softSand },
  pillOutline: { backgroundColor: 'rgba(212, 154, 115, 0.2)' },
  statusText: { fontFamily: fonts.bodySemiBold, fontSize: 11.5 },
  cardBody: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  className: { fontFamily: fonts.displayBold, fontSize: 17, color: colors.charcoal },
  classMeta: { fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.mutedText, marginTop: 2 },
  waitlistBtn: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: radius.full,
    backgroundColor: colors.softSand,
  },
  waitlistText: { fontFamily: fonts.bodySemiBold, fontSize: 11.5, color: colors.richSoil },
});

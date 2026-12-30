import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { BottomSheetModal, FadeSlideIn, PressableScale } from '@/components/MotionPrimitives';
import { SkiaBarChart } from '@/components/skia/SkiaBarChart';
import { ExerciseItem, OCCUPANCY_DATA, WEEK_SCHEDULE_ITEMS } from '@/data/demoData';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, shadows, spacing, tabularNums } from '@/theme/tokens';

export default function WorkoutTabScreen() {
  const router = useRouter();
  const { todayPlan, ptRemaining, saveRoutine, startWorkout, showToast } = useAppState();

  const [scheduleSheetOpen, setScheduleSheetOpen] = useState(false);
  const [editingEx, setEditingEx] = useState<ExerciseItem | null>(null);
  const [editSets, setEditSets] = useState('3');
  const [editReps, setEditReps] = useState('10');
  const [editWeight, setEditWeight] = useState('0');
  const [selectedOcc, setSelectedOcc] = useState(4);

  const totalSets = todayPlan.exercises.reduce((s, e) => s + e.sets, 0);
  const estMin = Math.max(20, todayPlan.exercises.length * 7 + 3);

  const openExerciseSheet = (ex: ExerciseItem) => {
    setEditingEx(ex);
    setEditSets(String(ex.sets));
    setEditReps(ex.reps);
    setEditWeight(String(ex.weightKg));
  };

  const handleSaveExercise = () => {
    if (!editingEx) return;
    const nextExercises = todayPlan.exercises.map((ex) =>
      ex.id === editingEx.id
        ? {
            ...ex,
            sets: Math.max(1, Number(editSets) || ex.sets),
            reps: editReps.trim() || ex.reps,
            weightKg: Math.max(0, Number(editWeight) || 0),
          }
        : ex
    );
    saveRoutine({ ...todayPlan, exercises: nextExercises });
    setEditingEx(null);
    showToast('Đã lưu thay đổi bài tập');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Tập luyện</Text>
        <View style={styles.headerBtns}>
          <PressableScale
            onPress={() => router.push('/workout-plan')}
            style={styles.planPill}
          >
            <Icon name="edit_note" size={18} color={colors.charcoal} />
            <Text style={styles.planPillText}>Giáo án</Text>
          </PressableScale>
          <PressableScale
            onPress={() => setScheduleSheetOpen(true)}
            style={styles.iconCircle}
            accessibilityLabel="Lịch tập tuần"
          >
            <Icon name="calendar_today" size={18} color={colors.charcoal} />
          </PressableScale>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Today Card */}
        <FadeSlideIn delay={0} style={styles.heroCard}>
          <View style={styles.heroTop}>
            <Text style={styles.heroTag}>Hôm nay · Thứ 7</Text>
            <Text style={[styles.heroMeta, tabularNums]}>
              {todayPlan.exercises.length} bài · {totalSets} hiệp · {estMin} phút
            </Text>
          </View>
          <Text style={styles.heroTitle}>{todayPlan.title}</Text>
          <PressableScale
            onPress={() => {
              startWorkout(false);
              router.push('/active-workout');
            }}
            style={styles.heroCta}
          >
            <Text style={styles.heroCtaText}>Bắt đầu</Text>
            <Icon name="arrow_forward" size={18} color={colors.deepEarth} />
          </PressableScale>
        </FadeSlideIn>

        {/* Booking Entry */}
        <FadeSlideIn delay={60}>
          <PressableScale
            onPress={() => router.push('/class-schedule')}
            style={styles.bookingCard}
          >
            <View style={styles.bookingLeft}>
              <View style={styles.bookingIcon}>
                <Icon name="calendar_month" size={18} color={colors.warmIvory} />
              </View>
              <View>
                <Text style={styles.bookingTitle}>Đặt lịch</Text>
                <Text style={styles.bookingSub}>
                  Lớp nhóm · PT còn {ptRemaining}/10 buổi
                </Text>
              </View>
            </View>
            <Icon name="chevron_right" size={20} color={colors.mutedText} />
          </PressableScale>
        </FadeSlideIn>

        {/* Exercises List */}
        <FadeSlideIn delay={110} style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>Bài tập</Text>
            <PressableScale onPress={() => router.push('/workout-plan')}>
              <Text style={styles.sectionLink}>Chỉnh giáo án</Text>
            </PressableScale>
          </View>
          <View style={styles.listCard}>
            {todayPlan.exercises.map((ex, idx) => (
              <PressableScale
                key={ex.id}
                onPress={() => openExerciseSheet(ex)}
                style={[styles.exRow, idx > 0 && styles.exDivider]}
              >
                <Text style={[styles.exIndex, tabularNums]}>
                  {String(idx + 1).padStart(2, '0')}
                </Text>
                <View style={styles.exBody}>
                  <Text style={styles.exName}>{ex.name}</Text>
                  <Text style={[styles.exMeta, tabularNums]}>
                    {ex.sets} hiệp × {ex.reps}
                  </Text>
                </View>
                <Text style={[styles.exWeight, tabularNums]}>
                  {ex.weightKg > 0 ? `${ex.weightKg} kg` : 'Không tạ'}
                </Text>
                <Icon name="chevron_right" size={19} color={colors.mutedText} />
              </PressableScale>
            ))}
          </View>
        </FadeSlideIn>

        {/* Hourly Crowd Card */}
        <FadeSlideIn delay={160} style={styles.occCard}>
          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitleSm}>Lượt vào theo giờ</Text>
            <Text style={styles.sampleBadge}>Dữ liệu mẫu</Text>
          </View>
          <SkiaBarChart
            height={68}
            gap={8}
            topRadius={5}
            selectedIndex={selectedOcc}
            onSelectBar={setSelectedOcc}
            maxValue={1}
            data={OCCUPANCY_DATA.map((item, idx) => {
              const active = idx === selectedOcc;
              return {
                label: item.hour,
                value: item.ratio,
                color: active
                  ? item.isQuiet
                    ? colors.darkOlive
                    : colors.alluvialBrown
                  : item.isQuiet
                  ? colors.sageGreen
                  : colors.softSand,
                labelColor: active
                  ? item.isQuiet
                    ? colors.darkOlive
                    : colors.alluvialBrown
                  : colors.mutedText,
                labelBold: active,
              };
            })}
          />
          <Text style={[styles.occNote, tabularNums]}>
            {OCCUPANCY_DATA[selectedOcc].hour} · {OCCUPANCY_DATA[selectedOcc].count} lượt · Ít lượt vào hơn lúc 20:30
          </Text>
        </FadeSlideIn>
      </ScrollView>

      {/* Weekly Schedule Sheet */}
      <BottomSheetModal visible={scheduleSheetOpen} onClose={() => setScheduleSheetOpen(false)}>
        <View style={styles.sheetHead}>
          <Text style={styles.sheetTitle}>Lịch tập tuần</Text>
          <PressableScale onPress={() => setScheduleSheetOpen(false)} style={styles.closeBtn}>
            <Icon name="close" size={20} color={colors.charcoal} />
          </PressableScale>
        </View>
        <View style={styles.weekList}>
          {WEEK_SCHEDULE_ITEMS.map((item, i) => (
            <View
              key={item.day}
              style={[
                styles.weekRow,
                i > 0 && styles.exDivider,
                item.today && styles.weekRowToday,
              ]}
            >
              <Text style={[styles.weekDay, item.today && { color: colors.alluvialBrown }]}>
                {item.day}
              </Text>
              <Text
                style={[
                  styles.weekLabel,
                  item.done && { color: colors.darkOlive, fontFamily: fonts.bodySemiBold },
                  item.today && { color: colors.deepEarth, fontFamily: fonts.bodySemiBold },
                ]}
              >
                {item.label}
              </Text>
            </View>
          ))}
        </View>
      </BottomSheetModal>

      {/* Edit Exercise Sheet */}
      <BottomSheetModal visible={Boolean(editingEx)} onClose={() => setEditingEx(null)}>
        <View style={styles.sheetHead}>
          <Text style={styles.sheetTitle} numberOfLines={1}>
            {editingEx?.name}
          </Text>
          <PressableScale onPress={() => setEditingEx(null)} style={styles.closeBtn}>
            <Icon name="close" size={20} color={colors.charcoal} />
          </PressableScale>
        </View>
        <View style={styles.formGrid}>
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Số hiệp</Text>
            <TextInput
              value={editSets}
              onChangeText={setEditSets}
              keyboardType="number-pad"
              style={styles.input}
            />
          </View>
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Số lần</Text>
            <TextInput value={editReps} onChangeText={setEditReps} style={styles.input} />
          </View>
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Mức tạ (kg)</Text>
            <TextInput
              value={editWeight}
              onChangeText={setEditWeight}
              keyboardType="decimal-pad"
              style={styles.input}
            />
          </View>
        </View>
        <PressableScale onPress={handleSaveExercise} style={styles.saveBtn}>
          <Text style={styles.saveBtnText}>Lưu thay đổi</Text>
        </PressableScale>
      </BottomSheetModal>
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
  headerBtns: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  planPill: {
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmIvory,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  planPillText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
    color: colors.charcoal,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmIvory,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: spacing.navClearance + 24,
    gap: 20,
  },
  heroCard: {
    borderRadius: radius.lg,
    backgroundColor: colors.deepEarth,
    padding: 20,
    gap: 12,
    ...shadows.elevated,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroTag: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
    color: colors.naturalClay,
  },
  heroMeta: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12.5,
    color: colors.softSand,
  },
  heroTitle: {
    fontFamily: fonts.displayBold,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.7,
    color: colors.warmIvory,
  },
  heroCta: {
    alignSelf: 'flex-start',
    marginTop: 4,
    minHeight: 46,
    paddingHorizontal: 22,
    borderRadius: radius.full,
    backgroundColor: colors.warmIvory,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  heroCtaText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14.5,
    color: colors.deepEarth,
  },
  bookingCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmIvory,
    paddingHorizontal: 16,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bookingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  bookingIcon: {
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
  },
  section: {
    gap: 10,
  },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontFamily: fonts.displayBold,
    fontSize: 18,
    color: colors.charcoal,
  },
  sectionTitleSm: {
    fontFamily: fonts.displayBold,
    fontSize: 15,
    color: colors.charcoal,
  },
  sectionLink: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13.5,
    color: colors.alluvialBrown,
  },
  sampleBadge: {
    fontFamily: fonts.bodyMedium,
    fontSize: 11.5,
    color: colors.mutedText,
  },
  listCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmPaper,
    overflow: 'hidden',
  },
  exRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  exDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.outlineSoft,
  },
  exIndex: {
    fontFamily: fonts.displayBold,
    fontSize: 13,
    color: colors.alluvialBrown,
    width: 22,
  },
  exBody: {
    flex: 1,
    gap: 2,
  },
  exName: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14.5,
    color: colors.charcoal,
  },
  exMeta: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12.5,
    color: colors.mutedText,
  },
  exWeight: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
    color: colors.deepEarth,
  },
  occCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmIvory,
    padding: 16,
    gap: 12,
  },
  occNote: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12.5,
    color: colors.darkOlive,
  },
  sheetHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 14,
  },
  sheetTitle: {
    flex: 1,
    fontFamily: fonts.displayBold,
    fontSize: 19,
    color: colors.charcoal,
  },
  closeBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.softSand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weekList: {
    gap: 2,
  },
  weekRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 13,
    paddingHorizontal: 8,
    borderRadius: radius.sm,
  },
  weekRowToday: {
    backgroundColor: colors.softSand,
  },
  weekDay: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14,
    color: colors.charcoal,
  },
  weekLabel: {
    fontFamily: fonts.bodyRegular,
    fontSize: 13.5,
    color: colors.mutedText,
  },
  formGrid: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  field: {
    flex: 1,
    gap: 6,
  },
  fieldLabel: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
    color: colors.mutedText,
  },
  input: {
    height: 46,
    borderRadius: radius.default,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.white,
    paddingHorizontal: 12,
    fontFamily: fonts.bodySemiBold,
    fontSize: 15,
    color: colors.charcoal,
  },
  saveBtn: {
    minHeight: 48,
    borderRadius: radius.full,
    backgroundColor: colors.deepEarth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 15,
    color: colors.warmIvory,
  },
});

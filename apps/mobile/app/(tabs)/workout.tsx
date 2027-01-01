import { ExerciseDemo, ExerciseDemoHint } from '@/components/ExerciseDemo';
import { normalVisits, quietVisit, chartLabel } from '@/data/visitDensity';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { BottomSheetModal, FadeSlideIn, PressableScale } from '@/components/MotionPrimitives';
import { SkiaBarChart } from '@/components/skia/SkiaBarChart';
import { ExerciseItem, WEEK_SCHEDULE_ITEMS } from '@/data/demoData';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, shadows, spacing, tabularNums } from '@/theme/tokens';

function ScheduleTraffic() {
  const [selectedOcc, setSelectedOcc] = useState(normalVisits.indexOf(quietVisit));
  return (
    <View style={styles.occCard}>
      <View style={styles.sectionHead}>
        <Text style={styles.sectionTitleSm}>Lượt vào theo giờ</Text>
        <Text style={styles.sampleBadge}>{chartLabel}</Text>
      </View>
      <SkiaBarChart
        height={68}
        gap={8}
        topRadius={5}
        selectedIndex={selectedOcc}
        onSelectBar={setSelectedOcc}
        maxValue={1}
        data={normalVisits.map((item, idx) => {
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
        {normalVisits[selectedOcc].detail}
      </Text>
    </View>
  );
}

export default function WorkoutTabScreen() {
  const { activeWorkout, todayPlan, startWorkout } = useAppState();
  return (
    <WorkoutContent
      todayPlan={todayPlan}
      startWorkout={startWorkout}
      inProgress={!!activeWorkout}
      minimized={!!activeWorkout?.minimized}
    />
  );
}

// Keep app-wide toasts, other tabs and logged sets out of the list render path.
type WorkoutProps = Pick<ReturnType<typeof useAppState>, 'todayPlan' | 'startWorkout'> & {
  inProgress: boolean;
  minimized: boolean;
};
const WorkoutContent = React.memo(function WorkoutContent({
  todayPlan,
  startWorkout,
  inProgress,
  minimized,
}: WorkoutProps) {
  const router = useRouter();

  const [scheduleSheetOpen, setScheduleSheetOpen] = useState(false);
  const [editingEx, setEditingEx] = useState<ExerciseItem | null>(null);
  const totalSets = todayPlan.exercises.reduce((s, e) => s + e.sets, 0);
  const estMin = Math.max(20, todayPlan.exercises.length * 7 + 3);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Tập luyện</Text>
        <View style={styles.headerBtns}>
          <PressableScale onPress={() => router.push('/workout-plan')} style={styles.planPill}>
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
        contentContainerStyle={[styles.content, minimized && { paddingBottom: 208 }]}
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
              router.push(
                inProgress
                  ? { pathname: '/active-workout', params: { origin: '/workout' } }
                  : '/active-workout',
              );
            }}
            accessibilityRole="button"
            accessibilityLabel={inProgress ? 'Tiếp tục buổi tập' : 'Bắt đầu buổi tập'}
            style={styles.heroCta}
          >
            <Text style={styles.heroCtaText}>{inProgress ? 'Tiếp tục' : 'Bắt đầu'}</Text>
            <Icon name="arrow_forward" size={18} color={colors.deepEarth} />
          </PressableScale>
        </FadeSlideIn>

        {/* Exercises List */}
        <FadeSlideIn delay={45} offsetY={8} style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>Bài tập</Text>
            <PressableScale onPress={() => router.push('/workout-plan')}>
              <Text style={styles.sectionLink}>Chỉnh giáo án</Text>
            </PressableScale>
          </View>
          <ExerciseDemoHint />
          <ExerciseList exercises={todayPlan.exercises} onEdit={setEditingEx} />
        </FadeSlideIn>
      </ScrollView>

      {/* Weekly Schedule Sheet */}
      {scheduleSheetOpen && <ScheduleSheet close={() => setScheduleSheetOpen(false)} />}

      {/* Edit Exercise Sheet */}
      {editingEx && <ExerciseEditor editingEx={editingEx} close={() => setEditingEx(null)} />}
    </SafeAreaView>
  );
});

const ExerciseList = React.memo(function ExerciseList({
  exercises,
  onEdit,
}: {
  exercises: ExerciseItem[];
  onEdit: (ex: ExerciseItem) => void;
}) {
  return (
    <View style={styles.listCard}>
      {exercises.map((ex, idx) => (
        <Pressable
          key={ex.id}
          onPress={() => onEdit(ex)}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.exRow,
            idx > 0 && styles.exDivider,
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.exIndex, tabularNums]}>{String(idx + 1).padStart(2, '0')}</Text>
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
        </Pressable>
      ))}
    </View>
  );
});

function ScheduleSheet({ close }: { close: () => void }) {
  return (
    <BottomSheetModal visible onClose={close}>
      <View style={styles.sheetHead}>
        <Text style={styles.sheetTitle}>Lịch tập tuần</Text>
        <PressableScale onPress={close} style={styles.closeBtn}>
          <Icon name="close" size={20} color={colors.charcoal} />
        </PressableScale>
      </View>
      <ScrollView contentContainerStyle={{ gap: 14 }} showsVerticalScrollIndicator={false}>
        <View style={styles.weekList}>
          {WEEK_SCHEDULE_ITEMS.map((item, i) => (
            <View
              key={item.day}
              style={[styles.weekRow, i > 0 && styles.exDivider, item.today && styles.weekRowToday]}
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
        <ScheduleTraffic />
      </ScrollView>
    </BottomSheetModal>
  );
}

function ExerciseEditor({ editingEx, close }: { editingEx: ExerciseItem; close: () => void }) {
  const { todayPlan, saveRoutine, showToast } = useAppState();
  const [editSets, setEditSets] = useState(String(editingEx.sets));
  const [editReps, setEditReps] = useState(editingEx.reps);
  const [editWeight, setEditWeight] = useState(String(editingEx.weightKg).replace('.', ','));

  const handleSaveExercise = () => {
    const weight = Number(editWeight.replace(',', '.'));
    const exercises = todayPlan.exercises.map((ex) =>
      ex.id === editingEx.id
        ? {
            ...ex,
            sets: Math.max(1, Number(editSets) || ex.sets),
            reps: editReps.trim() || ex.reps,
            weightKg: Number.isFinite(weight) ? Math.max(0, weight) : ex.weightKg,
          }
        : ex,
    );
    saveRoutine({ ...todayPlan, exercises });
    close();
    showToast('Đã lưu');
  };
  return (
    <BottomSheetModal visible onClose={close}>
      <View style={styles.sheetHead}>
        <Text style={styles.sheetTitle} numberOfLines={1}>
          {editingEx.name}
        </Text>
        <PressableScale onPress={close} style={styles.closeBtn}>
          <Icon name="close" size={20} color={colors.charcoal} />
        </PressableScale>
      </View>
      <ExerciseDemo exercise={editingEx} />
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
    alignSelf: 'stretch',
    justifyContent: 'center',
    marginTop: 4,
    minHeight: 48,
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
  section: {
    gap: 10,
  },
  sectionHead: {
    flexWrap: 'wrap',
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
  pressed: { backgroundColor: colors.outlineSoft },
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
    paddingVertical: 9,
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

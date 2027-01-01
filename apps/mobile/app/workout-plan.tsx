import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ExercisePicker, mobileEntries } from '@/components/ExercisePicker';
import { includesExercise } from '@/data/exerciseCatalog';
import { Icon } from '@/components/Icon';
import { BottomSheetModal, PressableScale } from '@/components/MotionPrimitives';
import { EXTRA_EXERCISES, ExerciseItem } from '@/data/demoData';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, tabularNums } from '@/theme/tokens';

export default function WorkoutPlanScreen() {
  const router = useRouter();
  const {
    routines,
    selectedRoutineId,
    activeWorkout,
    weeklyGoal,
    selectRoutine,
    saveRoutine,
    createRoutine,
    setWeeklyGoal,
    startWorkout,
    showToast,
  } = useAppState();

  // The running session keeps its own snapshot while the next routine is edited.
  const todayPlan = routines.find(r => r.id === selectedRoutineId) ?? routines[0];
  const [editing, setEditing] = useState<number | null>(null);
  const [title, setTitle] = useState(todayPlan.title);
  const [exercises, setExercises] = useState<ExerciseItem[]>(todayPlan.exercises);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiFocus, setAiFocus] = useState('Toàn thân');
  const [aiGear, setAiGear] = useState('Phòng gym');
  const [aiDur, setAiDur] = useState('30 phút');

  const handleSelectRoutine = (id: string) => {
    selectRoutine(id);
    const found = routines.find((r) => r.id === id);
    if (found) {
      setTitle(found.title);
      setExercises(found.exercises);
    }
  };

  const handleSave = (andStart: boolean) => {
    if (!exercises.length) return showToast('Thêm ít nhất một bài tập');
    const draft = { ...todayPlan, title: title.trim() || todayPlan.title, exercises };
    saveRoutine(draft);
    showToast('Đã lưu giáo án');
    if (andStart) {
      startWorkout(false, draft);
      router.replace('/active-workout');
    }
  };

  const closePicker = () => {
    setPickerOpen(false);
    setEditing(null);
  };
  const applyExercise = (item: ExerciseItem) => {
    setExercises(prev => {
      if (editing !== null) return prev.map((ex, index) => index === editing ? item : ex);
      const entry = mobileEntries.find(e => e.id === item.id);
      return entry && !includesExercise(prev, entry) ? [...prev, item] : prev;
    });
    closePicker();
  };

  const handleUseAiPlan = () => {
    const picked = EXTRA_EXERCISES.slice(0, aiDur === '20 phút' ? 3 : 4);
    const created = createRoutine(`${aiFocus} · ${aiDur}`, picked);
    setTitle(created.title);
    setExercises(created.exercises);
    setAiOpen(false);
    showToast('Đã tạo giáo án gợi ý');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <PressableScale onPress={() => router.back()} style={styles.backBtn}>
          <Icon name="arrow_back" size={20} color={colors.charcoal} />
        </PressableScale>
        <Text style={styles.title}>Giáo án</Text>
        <PressableScale
          onPress={() => {
            const c = createRoutine('Buổi tập mới', todayPlan.exercises.slice(0, 3));
            setTitle(c.title);
            setExercises(c.exercises);
            showToast('Đã tạo giáo án mới');
          }}
          style={styles.newPill}
        >
          <Icon name="add" size={16} color={colors.charcoal} />
          <Text style={styles.newText}>Tạo mới</Text>
        </PressableScale>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.aiRow}>
          <PressableScale onPress={() => setAiOpen(true)} style={styles.aiBtn}>
            <Icon name="autorenew" size={16} color={colors.naturalClay} />
            <Text style={styles.aiBtnText}>Gợi ý giáo án</Text>
          </PressableScale>
          <Text style={styles.aiHint}>Tạo nhanh theo mục tiêu</Text>
        </View>

        <View style={styles.section}>
          <View style={styles.secHead}>
            <Text style={styles.secTitle}>Giáo án đã lưu</Text>
            <Text style={[styles.secMeta, tabularNums]}>{routines.length} giáo án</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pills}>
            {routines.map((r) => {
              const active = r.id === todayPlan.id;
              return (
                <PressableScale
                  key={r.id}
                  onPress={() => handleSelectRoutine(r.id)}
                  style={[styles.pill, active && styles.pillActive]}
                >
                  <Text style={[styles.pillText, active && { color: colors.warmIvory }]}>
                    {r.title}
                  </Text>
                </PressableScale>
              );
            })}
          </ScrollView>
        </View>

        {/* Weekly Goal */}
        <View style={styles.goalRow}>
          <Text style={styles.goalLabel}>Số buổi mỗi tuần</Text>
          <View style={styles.stepper}>
            <PressableScale onPress={() => setWeeklyGoal(weeklyGoal - 1)} style={styles.stepBtn}>
              <Text style={styles.stepSign}>−</Text>
            </PressableScale>
            <Text style={[styles.stepVal, tabularNums]}>{weeklyGoal}</Text>
            <PressableScale onPress={() => setWeeklyGoal(weeklyGoal + 1)} style={styles.stepBtn}>
              <Text style={styles.stepSign}>+</Text>
            </PressableScale>
          </View>
        </View>

        {/* Title Input */}
        <View style={styles.section}>
          <Text style={styles.fieldLabel}>Tên buổi tập</Text>
          <TextInput value={title} onChangeText={setTitle} style={styles.input} />
        </View>

        {/* Exercises */}
        <View style={styles.section}>
          <View style={styles.secHead}>
            <Text style={styles.secTitle}>Bài tập trong giáo án</Text>
            <PressableScale onPress={() => setPickerOpen(true)} style={styles.addExBtn}>
              <Icon name="add_circle" size={18} color={colors.alluvialBrown} />
              <Text style={styles.addExText}>Thêm bài</Text>
            </PressableScale>
          </View>
          <View style={styles.card}>
            {!exercises.length && <Text style={[styles.exMeta,{padding:14}]}>Chọn “Thêm bài” để bắt đầu.</Text>}
            {exercises.map((ex, i) => (
              <View key={`${ex.id}-${i}`} style={[styles.exRow, i > 0 && styles.divider]}>
                <PressableScale accessibilityRole="button" accessibilityLabel={'Chỉnh ' + ex.name}
                  onPress={() => { setEditing(i); setPickerOpen(true); }} style={{ flex: 1 }}>
                  <Text style={styles.exName}>{ex.name}</Text>
                  <Text style={[styles.exMeta, tabularNums]}>
                    {ex.sets} hiệp × {ex.reps} · {ex.weightKg > 0 ? `${ex.weightKg} kg` : 'Không tạ'}
                  </Text>
                </PressableScale>
                <PressableScale accessibilityRole="button" accessibilityLabel={'Xóa ' + ex.name}
                  onPress={() => {
                    setExercises((prev) => prev.filter((_, idx) => idx !== i));
                  }}
                  style={styles.delBtn}
                >
                  <Icon name="delete" size={18} color={colors.mutedText} />
                </PressableScale>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.btnRow}>
          <PressableScale onPress={() => handleSave(false)} style={styles.secondaryBtn}>
            <Text style={styles.secondaryText}>Lưu giáo án</Text>
          </PressableScale>
          <PressableScale onPress={() => handleSave(true)} style={styles.primaryBtn}>
            <Text style={styles.primaryText}>{activeWorkout ? 'Lưu & tiếp tục' : 'Lưu & bắt đầu'}</Text>
            <Icon name="arrow_forward" size={17} color={colors.warmIvory} />
          </PressableScale>
        </View>
      </ScrollView>

      {pickerOpen && (
        <ExercisePicker exercises={exercises} editing={editing === null ? undefined : exercises[editing]}
          onSave={applyExercise} onClose={closePicker} />
      )}

      {/* AI Suggestion Sheet */}
      <BottomSheetModal visible={aiOpen} onClose={() => setAiOpen(false)}>
        <View style={styles.sheetHead}>
          <Text style={styles.sheetTitle}>Gợi ý giáo án (AI mô phỏng)</Text>
          <PressableScale onPress={() => setAiOpen(false)} style={styles.closeBtn}>
            <Icon name="close" size={20} color={colors.charcoal} />
          </PressableScale>
        </View>
        <View style={{ gap: 14 }}>
          <Text style={styles.fieldLabel}>Nhóm cơ mục tiêu</Text>
          <View style={styles.chipRow}>
            {['Toàn thân', 'Thân trên', 'Thân dưới'].map((v) => (
              <PressableScale
                key={v}
                onPress={() => setAiFocus(v)}
                style={[styles.chip, aiFocus === v && styles.chipActive]}
              >
                <Text style={[styles.chipText, aiFocus === v && { color: colors.warmIvory }]}>{v}</Text>
              </PressableScale>
            ))}
          </View>
          <Text style={styles.fieldLabel}>Thiết bị</Text>
          <View style={styles.chipRow}>
            {['Phòng gym', 'Tạ đơn'].map((v) => (
              <PressableScale
                key={v}
                onPress={() => setAiGear(v)}
                style={[styles.chip, aiGear === v && styles.chipActive]}
              >
                <Text style={[styles.chipText, aiGear === v && { color: colors.warmIvory }]}>{v}</Text>
              </PressableScale>
            ))}
          </View>
          <Text style={styles.fieldLabel}>Thời lượng</Text>
          <View style={styles.chipRow}>
            {['20 phút', '30 phút', '45 phút'].map((v) => (
              <PressableScale
                key={v}
                onPress={() => setAiDur(v)}
                style={[styles.chip, aiDur === v && styles.chipActive]}
              >
                <Text style={[styles.chipText, aiDur === v && { color: colors.warmIvory }]}>{v}</Text>
              </PressableScale>
            ))}
          </View>
          <PressableScale onPress={handleUseAiPlan} style={styles.primaryBtn}>
            <Text style={styles.primaryText}>Dùng giáo án</Text>
          </PressableScale>
        </View>
      </BottomSheetModal>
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
  newPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.outline,
  },
  newText: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.charcoal },
  content: { paddingHorizontal: 20, paddingBottom: 32, gap: 18 },
  aiRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  aiBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    minHeight: 40,
    borderRadius: radius.full,
    backgroundColor: colors.deepEarth,
  },
  aiBtnText: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.warmIvory },
  aiHint: { fontFamily: fonts.bodyMedium, fontSize: 12, color: colors.mutedText },
  section: { gap: 8 },
  secHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  secTitle: { flexShrink: 1, fontFamily: fonts.displayBold, fontSize: 16.5, color: colors.charcoal },
  secMeta: { fontFamily: fonts.bodyMedium, fontSize: 13, color: colors.mutedText },
  pills: { gap: 8 },
  pill: {
    minHeight: 42,
    paddingHorizontal: 16,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmPaper,
    justifyContent: 'center',
  },
  pillActive: { backgroundColor: colors.deepEarth, borderColor: colors.deepEarth },
  pillText: { fontFamily: fonts.bodySemiBold, fontSize: 13.5, color: colors.charcoal },
  goalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.outlineSoft,
  },
  goalLabel: { fontFamily: fonts.bodyMedium, fontSize: 15, color: colors.charcoal },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  stepBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: colors.outline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepSign: { fontFamily: fonts.bodySemiBold, fontSize: 18, color: colors.charcoal },
  stepVal: { fontFamily: fonts.displayBold, fontSize: 18, minWidth: 28, textAlign: 'center', color: colors.charcoal },
  fieldLabel: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.mutedText },
  input: {
    height: 48,
    borderRadius: radius.default,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.white,
    paddingHorizontal: 14,
    fontFamily: fonts.bodySemiBold,
    fontSize: 15,
    color: colors.charcoal,
  },
  addExBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  addExText: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.alluvialBrown },
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmPaper,
    overflow: 'hidden',
  },
  exRow: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 10 },
  divider: { borderTopWidth: 1, borderTopColor: colors.outlineSoft },
  exName: { fontFamily: fonts.bodySemiBold, fontSize: 14.5, color: colors.charcoal },
  exMeta: { fontFamily: fonts.bodyRegular, fontSize: 12.5, color: colors.mutedText },
  delBtn: { padding: 10 },
  btnRow: { flexDirection: 'row', gap: 10, marginTop: 4 },
  secondaryBtn: {
    flex: 1,
    minHeight: 50,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.outline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryText: { fontFamily: fonts.bodySemiBold, fontSize: 14, color: colors.charcoal },
  primaryBtn: {
    flex: 1.2,
    minHeight: 50,
    borderRadius: radius.full,
    backgroundColor: colors.deepEarth,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 6,
  },
  primaryText: { fontFamily: fonts.bodySemiBold, fontSize: 14, color: colors.warmIvory },
  sheetHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  sheetTitle: { fontFamily: fonts.displayBold, fontSize: 19, color: colors.charcoal },
  closeBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.softSand, alignItems: 'center', justifyContent: 'center' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: radius.full, borderWidth: 1, borderColor: colors.outline },
  chipActive: { backgroundColor: colors.deepEarth, borderColor: colors.deepEarth },
  chipText: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.charcoal },
});

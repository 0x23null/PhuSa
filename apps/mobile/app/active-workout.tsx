import { ExerciseDemo } from '@/components/ExerciseDemo';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { WorkoutSheet } from '@/components/WorkoutSheet';
import { Icon } from '@/components/Icon';
import { BottomSheetModal, PressableScale } from '@/components/MotionPrimitives';
import { WorkoutClock } from '@/components/WorkoutBar';
import { type ExerciseItem, formatNumberVN } from '@/data/demoData';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, shadows, tabularNums } from '@/theme/tokens';

function RestBanner() {
  const { activeWorkout, adjustRest } = useAppState();
  const until = activeWorkout?.restUntil || 0;
  const [tick, setTick] = useState(Date.now);
  useEffect(() => {
    if (until <= Date.now()) return;
    const timer = setInterval(() => {
      const now = Date.now();
      setTick(now);
      if (now >= until) clearInterval(timer);
    }, 1000);
    return () => clearInterval(timer);
  }, [until]);
  const restSec = Math.ceil((until - Math.max(tick, Date.now())) / 1000);
  return restSec > 0 ? (
    <View style={styles.restBanner}>
      <View>
        <Text style={[styles.restTime, tabularNums]}>{restSec}s</Text>
        <Text style={styles.restTitle}>Nghỉ giữa hiệp</Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <PressableScale onPress={() => adjustRest(15)} style={styles.restBtn}>
          <Text style={styles.restBtnText}>+15s</Text>
        </PressableScale>
        <PressableScale onPress={() => adjustRest(0)} style={styles.skipRestBtn}>
          <Text style={styles.skipRestText}>Bỏ qua</Text>
        </PressableScale>
      </View>
    </View>
  ) : null;
}

export default function ActiveWorkoutScreen() {
  const router = useRouter();
  const {
    todayPlan,
    activeWorkout,
    setCurrentExerciseIndex,
    logWorkoutSet,
    undoWorkoutSet,
    finishWorkout,
    showToast,
  } = useAppState();

  const completed = useRef(false);
  useEffect(() => {
    // Only explicit start/resume actions create sessions. A stale route cannot.
    if (!activeWorkout && !completed.current) router.replace('/workout');
  }, [activeWorkout, router]);

  const [quickOpen, setQuickOpen] = useState(false);
  const [switchOpen, setSwitchOpen] = useState(false);
  const [finishOpen, setFinishOpen] = useState(false);
  const exercises = todayPlan.exercises;
  const curIdx = Math.min(activeWorkout?.currentExerciseIndex ?? 0, exercises.length - 1);
  const curEx = exercises[curIdx];
  const unit = curEx.reps.includes('giây') ? 'giây' : 'lần';
  const nextEx = exercises[curIdx + 1];
  const loggedSets = activeWorkout?.setsByExercise[curEx.id] ?? [];

  const handleQuickLog = (w: number, r: number) => {
    logWorkoutSet(curEx.id, w, r);
    setQuickOpen(false);
    showToast(`Đã ghi ${w > 0 ? `${w} kg × ` : ''}${r} ${unit}`);
  };

  const volume = finishOpen
    ? Object.values(activeWorkout?.setsByExercise || {}).reduce(
        (sum, sets) => sets.reduce((kg, set) => kg + set.weightKg * set.reps, sum),
        0,
      )
    : 0;

  const handleComplete = () => {
    if (!activeWorkout || completed.current) return;
    completed.current = true;
    finishWorkout();
    setFinishOpen(false);
    router.replace('/progress');
  };

  return (
    <WorkoutSheet onFinish={() => setFinishOpen(true)}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Progress Indicator */}
        <View style={styles.progressRow}>
          <Text style={[styles.progLabel, tabularNums]}>
            Bài {curIdx + 1} / {exercises.length}
          </Text>
          <Text style={[styles.progLabel, tabularNums]}>
            Hiệp {Math.min(loggedSets.length + 1, curEx.sets)} / {curEx.sets}
          </Text>
        </View>

        <View style={{ flexDirection: 'row', gap: 6, marginTop: -8 }}>
          {exercises.map((exercise, i) => (
            <View
              key={exercise.id}
              style={{
                flex: 1,
                height: 6,
                borderRadius: 3,
                backgroundColor: i <= curIdx ? colors.alluvialBrown : colors.outline,
              }}
            />
          ))}
        </View>
        {/* Rest Timer Banner */}
        <RestBanner />

        {/* Active Exercise Card */}
        <View style={styles.heroCard}>
          <View style={styles.heroTop}>
            <Text style={styles.activeTag}>Đang thực hiện</Text>
            <PressableScale onPress={() => setSwitchOpen(true)}>
              <Text style={styles.switchText}>Đổi bài</Text>
            </PressableScale>
          </View>
          <Text style={styles.exName}>{curEx.name}</Text>
          <Text style={[styles.exTarget, tabularNums]}>
            Mục tiêu: {curEx.sets} hiệp × {curEx.reps} ·{' '}
            {curEx.weightKg > 0 ? `${curEx.weightKg} kg` : 'Không tạ'}
          </Text>

          <ExerciseDemo exercise={curEx} dark />
          {/* Logged Sets */}
          <View style={styles.setsWrap}>
            {loggedSets.length > 0 &&
              loggedSets.map((s, i) => (
                <View key={s.id} style={styles.setRow}>
                  <Text style={[styles.setIdx, tabularNums]}>Hiệp {i + 1}</Text>
                  <Text style={[styles.setVal, tabularNums]}>
                    {s.weightKg > 0 ? `${s.weightKg} kg × ` : ''}
                    {s.reps} {unit}
                  </Text>
                  <Icon name="check_circle" size={18} color={colors.sageGreen} filled />
                </View>
              ))}
          </View>
        </View>

        {/* Controls */}
        <View style={styles.controlsRow}>
          <PressableScale onPress={() => setQuickOpen(true)} style={styles.quickBtn}>
            <Text style={styles.quickText}>Nhập nhanh</Text>
          </PressableScale>
          <PressableScale
            onPress={() =>
              handleQuickLog(curEx.weightKg, Number(curEx.reps.match(/\d+/g)?.pop() || 10))
            }
            style={styles.addSetBtn}
          >
            <Icon name="add" size={20} color={colors.warmIvory} />
            <Text style={styles.addSetText}>Thêm hiệp</Text>
          </PressableScale>
        </View>

        {loggedSets.length > 0 ? (
          <PressableScale onPress={() => undoWorkoutSet(curEx.id)} style={styles.undoRow}>
            <Icon name="undo" size={17} color={colors.mutedText} />
            <Text style={styles.undoText}>Hoàn tác hiệp</Text>
          </PressableScale>
        ) : null}

        {/* Next Exercise */}
        {nextEx ? (
          <PressableScale
            onPress={() => setCurrentExerciseIndex(curIdx + 1)}
            style={styles.nextCard}
          >
            <View>
              <Text style={styles.nextLabel}>Bài tiếp theo</Text>
              <Text style={styles.nextTitle}>{nextEx.name}</Text>
            </View>
            <Icon name="chevron_right" size={22} color={colors.mutedText} />
          </PressableScale>
        ) : null}
      </ScrollView>

      {/* Quick Log Sheet */}
      {quickOpen && (
        <QuickLog curEx={curEx} handleQuickLog={handleQuickLog} close={() => setQuickOpen(false)} />
      )}

      {/* Switch Exercise Sheet */}
      <BottomSheetModal visible={switchOpen} onClose={() => setSwitchOpen(false)}>
        <View style={styles.sheetHead}>
          <Text style={styles.sheetTitle}>Chuyển bài tập</Text>
          <PressableScale onPress={() => setSwitchOpen(false)} style={styles.closeBtn}>
            <Icon name="close" size={20} color={colors.charcoal} />
          </PressableScale>
        </View>
        {switchOpen &&
          exercises.map((ex, i) => (
            <PressableScale
              key={ex.id}
              onPress={() => {
                setCurrentExerciseIndex(i);
                setSwitchOpen(false);
              }}
              style={[styles.switchRow, i > 0 && styles.divider]}
            >
              <Text style={[styles.switchName, i === curIdx && { color: colors.alluvialBrown }]}>
                {i + 1}. {ex.name}
              </Text>
              {i === curIdx ? <Icon name="check" size={18} color={colors.alluvialBrown} /> : null}
            </PressableScale>
          ))}
      </BottomSheetModal>

      {/* Finish Sheet */}
      <BottomSheetModal visible={finishOpen} onClose={() => setFinishOpen(false)}>
        <View style={styles.sheetHead}>
          <Text style={styles.sheetTitle}>Tổng kết</Text>
          <PressableScale onPress={() => setFinishOpen(false)} style={styles.closeBtn}>
            <Icon name="close" size={20} color={colors.charcoal} />
          </PressableScale>
        </View>
        <View style={styles.summaryGrid}>
          <View style={styles.sumBox}>
            <Text style={styles.sumLabel}>Thời gian</Text>
            <Text style={[styles.sumVal, tabularNums]}>
              {finishOpen && <WorkoutClock start={activeWorkout?.startedAt} />}
            </Text>
          </View>
          <View style={styles.sumBox}>
            <Text style={styles.sumLabel}>Tổng tạ</Text>
            <Text style={[styles.sumVal, tabularNums]}>{formatNumberVN(volume)} kg</Text>
          </View>
        </View>
        <PressableScale onPress={handleComplete} style={styles.primaryBtn}>
          <Text style={styles.primaryText}>Hoàn thành buổi tập</Text>
        </PressableScale>
      </BottomSheetModal>
    </WorkoutSheet>
  );
}

function QuickLog({
  curEx,
  handleQuickLog,
  close,
}: {
  curEx: ExerciseItem;
  handleQuickLog: (weight: number, reps: number) => void;
  close: () => void;
}) {
  const [weightInput, setWeightInput] = useState(String(curEx.weightKg).replace('.', ','));
  const [repsInput, setRepsInput] = useState(curEx.reps.match(/\d+/g)?.pop() || '10');
  return (
    <BottomSheetModal visible onClose={close}>
      <View style={styles.sheetHead}>
        <Text style={styles.sheetTitle}>Nhập nhanh hiệp tập</Text>
        <PressableScale onPress={close} style={styles.closeBtn}>
          <Icon name="close" size={20} color={colors.charcoal} />
        </PressableScale>
      </View>
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: 14 }}>
        <PressableScale
          onPress={() => handleQuickLog(curEx.weightKg, 10)}
          style={styles.presetPill}
        >
          <Text style={[styles.presetText, tabularNums]}>{curEx.weightKg} kg × 10</Text>
        </PressableScale>
        <PressableScale
          onPress={() => handleQuickLog(curEx.weightKg + 2.5, 8)}
          style={styles.presetPill}
        >
          <Text style={[styles.presetText, tabularNums]}>{curEx.weightKg + 2.5} kg × 8</Text>
        </PressableScale>
      </View>
      <View style={{ flexDirection: 'row', gap: 10, marginBottom: 14 }}>
        <View style={{ flex: 1, gap: 6 }}>
          <Text style={styles.fieldLabel}>Mức tạ (kg)</Text>
          <TextInput
            value={weightInput}
            onChangeText={setWeightInput}
            keyboardType="decimal-pad"
            style={styles.input}
          />
        </View>
        <View style={{ flex: 1, gap: 6 }}>
          <Text style={styles.fieldLabel}>{curEx.reps.includes('giây') ? 'Số giây' : 'Số lần'}</Text>
          <TextInput
            value={repsInput}
            onChangeText={setRepsInput}
            keyboardType="number-pad"
            style={styles.input}
          />
        </View>
      </View>
      <PressableScale
        onPress={() =>
          handleQuickLog(Number(weightInput.replace(',', '.')) || 0, Number(repsInput) || 10)
        }
        style={styles.primaryBtn}
      >
        <Text style={styles.primaryText}>Ghi hiệp</Text>
      </PressableScale>
    </BottomSheetModal>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 20, paddingBottom: 32, gap: 16 },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between' },
  progLabel: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.mutedText },
  restBanner: {
    borderRadius: radius.lg,
    backgroundColor: colors.oliveSoft,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  restTime: { fontFamily: fonts.displayBold, fontSize: 28, color: colors.darkOlive },
  restTitle: { fontFamily: fonts.bodySemiBold, fontSize: 14, color: colors.charcoal },
  restSub: { fontFamily: fonts.bodyRegular, fontSize: 12, color: colors.mutedText },
  restBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.full,
    backgroundColor: colors.white,
  },
  restBtnText: { fontFamily: fonts.bodySemiBold, fontSize: 12.5, color: colors.darkOlive },
  skipRestBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.full,
    backgroundColor: colors.darkOlive,
  },
  skipRestText: { fontFamily: fonts.bodySemiBold, fontSize: 12.5, color: colors.white },
  heroCard: {
    borderRadius: radius.lg,
    backgroundColor: colors.deepEarth,
    padding: 20,
    gap: 10,
    ...shadows.elevated,
  },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  activeTag: { fontFamily: fonts.bodySemiBold, fontSize: 12.5, color: colors.copperBright },
  switchText: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.naturalClay },
  exName: { fontFamily: fonts.displayBold, fontSize: 24, lineHeight: 30, color: colors.warmIvory },
  exTarget: { fontFamily: fonts.bodyMedium, fontSize: 13.5, color: colors.softSand },
  setsWrap: { marginTop: 8, gap: 8 },
  noSets: { fontFamily: fonts.bodyRegular, fontSize: 13, color: 'rgba(233,216,197,0.72)' },
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.richSoil,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  setIdx: { fontFamily: fonts.bodyMedium, fontSize: 13, color: colors.softSand },
  setVal: { fontFamily: fonts.bodySemiBold, fontSize: 14, color: colors.warmIvory },
  controlsRow: { flexDirection: 'row', gap: 10 },
  quickBtn: {
    flex: 1,
    minHeight: 52,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmPaper,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickText: { fontFamily: fonts.bodySemiBold, fontSize: 14.5, color: colors.charcoal },
  addSetBtn: {
    flex: 1.3,
    minHeight: 52,
    borderRadius: radius.full,
    backgroundColor: colors.alluvialBrown,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  addSetText: { fontFamily: fonts.bodySemiBold, fontSize: 15, color: colors.warmIvory },
  undoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 6,
  },
  undoText: { fontFamily: fonts.bodyMedium, fontSize: 13, color: colors.mutedText },
  nextCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmPaper,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  nextLabel: { fontFamily: fonts.bodyMedium, fontSize: 12, color: colors.mutedText },
  nextTitle: { fontFamily: fonts.displayBold, fontSize: 16, color: colors.charcoal },
  sheetHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sheetTitle: { fontFamily: fonts.displayBold, fontSize: 19, color: colors.charcoal },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.softSand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  presetPill: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radius.full,
    backgroundColor: colors.softSand,
  },
  presetText: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.deepEarth },
  fieldLabel: { fontFamily: fonts.bodySemiBold, fontSize: 12.5, color: colors.mutedText },
  input: {
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.white,
    paddingHorizontal: 12,
    fontFamily: fonts.bodySemiBold,
    fontSize: 15,
    color: colors.charcoal,
  },
  primaryBtn: {
    minHeight: 48,
    borderRadius: radius.full,
    backgroundColor: colors.deepEarth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryText: { fontFamily: fonts.bodySemiBold, fontSize: 15, color: colors.warmIvory },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  divider: { borderTopWidth: 1, borderTopColor: colors.outlineSoft },
  switchName: { fontFamily: fonts.bodySemiBold, fontSize: 15, color: colors.charcoal },
  summaryGrid: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  sumBox: {
    flex: 1,
    borderRadius: 16,
    backgroundColor: colors.softSand,
    padding: 14,
    gap: 4,
  },
  sumLabel: { fontFamily: fonts.bodyMedium, fontSize: 12, color: colors.mutedText },
  sumVal: { fontFamily: fonts.displayBold, fontSize: 20, color: colors.deepEarth },
});

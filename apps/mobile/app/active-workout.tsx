import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { BottomSheetModal, PressableScale } from '@/components/MotionPrimitives';
import { formatElapsed, formatNumberVN } from '@/data/demoData';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, shadows, tabularNums } from '@/theme/tokens';

export default function ActiveWorkoutScreen() {
  const router = useRouter();
  const {
    todayPlan,
    activeWorkout,
    startWorkout,
    minimizeWorkout,
    setCurrentExerciseIndex,
    logWorkoutSet,
    undoWorkoutSet,
    finishWorkout,
    showToast,
  } = useAppState();

  useEffect(() => {
    if (!activeWorkout) {
      startWorkout(false);
    }
  }, []);

  const [restSec, setRestSec] = useState(0);
  const [quickOpen, setQuickOpen] = useState(false);
  const [switchOpen, setSwitchOpen] = useState(false);
  const [finishOpen, setFinishOpen] = useState(false);
  const [weightInput, setWeightInput] = useState('60');
  const [repsInput, setRepsInput] = useState('10');

  useEffect(() => {
    if (restSec <= 0) return;
    const id = setInterval(() => setRestSec((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [restSec > 0]);

  const exercises = todayPlan.exercises;
  const curIdx = Math.min(activeWorkout?.currentExerciseIndex ?? 0, exercises.length - 1);
  const curEx = exercises[curIdx];
  const nextEx = exercises[curIdx + 1];
  const loggedSets = activeWorkout?.setsByExercise[curEx.id] ?? [];

  const handleMinimize = () => {
    minimizeWorkout();
    router.back();
  };

  const handleQuickLog = (w: number, r: number) => {
    logWorkoutSet(curEx.id, w, r);
    setRestSec(60);
    setQuickOpen(false);
    showToast(`Đã ghi ${w > 0 ? `${w} kg × ` : ''}${r} lần`);
  };

  const handleComplete = () => {
    const saved = finishWorkout();
    setFinishOpen(false);
    router.replace({ pathname: '/workout-detail', params: { session: saved.id } });
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Top Bar */}
      <View style={styles.header}>
        <PressableScale onPress={handleMinimize} style={styles.iconBtn} accessibilityLabel="Thu gọn buổi tập">
          <Icon name="expand_more" size={24} color={colors.charcoal} />
        </PressableScale>
        <View style={{ alignItems: 'center' }}>
          <Text style={styles.headerTitle}>{activeWorkout?.routineTitle || todayPlan.title}</Text>
          <Text style={[styles.timer, tabularNums]}>
            {formatElapsed(activeWorkout?.elapsedSec ?? 0)}
          </Text>
        </View>
        <PressableScale onPress={() => setFinishOpen(true)} style={styles.finishPill}>
          <Text style={styles.finishText}>Kết thúc</Text>
        </PressableScale>
      </View>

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

        {/* Rest Timer Banner */}
        {restSec > 0 ? (
          <View style={styles.restBanner}>
            <View>
              <Text style={[styles.restTime, tabularNums]}>{restSec}s</Text>
              <Text style={styles.restTitle}>Nghỉ giữa hiệp</Text>
              <Text style={styles.restSub}>Chuẩn bị cho hiệp tiếp theo</Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <PressableScale onPress={() => setRestSec((s) => s + 15)} style={styles.restBtn}>
                <Text style={styles.restBtnText}>+15s</Text>
              </PressableScale>
              <PressableScale onPress={() => setRestSec(0)} style={styles.skipRestBtn}>
                <Text style={styles.skipRestText}>Bỏ qua</Text>
              </PressableScale>
            </View>
          </View>
        ) : null}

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

          {/* Logged Sets */}
          <View style={styles.setsWrap}>
            {loggedSets.length === 0 ? (
              <Text style={styles.noSets}>Chưa có hiệp nào được ghi.</Text>
            ) : (
              loggedSets.map((s, i) => (
                <View key={s.id} style={styles.setRow}>
                  <Text style={[styles.setIdx, tabularNums]}>Hiệp {i + 1}</Text>
                  <Text style={[styles.setVal, tabularNums]}>
                    {s.weightKg > 0 ? `${s.weightKg} kg × ` : ''}
                    {s.reps} lần
                  </Text>
                  <Icon name="check_circle" size={18} color={colors.sageGreen} filled />
                </View>
              ))
            )}
          </View>
        </View>

        {/* Controls */}
        <View style={styles.controlsRow}>
          <PressableScale
            onPress={() => {
              setWeightInput(String(curEx.weightKg || 60));
              setRepsInput('10');
              setQuickOpen(true);
            }}
            style={styles.quickBtn}
          >
            <Text style={styles.quickText}>Nhập nhanh</Text>
          </PressableScale>
          <PressableScale
            onPress={() => handleQuickLog(curEx.weightKg, 10)}
            style={styles.addSetBtn}
          >
            <Icon name="add" size={20} color={colors.warmIvory} />
            <Text style={styles.addSetText}>Thêm hiệp</Text>
          </PressableScale>
        </View>

        {loggedSets.length > 0 ? (
          <PressableScale
            onPress={() => undoWorkoutSet(curEx.id)}
            style={styles.undoRow}
          >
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
      <BottomSheetModal visible={quickOpen} onClose={() => setQuickOpen(false)}>
        <View style={styles.sheetHead}>
          <Text style={styles.sheetTitle}>Nhập nhanh hiệp tập</Text>
          <PressableScale onPress={() => setQuickOpen(false)} style={styles.closeBtn}>
            <Icon name="close" size={20} color={colors.charcoal} />
          </PressableScale>
        </View>
        <View style={{ flexDirection: 'row', gap: 8, marginBottom: 14 }}>
          <PressableScale
            onPress={() => handleQuickLog(curEx.weightKg || 60, 10)}
            style={styles.presetPill}
          >
            <Text style={[styles.presetText, tabularNums]}>{curEx.weightKg || 60} kg × 10</Text>
          </PressableScale>
          <PressableScale
            onPress={() => handleQuickLog((curEx.weightKg || 60) + 2.5, 8)}
            style={styles.presetPill}
          >
            <Text style={[styles.presetText, tabularNums]}>
              {(curEx.weightKg || 60) + 2.5} kg × 8
            </Text>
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
            <Text style={styles.fieldLabel}>Số lần</Text>
            <TextInput
              value={repsInput}
              onChangeText={setRepsInput}
              keyboardType="number-pad"
              style={styles.input}
            />
          </View>
        </View>
        <PressableScale
          onPress={() => handleQuickLog(Number(weightInput) || 0, Number(repsInput) || 10)}
          style={styles.primaryBtn}
        >
          <Text style={styles.primaryText}>Ghi hiệp</Text>
        </PressableScale>
      </BottomSheetModal>

      {/* Switch Exercise Sheet */}
      <BottomSheetModal visible={switchOpen} onClose={() => setSwitchOpen(false)}>
        <View style={styles.sheetHead}>
          <Text style={styles.sheetTitle}>Chuyển bài tập</Text>
          <PressableScale onPress={() => setSwitchOpen(false)} style={styles.closeBtn}>
            <Icon name="close" size={20} color={colors.charcoal} />
          </PressableScale>
        </View>
        {exercises.map((ex, i) => (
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
          <Text style={styles.sheetTitle}>Hoàn thành buổi tập?</Text>
          <PressableScale onPress={() => setFinishOpen(false)} style={styles.closeBtn}>
            <Icon name="close" size={20} color={colors.charcoal} />
          </PressableScale>
        </View>
        <View style={styles.summaryGrid}>
          <View style={styles.sumBox}>
            <Text style={styles.sumLabel}>Thời gian</Text>
            <Text style={[styles.sumVal, tabularNums]}>
              {formatElapsed(activeWorkout?.elapsedSec ?? 2700)}
            </Text>
          </View>
          <View style={styles.sumBox}>
            <Text style={styles.sumLabel}>Tổng tạ</Text>
            <Text style={[styles.sumVal, tabularNums]}>{formatNumberVN(4340)} kg</Text>
          </View>
        </View>
        <PressableScale onPress={handleComplete} style={styles.primaryBtn}>
          <Text style={styles.primaryText}>Lưu buổi tập</Text>
        </PressableScale>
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
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: colors.outline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { fontFamily: fonts.displayBold, fontSize: 15, color: colors.charcoal },
  timer: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.alluvialBrown },
  finishPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.full,
    backgroundColor: colors.deepEarth,
  },
  finishText: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.warmIvory },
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
  activeTag: { fontFamily: fonts.bodySemiBold, fontSize: 12.5, color: colors.sageGreen },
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
  undoRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 6 },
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
  sheetHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  sheetTitle: { fontFamily: fonts.displayBold, fontSize: 19, color: colors.charcoal },
  closeBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.softSand, alignItems: 'center', justifyContent: 'center' },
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
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14 },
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

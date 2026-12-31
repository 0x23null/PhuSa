import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { parseMetric } from '@/components/memberMetrics';
import { Icon } from '@/components/Icon';
import { LazyMedia } from '@/components/LazyMedia';
import { PressableScale } from '@/components/MotionPrimitives';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, tabularNums } from '@/theme/tokens';

const AVATAR_IMG = require('../assets/images/member_avatar_hai.webp');
const GOALS = ['Tăng cơ', 'Giữ dáng', 'Sức bền'] as const;

export default function EditProfileScreen() {
  const router = useRouter();
  const { member, updateMember, showToast } = useAppState();
  const [name, setName] = useState(member.name);
  const [height, setHeight] = useState(String(member.heightCm));
  const [weight, setWeight] = useState(String(member.weightKg));
  const [goal, setGoal] = useState<(typeof GOALS)[number]>(member.goal);

  const handleSave = () => {
    updateMember({
      name: name.trim() || member.name,
      heightCm: parseMetric('height', height, member.heightCm),
      weightKg: parseMetric('weight', weight, member.weightKg),
      goal,
    });
    showToast('Đã lưu thông tin hồ sơ.');
    router.back();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <PressableScale onPress={() => router.back()} style={styles.backBtn}>
          <Icon name="arrow_back" size={20} color={colors.charcoal} />
        </PressableScale>
        <Text style={styles.title}>Sửa hồ sơ</Text>
        <View style={{ width: 42 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <LazyMedia source={AVATAR_IMG} style={styles.avatar} eager />
          <View>
            <Text style={styles.name}>{member.name}</Text>
            <Text style={[styles.sub, tabularNums]}>
              ID: {member.memberId} · {member.planName}
            </Text>
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Tên hiển thị</Text>
          <TextInput value={name} onChangeText={setName} style={styles.input} />
        </View>

        <View style={{ flexDirection: 'row', gap: 12 }}>
          <View style={[styles.field, { flex: 1 }]}>
            <Text style={styles.label}>Chiều cao (cm)</Text>
            <TextInput value={height} onChangeText={setHeight} keyboardType="number-pad" style={styles.input} />
          </View>
          <View style={[styles.field, { flex: 1 }]}>
            <Text style={styles.label}>Cân nặng (kg)</Text>
            <TextInput value={weight} onChangeText={setWeight} keyboardType="decimal-pad" style={styles.input} />
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Mục tiêu chính</Text>
          <View style={styles.chipRow}>
            {GOALS.map((g) => {
              const active = g === goal;
              return (
                <PressableScale
                  key={g}
                  onPress={() => setGoal(g)}
                  style={[styles.chip, active && styles.chipActive]}
                >
                  <Text style={[styles.chipText, active && { color: colors.warmIvory }]}>{g}</Text>
                </PressableScale>
              );
            })}
          </View>
        </View>

        <PressableScale onPress={handleSave} style={styles.saveBtn}>
          <Text style={styles.saveText}>Lưu thay đổi</Text>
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
  title: { fontFamily: fonts.displayBold, fontSize: 19, color: colors.charcoal },
  content: { paddingHorizontal: 20, paddingBottom: 32, gap: 18 },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatar: { width: 64, height: 64, borderRadius: 32, borderWidth: 1, borderColor: colors.outline },
  name: { fontFamily: fonts.displayBold, fontSize: 20, color: colors.charcoal },
  sub: { fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.mutedText },
  field: { gap: 6 },
  label: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.charcoal },
  input: {
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.white,
    paddingHorizontal: 14,
    fontFamily: fonts.bodySemiBold,
    fontSize: 15,
    color: colors.charcoal,
  },
  chipRow: { flexDirection: 'row', gap: 8 },
  chip: {
    flex: 1,
    minHeight: 44,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmPaper,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: { backgroundColor: colors.deepEarth, borderColor: colors.deepEarth },
  chipText: { fontFamily: fonts.bodySemiBold, fontSize: 13.5, color: colors.charcoal },
  saveBtn: {
    marginTop: 8,
    minHeight: 52,
    borderRadius: radius.full,
    backgroundColor: colors.deepEarth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveText: { fontFamily: fonts.bodySemiBold, fontSize: 15, color: colors.warmIvory },
});

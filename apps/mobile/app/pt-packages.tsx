import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { BottomSheetModal, PressableScale } from '@/components/MotionPrimitives';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, tabularNums } from '@/theme/tokens';

const PACKS = [
  { id: '5b', count: 5, price: '3.250.000đ', per: '650.000đ/b', pill: 'Làm quen', days: '30 ngày', ref: 'PHUSA PT0842 5B' },
  { id: '10b', count: 10, price: '5.900.000đ', per: '590.000đ/b', pill: 'Phổ biến · -9%', days: '60 ngày', ref: 'PHUSA PT0842 10B' },
  { id: '20b', count: 20, price: '10.800.000đ', per: '540.000đ/b', pill: '-17%', days: '120 ngày', ref: 'PHUSA PT0842 20B' },
];

export default function PtPackagesScreen() {
  const router = useRouter();
  const { member, ptRemaining, addPtSessions, showSedimentReveal } = useAppState();
  const [selectedId, setSelectedId] = useState('10b');
  const [compareOpen, setCompareOpen] = useState(false);

  const pack = PACKS.find((p) => p.id === selectedId) || PACKS[1];

  const handleConfirm = () => {
    addPtSessions(pack.count);
    showSedimentReveal({
      badge: 'Mua gói PT thành công',
      title: `Đã cộng ${pack.count} buổi PT 1:1`,
      description: `Gói PT của ${member.name} đã sẵn sàng đặt lịch tại Phù Sa.`,
      ctaLabel: 'Đặt lịch PT ngay',
      onCta: () => router.replace('/pt-booking'),
    });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.tier}>Gói PT 1:1</Text>
        <PressableScale onPress={() => router.back()} style={styles.closeBtn}>
          <Icon name="close" size={20} color={colors.warmIvory} />
        </PressableScale>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Tập cùng huấn luyện viên</Text>
        <Text style={[styles.sub, tabularNums]}>Đang còn {ptRemaining}/10 buổi PT trong tài khoản.</Text>

        <View style={styles.benefits}>
          {[
            { icon: 'assignment' as const, text: 'Đánh giá chỉ số cơ thể và giáo án cá nhân hóa' },
            { icon: 'accessibility_new' as const, text: 'Chỉnh tư thế Squat, Deadlift an toàn từng hiệp' },
            { icon: 'event_available' as const, text: 'Đặt lịch linh hoạt với huấn luyện viên yêu thích' },
            { icon: 'pause_circle' as const, text: 'Bảo lưu buổi tập tối đa 30 ngày khi bận' },
          ].map((b) => (
            <View key={b.text} style={styles.benefitRow}>
              <Icon name={b.icon} size={19} color={colors.naturalClay} />
              <Text style={styles.benefitText}>{b.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.packGrid}>
          {PACKS.map((p) => {
            const active = p.id === selectedId;
            return (
              <PressableScale
                key={p.id}
                onPress={() => setSelectedId(p.id)}
                style={[styles.packCard, active && styles.packCardActive]}
              >
                <Text style={[styles.pill, active && { color: colors.deepEarth }]}>{p.pill}</Text>
                <Text style={[styles.count, tabularNums, active && { color: colors.deepEarth }]}>
                  {p.count} <Text style={styles.unit}>buổi</Text>
                </Text>
                <Text style={[styles.price, tabularNums, active && { color: colors.deepEarth }]}>
                  {p.price}
                </Text>
                <Text style={[styles.per, tabularNums, active && { color: colors.mutedText }]}>
                  {p.per}
                </Text>
              </PressableScale>
            );
          })}
        </View>

        <View style={styles.rowBetween}>
          <Text style={styles.incTitle}>Bao gồm trong gói PT</Text>
          <PressableScale onPress={() => setCompareOpen(true)}>
            <Text style={styles.incLink}>So sánh gói</Text>
          </PressableScale>
        </View>

        {[
          'Mỗi buổi 60 phút kèm trực tiếp 1:1',
          'Đổi lịch miễn phí trước giờ tập 2 tiếng',
          `Hạn sử dụng ${pack.days} · Bảo lưu tối đa 30 ngày`,
        ].map((t) => (
          <View key={t} style={styles.incRow}>
            <Icon name="check_circle" size={18} color={colors.sageGreen} filled />
            <Text style={styles.incText}>{t}</Text>
          </View>
        ))}

        <Text style={[styles.finePrint, tabularNums]}>
          Thanh toán {pack.price} một lần qua VietQR ({pack.ref}). Giao dịch mô phỏng.
        </Text>
      </ScrollView>

      <View style={styles.footer}>
        <PressableScale onPress={handleConfirm} style={styles.ctaBtn}>
          <Text style={styles.ctaText}>Xác nhận mua demo · {pack.price}</Text>
        </PressableScale>
      </View>

      <BottomSheetModal visible={compareOpen} onClose={() => setCompareOpen(false)} dark>
        <View style={styles.rowBetween}>
          <Text style={[styles.incTitle, { fontSize: 18 }]}>So sánh gói PT</Text>
          <PressableScale onPress={() => setCompareOpen(false)} style={styles.closeBtn}>
            <Icon name="close" size={19} color={colors.warmIvory} />
          </PressableScale>
        </View>
        {PACKS.map((p, i) => (
          <View key={p.id} style={[styles.cmpRow, i > 0 && { borderTopWidth: 1, borderTopColor: colors.richSoil }]}>
            <Text style={{ flex: 1, color: colors.warmIvory, fontFamily: fonts.bodySemiBold }}>{p.count} buổi</Text>
            <Text style={[{ flex: 1, textAlign: 'center', color: colors.naturalClay, fontFamily: fonts.bodyMedium }, tabularNums]}>{p.per}</Text>
            <Text style={[{ flex: 0.8, textAlign: 'right', color: colors.softSand, fontFamily: fonts.bodyRegular }, tabularNums]}>{p.days}</Text>
          </View>
        ))}
      </BottomSheetModal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.deepEarth },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  tier: { fontFamily: fonts.bodySemiBold, fontSize: 14, color: colors.naturalClay },
  closeBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(248, 245, 239, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { paddingHorizontal: 20, paddingBottom: 24, gap: 15 },
  title: { fontFamily: fonts.displayBold, fontSize: 28, color: colors.warmIvory },
  sub: { fontFamily: fonts.bodyMedium, fontSize: 13.5, color: colors.softSand },
  benefits: { gap: 10 },
  benefitRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  benefitText: { flex: 1, fontFamily: fonts.bodyMedium, fontSize: 14, color: colors.warmIvory },
  packGrid: { flexDirection: 'row', gap: 8, marginTop: 4 },
  packCard: {
    flex: 1,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.richSoil,
    backgroundColor: 'rgba(80, 54, 38, 0.55)',
    padding: 12,
    gap: 5,
  },
  packCardActive: { backgroundColor: colors.warmIvory, borderColor: colors.warmIvory },
  pill: { fontFamily: fonts.bodySemiBold, fontSize: 10.5, color: colors.naturalClay },
  count: { fontFamily: fonts.displayBold, fontSize: 22, color: colors.warmIvory },
  unit: { fontFamily: fonts.bodyMedium, fontSize: 12 },
  price: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.warmIvory },
  per: { fontFamily: fonts.bodyRegular, fontSize: 11, color: colors.softSand },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  incTitle: { fontFamily: fonts.displayBold, fontSize: 15, color: colors.warmIvory },
  incLink: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.naturalClay },
  incRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  incText: { fontFamily: fonts.bodyRegular, fontSize: 13.5, color: colors.softSand },
  finePrint: { fontFamily: fonts.bodyRegular, fontSize: 12, color: 'rgba(233,216,197,0.7)' },
  footer: { paddingHorizontal: 20, paddingBottom: 16, paddingTop: 6 },
  ctaBtn: {
    minHeight: 52,
    borderRadius: radius.full,
    backgroundColor: colors.warmIvory,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: { fontFamily: fonts.bodySemiBold, fontSize: 15, color: colors.deepEarth },
  cmpRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14 },
});

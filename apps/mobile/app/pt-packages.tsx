import { Payment } from '@/components/Payment';
import { BenefitCarousel, PaywallEmblem, PaywallHeader, PaywallOptions, PaywallPerks, PaywallRestore } from '@/components/PaywallDesign';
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

  const [qrStep, setQrStep] = useState(false);
  const pack = PACKS.find((p) => p.id === selectedId) || PACKS[1];

  const handleConfirm = () => {
    addPtSessions(pack.count);
    showSedimentReveal({
      motion: 'compact',
      badge: 'Mua gói PT thành công',
      title: `Đã cộng ${pack.count} buổi PT 1:1`,
      description: `Gói PT của ${member.name} đã sẵn sàng đặt lịch tại Phù Sa.`,
      ctaLabel: 'Đặt lịch PT ngay',
      onCta: () => router.replace('/pt-booking'),
    });
  };

  if (qrStep) return <Payment planLabel={`PT 1:1 · ${pack.count} buổi`} price={pack.price} reference={pack.ref} onBack={() => setQrStep(false)} onConfirm={handleConfirm} />;

  return (
    <SafeAreaView style={styles.safe}>
      <PaywallHeader label="Gói PT 1:1" close={() => router.back()} />
      <ScrollView contentContainerStyle={styles.content}>
        <PaywallEmblem />
        <Text style={styles.title}>Tập cùng huấn luyện viên</Text>
        <Text style={[styles.sub, tabularNums]}>Bạn còn {ptRemaining} buổi PT</Text>
        <BenefitCarousel benefits={[
          { icon: 'assignment', text: 'Đánh giá chỉ số cơ thể và giáo án cá nhân hóa' },
          { icon: 'accessibility_new', text: 'Chỉnh tư thế Squat, Deadlift an toàn từng hiệp' },
          { icon: 'event_available', text: 'Đặt lịch linh hoạt với huấn luyện viên yêu thích' },
          { icon: 'pause_circle', text: 'Bảo lưu buổi tập tối đa 30 ngày khi bận' },
        ]} />
        <PaywallOptions selected={selectedId} onSelect={setSelectedId} options={PACKS.map(p => ({ ...p, amount: String(p.count), unit: 'buổi', popular: p.id === '10b', pill: p.id === '10b' ? '-9%' : p.pill }))} />
        <PaywallPerks heading="Bao gồm trong gói PT" onCompare={() => setCompareOpen(true)} items={[
          'Mỗi buổi 60 phút kèm trực tiếp 1:1',
          'Đổi lịch miễn phí trước giờ tập 2 tiếng',
          `Hạn sử dụng ${pack.days} · Bảo lưu tối đa 30 ngày`,
        ]} />
        <Text style={[styles.finePrint, tabularNums]}>Thanh toán {pack.price} một lần qua VietQR cho {pack.count} buổi PT 1:1 · Thời hạn sử dụng {pack.days}. Đổi PT hoặc bảo lưu tại quầy.</Text>
        <PaywallRestore summary={`Tài khoản trên máy còn ${ptRemaining} buổi PT.`} />
      </ScrollView>

      <View style={styles.footer}>
        <PressableScale onPress={() => setQrStep(true)} style={styles.ctaBtn}>
          <Text style={styles.ctaText}>Tiếp tục thanh toán</Text>
        </PressableScale>
      </View>

      <BottomSheetModal visible={compareOpen} onClose={() => setCompareOpen(false)}>
        <View style={styles.rowBetween}>
          <Text style={[styles.incTitle, { fontSize: 18 }]}>So sánh gói PT</Text>
          <PressableScale onPress={() => setCompareOpen(false)} accessibilityLabel="Đóng" style={styles.closeBtn}>
            <Icon name="close" size={19} color={colors.deepEarth} />
          </PressableScale>
        </View>
        <View style={styles.cmpRow}>
          <Text style={[styles.cmpHead, {flex: 1}]}>Gói</Text>
          <Text style={[styles.cmpHead, {flex: 1, textAlign: 'center'}]}>Đơn giá/buổi</Text>
          <Text style={[styles.cmpHead, {flex: .8, textAlign: 'right'}]}>Hạn</Text>
        </View>
        {PACKS.map((p, i) => (
          <View key={p.id} style={[styles.cmpRow, i > 0 && { borderTopWidth: 1, borderTopColor: colors.outlineSoft }]}>
            <Text style={{ flex: 1, color: colors.deepEarth, fontFamily: fonts.bodySemiBold }}>{p.count} buổi</Text>
            <Text style={[{ flex: 1, textAlign: 'center', color: colors.darkOlive, fontFamily: fonts.bodyMedium }, tabularNums]}>{p.per}</Text>
            <Text style={[{ flex: 0.8, textAlign: 'right', color: colors.richSoil, fontFamily: fonts.bodyRegular }, tabularNums]}>{p.days}</Text>
          </View>
        ))}
      </BottomSheetModal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.deepEarth },
  closeBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.warmIvory,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { paddingHorizontal: 20, paddingBottom: 24, gap: 15 },
  title: { fontFamily: fonts.displayBold, fontSize: 26, lineHeight: 32, textAlign: 'center', color: colors.warmIvory },
  sub: { fontFamily: fonts.bodyMedium, fontSize: 13.5, color: colors.softSand, textAlign: 'center' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  incTitle: { fontFamily: fonts.displayBold, fontSize: 15, color: colors.deepEarth },
  finePrint: { fontFamily: fonts.bodyRegular, fontSize: 12, textAlign: 'center', color: colors.softSand },
  footer: { paddingHorizontal: 20, paddingBottom: 16, paddingTop: 12, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#E9D8C533' },
  ctaBtn: {
    minHeight: 52,
    borderRadius: radius.full,
    backgroundColor: colors.warmIvory,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: { fontFamily: fonts.bodySemiBold, fontSize: 15, color: colors.deepEarth },
  cmpHead: { color: colors.richSoil, fontFamily: fonts.bodySemiBold, fontSize: 13 },
  cmpRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14 },
});

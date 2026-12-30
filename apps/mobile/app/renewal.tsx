import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Payment } from '@/components/Payment';
import { BenefitCarousel, PaywallEmblem, PaywallHeader, PaywallOptions, PaywallPerks, PaywallRestore } from '@/components/PaywallDesign';
import { Icon } from '@/components/Icon';
import { BottomSheetModal, PressableScale } from '@/components/MotionPrimitives';
import { renewalPeriod, useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, tabularNums } from '@/theme/tokens';

const PLANS = [
  { id: '1m', months: 1, title: '1', unit: 'tháng', price: '890.000đ', per: '890.000đ/th', pill: 'Linh hoạt', ref: 'PHUSA PS0842 1M' },
  { id: '3m', months: 3, title: '3', unit: 'tháng', price: '2.400.000đ', per: '800.000đ/th', pill: 'Phổ biến · -10%', ref: 'PHUSA PS0842 3M', popular: true },
  { id: '6m', months: 6, title: '6', unit: 'tháng', price: '4.200.000đ', per: '700.000đ/th', pill: '-21%', ref: 'PHUSA PS0842 6M' },
];

export default function RenewalScreen() {
  const router = useRouter();
  const { member, extendMembership, showSedimentReveal } = useAppState();
  const [selectedId, setSelectedId] = useState('3m');
  const [compareOpen, setCompareOpen] = useState(false);
  const [qrStep, setQrStep] = useState(false);

  const plan = PLANS.find((p) => p.id === selectedId) || PLANS[1];

  const { expiry } = renewalPeriod(member.expiryDate, plan.months);

  const handleSuccess = () => {
    extendMembership(plan.months);
    showSedimentReveal({
      motion: 'compact',
      badge: 'Gia hạn thành công',
      title: `Đã gia hạn thêm ${plan.months} tháng`,
      description: `Thẻ Premium của ${member.name} có hiệu lực đến ${expiry}.`,
      ctaLabel: 'Xem thẻ QR thành viên',
      onCta: () => router.replace('/qr-pass'),
    });
  };

  if (qrStep) return <Payment planLabel={`Premium · ${plan.months} tháng`} price={plan.price} reference={plan.ref} onBack={() => setQrStep(false)} onConfirm={handleSuccess} />;

  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe}>
        <PaywallHeader label="Premium" close={() => router.back()} />
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <PaywallEmblem />
          <Text style={styles.title}>Gia hạn Premium</Text>
          <BenefitCarousel benefits={[
            { icon: 'self_improvement', text: 'Ưu tiên giữ chỗ lớp Yoga giờ cao điểm' },
            { icon: 'fitness_center', text: '2 buổi PT mỗi tháng' },
            { icon: 'pause_circle', text: 'Bảo lưu tối đa 14 ngày' },
            { icon: 'trending_up', text: 'Trợ lý nhắc lịch và gợi ý tăng tạ' },
          ]} />
          <PaywallOptions selected={selectedId} onSelect={setSelectedId} options={PLANS.map(p => ({ ...p, amount: p.title, pill: p.popular ? '-10%' : p.pill }))} />
          <PaywallPerks heading="Bao gồm trong gói đã chọn" onCompare={() => setCompareOpen(true)} items={[
            'Toàn quyền vào phòng không giới hạn',
            'Ưu tiên giữ chỗ lớp Yoga & Pilates',
            `${plan.months * 2} buổi PT trong kỳ + bảo lưu tối đa ${plan.months === 1 ? 7 : 14} ngày`,
          ]} />
          <Text style={[styles.finePrint, tabularNums]}>
            Thanh toán {plan.price} một lần qua VietQR · Gia hạn đến {expiry}. Hủy hoặc bảo lưu ở mục Cá nhân trước khi thẻ hết hạn.
          </Text>
          <PaywallRestore summary={`Thẻ Premium trên máy có hiệu lực đến ${member.expiryDate}.`} />
        </ScrollView>

          <View style={styles.footer}>
            <PressableScale onPress={() => setQrStep(true)} style={styles.ctaBtn}>
              <Text style={styles.ctaText}>Tiếp tục thanh toán</Text>
            </PressableScale>
          </View>

        <BottomSheetModal visible={compareOpen} onClose={() => setCompareOpen(false)}>
          <View style={styles.sheetHead}>
            <Text style={[styles.sheetTitle, { color: colors.deepEarth }]}>So sánh gói</Text>
            <PressableScale onPress={() => setCompareOpen(false)} accessibilityLabel="Đóng" style={styles.closeBtn}>
              <Icon name="close" size={19} color={colors.deepEarth} />
            </PressableScale>
          </View>
          {[
            ['Quyền lợi', 'Cơ bản', 'Premium'],
            ['Vào phòng bằng QR', '✓', '✓'],
            ['Ưu tiên lớp Yoga', '—', '✓'],
            ['2 buổi PT / tháng', '—', '✓'],
            ['Bảo lưu tối đa', '7 ngày', '14 ngày'],
          ].map(([label, basic, prem], i) => (
            <View key={label} style={[styles.cmpRow, i > 0 && { borderTopWidth: 1, borderTopColor: colors.outlineSoft }]}>
              <Text style={{ flex: 1.5, color: colors.richSoil, fontFamily: fonts.bodyMedium, fontSize: 13.5 }}>{label}</Text>
              <Text style={{ flex: 0.7, textAlign: 'center', color: colors.richSoil, fontFamily: fonts.bodyRegular, fontSize: 13 }}>{basic}</Text>
              <Text style={{ flex: 0.8, textAlign: 'center', color: colors.darkOlive, fontFamily: fonts.bodyBold, fontSize: 13 }}>{prem}</Text>
            </View>
          ))}
        </BottomSheetModal>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.deepEarth },
  safe: { flex: 1 },
  closeBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.warmIvory,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { paddingHorizontal: 20, paddingBottom: 24, gap: 18 },
  title: { fontFamily: fonts.displayBold, fontSize: 26, lineHeight: 32, textAlign: 'center', color: colors.warmIvory, letterSpacing: -0.7 },
  finePrint: { fontFamily: fonts.bodyRegular, fontSize: 12, lineHeight: 18, textAlign: 'center', color: colors.softSand },
  footer: { paddingHorizontal: 20, paddingBottom: 16, paddingTop: 12, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#E9D8C533' },
  ctaBtn: {
    minHeight: 52,
    borderRadius: radius.full,
    backgroundColor: colors.warmIvory,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: { fontFamily: fonts.bodySemiBold, fontSize: 15.5, color: colors.deepEarth },
  sheetHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sheetTitle: { fontFamily: fonts.displayBold, fontSize: 19 },
  cmpRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
});

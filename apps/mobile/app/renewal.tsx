import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Payment } from '@/components/Payment';
import Svg, { Path } from 'react-native-svg';
import { Icon } from '@/components/Icon';
import { BottomSheetModal, PressableScale } from '@/components/MotionPrimitives';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, tabularNums } from '@/theme/tokens';

const PLANS = [
  { id: '1m', months: 1, title: '1', unit: 'tháng', price: '890.000đ', per: '890.000đ/th', pill: 'Linh hoạt', expiry: '19/02/2027', ref: 'PHUSA PS0842 1M' },
  { id: '3m', months: 3, title: '3', unit: 'tháng', price: '2.400.000đ', per: '800.000đ/th', pill: 'Phổ biến · -10%', expiry: '19/04/2027', ref: 'PHUSA PS0842 3M', popular: true },
  { id: '6m', months: 6, title: '6', unit: 'tháng', price: '4.200.000đ', per: '700.000đ/th', pill: '-21%', expiry: '19/07/2027', ref: 'PHUSA PS0842 6M' },
];

export default function RenewalScreen() {
  const router = useRouter();
  const { member, extendMembership, showSedimentReveal } = useAppState();
  const [selectedId, setSelectedId] = useState('3m');
  const [compareOpen, setCompareOpen] = useState(false);
  const [qrStep, setQrStep] = useState(false);

  const plan = PLANS.find((p) => p.id === selectedId) || PLANS[1];

  const handleSuccess = () => {
    extendMembership(plan.months, plan.expiry);
    showSedimentReveal({
      badge: 'Gia hạn thành công',
      title: `Đã gia hạn thêm ${plan.months} tháng`,
      description: `Thẻ Premium của ${member.name} có hiệu lực đến ${plan.expiry}.`,
      ctaLabel: 'Xem thẻ QR thành viên',
      onCta: () => router.replace('/qr-pass'),
    });
  };

  if (qrStep) return <Payment price={plan.price} reference={plan.ref} onBack={() => setQrStep(false)} onConfirm={handleSuccess} />;

  return (
    <View style={styles.root}>
      {/* Sediment stream backdrop */}
      <Svg viewBox="0 0 390 200" fill="none" style={styles.streamSvg} pointerEvents="none">
        <Path d="M-20 130C60 70 150 165 250 105C315 65 360 80 410 55" stroke="#D49A73" strokeWidth={2.5} strokeOpacity={0.55} />
        <Path d="M-20 160C72 108 164 185 268 134C328 104 370 112 410 92" stroke="#986446" strokeWidth={1.8} strokeOpacity={0.65} />
      </Svg>

      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <Text style={styles.tier}>Premium</Text>
          <PressableScale onPress={() => router.back()} style={styles.closeBtn}>
            <Icon name="close" size={20} color={colors.warmIvory} />
          </PressableScale>
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Gia hạn Premium</Text>

              <View style={styles.planGrid}>
                {PLANS.map((p) => {
                  const active = p.id === selectedId;
                  return (
                    <PressableScale
                      key={p.id}
                      onPress={() => setSelectedId(p.id)}
                      style={[styles.planCard, active && styles.planCardActive]}
                    >
                      <Text style={[styles.planPill, active && { color: colors.deepEarth }]}>
                        {p.pill}
                      </Text>
                      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 3 }}>
                        <Text style={[styles.planNum, tabularNums, active && { color: colors.deepEarth }]}>
                          {p.title}
                        </Text>
                        <Text style={[styles.planUnit, active && { color: colors.richSoil }]}>
                          {p.unit}
                        </Text>
                      </View>
                      <Text style={[styles.planPrice, tabularNums, active && { color: colors.deepEarth }]}>
                        {p.price}
                      </Text>
                      <Text style={[styles.planPer, tabularNums, active && { color: colors.mutedText }]}>
                        {p.per}
                      </Text>
                    </PressableScale>
                  );
                })}
              </View>

              <View style={styles.incHead}>
                <Text style={styles.incTitle}>Bao gồm trong gói đã chọn</Text>
                <PressableScale onPress={() => setCompareOpen(true)}>
                  <Text style={styles.incLink}>So sánh gói</Text>
                </PressableScale>
              </View>

              <View style={styles.incList}>
                {[
                  'Toàn quyền vào phòng không giới hạn',
                  'Ưu tiên giữ chỗ lớp Yoga & Pilates',
                  `${plan.months * 2} buổi PT · Bảo lưu tối đa ${plan.months === 1 ? 7 : 14} ngày`,
                  'Trợ lý gợi ý mức tạ và nhắc lịch tập',
                ].map((t) => (
                  <View key={t} style={styles.incRow}>
                    <Icon name="check_circle" size={18} color={colors.sageGreen} filled />
                    <Text style={styles.incText}>{t}</Text>
                  </View>
                ))}
              </View>

              <Text style={[styles.finePrint, tabularNums]}>
                VietQR · {plan.price} một lần · Đến {plan.expiry}
              </Text>
        </ScrollView>

          <View style={styles.footer}>
            <PressableScale onPress={() => setQrStep(true)} style={styles.ctaBtn}>
              <Text style={styles.ctaText}>Tiếp tục thanh toán</Text>
            </PressableScale>
          </View>

        <BottomSheetModal visible={compareOpen} onClose={() => setCompareOpen(false)} dark>
          <View style={styles.sheetHead}>
            <Text style={[styles.sheetTitle, { color: colors.warmIvory }]}>So sánh gói</Text>
            <PressableScale onPress={() => setCompareOpen(false)} style={styles.closeBtn}>
              <Icon name="close" size={19} color={colors.warmIvory} />
            </PressableScale>
          </View>
          {[
            ['Vào phòng bằng QR', '✓', '✓'],
            ['Ưu tiên lớp Yoga', '—', '✓'],
            ['2 buổi PT / tháng', '—', '✓'],
            ['Bảo lưu tối đa', '7 ngày', '14 ngày'],
          ].map(([label, basic, prem], i) => (
            <View key={label} style={[styles.cmpRow, i > 0 && { borderTopWidth: 1, borderTopColor: colors.richSoil }]}>
              <Text style={{ flex: 1.5, color: colors.softSand, fontFamily: fonts.bodyMedium, fontSize: 13.5 }}>{label}</Text>
              <Text style={{ flex: 0.7, textAlign: 'center', color: colors.softSand, fontFamily: fonts.bodyRegular, fontSize: 13 }}>{basic}</Text>
              <Text style={{ flex: 0.8, textAlign: 'center', color: colors.naturalClay, fontFamily: fonts.bodyBold, fontSize: 13 }}>{prem}</Text>
            </View>
          ))}
        </BottomSheetModal>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.deepEarth },
  streamSvg: { position: 'absolute', top: 0, left: 0, right: 0, height: 200 },
  safe: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  tier: { fontFamily: fonts.bodySemiBold, fontSize: 14, color: colors.naturalClay, letterSpacing: 0.6 },
  closeBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(248, 245, 239, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { paddingHorizontal: 20, paddingBottom: 24, gap: 18 },
  title: { fontFamily: fonts.displayBold, fontSize: 30, color: colors.warmIvory, letterSpacing: -0.7 },
  benefitsBox: { gap: 12 },
  benefitRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  benefitIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.richSoil,
    alignItems: 'center',
    justifyContent: 'center',
  },
  benefitText: { flex: 1, fontFamily: fonts.bodyMedium, fontSize: 14.5, color: colors.warmIvory },
  planGrid: { flexDirection: 'row', gap: 8 },
  planCard: {
    flex: 1,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.richSoil,
    backgroundColor: 'rgba(80, 54, 38, 0.55)',
    padding: 12,
    gap: 5,
  },
  planCardActive: {
    backgroundColor: colors.warmIvory,
    borderColor: colors.warmIvory,
  },
  planPill: { fontFamily: fonts.bodySemiBold, fontSize: 10.5, color: colors.naturalClay },
  planNum: { fontFamily: fonts.displayBold, fontSize: 24, color: colors.warmIvory },
  planUnit: { fontFamily: fonts.bodyMedium, fontSize: 12, color: colors.softSand },
  planPrice: { fontFamily: fonts.bodyBold, fontSize: 13.5, color: colors.warmIvory, marginTop: 2 },
  planPer: { fontFamily: fonts.bodyRegular, fontSize: 11, color: colors.softSand },
  incHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  incTitle: { fontFamily: fonts.displayBold, fontSize: 15, color: colors.warmIvory },
  incLink: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.naturalClay },
  incList: { gap: 9 },
  incRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  incText: { fontFamily: fonts.bodyRegular, fontSize: 13.5, color: colors.softSand },
  finePrint: { fontFamily: fonts.bodyRegular, fontSize: 12, lineHeight: 18, color: 'rgba(233,216,197,0.7)' },
  footer: { paddingHorizontal: 20, paddingBottom: 16, paddingTop: 6 },
  ctaBtn: {
    minHeight: 52,
    borderRadius: radius.full,
    backgroundColor: colors.warmIvory,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: { fontFamily: fonts.bodySemiBold, fontSize: 15.5, color: colors.deepEarth },
  qrCard: {
    borderRadius: 22,
    backgroundColor: colors.warmIvory,
    padding: 20,
    alignItems: 'center',
    gap: 12,
  },
  qrTitle: { fontFamily: fonts.displayBold, fontSize: 17, color: colors.deepEarth },
  qrAmount: { fontFamily: fonts.displayBold, fontSize: 28, color: colors.alluvialBrown },
  qrInner: { padding: 14, borderRadius: 18, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.outline },
  qrWarn: { fontFamily: fonts.bodyMedium, fontSize: 11.5, color: colors.mutedText, textAlign: 'center' },
  qrMetaBox: { width: '100%', gap: 8, paddingTop: 8, borderTopWidth: 1, borderTopColor: colors.outlineSoft },
  qrMetaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  qrLbl: { fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.mutedText },
  qrVal: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.deepEarth },
  confirmPayBtn: {
    width: '100%',
    minHeight: 50,
    borderRadius: radius.full,
    backgroundColor: colors.deepEarth,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  confirmPayText: { fontFamily: fonts.bodySemiBold, fontSize: 14.5, color: colors.warmIvory },
  failLink: { paddingVertical: 6 },
  failLinkText: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.danger },
  sheetHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sheetTitle: { fontFamily: fonts.displayBold, fontSize: 19 },
  cmpRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
});

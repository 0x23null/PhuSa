import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { Icon } from '@/components/Icon';
import { LazyMedia } from '@/components/LazyMedia';
import { BottomSheetModal, FadeSlideIn, PressableScale } from '@/components/MotionPrimitives';
import { PhusaLogo } from '@/components/PhusaLogo';
import { CHECKIN_HISTORY, PAYMENT_RECEIPTS } from '@/data/demoData';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, shadows, spacing, tabularNums } from '@/theme/tokens';

const AVATAR_IMG = require('../../assets/images/member_avatar_hai.webp');

export default function ProfileTabScreen() {
  const router = useRouter();
  const { activeWorkout, completedThisWeek, weeklyGoal, member, unreadCount, prefs, updateMember, updatePrefs, setIsSignedIn, showToast } =
    useAppState();

  const membershipActive = member.daysLeft > 0;

  const [metricsOpen, setMetricsOpen] = useState(false);
  const [visitsOpen, setVisitsOpen] = useState(false);
  const [receipt, setReceipt] = useState<(typeof PAYMENT_RECEIPTS)[number] | null>(null);
  const [notifOpen, setNotifOpen] = useState(false);

  const [heightInput, setHeightInput] = useState(String(member.heightCm));
  const [weightInput, setWeightInput] = useState(String(member.weightKg));

  const saveMetrics = () => {
    updateMember({
      heightCm: Math.max(120, Math.min(230, Number(heightInput) || member.heightCm)),
      weightKg: Math.max(30, Math.min(200, Number(weightInput) || member.weightKg)),
    });
    setMetricsOpen(false);
    showToast('Đã cập nhật chỉ số cơ thể');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Cá nhân</Text>
        <View style={styles.headerBtns}>
          <PressableScale
            onPress={() => router.push('/settings')}
            style={styles.iconCircle}
            accessibilityLabel="Cài đặt"
          >
            <Icon name="settings" size={20} color={colors.charcoal} />
          </PressableScale>
          <PressableScale
            onPress={() => router.push('/notifications')}
            style={styles.iconCircle}
            accessibilityLabel="Thông báo"
          >
            <Icon name="notifications" size={20} color={colors.charcoal} />
            {unreadCount > 0 ? <View style={styles.unreadDot} /> : null}
          </PressableScale>
        </View>
      </View>

      <ScrollView contentContainerStyle={[styles.content,activeWorkout?.minimized && {paddingBottom:208}]} showsVerticalScrollIndicator={false}>
        {/* Member Header Card */}
        <FadeSlideIn delay={0} style={styles.profileRow}>
          <LazyMedia source={AVATAR_IMG} style={styles.avatar} eager />
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={styles.name}>{member.name}</Text>
            <Text style={[styles.meta, tabularNums]}>
              ID: {member.memberId} · {member.heightCm} cm · {member.weightKg} kg
            </Text>
          </View>
          <PressableScale
            onPress={() => {
              setHeightInput(String(member.heightCm));
              setWeightInput(String(member.weightKg));
              router.push('/edit-profile');
            }}
            style={styles.editPill}
          >
            <Text style={styles.editPillText}>Sửa</Text>
          </PressableScale>
        </FadeSlideIn>

        {/* Membership Card */}
        <FadeSlideIn delay={60} style={styles.memberCard}>
          <Svg
            viewBox="0 0 330 210"
            fill="none"
            style={[StyleSheet.absoluteFill, { opacity: 0.5 }]}
            pointerEvents="none"
          >
            <Path d="M-16 112C72 84 156 150 244 108C296 84 326 98 350 88" stroke="#503626" strokeWidth="2" />
            <Path d="M-16 146C80 118 164 182 254 142C302 120 330 132 350 124" stroke="#986446" strokeWidth="1.25" />
          </Svg>
          <View style={styles.memberTop}>
            <PhusaLogo width={80} color={colors.warmIvory} />
            <View style={styles.memberMeta}>
              <Text style={styles.memberPlan}>Gói {member.planName}</Text>
              <View style={styles.memberStatus}>
                <View
                  accessible={false}
                  style={[styles.memberStatusDot, !membershipActive && styles.memberStatusDotExpired]}
                />
                <Text style={[styles.memberStatusText, !membershipActive && styles.memberStatusExpired]}>
                  {membershipActive ? 'Còn hiệu lực' : 'Hết hạn'}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.daysRow}>
            <Text style={[styles.daysBig, tabularNums]}>{member.daysLeft}</Text>
            <View>
              <Text style={styles.daysLabel}>ngày còn lại</Text>
              <Text style={[styles.expiryLabel, tabularNums]}>Hạn {member.expiryDate}</Text>
            </View>
          </View>

          <View style={styles.cardActions}>
            <PressableScale onPress={() => router.push('/renewal')} style={styles.renewBtn}>
              <Text style={styles.renewBtnText}>Gia hạn</Text>
            </PressableScale>
            <PressableScale
              accessibilityRole="button"
              accessibilityLabel="Hiện mã QR"
              onPress={() => router.push('/qr-pass')}
              style={styles.qrBtn}
            >
              <Icon name="qr_code_2" size={18} color={colors.deepEarth} />
              <Text style={styles.qrBtnText}>Hiện mã QR</Text>
            </PressableScale>
          </View>
        </FadeSlideIn>

        <FadeSlideIn delay={80} style={styles.listCard}>
          <PressableScale style={styles.row} onPress={()=>router.push('/progress')}>
            <View style={{backgroundColor:'#F6DDC8',borderRadius:22,padding:12}}>
              <Icon name="trending_up" size={20} color={colors.alluvialBrown}/>
            </View>
            <View style={{flex:1,gap:3}}>
              <Text style={styles.rowTitle}>Tiến độ</Text>
              <Text style={styles.rowSub}>{completedThisWeek}/{weeklyGoal} buổi tuần này</Text>
            </View>
            <Icon name="chevron_right" size={18} color={colors.mutedText}/>
          </PressableScale>
        </FadeSlideIn>
        {/* Payment History */}
        <FadeSlideIn delay={110} style={styles.section}>
          <Text style={styles.sectionTitle}>Lịch sử thanh toán</Text>
          <View style={styles.listCard}>
            {PAYMENT_RECEIPTS.map((r, i) => (
              <PressableScale
                key={r.id}
                onPress={() => setReceipt(r)}
                style={[styles.row, i > 0 && styles.divider]}
              >
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={styles.rowTitle}>{r.title}</Text>
                  <Text style={[styles.rowSub, tabularNums]}>{r.meta}</Text>
                </View>
                <Text style={[styles.rowAmount, tabularNums]}>{r.amount}</Text>
                <Icon name="chevron_right" size={19} color={colors.mutedText} />
              </PressableScale>
            ))}
          </View>
        </FadeSlideIn>

        {/* Utilities */}
        <FadeSlideIn delay={160} style={styles.listCard}>
          <PressableScale onPress={() => router.push('/pt-packages')} style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>Gói PT 1:1</Text>
              <Text style={styles.rowSub}>Mua thêm buổi tập kèm riêng</Text>
            </View>
            <Icon name="chevron_right" size={19} color={colors.mutedText} />
          </PressableScale>
          <PressableScale onPress={() => setMetricsOpen(true)} style={[styles.row, styles.divider]}>
            <Text style={[styles.rowTitle, { flex: 1 }]}>Chỉ số cơ thể</Text>
            <Text style={[styles.rowSub, tabularNums]}>
              {member.heightCm} cm · {member.weightKg} kg
            </Text>
            <Icon name="chevron_right" size={19} color={colors.mutedText} />
          </PressableScale>
          <PressableScale onPress={() => router.push('/admin-dashboard')} style={[styles.row, styles.divider]}>
            <Text style={[styles.rowTitle, { flex: 1 }]}>Quản trị</Text>
            <Icon name="laptop_mac" size={16} color={colors.mutedText} />
            <Text style={styles.rowSub}>Chỉ trên máy tính</Text>
          </PressableScale>
          <PressableScale onPress={() => setVisitsOpen(true)} style={[styles.row, styles.divider]}>
            <Text style={[styles.rowTitle, { flex: 1 }]}>Lịch sử ra vào</Text>
            <Icon name="chevron_right" size={19} color={colors.mutedText} />
          </PressableScale>
          <PressableScale onPress={() => setNotifOpen(true)} style={[styles.row, styles.divider]}>
            <Text style={[styles.rowTitle, { flex: 1 }]}>Cài đặt thông báo</Text>
            <Icon name="chevron_right" size={19} color={colors.mutedText} />
          </PressableScale>
          <View style={[styles.row, styles.divider]}>
            <Text style={[styles.rowTitle, { flex: 1 }]}>Giờ mở cửa</Text>
            <Text style={[styles.rowSub, tabularNums]}>05:30 – 22:00</Text>
          </View>
        </FadeSlideIn>

        <FadeSlideIn delay={200}>
          <PressableScale
            onPress={() => {
              setIsSignedIn(false);
              router.replace('/auth');
            }}
            style={styles.logoutBtn}
          >
            <Icon name="logout" size={18} color={colors.danger} />
            <Text style={styles.logoutText}>Đăng xuất</Text>
          </PressableScale>
        </FadeSlideIn>
      </ScrollView>

      {/* Body Metrics Sheet */}
      <BottomSheetModal visible={metricsOpen} onClose={() => setMetricsOpen(false)}>
        <View style={styles.sheetHead}>
          <Text style={styles.sheetTitle}>Chỉ số cơ thể</Text>
          <PressableScale onPress={() => setMetricsOpen(false)} style={styles.closeBtn}>
            <Icon name="close" size={20} color={colors.charcoal} />
          </PressableScale>
        </View>
        <View style={{ flexDirection: 'row', gap: 12, marginBottom: 16 }}>
          <View style={{ flex: 1, gap: 6 }}>
            <Text style={styles.fieldLabel}>Chiều cao (cm)</Text>
            <TextInput
              value={heightInput}
              onChangeText={setHeightInput}
              keyboardType="number-pad"
              style={styles.input}
            />
          </View>
          <View style={{ flex: 1, gap: 6 }}>
            <Text style={styles.fieldLabel}>Cân nặng (kg)</Text>
            <TextInput
              value={weightInput}
              onChangeText={setWeightInput}
              keyboardType="decimal-pad"
              style={styles.input}
            />
          </View>
        </View>
        <PressableScale onPress={saveMetrics} style={styles.saveBtn}>
          <Text style={styles.saveBtnText}>Lưu thông tin</Text>
        </PressableScale>
      </BottomSheetModal>

      {/* Check-in History Sheet */}
      <BottomSheetModal visible={visitsOpen} onClose={() => setVisitsOpen(false)}>
        <View style={styles.sheetHead}>
          <Text style={styles.sheetTitle}>Lịch sử ra vào</Text>
          <PressableScale onPress={() => setVisitsOpen(false)} style={styles.closeBtn}>
            <Icon name="close" size={20} color={colors.charcoal} />
          </PressableScale>
        </View>
        {CHECKIN_HISTORY.map((c, i) => (
          <View key={c.date} style={[styles.row, i > 0 && styles.divider]}>
            <Text style={[styles.rowTitle, { flex: 1 }]}>{c.date}</Text>
            <Text style={[styles.rowSub, tabularNums]}>{c.time}</Text>
          </View>
        ))}
      </BottomSheetModal>

      {/* Receipt Sheet */}
      <BottomSheetModal visible={Boolean(receipt)} onClose={() => setReceipt(null)}>
        <View style={styles.sheetHead}>
          <Text style={styles.sheetTitle}>Biên lai thanh toán</Text>
          <PressableScale onPress={() => setReceipt(null)} style={styles.closeBtn}>
            <Icon name="close" size={20} color={colors.charcoal} />
          </PressableScale>
        </View>
        {receipt ? (
          <View style={{ gap: 12 }}>
            <View style={styles.receiptRow}>
              <Text style={styles.rowSub}>Gói dịch vụ</Text>
              <Text style={styles.rowTitle}>{receipt.title}</Text>
            </View>
            <View style={styles.receiptRow}>
              <Text style={styles.rowSub}>Số tiền</Text>
              <Text style={[styles.rowTitle, tabularNums]}>{receipt.amount}</Text>
            </View>
            <View style={styles.receiptRow}>
              <Text style={styles.rowSub}>Mã giao dịch</Text>
              <Text style={[styles.rowTitle, tabularNums]}>{receipt.code}</Text>
            </View>
            <View style={styles.receiptRow}>
              <Text style={styles.rowSub}>Hiệu lực</Text>
              <Text style={[styles.rowTitle, tabularNums]}>{receipt.validRange}</Text>
            </View>
          </View>
        ) : null}
      </BottomSheetModal>

      {/* Notification Preferences Sheet */}
      <BottomSheetModal visible={notifOpen} onClose={() => setNotifOpen(false)}>
        <View style={styles.sheetHead}>
          <Text style={styles.sheetTitle}>Cài đặt thông báo</Text>
          <PressableScale onPress={() => setNotifOpen(false)} style={styles.closeBtn}>
            <Icon name="close" size={20} color={colors.charcoal} />
          </PressableScale>
        </View>
        {[
          { key: 'workoutReminder' as const, label: 'Nhắc lịch tập hằng ngày' },
          { key: 'maintenanceAlerts' as const, label: 'Thông báo bảo trì phòng tập' },
          { key: 'renewalReminder' as const, label: 'Nhắc gia hạn trước 7 ngày' },
        ].map((item, i) => (
          <View key={item.key} style={[styles.row, i > 0 && styles.divider]}>
            <Text style={[styles.rowTitle, { flex: 1 }]}>{item.label}</Text>
            <Switch
              value={prefs[item.key]}
              onValueChange={(v) => updatePrefs({ [item.key]: v })}
              trackColor={{ false: colors.outline, true: colors.darkOlive }}
              thumbColor={colors.white}
            />
          </View>
        ))}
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
  headerBtns: { flexDirection: 'row', gap: 8 },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: colors.outline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadDot: {
    position: 'absolute',
    top: 9,
    right: 10,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.copperDeep,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: spacing.navClearance + 24,
    gap: 18,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    borderWidth: 1,
    borderColor: colors.outline,
  },
  name: {
    fontFamily: fonts.displayBold,
    fontSize: 20,
    color: colors.charcoal,
  },
  meta: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12.5,
    color: colors.mutedText,
  },
  editPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmPaper,
  },
  editPillText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
    color: colors.charcoal,
  },
  memberCard: {
    borderRadius: radius.lg,
    backgroundColor: colors.deepEarth,
    padding: 20,
    gap: 16,
    overflow: 'hidden',
    ...shadows.elevated,
  },
  memberTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  memberMeta: {
    flex: 1,
    minWidth: 0,
    alignItems: 'flex-end',
    gap: 4,
  },
  memberPlan: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
    textAlign: 'right',
    color: colors.naturalClay,
  },
  memberStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 5,
  },
  memberStatusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.sageGreen,
  },
  memberStatusText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 10.5,
    color: colors.softSand,
  },
  memberStatusDotExpired: { backgroundColor: colors.naturalClay },
  memberStatusExpired: { color: colors.naturalClay },
  daysRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  daysBig: {
    fontFamily: fonts.displayBold,
    fontSize: 48,
    lineHeight: 52,
    color: colors.warmIvory,
  },
  daysLabel: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14,
    color: colors.softSand,
  },
  expiryLabel: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12.5,
    color: 'rgba(233, 216, 197, 0.78)',
  },
  cardActions: {
    flexDirection: 'row',
    gap: 10,
  },
  renewBtn: {
    flex: 1,
    minHeight: 46,
    borderRadius: radius.full,
    backgroundColor: colors.richSoil,
    alignItems: 'center',
    justifyContent: 'center',
  },
  renewBtnText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14,
    color: colors.warmIvory,
  },
  qrBtn: {
    flex: 1,
    minHeight: 46,
    borderRadius: radius.full,
    backgroundColor: colors.warmIvory,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  qrBtnText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14,
    color: colors.deepEarth,
  },
  section: { gap: 8 },
  sectionTitle: {
    fontFamily: fonts.displayBold,
    fontSize: 17,
    color: colors.charcoal,
  },
  listCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmPaper,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  divider: {
    borderTopWidth: 1,
    borderTopColor: colors.outlineSoft,
  },
  rowTitle: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14.5,
    color: colors.charcoal,
  },
  rowSub: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12.5,
    color: colors.mutedText,
  },
  rowAmount: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14,
    color: colors.deepEarth,
  },
  logoutBtn: {
    minHeight: 48,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: 'rgba(163, 55, 21, 0.28)',
    backgroundColor: colors.dangerSoft,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  logoutText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14.5,
    color: colors.danger,
  },
  sheetHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sheetTitle: {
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
  fieldLabel: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12.5,
    color: colors.mutedText,
  },
  input: {
    height: 46,
    borderRadius: radius.default,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.white,
    paddingHorizontal: 14,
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
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
});

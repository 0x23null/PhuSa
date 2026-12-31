import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import * as Updates from 'expo-updates';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/MotionPrimitives';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, tabularNums } from '@/theme/tokens';

export default function SettingsScreen() {
  const router = useRouter();
  const { activeWorkout, prefs, updatePrefs, setIsSignedIn, replaySplash, resetDemoState, showToast } =
    useAppState();
  const { isChecking, isDownloading, isRestarting, isUpdatePending, isStartupProcedureRunning,
    checkError, downloadError } = Updates.useUpdates();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const disabled = __DEV__ || !Updates.isEnabled;
  const working = busy || isChecking || isDownloading || isRestarting || isStartupProcedureRunning;
  const blocked = disabled || working || (isUpdatePending && !!activeWorkout);
  const build = Updates.isEmbeddedLaunch ? 'Bản cài sẵn' : 'OTA';
  const updateId = Updates.updateId ? ' · ' + Updates.updateId.slice(-8) : '';
  function updateStatus() {
    if (disabled) return 'Bản cài này chưa bật cập nhật trực tiếp.';
    if (isRestarting) return 'Đang mở lại ứng dụng…';
    if (isDownloading) return 'Đang tải bản cập nhật…';
    if (working) return 'Đang kiểm tra…';
    if (isUpdatePending && activeWorkout) return 'Hãy lưu buổi tập trước khi mở lại ứng dụng.';
    if (message) return message;
    if (isUpdatePending) return Updates.channel === 'preview'
      ? 'Đã tải xong. Mở lại sẽ đặt lại dữ liệu demo và chạy giới thiệu.'
      : 'Đã tải xong bản cập nhật.';
    if (downloadError) return 'Tải chưa xong. Chạm để thử lại.';
    if (checkError) return 'Chưa kiểm tra được. Chạm để thử lại.';
    return '';
  }
  const status = updateStatus();

  const checkForUpdate = async () => {
    if (blocked) return;
    setBusy(true);
    setMessage('');
    try {
      // Only restart on a separate tap, and never during an active workout.
      if (isUpdatePending) {
        await Updates.reloadAsync();
        return;
      }
      const update = await Updates.checkForUpdateAsync();
      if (!update.isAvailable && !update.isRollBackToEmbedded) {
        setMessage(update.reason === Updates.UpdateCheckResultNotAvailableReason.UPDATE_PREVIOUSLY_FAILED
          ? 'Bản cập nhật trước không khởi động được. Ứng dụng đang giữ bản ổn định.'
          : 'Chưa có bản mới phù hợp với thiết bị.');
        return;
      }
      const result = await Updates.fetchUpdateAsync();
      if (!result.isNew && !result.isRollBackToEmbedded) {
        setMessage('Chưa có bản mới để áp dụng.');
      }
    } catch {
      setMessage(isUpdatePending ? 'Chưa thể mở lại. Hãy đóng rồi mở ứng dụng.'
        : 'Không thể cập nhật. Kiểm tra kết nối và thử lại.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <PressableScale onPress={() => router.back()} style={styles.backBtn}>
          <Icon name="arrow_back" size={20} color={colors.charcoal} />
        </PressableScale>
        <Text style={styles.title}>Cài đặt</Text>
        <View style={{ width: 42 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Thông báo</Text>
        <View style={styles.card}>
          {[
            { key: 'workoutReminder' as const, label: 'Nhắc lịch tập', sub: 'Trước giờ tập 30 phút' },
            { key: 'crowdAlerts' as const, label: 'Mật độ phòng', sub: 'Báo giờ vắng' },
            { key: 'renewalReminder' as const, label: 'Gia hạn & hóa đơn', sub: 'Trước hạn 7 ngày' },
          ].map((item, i) => (
            <View key={item.key} style={[styles.row, i > 0 && styles.divider]}>
              <View style={{ flex: 1 }}>
                <Text style={styles.rowTitle}>{item.label}</Text>
                <Text style={styles.rowSub}>{item.sub}</Text>
              </View>
              <Switch
                value={prefs[item.key]}
                onValueChange={(v) => updatePrefs({ [item.key]: v })}
                trackColor={{ false: colors.outline, true: colors.darkOlive }}
                thumbColor={colors.white}
              />
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Chung</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={[styles.rowTitle, { flex: 1 }]}>Giờ yên lặng</Text>
            <Text style={[styles.rowSub, tabularNums]}>22:00 – 06:30</Text>
          </View>
          <View style={[styles.row, styles.divider]}>
            <Text style={[styles.rowTitle, { flex: 1 }]}>Ngôn ngữ</Text>
            <Text style={styles.rowSub}>Tiếng Việt</Text>
          </View>
          <PressableScale onPress={checkForUpdate} disabled={blocked}
            accessibilityRole="button" accessibilityState={{ disabled: blocked, busy: working }}
            style={[styles.row, styles.divider]}>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={styles.rowTitle}>
                {isUpdatePending ? 'Mở lại để cập nhật' : 'Kiểm tra cập nhật'}
              </Text>
              <Text style={[styles.rowSub, tabularNums]}>
                {Updates.runtimeVersion || Constants.expoConfig?.version} · {Updates.channel || 'Chưa có kênh'}
                {'\n'}{build}{updateId}
              </Text>
            </View>
            <Icon name="cloud_download" size={20} color={colors.alluvialBrown} />
          </PressableScale>
          {status ? <Text accessibilityLiveRegion="polite" style={styles.otaNote}>{status}</Text> : null}
        </View>

        <Text style={styles.sectionTitle}>Xem nhanh trạng thái demo</Text>
        <View style={styles.card}>
          <PressableScale
            onPress={() => {
              replaySplash();
              router.push('/onboarding');
            }}
            style={styles.row}
          >
            <Text style={[styles.rowTitle, { flex: 1 }]}>Mở lại Splash &amp; Giới thiệu</Text>
            <Icon name="chevron_right" size={19} color={colors.mutedText} />
          </PressableScale>
          <PressableScale onPress={() => router.push('/home-edge-states')} style={[styles.row, styles.divider]}>
            <Text style={[styles.rowTitle, { flex: 1 }]}>Trạng thái thẻ &amp; lịch tập</Text>
            <Icon name="chevron_right" size={19} color={colors.mutedText} />
          </PressableScale>
          <PressableScale onPress={() => router.push('/system-states')} style={[styles.row, styles.divider]}>
            <Text style={[styles.rowTitle, { flex: 1 }]}>Trạng thái hệ thống</Text>
            <Icon name="chevron_right" size={19} color={colors.mutedText} />
          </PressableScale>
          <PressableScale onPress={() => router.push('/admin-dashboard')} style={[styles.row, styles.divider]}>
            <Text style={[styles.rowTitle, { flex: 1 }]}>Thử mở trang Quản trị Web</Text>
            <Icon name="laptop_mac" size={18} color={colors.mutedText} />
          </PressableScale>
          <PressableScale
            onPress={() => {
              resetDemoState();
              showToast('Đã đặt lại dữ liệu demo');
            }}
            style={[styles.row, styles.divider]}
          >
            <Text style={[styles.rowTitle, { flex: 1, color: colors.alluvialBrown }]}>
              Đặt lại dữ liệu demo
            </Text>
            <Icon name="restart_alt" size={19} color={colors.alluvialBrown} />
          </PressableScale>
        </View>

        <PressableScale
          onPress={() => {
            setIsSignedIn(false);
            router.replace('/auth');
          }}
          style={styles.logoutBtn}
        >
          <Text style={styles.logoutText}>Đăng xuất</Text>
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
  content: { paddingHorizontal: 20, paddingBottom: 32, gap: 14 },
  sectionTitle: { fontFamily: fonts.displayBold, fontSize: 15.5, color: colors.charcoal, marginTop: 4 },
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmPaper,
    overflow: 'hidden',
  },
  row: { flexDirection: 'row', alignItems: 'center', padding: 15, gap: 10 },
  divider: { borderTopWidth: 1, borderTopColor: colors.outlineSoft },
  rowTitle: { fontFamily: fonts.bodySemiBold, fontSize: 14.5, color: colors.charcoal },
  rowSub: { fontFamily: fonts.bodyRegular, fontSize: 12.5, color: colors.mutedText },
  otaNote: { paddingHorizontal: 15, paddingBottom: 12, fontFamily: fonts.bodyMedium, fontSize: 12, color: colors.alluvialBrown },
  logoutBtn: {
    marginTop: 6,
    minHeight: 48,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: 'rgba(163, 55, 21, 0.25)',
    backgroundColor: colors.dangerSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutText: { fontFamily: fonts.bodySemiBold, fontSize: 14.5, color: colors.danger },
});

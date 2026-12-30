import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { BottomSheetModal, PressableScale } from '@/components/MotionPrimitives';
import { NotificationItem } from '@/data/demoData';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, tabularNums } from '@/theme/tokens';

export default function NotificationsScreen() {
  const router = useRouter();
  const { notifications, unreadCount, toggleNotificationRead, markAllNotificationsRead } =
    useAppState();
  const [active, setActive] = useState<NotificationItem | null>(null);

  const today = notifications.filter((n) => n.group === 'today');
  const earlier = notifications.filter((n) => n.group === 'earlier');

  const renderItem = (n: NotificationItem, idx: number) => (
    <PressableScale
      key={n.id}
      onPress={() => setActive(n)}
      style={[styles.row, idx > 0 && styles.divider]}
    >
      <View style={[styles.iconBox, n.unread && styles.iconBoxUnread]}>
        <Icon name={n.icon} size={20} color={n.unread ? colors.warmIvory : colors.deepEarth} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <View style={styles.rowTop}>
          <Text style={[styles.rowTitle, n.unread && { color: colors.deepEarth }]} numberOfLines={1}>
            {n.title}
          </Text>
          <Text style={[styles.rowTime, tabularNums]}>{n.time}</Text>
        </View>
        <Text style={styles.rowSub}>{n.subtitle}</Text>
      </View>
      {n.unread ? <View style={styles.dot} /> : null}
    </PressableScale>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <PressableScale onPress={() => router.back()} style={styles.backBtn}>
          <Icon name="arrow_back" size={20} color={colors.charcoal} />
        </PressableScale>
        <Text style={styles.title}>Thông báo</Text>
        <PressableScale onPress={markAllNotificationsRead}>
          <Text style={styles.readAll}>Đọc hết</Text>
        </PressableScale>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.groupHead}>
          <Text style={styles.groupTitle}>Hôm nay</Text>
          {unreadCount > 0 ? (
            <Text style={[styles.badge, tabularNums]}>{unreadCount} chưa đọc</Text>
          ) : null}
        </View>
        <View style={styles.card}>{today.map(renderItem)}</View>

        <Text style={styles.groupTitle}>Trước đó</Text>
        <View style={styles.card}>{earlier.map(renderItem)}</View>
      </ScrollView>

      <BottomSheetModal visible={Boolean(active)} onClose={() => setActive(null)}>
        {active ? (
          <View style={{ gap: 14 }}>
            <View style={styles.sheetHead}>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={[styles.rowTime, tabularNums]}>{active.time}</Text>
                <Text style={styles.sheetTitle}>{active.title}</Text>
              </View>
              <PressableScale onPress={() => setActive(null)} style={styles.closeBtn}>
                <Icon name="close" size={20} color={colors.charcoal} />
              </PressableScale>
            </View>
            <Text style={styles.sheetBody}>{active.body}</Text>
            <View style={styles.sheetActions}>
              <PressableScale
                onPress={() => {
                  toggleNotificationRead(active.id);
                  setActive((prev) => (prev ? { ...prev, unread: !prev.unread } : null));
                }}
                style={styles.secondaryBtn}
              >
                <Text style={styles.secondaryText}>
                  {active.unread ? 'Đánh dấu đã đọc' : 'Đánh dấu chưa đọc'}
                </Text>
              </PressableScale>
              <PressableScale
                onPress={() => {
                  const route = active.ctaRoute;
                  setActive(null);
                  router.push(route as never);
                }}
                style={styles.primaryBtn}
              >
                <Text style={styles.primaryText}>{active.ctaLabel}</Text>
              </PressableScale>
            </View>
          </View>
        ) : null}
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
  readAll: { fontFamily: fonts.bodySemiBold, fontSize: 13.5, color: colors.alluvialBrown },
  content: { paddingHorizontal: 20, paddingBottom: 32, gap: 14 },
  groupHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  groupTitle: { fontFamily: fonts.displayBold, fontSize: 16, color: colors.charcoal },
  badge: { fontFamily: fonts.bodySemiBold, fontSize: 12, color: colors.alluvialBrown },
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmPaper,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 15,
  },
  divider: { borderTopWidth: 1, borderTopColor: colors.outlineSoft },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.softSand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxUnread: { backgroundColor: colors.deepEarth },
  rowTop: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  rowTitle: { flex: 1, fontFamily: fonts.bodySemiBold, fontSize: 14.5, color: colors.charcoal },
  rowTime: { fontFamily: fonts.bodyMedium, fontSize: 12, color: colors.mutedText },
  rowSub: { fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.mutedText },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.copperDeep },
  sheetHead: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  sheetTitle: { fontFamily: fonts.displayBold, fontSize: 20, color: colors.charcoal },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.softSand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetBody: { fontFamily: fonts.bodyRegular, fontSize: 15, lineHeight: 22, color: colors.charcoal },
  sheetActions: { flexDirection: 'row', gap: 10, marginTop: 6 },
  secondaryBtn: {
    flex: 1,
    minHeight: 46,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.outline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryText: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.charcoal },
  primaryBtn: {
    flex: 1,
    minHeight: 46,
    borderRadius: radius.full,
    backgroundColor: colors.deepEarth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryText: { fontFamily: fonts.bodySemiBold, fontSize: 13.5, color: colors.warmIvory },
});

import { Canvas, Circle as SkiaCircle, Group as SkiaGroup, Path as SkiaPath, Skia } from '@shopify/react-native-skia';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { G, Path, Rect } from 'react-native-svg';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/MotionPrimitives';
import { PhusaLogo } from '@/components/PhusaLogo';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, shadows, tabularNums } from '@/theme/tokens';

export default function QrPassScreen() {
  const router = useRouter();
  const reduced = useReducedMotion();
  const { member, showSedimentReveal } = useAppState();
  const [seconds, setSeconds] = useState(24);
  const [expired, setExpired] = useState(false);

  const ticketP = useSharedValue(reduced ? 1 : 0);
  const ringProgress = useSharedValue(1);

  const ringPath = useMemo(
    () => Skia.PathBuilder.Make().addCircle(20, 20, 16).detach(),
    []
  );

  const startRing = () => {
    ringProgress.value = 1;
    if (!reduced) {
      ringProgress.value = withTiming(0, { duration: 24000, easing: Easing.linear });
    }
  };

  useEffect(() => {
    if (!reduced) {
      ticketP.value = withTiming(1, { duration: 480, easing: Easing.out(Easing.cubic) });
    }
    startRing();
  }, []);

  useEffect(() => {
    if (expired) return;
    const id = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          setExpired(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [expired]);

  const ticketStyle = useAnimatedStyle(() => ({
    opacity: ticketP.value,
    transform: [
      { translateY: (1 - ticketP.value) * 32 },
      { rotate: `${(1 - ticketP.value) * -2}deg` },
    ],
  }));

  const handleRefresh = () => {
    setExpired(false);
    setSeconds(24);
    startRing();
  };

  const handleSimulateCheckin = () => {
    if (expired) return;
    showSedimentReveal({
      badge: 'Check-in thành công',
      title: 'Đã vào lúc 18:02',
      description: `Chúc ${member.name} có buổi tập hiệu quả tại Phù Sa.`,
      ctaLabel: 'Về trang chủ',
      onCta: () => router.replace('/'),
    });
  };

  return (
    <View style={styles.root}>
      {/* Alluvial Backdrop */}
      <Svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" style={StyleSheet.absoluteFill} pointerEvents="none">
        <Path d="M-40 120C60 72 150 164 260 110C330 76 385 96 430 82V880H-40V120Z" fill="#35251D" fillOpacity={0.58} />
        <Path d="M-40 280C76 230 168 332 280 274C348 238 394 262 430 248V880H-40V280Z" fill="#503626" fillOpacity={0.34} />
        <Path d="M-40 520C84 470 182 574 294 514C358 480 400 496 430 486V880H-40V520Z" fill="#986446" fillOpacity={0.18} />
        <Path d="M-40 724C58 692 140 766 232 730C312 698 372 722 430 704V880H-40V724Z" fill="#986446" fillOpacity={0.28} />
        <Path d="M-40 784C72 754 164 812 278 776C346 756 392 768 430 758V880H-40V784Z" fill="#180F0B" fillOpacity={0.46} />
      </Svg>

      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <PressableScale onPress={() => router.back()} style={styles.backBtn}>
            <Icon name="arrow_back" size={20} color={colors.warmIvory} />
            <Text style={styles.headerTitle}>Mã QR thành viên</Text>
          </PressableScale>

          <PressableScale
            onPress={() => {
              if (expired) handleRefresh();
              else setExpired(true);
            }}
            style={styles.ringBtn}
            accessibilityLabel="Đếm ngược làm mới mã QR"
          >
            <Canvas style={{ width: 40, height: 40 }}>
              <SkiaCircle
                cx={20}
                cy={20}
                r={16}
                style="stroke"
                strokeWidth={2}
                color="rgba(248,245,239,0.18)"
              />
              <SkiaGroup transform={[{ rotate: -Math.PI / 2 }]} origin={{ x: 20, y: 20 }}>
                <SkiaPath
                  path={ringPath}
                  style="stroke"
                  strokeWidth={2}
                  strokeCap="round"
                  color={colors.sageGreen}
                  start={0}
                  end={ringProgress}
                />
              </SkiaGroup>
            </Canvas>
            <Text style={[styles.ringText, tabularNums]}>{seconds}s</Text>
          </PressableScale>
        </View>

        <View style={styles.stage}>
          <Animated.View style={[styles.ticketWrap, ticketStyle]}>
            <LinearGradient
              colors={['#FFC997', '#EC935B', '#D97643']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.ticket}
            >
              <View style={styles.ticketHead}>
                <View style={styles.ticketTopRow}>
                  <PhusaLogo width={84} color={colors.inkDark} />
                  <Text style={styles.tierText}>{member.planName.toUpperCase()}</Text>
                </View>
                <Text style={styles.ticketTitle}>Vào cổng{'\n'}Phù Sa</Text>
              </View>

              <View style={styles.qrStage}>
                <PressableScale
                  onPress={handleSimulateCheckin}
                  style={[styles.qrBox, expired && { opacity: 0.2 }]}
                  accessibilityLabel="Chạm mã để thử check-in"
                >
                  <Svg width={206} height={206} viewBox="0 0 210 210" fill={colors.inkDark}>
                    {/* Corner finders */}
                    <Rect x={10} y={10} width={54} height={54} rx={8} fill="none" stroke={colors.inkDark} strokeWidth={9} />
                    <Rect x={25} y={25} width={24} height={24} rx={4} />
                    <Rect x={146} y={10} width={54} height={54} rx={8} fill="none" stroke={colors.inkDark} strokeWidth={9} />
                    <Rect x={161} y={25} width={24} height={24} rx={4} />
                    <Rect x={10} y={146} width={54} height={54} rx={8} fill="none" stroke={colors.inkDark} strokeWidth={9} />
                    <Rect x={25} y={161} width={24} height={24} rx={4} />
                    {/* Modules matching web demo */}
                    <Rect x={74} y={10} width={9} height={18} /><Rect x={92} y={10} width={18} height={9} /><Rect x={119} y={10} width={18} height={9} />
                    <Rect x={83} y={28} width={18} height={9} /><Rect x={110} y={28} width={9} height={18} /><Rect x={128} y={28} width={9} height={9} />
                    <Rect x={74} y={46} width={9} height={18} /><Rect x={92} y={46} width={9} height={9} /><Rect x={119} y={46} width={18} height={9} />
                    <Rect x={10} y={74} width={18} height={9} /><Rect x={37} y={74} width={9} height={18} /><Rect x={55} y={74} width={18} height={9} />
                    <Rect x={137} y={74} width={18} height={9} /><Rect x={164} y={74} width={9} height={18} /><Rect x={182} y={74} width={18} height={9} />
                    <Rect x={19} y={92} width={9} height={18} /><Rect x={37} y={101} width={27} height={9} /><Rect x={146} y={92} width={18} height={9} /><Rect x={173} y={101} width={27} height={9} />
                    <Rect x={10} y={119} width={27} height={9} /><Rect x={46} y={119} width={18} height={9} /><Rect x={137} y={119} width={18} height={9} /><Rect x={164} y={119} width={18} height={9} /><Rect x={191} y={119} width={9} height={18} />
                    <Rect x={74} y={146} width={18} height={9} /><Rect x={101} y={146} width={9} height={18} /><Rect x={119} y={146} width={27} height={9} /><Rect x={155} y={146} width={18} height={9} /><Rect x={182} y={146} width={18} height={9} />
                    <Rect x={83} y={173} width={9} height={9} /><Rect x={101} y={173} width={18} height={9} /><Rect x={128} y={173} width={18} height={9} /><Rect x={155} y={173} width={9} height={18} /><Rect x={182} y={173} width={9} height={9} />
                    <Rect x={74} y={191} width={18} height={9} /><Rect x={101} y={191} width={9} height={9} /><Rect x={119} y={191} width={18} height={9} /><Rect x={146} y={191} width={9} height={9} /><Rect x={164} y={191} width={18} height={9} /><Rect x={191} y={191} width={9} height={9} />
                    {/* Center emblem */}
                    <Rect x={81} y={81} width={48} height={48} rx={10} fill="#FFFAF0" />
                    <G transform="translate(88, 88)" fill="none" stroke={colors.inkDark} strokeWidth={2.75} strokeLinecap="round">
                      <Path d="M4 11C9 7 14 7 17 11C20 15 25 15 30 11" />
                      <Path d="M4 18C9 14 14 14 17 18C20 22 25 22 30 18" />
                      <Path d="M8.5 24.5C11.5 22.3 14.3 22.3 17 24.5C19.7 26.7 22.5 26.7 25.5 24.5" />
                    </G>
                  </Svg>
                </PressableScale>

                {expired ? (
                  <View style={styles.expiredCard}>
                    <View style={styles.expiredIcon}>
                      <Icon name="schedule" size={24} color={colors.naturalClay} />
                    </View>
                    <Text style={styles.expiredTitle}>Mã đã hết hạn</Text>
                    <Text style={styles.expiredSub}>Tạo lại mã mới để tiếp tục vào cửa.</Text>
                    <PressableScale onPress={handleRefresh} style={styles.retryBtn}>
                      <Icon name="refresh" size={18} color={colors.deepEarth} />
                      <Text style={styles.retryText}>Thử lại</Text>
                    </PressableScale>
                  </View>
                ) : null}
              </View>

              <View style={styles.ticketFoot}>
                <View>
                  <Text style={styles.memberName}>{member.name}</Text>
                  <Text style={[styles.memberId, tabularNums]}>{member.memberId}</Text>
                </View>
                <Text style={styles.tapHint}>Chạm mã để thử</Text>
              </View>
            </LinearGradient>
          </Animated.View>

          <View style={styles.glassRow}>
            <PressableScale onPress={() => router.push('/my-bookings')} style={styles.glassBtn}>
              <Icon name="calendar_month" size={22} color={colors.deepEarth} />
              <Text style={styles.glassLabel}>Lịch của tôi</Text>
            </PressableScale>
            <PressableScale onPress={() => router.push('/renewal')} style={styles.glassBtn}>
              <Icon name="autorenew" size={22} color={colors.deepEarth} />
              <Text style={styles.glassLabel}>Gia hạn</Text>
            </PressableScale>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.deepEarthDarker },
  safe: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 6,
  },
  headerTitle: {
    fontFamily: fonts.displaySemiBold,
    fontSize: 15,
    color: colors.warmIvory,
  },
  ringBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(248, 245, 239, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringText: {
    position: 'absolute',
    fontFamily: fonts.bodyBold,
    fontSize: 10,
    color: colors.warmIvory,
  },
  stage: {
    flex: 1,
    paddingHorizontal: 16,
    paddingBottom: 14,
    justifyContent: 'space-between',
    gap: 14,
  },
  ticketWrap: {
    flex: 1,
    ...shadows.elevated,
  },
  ticket: {
    flex: 1,
    borderRadius: 22,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    justifyContent: 'space-between',
  },
  ticketHead: { gap: 10 },
  ticketTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tierText: {
    fontFamily: fonts.bodyBold,
    fontSize: 11.5,
    letterSpacing: 1.4,
    color: 'rgba(20, 16, 13, 0.72)',
  },
  ticketTitle: {
    fontFamily: fonts.displayBold,
    fontSize: 34,
    lineHeight: 38,
    letterSpacing: -0.9,
    color: colors.inkDark,
  },
  qrStage: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  qrBox: {
    padding: 14,
    borderRadius: 20,
    backgroundColor: '#FFFAF0',
    ...shadows.card,
  },
  expiredCard: {
    position: 'absolute',
    backgroundColor: colors.deepEarth,
    borderRadius: 18,
    padding: 20,
    alignItems: 'center',
    gap: 10,
    maxWidth: 240,
    ...shadows.elevated,
  },
  expiredIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(248, 245, 239, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  expiredTitle: {
    fontFamily: fonts.displayBold,
    fontSize: 16,
    color: colors.warmIvory,
  },
  expiredSub: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    color: colors.softSand,
    textAlign: 'center',
  },
  retryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 40,
    paddingHorizontal: 18,
    borderRadius: radius.full,
    backgroundColor: colors.warmIvory,
  },
  retryText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
    color: colors.deepEarth,
  },
  ticketFoot: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(20, 16, 13, 0.15)',
  },
  memberName: {
    fontFamily: fonts.displayBold,
    fontSize: 16,
    color: colors.inkDark,
  },
  memberId: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
    color: 'rgba(20, 16, 13, 0.72)',
  },
  tapHint: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 11.5,
    color: 'rgba(20, 16, 13, 0.65)',
  },
  glassRow: {
    flexDirection: 'row',
    gap: 12,
  },
  glassBtn: {
    flex: 1,
    height: 82,
    borderRadius: 20,
    padding: 14,
    justifyContent: 'space-between',
    backgroundColor: 'rgba(248, 245, 239, 0.78)',
    borderWidth: 1,
    borderColor: 'rgba(248, 245, 239, 0.52)',
  },
  glassLabel: {
    fontFamily: fonts.displayBold,
    fontSize: 14,
    color: colors.deepEarth,
  },
});

import {
  Canvas, Circle as SkiaCircle, Group as SkiaGroup, Image as SkiaImage,
  Path as SkiaPath, RadialGradient, Rect, Skia, vec,
} from '@shopify/react-native-skia';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { Image } from 'expo-image';
import { drawingAssets, preparedImage } from '@/components/launchAssets';
import { AppState, StyleSheet, Text, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { Icon } from '@/components/Icon';
import { FadeSlideIn, PressableScale } from '@/components/MotionPrimitives';
import { PhusaLogo } from '@/components/PhusaLogo';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, shadows, tabularNums } from '@/theme/tokens';

const PASS_MS = 24_000;
const QR_SIZE = 226;
const PAPER = '#FFFAF0';
const QR_ASSET = require('../assets/qr/member-demo.png');
const VEIL_CENTER = vec(QR_SIZE / 2, QR_SIZE / 2);
const VEIL_COLORS = ['rgba(255,250,240,0)', 'rgba(255,250,240,0)', 'rgba(255,250,240,0.55)', PAPER];
const VEIL_STOPS = [0, 0.68, 0.86, 1];
// At the end, even the furthest corner lies inside the completely clear stop.
const FINAL_RADIUS = Math.hypot(QR_SIZE / 2, QR_SIZE / 2) / VEIL_STOPS[1] + 2;

const StaticQr = React.memo(function StaticQr() {
  return <Image source={preparedImage(QR_ASSET)} style={styles.qrImage} contentFit="contain" transition={0} accessible={false} />;
});

/**
 * One GPU gradient over the authentic, stationary bitmap. The quiet zone,
 * finders and all encoded modules stay in their original positions; only
 * the ivory veil recedes outward from the emblem. No per-cell native views.
 */
const QrReveal = React.memo(function QrReveal() {
  const image = drawingAssets.qr;
  const veilRadius = useSharedValue(0.5);

  useEffect(() => {
    if (!image) return;
    veilRadius.value = withDelay(100, withTiming(FINAL_RADIUS, {
      duration: 540,
      easing: Easing.out(Easing.cubic),
    }));
    return () => cancelAnimation(veilRadius);
  }, [image, veilRadius]);

  // Preserve the pass even if Skia cannot decode the local raster on a device.
  if (!image) return <StaticQr />;
  return (
    <Canvas style={styles.qrImage} colorSpace="srgb" android={{ surfaceType: 'TextureView' }}>
      <SkiaImage image={image} x={0} y={0} width={QR_SIZE} height={QR_SIZE} fit="contain" />
      <Rect x={0} y={0} width={QR_SIZE} height={QR_SIZE}>
        <RadialGradient c={VEIL_CENTER} r={veilRadius} colors={VEIL_COLORS} positions={VEIL_STOPS} />
      </Rect>
    </Canvas>
  );
});

export default function QrPassScreen() {
  const router = useRouter();
  const reduced = useReducedMotion();
  const { member, showSedimentReveal } = useAppState();
  const [deadline, setDeadline] = useState(() => Date.now() + PASS_MS);
  const [seconds, setSeconds] = useState(PASS_MS / 1000);
  const expired = deadline === 0;
  const ticketP = useSharedValue(reduced ? 1 : 0);
  const ringProgress = useSharedValue(1);
  const ringPath = useMemo(() => Skia.PathBuilder.Make().addCircle(20, 20, 16).detach(), []);

  useEffect(() => {
    ticketP.value = reduced ? 1 : withTiming(1, { duration: 500, easing: Easing.out(Easing.cubic) });
    return () => cancelAnimation(ticketP);
  }, [reduced, ticketP]);

  useEffect(() => {
    if (!deadline) {
      ringProgress.value = 0;
      return;
    }
    const sync = (restartRing = false) => {
      const remaining = Math.max(0, deadline - Date.now());
      setSeconds(Math.ceil(remaining / 1000));
      if (!remaining) {
        setDeadline(0);
      } else if (restartRing) {
        ringProgress.value = reduced ? 1 : remaining / PASS_MS;
        if (!reduced) ringProgress.value = withTiming(0, { duration: remaining, easing: Easing.linear });
      }
    };
    sync(true);
    const timer = setInterval(sync, 250);
    const subscription = AppState.addEventListener('change', state => {
      if (state === 'active') sync(true);
    });
    return () => {
      clearInterval(timer);
      subscription.remove();
      cancelAnimation(ringProgress);
    };
  }, [deadline, reduced, ringProgress]);

  const ticketStyle = useAnimatedStyle(() => ({
    opacity: ticketP.value,
    transform: [
      { translateY: (1 - ticketP.value) * 32 },
      { rotate: `${(1 - ticketP.value) * -2}deg` },
    ],
  }));

  const handleRefresh = () => {
    setSeconds(PASS_MS / 1000);
    setDeadline(Date.now() + PASS_MS);
  };

  const handleExpire = () => {
    setSeconds(0);
    setDeadline(0);
  };

  const handleSimulateCheckin = () => {
    if (Date.now() >= deadline) {
      handleExpire();
      return;
    }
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
              else handleExpire();
            }}
            style={styles.ringBtn}
            accessibilityRole="button"
            accessibilityLabel={expired ? 'Làm mới mã thử' : `Còn ${seconds} giây. Chạm để thử trạng thái hết hạn.`}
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
                  disabled={expired}
                  accessible={!expired}
                  accessibilityRole="button"
                  accessibilityLabel="Chạm mã để thử check-in"
                >
                  <View style={styles.qrPaper}>
                    <View style={styles.qrImage}>
                      {!expired && (reduced ? <StaticQr /> : <QrReveal key={deadline} />)}
                    </View>
                  </View>
                </PressableScale>

                {expired ? (
                  <View style={styles.expiredCard}>
                    <View style={styles.expiredIcon}>
                      <Icon name="schedule" size={24} color={colors.naturalClay} />
                    </View>
                    <Text style={styles.expiredTitle}>Mã đã hết hạn</Text>
                    <Text style={styles.expiredSub}>Làm mới mã thử để tiếp tục demo.</Text>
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
                <Text style={styles.tapHint}>QR demo · Chạm để thử</Text>
              </View>
            </LinearGradient>
          </Animated.View>

          <View style={styles.glassRow}>
            <FadeSlideIn delay={220} offsetY={14} style={styles.glassSlot}>
              <PressableScale onPress={() => router.push('/my-bookings')} style={styles.glassBtn}>
                <Icon name="calendar_month" size={22} color={colors.deepEarth} />
                <Text style={styles.glassLabel}>Lịch của tôi</Text>
              </PressableScale>
            </FadeSlideIn>
            <FadeSlideIn delay={280} offsetY={14} style={styles.glassSlot}>
              <PressableScale onPress={() => router.push('/renewal')} style={styles.glassBtn}>
                <Icon name="autorenew" size={22} color={colors.deepEarth} />
                <Text style={styles.glassLabel}>Gia hạn</Text>
              </PressableScale>
            </FadeSlideIn>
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
  qrImage: { width: QR_SIZE, height: QR_SIZE },
  qrBox: {
    borderRadius: 20,
    backgroundColor: PAPER,
    ...shadows.card,
  },
  // The press surface owns the shadow, while the inner paper clips both the
  // native image and reveal canvas to the same rounded silhouette.
  qrPaper: {
    padding: 4,
    borderRadius: 20,
    backgroundColor: PAPER,
    overflow: 'hidden',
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
  glassSlot: { flex: 1, height: 82 },
  glassBtn: {
    flex: 1,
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

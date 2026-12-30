import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
  cancelAnimation,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { ComponentRef, useEffect, useRef, useState } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Defs, G, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { AssistantDot } from '@/components/AssistantDot';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/MotionPrimitives';
import { PhusaLogo } from '@/components/PhusaLogo';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, shadows } from '@/theme/tokens';

const SLIDES = [
  {
    key: 'qr',
    titleLead: 'Thẻ hội viên\ntrên ',
    titleEm: 'điện thoại',
    description: 'Đến phòng tập, nhấn “Hiện mã QR” để lễ tân quét.',
  },
  {
    key: 'book',
    titleLead: 'Đặt lịch tập\nchỉ với ',
    titleEm: 'vài chạm',
    description: 'Chọn giờ phù hợp, giữ chỗ lớp Yoga hoặc đặt lịch tập riêng với PT.',
  },
  {
    key: 'ai',
    titleLead: 'Chọn giờ tập\ncùng ',
    titleEm: 'trợ lý',
    description: 'Hỏi nhanh giờ ít người, hạn thẻ và gợi ý buổi tập hôm nay.',
  },
];

function DecorativeQr() {
  return (
    <Svg width={92} height={92} viewBox="0 0 25 25" fill={colors.deepEarth}>
      <G fill="none" stroke={colors.deepEarth} strokeWidth={1.5}>
        <Rect x={1} y={1} width={5.5} height={5.5} rx={1.1} />
        <Rect x={18.5} y={1} width={5.5} height={5.5} rx={1.1} />
        <Rect x={1} y={18.5} width={5.5} height={5.5} rx={1.1} />
      </G>
      <Path d="M2.6 2.6H5V5H2.6zM20 2.6h2.4V5H20zM2.6 20H5v2.4H2.6zM8.5 0h2v3h2v2h-4zM12 0h4v2h-4zM14 3h2v5h-2V6h-1V4h1zM9 6h2v2H9zM0 8.5h2V11H0zM3.5 8.5h4V10H6v1.5H3.5zM9 9h4v2h-2v3H9zM12.5 12h3v-1.5H14V9h4v4.5h-5.5zM19 8.5h2V11h-2zM22 9h3v2h-1v2h-2zM19.5 12H21v3h4v2h-5.5zM0 12h2v2h2v2H0zM5 13h2.5v3H6v-1H5zM9 15h5v2h-2v2H9zM16 15h2v2h-2zM8.5 20h2v2h2v3h-4zM12 20h2v-2h2v4h-4zM14 23h4v2h-4zM17.5 18.5h4V22h-4zM23 18h2v3h-2zM20 23h3v-1h2v3h-5z" />
    </Svg>
  );
}

function StepDot({ selected }: { selected: boolean }) {
  const style = useAnimatedStyle(() => ({
    width: withTiming(selected ? 26 : 8, {
      duration: 310,
      easing: Easing.bezier(0.2, 0.82, 0.22, 1),
    }),
    backgroundColor: withTiming(selected ? '#c35b2b' : '#d9c8b8', { duration: 200 }),
  }));
  return <Animated.View style={[styles.dot, style]} />;
}

export default function OnboardingScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const reduced = useReducedMotion();
  const drift = useSharedValue(0);
  useEffect(() => {
    if (!reduced)
      drift.value = withRepeat(
        withTiming(-7, { duration: 2450, easing: Easing.inOut(Easing.sin) }),
        -1,
        true
      );
    return () => cancelAnimation(drift);
  }, [drift, reduced]);
  const float = useAnimatedStyle(() => ({ transform: [{ translateY: drift.value }] }));
  const small = height < 700;
  const scale = Math.min(1, Math.max(0.52, (height - 394) / 335), width / 360);
  const { setHasOnboarded, triggerFluidReveal } = useAppState();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const nextBtnRef = useRef<ComponentRef<typeof View>>(null);
  const [index, setIndex] = useState(0);
  const currentIndex = useRef(0);
  const finishing = useRef(false);
  useEffect(() => { scrollRef.current?.scrollTo({ x: currentIndex.current * width, animated: false }); }, [width]);

  const onMomentumScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const nextIdx = Math.round(e.nativeEvent.contentOffset.x / Math.max(1, width));
    currentIndex.current = Math.max(0, Math.min(SLIDES.length - 1, nextIdx));
    setIndex(currentIndex.current);
  };

  const finishOnboarding = (withFluid: boolean) => {
    if (finishing.current) return;
    finishing.current = true;
    setHasOnboarded(true);
    if (!withFluid || reduced || !nextBtnRef.current) {
      router.replace('/auth');
      return;
    }
    nextBtnRef.current?.measureInWindow((x, y, w, h) => {
      if (w <= 0 || h <= 0) { router.replace('/auth'); return; }
      triggerFluidReveal({
        x,
        y,
        width: w,
        height: h,
        onComplete: () => router.replace('/auth'),
      });
    });
  };

  const goSlide = (idx: number) => {
    scrollRef.current?.scrollTo({ x: idx * width, animated: !reduced });
    currentIndex.current = idx;
    setIndex(idx);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <Svg width="100%" height="100%" style={StyleSheet.absoluteFill} pointerEvents="none">
        <Defs><RadialGradient id="warmGlow" cx="50%" cy="36%" rx="45%" ry="32%">
          <Stop offset="0" stopColor="#f4d1b1" stopOpacity={1} />
          <Stop offset="1" stopColor="#f4d1b1" stopOpacity={0} />
        </RadialGradient></Defs>
        <Rect x={0} y={0} width="100%" height="100%" fill="url(#warmGlow)" />
      </Svg>
      <View style={styles.header}>
        <PhusaLogo width={104} color={colors.deepEarth} />
        <PressableScale onPress={() => finishOnboarding(false)} style={styles.skipBtn}>
          <Text style={styles.skipText}>Bỏ qua</Text>
        </PressableScale>
      </View>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onMomentumScrollEnd}
        style={{ flex: 1 }}
      >
        {SLIDES.map((s, slideIndex) => (
          <View key={s.key} style={[styles.slide, { width }]}>
            <View style={[styles.heroStage, { transform: [{ scale }] }]}>
              <Animated.View style={[styles.art, slideIndex === index && float]}>
                {[273, 315, 350].map((d) => (
                  <View
                    key={d}
                    style={[styles.orbitRing, { width: d, height: d, borderRadius: d / 2 }]}
                  />
                ))}
                <View style={[styles.grain, { top: -105, left: -130, backgroundColor: '#D49A73' }]} />
                <View style={[styles.grain, { bottom: -105, right: -125, backgroundColor: '#99BFB1', width: 9, height: 9 }]} />
                {s.key === 'qr' ? (
                  <View style={styles.passStack}>
                    <LinearGradient colors={['#a57350','#543425','#2e1b13']} style={styles.passBack} />
                    <LinearGradient
                      colors={['#ffe6bd', '#f4a46c', '#ce6839']}
                      style={styles.passFace}
                    >
                      <PhusaLogo width={84} color={colors.deepEarth} />
                      <View style={{ padding: 11, borderRadius: 18, backgroundColor: '#fffbef' }}>
                        <DecorativeQr />
                      </View>
                      <Text style={styles.passCaption}>THẺ HỘI VIÊN</Text>
                    </LinearGradient>
                    <View style={styles.badgeCheck}>
                      <Icon name="check" size={28} color="#FFFDF2" />
                    </View>
                  </View>
                ) : null}

                {s.key === 'book' ? (
                  <View style={styles.calendarStack}>
                    <View style={styles.calCard}>
                      <Text style={styles.calMonth}>Tháng 6</Text>
                      <View style={styles.calGrid}>
                        {Array.from({ length: 14 }, (_, i) => (
                          <View key={i} style={[styles.calCell, i === 6 && styles.calCellActive]}>
                            <Text style={[styles.calNum, i === 6 && { color: colors.warmIvory }]}>
                              {8 + i}
                            </Text>
                          </View>
                        ))}
                      </View>
                    </View>
                    <View style={styles.studioPill}>
                      <View style={styles.studioIcon}>
                        <Icon name="self_improvement" size={20} color={colors.darkOlive} />
                      </View>
                      <View>
                        <Text style={styles.studioName}>Yoga phục hồi</Text>
                        <Text style={styles.studioMeta}>18:30 · Studio 1</Text>
                      </View>
                    </View>
                    <View style={[styles.badgeCheck, { right: -4, bottom: 2 }]}>
                      <Icon name="check" size={28} color="#FFFDF2" />
                    </View>
                  </View>
                ) : null}

                {s.key === 'ai' ? <AssistantDot size={190} playful instanceId="ob-dot" /> : null}
              </Animated.View>
            </View>
            <View style={styles.copyBlock}>
              <Text style={[styles.headline, small && { fontSize: 29, lineHeight: 35 }]}>
                {s.titleLead}
                <Text style={styles.headlineEm}>{s.titleEm}</Text>
              </Text>
              <Text style={styles.desc}>{s.description}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.dots}>
          {SLIDES.map((s, i) => (
            <PressableScale
              key={s.key}
              accessibilityLabel={'Trang ' + (i + 1)}
              accessibilityState={{ selected: i === index }}
              style={{ width: 36, height: 44, alignItems: 'center', justifyContent: 'center' }}
              onPress={() => goSlide(i)}
            >
              <StepDot selected={i === index} />
            </PressableScale>
          ))}
        </View>
        <View style={{ width: '100%' }} ref={nextBtnRef} collapsable={false}>
          <PressableScale
            onPress={() => {
              if (index === SLIDES.length - 1) finishOnboarding(true);
              else goSlide(index + 1);
            }}
            style={styles.nextBtn}
          >
            <Text style={styles.nextText}>
              {index === SLIDES.length - 1 ? 'Bắt đầu' : 'Tiếp tục'}
            </Text>
            <Icon name="arrow_forward" size={22} color={colors.warmIvory} />
          </PressableScale>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fffbf4' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 14,
    paddingBottom: 6,
  },
  skipBtn: {
    paddingHorizontal: 14,
    minHeight: 44,
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: radius.full,
  },
  skipText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14,
    color: colors.mutedText,
  },
  slide: {
    overflow: 'hidden',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 8,
  },
  heroStage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  art: { alignItems: 'center', justifyContent: 'center' },
  orbitRing: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    borderWidth: 1,
    borderColor: 'rgba(255,253,245,0.8)',
  },
  grain: { position: 'absolute', width: 6, height: 6, borderRadius: 8 },
  passStack: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  passBack: {
    position: 'absolute',
    width: 186,
    height: 234,
    borderRadius: 24,
    backgroundColor: colors.deepEarth,
    transform: [{ rotate: '12deg' }, { translateX: 24 }, { translateY: 6 }],
  },
  passFace: {
    width: 186,
    height: 234,
    borderRadius: 24,
    backgroundColor: colors.warmPaper,
    borderWidth: 1,
    borderColor: colors.outline,
    padding: 18,
    alignItems: 'center',
    justifyContent: 'space-between',
    transform: [{ rotate: '-10deg' }],
    ...shadows.elevated,
  },
  passCaption: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 11,
    letterSpacing: 1.5,
    color: colors.deepEarth,
  },
  badgeCheck: {
    position: 'absolute',
    right: -28,
    bottom: 8,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.copperDeep,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.warmIvory,
  },
  calendarStack: {
    position: 'relative',
    width: 244,
    alignItems: 'center',
    gap: 12,
  },
  calCard: {
    width: 228,
    borderRadius: 22,
    backgroundColor: colors.warmPaper,
    borderWidth: 1,
    borderColor: colors.outline,
    padding: 14,
    gap: 10,
    ...shadows.card,
  },
  calMonth: {
    fontFamily: fonts.displayBold,
    fontSize: 14,
    color: colors.deepEarth,
  },
  calGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  calCell: {
    width: 23,
    height: 23,
    borderRadius: 7,
    backgroundColor: colors.softSand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  calCellActive: {
    backgroundColor: colors.alluvialBrown,
  },
  calNum: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 10.5,
    color: colors.charcoal,
  },
  studioPill: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 18,
    backgroundColor: colors.oliveSoft,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.sageGreen,
    ...shadows.card,
  },
  studioIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.warmPaper,
    alignItems: 'center',
    justifyContent: 'center',
  },
  studioName: {
    fontFamily: fonts.displayBold,
    fontSize: 14,
    color: colors.deepEarth,
  },
  studioMeta: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    color: colors.darkOlive,
  },
  copyBlock: { alignItems: 'center', gap: 12, paddingBottom: 12 },
  headline: {
    textAlign: 'center',
    fontFamily: fonts.displayExtra,
    fontSize: 34,
    lineHeight: 40,
    letterSpacing: -1,
    color: colors.deepEarth,
  },
  headlineEm: {
    color: '#bf5026',
  },
  desc: {
    textAlign: 'center',
    maxWidth: 276,
    fontFamily: fonts.bodyRegular,
    fontSize: 15.5,
    lineHeight: 23,
    color: colors.mutedText,
  },
  footer: { alignItems: 'center', paddingHorizontal: 24, paddingBottom: 18, gap: 10 },
  dots: { flexDirection: 'row' },
  dot: { height: 8, borderRadius: 4 },
  nextBtn: {
    minHeight: 56,
    justifyContent: 'center',
    paddingHorizontal: 24,
    borderRadius: radius.full,
    backgroundColor: colors.deepEarth,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    ...shadows.card,
  },
  nextText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 15,
    color: colors.warmIvory,
  },
});

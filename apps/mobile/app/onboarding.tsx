import { useRouter } from 'expo-router';
import React, { ComponentRef, useRef, useState } from 'react';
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
import Svg, { G, Path, Rect } from 'react-native-svg';
import { AssistantDot } from '@/components/AssistantDot';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/MotionPrimitives';
import { PhusaLogo } from '@/components/PhusaLogo';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, shadows } from '@/theme/tokens';

const SLIDES = [
  {
    key: 'qr',
    titleLead: 'Vào phòng tập\nbằng ',
    titleEm: 'mã QR',
    description: 'Quét mã động ngay tại cổng, vào tập không cần thẻ cứng.',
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

export default function OnboardingScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { setHasOnboarded, triggerFluidReveal } = useAppState();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const nextBtnRef = useRef<ComponentRef<typeof View>>(null);
  const [index, setIndex] = useState(0);

  const onMomentumScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const nextIdx = Math.round(e.nativeEvent.contentOffset.x / Math.max(1, width));
    setIndex(Math.max(0, Math.min(SLIDES.length - 1, nextIdx)));
  };

  const finishOnboarding = (withFluid: boolean) => {
    setHasOnboarded(true);
    if (!withFluid) {
      router.replace('/auth');
      return;
    }
    nextBtnRef.current?.measureInWindow((x, y, w, h) => {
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
    scrollRef.current?.scrollTo({ x: idx * width, animated: true });
    setIndex(idx);
  };

  return (
    <SafeAreaView style={styles.safe}>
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
        {SLIDES.map((s) => (
          <View key={s.key} style={[styles.slide, { width }]}>
            <View style={styles.heroStage}>
              <View style={styles.orbitRing} />
              {s.key === 'qr' ? (
                <View style={styles.passStack}>
                  <View style={styles.passBack} />
                  <View style={styles.passFace}>
                    <PhusaLogo width={84} color={colors.deepEarth} />
                    <DecorativeQr />
                    <Text style={styles.passCaption}>THẺ HỘI VIÊN</Text>
                  </View>
                  <View style={styles.badgeCheck}>
                    <Icon name="check" size={20} color="#FFFDF2" />
                  </View>
                </View>
              ) : null}

              {s.key === 'book' ? (
                <View style={styles.calendarStack}>
                  <View style={styles.calCard}>
                    <Text style={styles.calMonth}>Tháng 6</Text>
                    <View style={styles.calGrid}>
                      {Array.from({ length: 14 }, (_, i) => (
                        <View
                          key={i}
                          style={[
                            styles.calCell,
                            i === 6 && styles.calCellActive,
                          ]}
                        >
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
                    <Icon name="check" size={20} color="#FFFDF2" />
                  </View>
                </View>
              ) : null}

              {s.key === 'ai' ? (
                <AssistantDot size={190} playful instanceId="ob-dot" />
              ) : null}
            </View>

            <View style={styles.copyBlock}>
              <Text style={styles.headline}>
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
            <PressableScale key={s.key} onPress={() => goSlide(i)}>
              <View style={[styles.dot, i === index && styles.dotActive]} />
            </PressableScale>
          ))}
        </View>
        <View ref={nextBtnRef} collapsable={false}>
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
            <Icon name="arrow_forward" size={19} color={colors.warmIvory} />
          </PressableScale>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.warmIvory },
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
    paddingVertical: 8,
    borderRadius: radius.full,
  },
  skipText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14,
    color: colors.mutedText,
  },
  slide: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  heroStage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  orbitRing: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    borderWidth: 1,
    borderColor: 'rgba(152, 100, 70, 0.2)',
    backgroundColor: 'rgba(233, 216, 197, 0.35)',
  },
  passStack: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  passBack: {
    position: 'absolute',
    width: 186,
    height: 224,
    borderRadius: 24,
    backgroundColor: colors.deepEarth,
    transform: [{ rotate: '-9deg' }, { translateX: -14 }, { translateY: 6 }],
  },
  passFace: {
    width: 186,
    height: 224,
    borderRadius: 24,
    backgroundColor: colors.warmPaper,
    borderWidth: 1,
    borderColor: colors.outline,
    padding: 18,
    alignItems: 'center',
    justifyContent: 'space-between',
    transform: [{ rotate: '4deg' }],
    ...shadows.elevated,
  },
  passCaption: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 11,
    letterSpacing: 1.5,
    color: colors.alluvialBrown,
  },
  badgeCheck: {
    position: 'absolute',
    right: -12,
    bottom: -6,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.darkOlive,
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
  copyBlock: {
    gap: 12,
    paddingBottom: 12,
  },
  headline: {
    fontFamily: fonts.displayBold,
    fontSize: 34,
    lineHeight: 40,
    letterSpacing: -1,
    color: colors.deepEarth,
  },
  headlineEm: {
    color: colors.alluvialBrown,
  },
  desc: {
    fontFamily: fonts.bodyRegular,
    fontSize: 15.5,
    lineHeight: 23,
    color: colors.mutedText,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingBottom: 20,
    paddingTop: 8,
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.outline,
  },
  dotActive: {
    width: 24,
    backgroundColor: colors.deepEarth,
  },
  nextBtn: {
    minHeight: 52,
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

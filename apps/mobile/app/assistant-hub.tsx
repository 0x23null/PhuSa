import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { ComponentRef, memo, useCallback, useEffect, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Animated, { cancelAnimation, Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AssistantDot } from '@/components/AssistantDot';
import { Icon } from '@/components/Icon';
import { BottomSheetModal, FadeSlideIn, PressableScale } from '@/components/MotionPrimitives';
import { SkiaMiniCrowdChart } from '@/components/skia/SkiaBarChart';
import { ASSISTANT_QUESTIONS } from '@/data/demoData';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, tabularNums } from '@/theme/tokens';

interface ChatTurn {
  id: string;
  topic: number;
  question: string;
  answer: string;
  pending: boolean;
  ctaLabel?: string;
  ctaRoute?: string;
}

function ThinkingIndicator() {
  const phase = useSharedValue(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!reduced) phase.value = withRepeat(withTiming(1, { duration: 1100, easing: Easing.linear }), -1, false);
    return () => cancelAnimation(phase);
  }, [phase, reduced]);
  return (
    <View style={styles.thinking}>
      <Text style={styles.thinkingText}>Đang suy nghĩ</Text>
      {[0, 1, 2].map(i => <ThinkingDot key={i} index={i} phase={phase} reduced={reduced} />)}
    </View>
  );
}

function ThinkingDot({ index, phase, reduced }: { index: number; phase: { value: number }; reduced: boolean }) {
  const motion = useAnimatedStyle(() => {
    const pulse = reduced ? 1 : 0.5 + 0.5 * Math.sin((phase.value - index * 0.15) * Math.PI * 2);
    return { opacity: 0.35 + pulse * 0.65, transform: [{ translateY: reduced ? 0 : -3 * pulse }] };
  });
  return <Animated.View style={[styles.thinkingDot, motion]} />;
}

const ChatReply = memo(function ChatReply({ turn, latest }: { turn: ChatTurn; latest: boolean }) {
  const router = useRouter();
  return (
    <FadeSlideIn style={styles.turn}>
      <View style={styles.askBubble}>
        <Text style={styles.askText}>{turn.question}</Text>
      </View>
      <View style={styles.replyRow}>
        <AssistantDot size={38} playful awake={latest} mood={turn.pending ? 'thinking' : 'idle'} instanceId={turn.id} />
        <View style={{ flex: 1, gap: 6 }}>
          <View
            accessible
            accessibilityRole="text"
            accessibilityLiveRegion="polite"
            accessibilityLabel={turn.pending ? 'Đang suy nghĩ' : turn.answer}
          >
            {turn.pending ? <ThinkingIndicator /> : <Text style={styles.replyText}>{turn.answer}</Text>}
          </View>
          {!turn.pending && turn.ctaLabel && turn.ctaRoute ? (
            <PressableScale
              accessibilityRole="link"
              onPress={() => router.push(turn.ctaRoute as never)}
              style={styles.replyLink}
            >
              <Text style={styles.replyLinkText}>{turn.ctaLabel}</Text>
              <Icon name="arrow_forward" size={15} color="#99431E" />
            </PressableScale>
          ) : null}
        </View>
      </View>
    </FadeSlideIn>
  );
});

const TOPIC_PATTERNS = [
  /tap gi|bai tap|buoi tap|giao an/,
  /vang|it nguoi/,
  /goi|the |het han|bao nhieu ngay/,
  /tet|mo cua|dong cua/,
  /dong|bao nhieu nguoi/,
  /tuan|tien do/,
  /tang ta|muc ta/,
];

function stripVietnamese(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

export default function AssistantHubScreen() {
  const router = useRouter();
  const { member, todayPlan, completedThisWeek, weeklyGoal } = useAppState();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);

  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [input, setInput] = useState('');
  const [sheetOpen, setSheetOpen] = useState(false);
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const nextTurn = useRef(0);
  const reduced = useReducedMotion();
  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current.clear();
  }, []);
  useEffect(() => clearTimers, [clearTimers]);
  const resetChat = () => {
    clearTimers();
    setTurns([]);
    setInput('');
    setSheetOpen(false);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  };

  const estMin = Math.max(20, todayPlan.exercises.length * 7 + 3);

  const responses: { text: string; ctaLabel: string; ctaRoute: string }[] = [
    {
      text: `Hôm nay bạn có buổi ${todayPlan.title}. ${todayPlan.exercises.length} bài · ${estMin} phút.`,
      ctaLabel: 'Xem buổi tập',
      ctaRoute: '/workout',
    },
    {
      text: 'Sau 20:30 phòng thường vắng hơn, khoảng 15 lượt so với 42 lượt lúc 18:00.',
      ctaLabel: 'Xem mật độ phòng',
      ctaRoute: '/',
    },
    {
      text: `Gói ${member.planName} còn ${member.daysLeft} ngày, hết hạn ngày ${member.expiryDate}.`,
      ctaLabel: 'Xem thẻ thành viên',
      ctaRoute: '/profile',
    },
    {
      text: 'Ngày 01/01, phòng mở từ 07:00 đến 19:00. Bạn có thể xem lịch nghỉ khác trong Thông báo.',
      ctaLabel: 'Xem thông báo',
      ctaRoute: '/notifications',
    },
    {
      text: '18:00 là giờ cao điểm. Bạn có thể tập sau 20:30 để đỡ phải chờ máy.',
      ctaLabel: 'Xem mật độ phòng',
      ctaRoute: '/',
    },
    {
      text: `Bạn đã tập ${completedThisWeek} buổi tuần này${
        weeklyGoal > completedThisWeek
          ? `, còn ${weeklyGoal - completedThisWeek} buổi để đạt mục tiêu.`
          : ' và đã đạt mục tiêu.'
      }`,
      ctaLabel: 'Xem tiến độ',
      ctaRoute: '/progress',
    },
    {
      text: 'Với bài đẩy tạ đơn ghế dốc trên, hãy thử mức 25 kg nếu bạn đã hoàn thành đủ số lần ở mức 22 kg với tư thế ổn định.',
      ctaLabel: 'Xem giáo án',
      ctaRoute: '/workout-plan',
    },
  ];

  const askQuestion = (text: string, forcedIdx?: number) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    let idx = forcedIdx ?? ASSISTANT_QUESTIONS.findIndex((q) => q.text === trimmed);
    if (idx < 0) {
      const normalized = stripVietnamese(trimmed);
      idx = TOPIC_PATTERNS.findIndex((re) => re.test(normalized));
    }
    const res = idx >= 0 ? responses[idx] : undefined;
    const id = `t-${++nextTurn.current}`;
    setTurns((prev) => [
      ...prev,
      {
        id,
        topic: idx,
        pending: true,
        question: trimmed,
        answer:
          res?.text ??
          'Mình chưa có thông tin này. Bạn thử hỏi về giờ vắng, lịch tập hoặc hạn thẻ nhé.',
        ctaLabel: res?.ctaLabel,
        ctaRoute: res?.ctaRoute,
      },
    ]);
    setInput('');
    setSheetOpen(false);
    timers.current.set(id, setTimeout(() => {
      timers.current.delete(id);
      setTurns(prev => prev.map(turn => turn.id === id ? { ...turn, pending: false } : turn));
    }, 850));
  };

  return (
    <LinearGradient
      colors={turns.length === 0 ? ['#F9D4B1', '#FCF8F1', '#FCF8F1'] : ['#FCF8F1', '#FCF8F1']}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <PressableScale accessibilityRole="button" accessibilityLabel="Quay lại" onPress={() => router.back()} style={styles.iconCircle}>
            <Icon name="arrow_back" size={20} color="#39261D" />
          </PressableScale>
          <Text style={styles.headerTitle}>Trợ lý Phù Sa</Text>
          <PressableScale accessibilityRole="button" accessibilityLabel="Cuộc trò chuyện mới" onPress={resetChat} style={styles.iconCircle}>
            <Icon name="edit_square" size={20} color="#39261D" />
          </PressableScale>
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
        >
          <ScrollView
            ref={scrollRef}
            onContentSizeChange={() => { if (turns.length) scrollRef.current?.scrollToEnd({ animated: !reduced && turns.length > 1 }); }}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {turns.length === 0 ? (
              <FadeSlideIn style={styles.homeBlock}>
                <AssistantDot size={148} playful instanceId="hub-hero" />
                <Text style={styles.greeting}>Chào {member.name}!</Text>
                <Text style={styles.subtitle}>Mình giúp gì cho buổi tập hôm nay?</Text>

                <View style={styles.ideas}>
                  <PressableScale
                    onPress={() => askQuestion(ASSISTANT_QUESTIONS[0].text, 0)}
                    style={[styles.ideaCard, styles.ideaToday]}
                  >
                    <View style={styles.ideaTop}>
                      <Text style={styles.ideaTodayTag}>Buổi tập hôm nay</Text>
                      <Icon name="arrow_forward" size={16} color="#FFC698" />
                    </View>
                    <Text style={styles.ideaTodayTitle}>{todayPlan.title}</Text>
                    <Text style={[styles.ideaTodayMeta, tabularNums]}>
                      {todayPlan.exercises.length} bài · {estMin} phút
                    </Text>
                  </PressableScale>

                  <PressableScale
                    onPress={() => askQuestion(ASSISTANT_QUESTIONS[1].text, 1)}
                    style={[styles.ideaCard, styles.ideaQuiet]}
                  >
                    <View style={styles.ideaTop}>
                      <Text style={styles.ideaQuietTag}>Giờ vắng</Text>
                      <Icon name="arrow_forward" size={16} color="#38472B" />
                    </View>
                    <Text style={[styles.ideaQuietTitle, tabularNums]}>20:30</Text>
                    <Text style={styles.ideaQuietMeta}>Khoảng 15 lượt</Text>
                    <View style={{ marginTop: 'auto' }}>
                      <SkiaMiniCrowdChart width={128} height={36} />
                    </View>
                  </PressableScale>
                </View>

                <View style={styles.quickList}>
                  {[2, 5, 6].map((qi, i) => (
                    <PressableScale
                      key={qi}
                      onPress={() => askQuestion(ASSISTANT_QUESTIONS[qi].text, qi)}
                      style={[styles.qaRow, i > 0 && styles.qaDivider]}
                    >
                      <Icon name={ASSISTANT_QUESTIONS[qi].icon} size={20} color="#99502C" />
                      <Text style={styles.qaText}>{ASSISTANT_QUESTIONS[qi].text}</Text>
                      <Icon name="arrow_forward" size={17} color="#806956" />
                    </PressableScale>
                  ))}
                </View>
              </FadeSlideIn>
            ) : (
              <View style={styles.thread}>
                {turns.map((turn, i) => (
                  <ChatReply key={turn.id} turn={turn} latest={i === turns.length - 1} />
                ))}
              </View>
            )}
          </ScrollView>

          <View style={styles.composerWrap}>
            {turns.length > 0 ? (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.followUps}
              >
                {[0, 1, 4, 2, 5].filter(i => i !== turns[turns.length - 1].topic).slice(0, 3).map((qi) => (
                  <PressableScale
                    key={qi}
                    onPress={() => askQuestion(ASSISTANT_QUESTIONS[qi].text, qi)}
                    style={styles.followChip}
                  >
                    <Text style={styles.followChipText}>{ASSISTANT_QUESTIONS[qi].text}</Text>
                  </PressableScale>
                ))}
              </ScrollView>
            ) : null}

            <View style={styles.formBar}>
              <PressableScale accessibilityRole="button" accessibilityLabel="Gợi ý câu hỏi" onPress={() => setSheetOpen(true)} style={styles.attachBtn}>
                <Icon name="add" size={22} color="#39261D" />
              </PressableScale>
              <TextInput
                value={input}
                onChangeText={setInput}
                accessibilityLabel="Hỏi Phù Sa"
                placeholder="Hỏi Phù Sa…"
                placeholderTextColor="#928479"
                maxLength={400}
                returnKeyType="send"
                onSubmitEditing={() => askQuestion(input)}
                style={styles.input}
              />
              <PressableScale accessibilityRole="button" accessibilityLabel="Gửi câu hỏi" onPress={() => askQuestion(input)} style={styles.sendBtn}>
                <Icon name="arrow_upward" size={20} color={colors.white} />
              </PressableScale>
            </View>
          </View>
        </KeyboardAvoidingView>

        <BottomSheetModal visible={sheetOpen} onClose={() => setSheetOpen(false)}>
          <View style={styles.sheetHead}>
            <Text style={styles.sheetTitle}>Hỏi nhanh</Text>
            <PressableScale accessibilityRole="button" accessibilityLabel="Đóng" onPress={() => setSheetOpen(false)} style={styles.iconCircle}>
              <Icon name="close" size={20} color="#39261D" />
            </PressableScale>
          </View>
          {ASSISTANT_QUESTIONS.map((q, i) => (
            <PressableScale
              key={q.text}
              onPress={() => askQuestion(q.text, i)}
              style={[styles.qaRow, i > 0 && styles.qaDivider]}
            >
              <Icon name={q.icon} size={20} color="#99502C" />
              <Text style={styles.qaText}>{q.text}</Text>
              <Icon name="arrow_forward" size={17} color="#806956" />
            </PressableScale>
          ))}
        </BottomSheetModal>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: 'rgba(72, 32, 5, 0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontFamily: fonts.displayBold,
    fontSize: 17,
    color: '#39261D',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  homeBlock: {
    alignItems: 'center',
    paddingTop: 10,
  },
  greeting: {
    fontFamily: fonts.displayBold,
    fontSize: 28,
    color: '#39261D',
    marginTop: 10,
  },
  subtitle: {
    fontFamily: fonts.bodyRegular,
    fontSize: 14,
    color: '#76604E',
    marginTop: 4,
  },
  ideas: {
    width: '100%',
    flexDirection: 'row',
    gap: 10,
    marginTop: 22,
    marginBottom: 14,
  },
  ideaCard: {
    flex: 1,
    minHeight: 156,
    borderRadius: 22,
    padding: 14,
    gap: 4,
  },
  ideaToday: { backgroundColor: '#3E291E' },
  ideaQuiet: { backgroundColor: '#E3EAD2' },
  ideaTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ideaTodayTag: { fontFamily: fonts.bodyMedium, fontSize: 12, color: '#FFC698' },
  ideaTodayTitle: { fontFamily: fonts.displayBold, fontSize: 18, color: '#FFEDDB', marginTop: 6 },
  ideaTodayMeta: { fontFamily: fonts.bodyRegular, fontSize: 12, color: 'rgba(255, 237, 219, 0.8)' },
  ideaQuietTag: { fontFamily: fonts.bodyMedium, fontSize: 12, color: '#38472B' },
  ideaQuietTitle: { fontFamily: fonts.displayBold, fontSize: 24, color: '#38472B' },
  ideaQuietMeta: { fontFamily: fonts.bodyRegular, fontSize: 12, color: '#506442', marginBottom: 6 },
  quickList: { width: '100%' },
  qaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 54,
  },
  qaDivider: { borderTopWidth: 1, borderTopColor: 'rgba(89, 57, 29, 0.12)' },
  qaText: { flex: 1, fontFamily: fonts.bodyMedium, fontSize: 14, color: '#39261D' },
  thread: { gap: 20, paddingTop: 8 },
  turn: { gap: 14 },
  askBubble: {
    alignSelf: 'flex-end',
    maxWidth: '84%',
    backgroundColor: '#F5E0CB',
    borderRadius: 20,
    borderBottomRightRadius: 5,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  askText: { fontFamily: fonts.bodyMedium, fontSize: 14.5, color: '#39261D' },
  thinking: { flexDirection: 'row', alignItems: 'center', gap: 5, minHeight: 26 },
  thinkingText: { fontFamily: fonts.bodyMedium, fontSize: 13, color: colors.mutedText, marginRight: 3 },
  thinkingDot: { width: 5, height: 5, borderRadius: 3, backgroundColor: colors.alluvialBrown },
  replyRow: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  replyText: { fontFamily: fonts.bodyRegular, fontSize: 15, lineHeight: 22, color: '#39261D' },
  replyLink: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingVertical: 6 },
  replyLinkText: { fontFamily: fonts.bodySemiBold, fontSize: 13.5, color: '#99431E' },
  composerWrap: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    paddingTop: 6,
    gap: 8,
  },
  followUps: { gap: 8 },
  followChip: {
    minHeight: 38,
    paddingHorizontal: 14,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: '#DED1BF',
    backgroundColor: '#FFFEFA',
    justifyContent: 'center',
  },
  followChipText: { fontFamily: fonts.bodyMedium, fontSize: 12.5, color: '#39261D' },
  formBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 6,
    borderRadius: 34,
    backgroundColor: '#FFFEFA',
    borderWidth: 1,
    borderColor: '#DFD2C2',
  },
  attachBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F6EFE6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    fontFamily: fonts.bodyRegular,
    fontSize: 15,
    color: '#39261D',
    paddingVertical: 8,
  },
  sendBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#38251C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sheetTitle: { fontFamily: fonts.displayBold, fontSize: 20, color: '#39261D' },
});

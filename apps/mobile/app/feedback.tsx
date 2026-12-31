import AsyncStorage from '@react-native-async-storage/async-storage';
import { Image } from 'expo-image';
import { preparedImage } from '@/components/launchAssets';
import { useRouter } from 'expo-router';
import React, { memo, useEffect, useRef, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SvgXml } from 'react-native-svg';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, withTiming } from 'react-native-reanimated';
import { Icon } from '@/components/Icon';
import { MemberBackdrop } from '@/components/MemberBackdrop';
import { BottomSheetModal, FadeSlideIn, PressableScale } from '@/components/MotionPrimitives';
import { cameraIcon, feedbackArt } from '@/components/feedbackArt';
import {
  areas,
  branch,
  canSend,
  changeArea,
  feedbackKey,
  kinds,
  labels,
  newDraft,
  readReceipts,
  status,
  submitFeedback,
  toggleTag,
  type Draft,
  type Kind,
  type Receipt,
} from '@/data/feedback';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts } from '@/theme/tokens';

const photo = require('../assets/images/abcgym_strength_workout.webp');
const ink = colors.deepEarth,
  muted = '#786458',
  rust = '#8E421D',
  line = '#E2D6C8';
type Page = 'form' | 'history' | 'success';
type Picker = 'area' | 'machine';
const Illustration = memo(function Illustration({
  kind,
  active,
  compact,
}: {
  kind: Kind;
  active: boolean;
  compact: boolean;
}) {
  const reduced = useReducedMotion();
  const motion = useAnimatedStyle(() => {
    const target = active ? 1 : 0.86;
    return {
      transform: [
        {
          scale: reduced
            ? target
            : withTiming(target, { duration: 280, easing: Easing.bezier(0.2, 0.85, 0.25, 1) }),
        },
      ],
    };
  });
  return (
    <Animated.View style={motion}>
      <SvgXml xml={feedbackArt[kind]} width={108} height={compact ? 56 : 74} />
    </Animated.View>
  );
});

function HistoryItem({ receipt: r }: { receipt: Receipt }) {
  const [open, setOpen] = useState(false);
  return (
    <View style={s.record}>
      <PressableScale
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen(!open)}
        style={{ gap: 7, paddingVertical: 20 }}
      >
        <View style={s.row}>
          <Text
            style={[
              s.badge,
              {
                backgroundColor: ['#F5E2D1', '#F4DFB9', '#DCEAE2'][r.stage],
                color: ['#814322', '#69461C', '#275746'][r.stage],
              },
            ]}
          >
            {status[r.stage]}
          </Text>
          <Text style={s.meta}>PS-FB-{r.code}</Text>
        </View>
        <View style={s.row}>
          <Text style={[s.question, { flex: 1, fontFamily: fonts.displayBold }]}>{r.machine || r.area}</Text>
          <Icon
            name="expand_more"
            size={20}
            color={muted}
            style={{ transform: [{ rotate: open ? '180deg' : '0deg' }] }}
          />
        </View>
        <Text style={s.meta}>{r.date}</Text>
      </PressableScale>
      {open && (
        <FadeSlideIn offsetY={6} style={{ gap: 7, paddingBottom: 18 }}>
          <Text style={s.bold}>
            {labels[r.kind]}
            {r.machine ? ' · ' + r.area : ''}
          </Text>
          {!!r.tags.length && <Text style={s.copy}>{r.tags.join(' · ')}</Text>}
          {!!r.note && <Text style={s.copy}>{r.note}</Text>}
          {r.photo && (
            <Image
              source={preparedImage(photo)}
              accessibilityLabel="Ảnh mẫu"
              style={{ width: '100%', aspectRatio: 960 / 536, borderRadius: 14 }}
            />
          )}
          <Text style={s.meta}>Thông báo {r.notify ? 'đã bật' : 'đã tắt'}</Text>
        </FadeSlideIn>
      )}
    </View>
  );
}

export default function FeedbackScreen() {
  const router = useRouter();
  const { member } = useAppState();
  const key = feedbackKey(member.memberId);
  const { width, height } = useWindowDimensions();
  const compact = height <= 740,
    narrow = width <= 365;
  const [drafts, setDrafts] = useState(() => ({
    equipment: newDraft('equipment'),
    general: newDraft('general'),
  }));
  const [kind, setKind] = useState<Kind>('equipment');
  const [page, setPage] = useState<Page>('form');
  const [picker, setPicker] = useState<Picker | null>(null);
  const [receipts, setReceipts] = useState<Receipt[] | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const saving = useRef(false);
  const note = useRef<React.ComponentRef<typeof TextInput>>(null);
  const draft = drafts[kind],
    equipment = kind === 'equipment';
  const area = areas[kind][draft.area];
  const choices =
    picker === 'machine' ? areas.equipment[draft.area].machines : areas[kind].map((a) => a.name);
  const areaLabel = equipment ? 'Khu vực' : 'Chủ đề';
  const editing = page === 'form';
  const home = () => (router.canGoBack() ? router.back() : router.replace('/profile'));
  const patch = (update: Partial<Draft>) =>
    setDrafts((prev) => ({ ...prev, [kind]: { ...prev[kind], ...update } }));
  function show(next: Page) {
    Keyboard.dismiss();
    setPage(next);
    setError('');
  }
  useEffect(() => {
    let mounted = true;
    AsyncStorage.getItem(key)
      .then((raw) => {
        if (mounted) setReceipts(readReceipts(raw));
      })
      .catch(() => {
        if (mounted) setError('Không đọc được lịch sử. Hãy mở lại màn hình này.');
      });
    return () => {
      mounted = false;
    };
  }, [key]);

  async function send() {
    if (!receipts || saving.current) return;
    if (!canSend(draft)) {
      setError('Chọn một mục hoặc viết mô tả trước khi gửi.');
      note.current?.focus();
      return;
    }
    Keyboard.dismiss();
    saving.current = true;
    setBusy(true);
    const next = submitFeedback(draft, receipts);
    try {
      await AsyncStorage.setItem(key, JSON.stringify(next));
      setReceipts(next);
      patch(newDraft(kind));
      show('success');
    } catch {
      setError('Không lưu được phản hồi. Vui lòng thử lại.');
    } finally {
      saving.current = false;
      setBusy(false);
    }
  }
  const newLabel = canSend(draft) || draft.photo || draft.machine ? 'Viết tiếp' : 'Viết phản hồi';
  const action =
    page === 'success'
      ? 'Xem phản hồi đã gửi'
      : page === 'history'
        ? newLabel
        : equipment
          ? 'Gửi báo hỏng'
          : 'Gửi góp ý';
  return (
    <SafeAreaView style={s.root}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <View style={[s.header, compact && { paddingTop: 8 }]}>
          <PressableScale
            accessibilityRole="button"
            accessibilityLabel="Về Cá nhân"
            onPress={home}
            style={s.back}
          >
            <Icon name="arrow_back" color={ink} size={20} />
          </PressableScale>
          <Text style={[s.meta, { flex: 1 }, narrow && { fontSize: 12 }]}>{branch}</Text>
          {editing && (
            <PressableScale
              accessibilityRole="button"
              disabled={!receipts || busy}
              onPress={() => show('history')}
              style={[s.history, narrow && { paddingHorizontal: 9 }]}
            >
              <Text style={s.small}>Đã gửi</Text>
              <Text style={s.count}>{receipts?.length ?? '…'}</Text>
            </PressableScale>
          )}
        </View>
        <ScrollView
          key={page}
          contentContainerStyle={s.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <FadeSlideIn offsetY={9}>
            <Text
              accessibilityRole="header"
              style={[s.title, narrow && { fontSize: 27 }, compact && { marginTop: 5, marginBottom: 12 }]}
            >
              {editing ? 'Góp ý & báo lỗi' : page === 'history' ? 'Phản hồi đã gửi' : 'Cảm ơn bạn'}
            </Text>
            {editing && (
              <View pointerEvents={busy ? 'none' : 'auto'}>
                <View style={{ flexDirection: 'row', gap: 12, marginBottom: 18 }}>
                  {kinds.map((k) => (
                    <PressableScale
                      key={k}
                      accessibilityRole="button"
                      accessibilityState={{ selected: kind === k }}
                      style={[s.tile, kind === k && { backgroundColor: ink }]}
                      onPress={() => {
                        Keyboard.dismiss();
                        setError('');
                        setKind(k);
                      }}
                    >
                      {kind === k && <MemberBackdrop />}
                      <Illustration kind={k} active={kind === k} compact={compact} />
                      <Text style={[s.tileText, kind === k && { color: '#FFF5E8' }]}>{labels[k]}</Text>
                    </PressableScale>
                  ))}
                </View>
                <FadeSlideIn key={kind} offsetY={9}>
                  <View style={[s.box, narrow && { paddingHorizontal: 11 }]}>
                    <PressableScale
                      accessibilityRole="button"
                      style={[s.row, { minHeight: 53 }]}
                      onPress={() => {
                        Keyboard.dismiss();
                        setPicker('area');
                      }}
                    >
                      <Text style={[s.copy, { color: muted }]}>{areaLabel}</Text>
                      <Text style={[s.bold, { flex: 1, textAlign: 'right' }]}>{area.name}</Text>
                      <Icon name="expand_more" size={20} color={ink} />
                    </PressableScale>
                    {equipment && (
                      <View style={[s.row, s.machine]}>
                        <TextInput
                          value={draft.machine}
                          accessibilityLabel="Tên hoặc mã máy"
                          maxLength={60}
                          placeholder="Tên hoặc mã máy"
                          placeholderTextColor={muted}
                          style={[s.input, { flex: 1, fontSize: draft.machine ? 16 : 14 }]}
                          onChangeText={(machine) => patch({ machine })}
                        />
                        <PressableScale
                          accessibilityRole="button"
                          style={s.link}
                          onPress={() => {
                            Keyboard.dismiss();
                            setPicker('machine');
                          }}
                        >
                          <Text style={[s.small, { color: rust }]}>Chọn máy</Text>
                        </PressableScale>
                      </View>
                    )}
                  </View>
                  <Text style={[s.question, { marginTop: compact ? 14 : 20, marginBottom: 11 }]}>
                    {equipment ? 'Máy gặp vấn đề gì?' : 'Bạn muốn góp ý điều gì?'}
                  </Text>
                  <View style={s.tags}>
                    {area.tags.map((tag) => {
                      const selected = draft.tags.includes(tag);
                      return (
                        <PressableScale
                          key={tag}
                          accessibilityRole="checkbox"
                          accessibilityState={{ checked: selected }}
                          style={[s.tag, narrow && { paddingHorizontal: 11 }, selected && s.tagOn]}
                          onPress={() => {
                            patch({ tags: toggleTag(draft.tags, tag) });
                            setError('');
                          }}
                        >
                          <Text style={[s.tagLabel, selected && { color: '#722F12' }]}>{tag}</Text>
                        </PressableScale>
                      );
                    })}
                  </View>
                  <View style={[s.box, { marginTop: 18, paddingTop: 13 }]}>
                    <TextInput
                      ref={note}
                      multiline
                      textAlignVertical="top"
                      accessibilityLabel="Mô tả"
                      placeholder={equipment ? 'Mô tả sự cố…' : 'Viết góp ý của bạn…'}
                      placeholderTextColor={muted}
                      maxLength={600}
                      style={[s.input, { height: compact ? 54 : 70, fontSize: draft.note ? 16 : 14 }]}
                      value={draft.note}
                      onChangeText={(value) => {
                        patch({ note: value });
                        setError('');
                      }}
                    />
                    <PressableScale
                      accessibilityRole="button"
                      onPress={() => patch({ photo: !draft.photo })}
                      style={[s.link, { alignSelf: 'flex-start' }]}
                    >
                      {draft.photo ? (
                        <Image source={preparedImage(photo)} style={{ width: 36, height: 30, borderRadius: 7 }} />
                      ) : (
                        <SvgXml xml={cameraIcon} />
                      )}
                      <Text style={[s.small, { color: rust }]}>
                        {draft.photo ? 'Bỏ ảnh mẫu' : 'Thêm ảnh mẫu'}
                      </Text>
                      {draft.photo && <Icon name="close" color={rust} size={19} />}
                    </PressableScale>
                  </View>
                  <View style={[s.row, { minHeight: 56 }]}>
                    <Text style={[s.copy, { flex: 1, fontFamily: fonts.bodyMedium }]}>
                      {equipment ? 'Báo tôi khi đã sửa xong' : 'Báo tôi khi có trả lời'}
                    </Text>
                    <Switch
                      accessibilityLabel={equipment ? 'Báo tôi khi đã sửa xong' : 'Báo tôi khi có trả lời'}
                      value={draft.notify}
                      onValueChange={(notify) => patch({ notify })}
                      trackColor={{ true: '#A54E24', false: '#CFC2B4' }}
                      thumbColor={colors.warmPaper}
                    />
                  </View>
                </FadeSlideIn>
              </View>
            )}
            {page === 'history' && receipts?.map((r) => <HistoryItem key={r.code} receipt={r} />)}
            {page === 'success' && receipts && (
              <View>
                <View style={s.ticket}>
                  <MemberBackdrop />
                  <FadeSlideIn delay={120} style={s.stamp}>
                    <Icon name="check" size={32} color={ink} />
                  </FadeSlideIn>
                  <Text style={s.code}>PS-FB-{receipts[0].code}</Text>
                  <View style={s.tear} />
                  <Text style={[s.ctaText, { textAlign: 'center' }]}>
                    {receipts[0].machine || receipts[0].area}
                  </Text>
                  <Text style={[s.meta, { marginTop: 6, color: '#F3D4BB' }]}>{receipts[0].date}</Text>
                </View>
                <Text style={[s.copy, s.thanks]}>
                  Bản demo chỉ lưu phản hồi trên thiết bị này.
                </Text>
                <PressableScale
                  accessibilityRole="button"
                  onPress={home}
                  style={[s.link, { alignSelf: 'center' }]}
                >
                  <Text style={[s.bold, { color: rust }]}>Về Cá nhân</Text>
                </PressableScale>
              </View>
            )}
          </FadeSlideIn>
        </ScrollView>
        <View style={s.footer}>
          {!!error && (
            <Text accessibilityRole="alert" style={[s.meta, { color: '#9C3614', marginBottom: 10 }]}>
              {error}
            </Text>
          )}
          <PressableScale
            accessibilityRole="button"
            disabled={!receipts || busy}
            style={[s.cta, (!receipts || busy) && { opacity: 0.6 }]}
            onPress={() => (editing ? send() : show(page === 'history' ? 'form' : 'history'))}
          >
            <Text style={s.ctaText}>{action}</Text>
            <Icon name={page === 'history' ? 'add' : 'arrow_forward'} color="#FFF6E9" size={20} />
          </PressableScale>
        </View>
      </KeyboardAvoidingView>
      <BottomSheetModal visible={!!picker} onClose={() => setPicker(null)}>
        <ScrollView bounces={false} keyboardShouldPersistTaps="handled">
          <Text style={[s.question, { fontSize: 22, marginBottom: 11 }]}>
            {picker === 'area' ? areaLabel : 'Chọn máy'}
          </Text>
          {choices.map((item, i) => {
            const selected = picker === 'area' ? i === draft.area : item === draft.machine;
            return (
              <PressableScale
                key={item}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                style={[s.row, s.option]}
                onPress={() => {
                  patch(picker === 'area' ? changeArea(draft, i) : { machine: item });
                  setPicker(null);
                }}
              >
                <Text style={[s.copy, selected && { color: rust, fontFamily: fonts.bodyBold }]}>{item}</Text>
                {selected && <Icon name="check" color={rust} size={20} />}
              </PressableScale>
            );
          })}
          <PressableScale
            accessibilityRole="button"
            onPress={() => setPicker(null)}
            style={[s.link, { alignSelf: 'center' }]}
          >
            <Text style={s.bold}>Đóng</Text>
          </PressableScale>
        </ScrollView>
      </BottomSheetModal>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.warmIvory },
  scroll: { paddingHorizontal: 20, paddingBottom: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 9, justifyContent: 'space-between' },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  back: {
    height: 42,
    width: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 21,
    borderWidth: 1,
    borderColor: line,
  },
  history: {
    minHeight: 42,
    flexDirection: 'row',
    gap: 7,
    alignItems: 'center',
    paddingHorizontal: 12,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: line,
  },
  count: {
    color: ink,
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    backgroundColor: '#EED9C4',
    minWidth: 21,
    textAlign: 'center',
    paddingVertical: 3,
    paddingHorizontal: 5,
    borderRadius: 18,
    overflow: 'hidden',
  },
  title: {
    fontFamily: fonts.displayExtra,
    fontSize: 30,
    letterSpacing: -1.5,
    color: ink,
    marginTop: 10,
    marginBottom: 18,
  },
  tile: {
    flex: 1,
    borderRadius: 22,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingTop: 7,
    paddingBottom: 14,
    backgroundColor: '#EFE6DA',
  },
  tileText: { fontFamily: fonts.displayBold, color: '#583F30', fontSize: 16, letterSpacing: -0.55 },
  box: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: line,
    paddingHorizontal: 15,
    backgroundColor: '#FFFBF5',
  },
  machine: { borderTopWidth: 1, borderTopColor: line, minHeight: 53 },
  input: { color: ink, padding: 0, fontFamily: fonts.bodyRegular, minHeight: 44 },
  link: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 7 },
  question: { fontFamily: fonts.displayExtra, fontSize: 18, color: ink, letterSpacing: -0.6 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: {
    borderWidth: 1,
    borderColor: '#DCD0C1',
    borderRadius: 24,
    paddingHorizontal: 15,
    minHeight: 40,
    justifyContent: 'center',
  },
  tagOn: { borderColor: '#BB6737', backgroundColor: '#FFDFC1' },
  tagLabel: { fontFamily: fonts.bodyMedium, fontSize: 13, color: ink },
  copy: { fontFamily: fonts.bodyRegular, fontSize: 14, lineHeight: 21, color: ink },
  bold: { fontFamily: fonts.bodySemiBold, fontSize: 14, color: ink },
  small: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: ink },
  meta: { fontFamily: fonts.bodyMedium, fontSize: 13, color: muted },
  footer: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 14 },
  cta: {
    backgroundColor: ink,
    minHeight: 54,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    borderRadius: 30,
  },
  ctaText: { color: '#FFF6E9', fontFamily: fonts.bodySemiBold, fontSize: 16 },
  record: { borderBottomWidth: 1, borderBottomColor: line },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    overflow: 'hidden',
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
  },
  ticket: {
    alignItems: 'center',
    marginTop: 10,
    paddingVertical: 34,
    paddingHorizontal: 20,
    borderRadius: 26,
    backgroundColor: ink,
    overflow: 'hidden',
  },
  stamp: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#FFBF89',
    alignItems: 'center',
    justifyContent: 'center',
  },
  code: { fontFamily: fonts.displayExtra, fontSize: 28, marginTop: 12, letterSpacing: -1, color: '#FFF2E4' },
  tear: {
    borderTopWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#FFDABB66',
    width: '100%',
    marginTop: 20,
    marginBottom: 18,
  },
  thanks: {
    color: muted,
    textAlign: 'center',
    marginTop: 22,
    marginBottom: 8,
    maxWidth: 265,
    alignSelf: 'center',
  },
  option: { minHeight: 54, borderBottomWidth: 1, borderBottomColor: line },
});

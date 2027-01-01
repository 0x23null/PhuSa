import React, { useEffect, useRef, useState } from 'react';
import {
  BackHandler,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet as S,
  Text,
  TextInput,
  View,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Icon } from '@/components/Icon';
import { PhusaLogo } from '@/components/PhusaLogo';
import { useAppState } from '@/state/AppStateContext';
import { fonts } from '@/theme/tokens';
import { openDesk, type Block, type Page } from '@/staff/nativeDesk';

const ink = '#35251d',
  clay = '#914520',
  paper = '#f8f5ef',
  sand = '#eee6db',
  line = '#e5dbcd';
const fold = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/đ/g, 'd')
    .trim();
const feedback = ({ pressed }: { pressed: boolean }) => (pressed ? { opacity: 0.68 } : null);
type Desk = Awaited<ReturnType<typeof openDesk>>;
function fields(page: Page) {
  return Object.fromEntries(
    page.blocks.flatMap((b) => (b.type === 'input' || b.type === 'choice' ? [[b.name, b.value]] : [])),
  );
}

export default function StaffWorkspace() {
  const router = useRouter();
  const query = Object.keys(useLocalSearchParams()).length > 0;
  const { hydrated, isSignedIn, member, classes } = useAppState();
  const scroll = useRef<React.ElementRef<typeof ScrollView>>(null);
  const desk = useRef<Desk | null>(null);
  const busy = useRef(false);
  const [page, setPage] = useState<Page>();
  const [error, setError] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});
  const [search, setSearch] = useState('');
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    if (!hydrated) return;
    let active = true;
    desk.current = null;
    setPage(undefined);
    setSearch('');
    setError(false);
    openDesk(AsyncStorage, member.fullName, classes, query)
      .then((d) => {
        if (active) {
          desk.current = d;
          setPage(d.initial);
          setValues(fields(d.initial));
        }
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
      desk.current = null;
    };
  }, [hydrated, member.fullName, classes, query, retry]);

  async function run(action: string) {
    if (busy.current) return;
    Keyboard.dismiss();
    if (action === 'exit') {
      if (router.canGoBack()) router.back();
      else router.replace(isSignedIn ? '/settings' : '/auth');
      return;
    }
    const current = desk.current;
    if (!current) return;
    busy.current = true;
    try {
      const next = await current.run(action, values);
      if (current !== desk.current) return;
      if (!next.issue || !action.startsWith('do:')) {
        setValues(fields(next));
        setSearch('');
      }
      setPage(next);
      scroll.current?.scrollTo({ y: 0, animated: false });
    } catch {
      if (current === desk.current) {
        desk.current = null;
        setError(true);
        setPage(undefined);
      }
    } finally {
      busy.current = false;
    }
  }
  useEffect(() => {
    const handler = BackHandler.addEventListener('hardwareBackPress', () => {
      void run(page?.back ? 'back' : 'exit');
      return true;
    });
    return () => handler.remove();
  });
  const change = (key: string, value: string) => setValues((v) => ({ ...v, [key]: value }));
  function control(b: Block, i: number) {
    switch (b.type) {
      case 'section':
        return (
          <Text key={i} accessibilityRole="header" style={s.section}>
            {b.title}
          </Text>
        );
      case 'text':
        return (
          <Text key={i} style={[s.meta, b.warn && s.warn]}>
            {b.title}
          </Text>
        );
      case 'hero':
        return (
          <View key={i} style={[s.hero, page?.role === 'class' && { backgroundColor: '#803f20' }]}>
            {page?.role === 'pt' ? (
              <Image
                accessible={false}
                source={require('../assets/images/abcgym_strength_workout.webp')}
                style={[S.absoluteFill, { width: '100%', height: '100%', opacity: 0.27 }]}
              />
            ) : (
              <>
                <View style={s.arc} />
                <View style={[s.arc, { top: -45, right: -100 }]} />
              </>
            )}
            <Text style={s.tint}>{b.label}</Text>
            <Text style={[s.heading, { fontSize: 24, color: paper, marginTop: 14 }]}>{b.title}</Text>
            <Text style={s.tint}>{b.sub}</Text>
            {b.fill != null && (
              <View style={s.track}>
                <View style={{ width: `${100 * b.fill}%`, height: 5, backgroundColor: '#ffb77d' }} />
              </View>
            )}
          </View>
        );
      case 'stats':
        return (
          <View key={i} style={s.flex}>
            {b.items.map(([n, label]) => (
              <View key={label} style={s.stat}>
                <Text style={s.number}>{n}</Text>
                <Text style={s.small}>{label}</Text>
              </View>
            ))}
          </View>
        );
      case 'button':
        return (
          <Pressable
            key={i}
            accessibilityRole="button"
            testID={b.action}
            onPress={() => run(b.action)}
            style={(state) => [s.button, !b.soft && s.dark, feedback(state)]}
          >
            <Text style={[s.label, !b.soft && s.light]}>{b.title}</Text>
          </Pressable>
        );
      case 'row': {
        const body = (
          <>
            {!!b.lead &&
              (b.lead.includes(':') ? (
                <Text style={s.badge}>{b.lead}</Text>
              ) : (
                <View style={s.avatar}>
                  <Text style={s.badge}>{b.lead}</Text>
                </View>
              ))}
            <View style={{ flex: 1, gap: 3 }}>
              <Text style={s.title}>{b.title}</Text>
              <Text style={s.meta}>{b.sub}</Text>
            </View>
            {!!b.badge && (
              <Text style={[s.badge, { maxWidth: '37%', textAlign: 'right' }, b.warn && s.warn]}>
                {b.badge}
              </Text>
            )}
            {!!b.action && <Icon name="chevron_right" size={16} color={clay} />}
          </>
        );
        return b.action ? (
          <Pressable
            key={i}
            accessibilityRole="button"
            testID={b.action}
            onPress={() => run(b.action)}
            style={(state) => [s.row, feedback(state)]}
          >
            {body}
          </Pressable>
        ) : (
          <View key={i} style={s.row}>
            {body}
          </View>
        );
      }
      case 'search':
        return (
          <TextInput
            key={i}
            accessibilityLabel={b.title}
            placeholder={b.title}
            placeholderTextColor="#73665e"
            style={s.input}
            value={search}
            onChangeText={setSearch}
          />
        );
      case 'input':
        return (
          <View key={i}>
            <Text style={s.section}>{b.title}</Text>
            <TextInput
              accessibilityLabel={b.title}
              style={[s.input, !b.numeric && { minHeight: 98, textAlignVertical: 'top' }]}
              multiline={!b.numeric}
              maxLength={b.numeric ? 12 : 240}
              keyboardType={b.numeric ? 'number-pad' : 'default'}
              value={values[b.name] ?? ''}
              onChangeText={(v) => change(b.name, v)}
            />
          </View>
        );
      case 'choice':
        return (
          <View key={i}>
            <Text style={s.section}>{b.title}</Text>
            <View accessibilityRole="radiogroup" style={s.options}>
              {b.options.map(([value, label]) => {
                const checked = values[b.name] === value;
                return (
                  <Pressable
                    key={value}
                    accessibilityRole="radio"
                    accessibilityLabel={b.title + ' · ' + label}
                    accessibilityState={{ checked }}
                    onPress={() => change(b.name, value)}
                    style={(state) => [s.option, checked && { backgroundColor: '#794326' }, feedback(state)]}
                  >
                    <Text style={[s.label, checked && s.light]}>{label}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        );
    }
  }
  const visible =
    page?.blocks.filter(
      (b) => b.type !== 'row' || !search || fold(b.title + ' ' + b.sub).includes(fold(search)),
    ) ?? [];
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: paper }}>
      <View style={s.bar}>
        {page?.back ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Quay lại"
            testID="back"
            onPress={() => run('back')}
            style={s.button}
          >
            <Icon name="arrow_back" size={18} color={ink} />
          </Pressable>
        ) : (
          <PhusaLogo width={96} color={ink} />
        )}
        <View style={{ flex: 1 }} />
        {!!page?.role && (
          <Pressable accessibilityRole="button" testID="switch" onPress={() => run('switch')} style={s.button}>
            <Text style={s.label}>Đổi ca</Text>
          </Pressable>
        )}
        <Pressable
          accessibilityRole="button"
          testID="exit"
          onPress={() => run('exit')}
          style={[s.button, s.dark]}
        >
          <Text style={[s.label, s.light]}>Hội viên</Text>
          <Icon name="arrow_forward" size={17} color={paper} />
        </Pressable>
      </View>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView ref={scroll} keyboardShouldPersistTaps="handled" contentContainerStyle={s.body}>
          <Text style={[s.badge, { letterSpacing: 1.3, fontSize: 10 }]}>DEMO · 29/12/2026</Text>
          {error ? (
            <Pressable accessibilityRole="button" style={s.button} onPress={() => setRetry((n) => n + 1)}>
              <Text style={s.label}>Không thể cập nhật ca · Mở lại</Text>
            </Pressable>
          ) : page ? (
            <View style={{ gap: 9 }} key={page.role + page.title}>
              <Text accessibilityRole="header" style={s.heading}>
                {page.title}
              </Text>
              <Text style={[s.meta, { marginBottom: 8 }]}>{page.subtitle}</Text>
              {!!(page.issue || page.message) && (
                <Text
                  accessibilityRole="alert"
                  accessibilityLiveRegion="polite"
                  style={[s.notice, !!page.issue && s.warn]}
                >
                  {page.issue || page.message}
                </Text>
              )}
              {visible.map(control)}
              {!!search && !visible.some((b) => b.type === 'row') && (
                <Text style={s.meta}>Không tìm thấy hội viên.</Text>
              )}
            </View>
          ) : (
            <Text style={s.meta}>Đang mở ca…</Text>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = S.create({
  body: {
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 42,
    gap: 6,
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 7,
    paddingVertical: 7,
    borderBottomColor: line,
    borderBottomWidth: 1,
  },
  button: {
    minWidth: 44,
    minHeight: 44,
    padding: 11,
    backgroundColor: sand,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 5,
  },
  dark: { backgroundColor: ink },
  light: { color: paper },
  label: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: ink, textAlign: 'center', flexShrink: 1 },
  heading: { fontFamily: fonts.displayExtra, color: ink, fontSize: 29, letterSpacing: -1 },
  title: { fontFamily: fonts.bodyBold, fontSize: 14, color: ink },
  meta: { fontFamily: fonts.bodyMedium, color: '#73665e', fontSize: 13, lineHeight: 19 },
  section: { fontFamily: fonts.displayBold, color: ink, fontSize: 16, marginTop: 13, marginBottom: 6 },
  hero: {
    backgroundColor: '#482f22',
    padding: 19,
    borderRadius: 24,
    overflow: 'hidden',
    gap: 4,
    marginBottom: 5,
  },
  arc: {
    position: 'absolute',
    width: 225,
    height: 225,
    borderRadius: 113,
    borderWidth: 1,
    borderColor: '#ffc69742',
    right: -93,
    top: -64,
  },
  tint: { fontFamily: fonts.bodyMedium, fontSize: 13, color: '#ffdfc4' },
  track: { overflow: 'hidden', borderRadius: 5, height: 5, backgroundColor: '#ffffff30', marginTop: 12 },
  flex: { flexDirection: 'row', gap: 8 },
  stat: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: 13,
    paddingHorizontal: 10,
    backgroundColor: '#efdfce',
    gap: 3,
  },
  number: { fontFamily: fonts.displayExtra, fontSize: 19, color: ink, letterSpacing: -0.6 },
  small: { fontFamily: fonts.bodyMedium, fontSize: 11, color: ink },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    padding: 13,
    borderRadius: 18,
    backgroundColor: '#fffdf9',
    borderWidth: 1,
    borderColor: line,
  },
  badge: { fontFamily: fonts.bodySemiBold, fontSize: 12, color: clay },
  avatar: {
    borderRadius: 20,
    backgroundColor: '#efdfce',
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  warn: { color: '#a63813' },
  notice: {
    fontFamily: fonts.bodySemiBold,
    color: ink,
    fontSize: 13,
    padding: 12,
    borderRadius: 16,
    backgroundColor: sand,
  },
  input: {
    fontFamily: fonts.bodyMedium,
    color: ink,
    borderColor: line,
    borderWidth: 1,
    borderRadius: 15,
    backgroundColor: '#fffdf9',
    padding: 13,
    fontSize: 16,
    minHeight: 48,
  },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  option: {
    flexGrow: 1,
    backgroundColor: sand,
    borderRadius: 15,
    padding: 10,
    minHeight: 44,
    justifyContent: 'center',
  },
});

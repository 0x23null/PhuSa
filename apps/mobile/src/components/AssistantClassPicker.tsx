import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Icon } from '@/components/Icon';
import { FadeSlideIn, PressableScale } from '@/components/MotionPrimitives';
import { useAppState } from '@/state/AppStateContext';
import { fonts } from '@/theme/tokens';
import { type ClassQuery, findClasses, ptTimes } from './assistantClasses';

export function AssistantClassPicker({
  query,
  result,
}: {
  query: ClassQuery;
  result: ReturnType<typeof findClasses>;
}) {
  const router = useRouter();
  const { classes, bookings, toggleClassBooking } = useAppState();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(result.choices[0]);
  const [status, setStatus] = useState<'choosing' | 'confirmed' | 'stale'>('choosing');
  const submitted = useRef(false);
  const ticket = status !== 'choosing';
  const booked = status === 'confirmed' && classes.some((c) => c.id === selected.id && c.isBooked);
  function confirm() {
    if (submitted.current) return;
    submitted.current = true;
    const fresh = findClasses(query, classes, ptTimes(bookings)).choices.some(
      (c) => c.id === selected.id
    );
    setStatus(fresh && toggleClassBooking(selected.id) ? 'confirmed' : 'stale');
  }
  return (
    <FadeSlideIn offsetY={3} style={s.reply}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen((v) => !v)}
        style={s.history}
      >
        <Icon name="check_circle" color="#386b55" size={16} />
        <Text style={s.historyLabel}>Đã tra cứu · {result.steps.length} bước</Text>
        <Icon name={open ? 'expand_less' : 'expand_more'} size={16} color="#795039" />
      </Pressable>
      {open &&
        result.steps.map((step) => (
          <View key={step} style={s.row}>
            <Icon name="check" color="#386b55" size={16} />
            <Text style={s.meta}>{step}</Text>
          </View>
        ))}
      {!ticket && (
        <Text accessibilityLiveRegion="polite" style={s.intro}>
          {result.intro}
        </Text>
      )}
      {!selected ? (
        <PressableScale
          accessibilityRole="link"
          style={s.history}
          onPress={() => router.navigate({ pathname: '/booking', params: { section: '0' } })}
        >
          <Text style={s.link}>Xem lịch lớp</Text>
          <Icon name="arrow_forward" size={16} color="#99431E" />
        </PressableScale>
      ) : (
        <View style={[s.card, booked && s.success]}>
          <View style={s.row}>
            <Icon
              name={booked ? 'check_circle' : 'calendar_month'}
              size={18}
              color={booked ? '#386b55' : '#99431E'}
            />
            <Text accessibilityLiveRegion="polite" style={[s.title, { flex: 1 }]}>
              {!ticket ? 'Chọn lớp' : booked ? 'Đã đặt lớp' : 'Lịch đã thay đổi'}
            </Text>
            <Text style={s.demo}>DEMO</Text>
          </View>
          {ticket ? (
            <>
              <Text style={s.title}>{selected.title}</Text>
              <Text style={s.meta}>
                {selected.dayLabel} · {selected.time}
              </Text>
              <Text style={s.meta}>
                {selected.room} · {selected.instructor}
              </Text>
              <PressableScale
                accessibilityRole="link"
                style={s.history}
                onPress={() => router.navigate({ pathname: '/booking', params: { section: '2' } })}
              >
                <Text style={s.link}>Xem lịch của tôi</Text>
                <Icon name="arrow_forward" size={16} color="#99431E" />
              </PressableScale>
            </>
          ) : (
            <>
              <View accessibilityRole="radiogroup" style={{ gap: 6 }}>
                {result.choices.map((c) => {
                  const active = c.id === selected.id;
                  return (
                    <Pressable
                      key={c.id}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: active }}
                      onPress={() => setSelected(c)}
                      style={[s.row, s.option, active && s.active]}
                    >
                      <View style={{ flex: 1, gap: 2 }}>
                        <Text style={s.title}>{c.title}</Text>
                        <Text style={s.meta}>
                          {c.dayLabel} · {c.time.slice(0, 5)}
                        </Text>
                      </View>
                      <View style={[s.radio, active && s.checked]} />
                    </Pressable>
                  );
                })}
              </View>
              <Text style={[s.meta, { textAlign: 'center' }]}>
                {selected.instructor} · {selected.room} · Còn {selected.spotsLeft} chỗ
              </Text>
              <PressableScale
                accessibilityRole="button"
                accessibilityLabel={[
                  'Xác nhận đặt',
                  selected.title,
                  selected.dayLabel,
                  selected.time,
                ].join(' ')}
                onPress={confirm}
                style={[s.row, s.confirm]}
              >
                <Text style={[s.title, { color: '#fffaf3' }]}>Xác nhận đặt lớp</Text>
                <Icon name="arrow_forward" size={17} color="#fffaf3" />
              </PressableScale>
            </>
          )}
        </View>
      )}
    </FadeSlideIn>
  );
}
const s = StyleSheet.create({
  reply: { gap: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  history: { flexDirection: 'row', alignItems: 'center', minHeight: 44, gap: 7 },
  historyLabel: { fontFamily: fonts.bodyMedium, color: '#795039', fontSize: 12.5, flexShrink: 1 },
  intro: {
    fontFamily: fonts.bodyRegular,
    fontSize: 14.5,
    lineHeight: 22,
    color: '#39261D',
    marginBottom: 7,
  },
  card: {
    padding: 13,
    borderWidth: 1,
    borderColor: '#e6d5c5',
    borderRadius: 22,
    backgroundColor: '#fffbf5',
    gap: 12,
  },
  success: { backgroundColor: '#f2f6eb', borderColor: '#d6e0cc' },
  title: { fontFamily: fonts.bodySemiBold, fontSize: 14, color: '#39261D', flexShrink: 1 },
  demo: {
    fontFamily: fonts.bodyBold,
    fontSize: 9,
    letterSpacing: 1,
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 6,
    color: '#99431e',
    backgroundColor: '#f9e7d6',
  },
  option: { minHeight: 59, padding: 10, borderRadius: 14, borderWidth: 1, borderColor: '#e6d5c5' },
  active: { backgroundColor: '#fcecdc', borderColor: '#cb683b' },
  radio: { width: 17, height: 17, borderRadius: 9, borderColor: '#cbb8a8', borderWidth: 1 },
  checked: { borderColor: '#a7451b', borderWidth: 5 },
  meta: { fontFamily: fonts.bodyRegular, fontSize: 12, color: '#735545', flexShrink: 1 },
  confirm: {
    minHeight: 46,
    borderRadius: 25,
    justifyContent: 'center',
    backgroundColor: '#39261D',
    paddingHorizontal: 10,
  },
  link: { fontFamily: fonts.bodySemiBold, fontSize: 14, color: '#99431e', flexShrink: 1 },
});

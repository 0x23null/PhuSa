import { ExerciseDemo } from '@/components/ExerciseDemo';
import React, { useEffect, useRef, useState } from 'react';
import { Keyboard, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Icon } from './Icon';
import { BottomSheetModal } from './MotionPrimitives';
import type { ExerciseItem } from '@/data/demoData';
import {
  catalog,
  credit,
  attribution,
  includesExercise,
  muscleOptions,
  equipmentOptions,
  searchCatalog,
  target,
  type Entry,
} from '@/data/exerciseCatalog';
import { colors, fonts, radius } from '@/theme/tokens';

// Retain the original timed Expo exercise, separate from MoveKit's repetition-based selection.
export const mobileEntries: Entry[] = [
  ...catalog,
  {
    id: 'plank',
    name: 'Plank giữ cơ lõi',
    english: 'Plank',
    names: ['plank giu co loi'],
    search: 'plank giu co loi bung core bodyweight than nguoi khong ta',
    muscles: ['Bụng'],
    gear: ['Thân người'],
    muscle: 'Bụng',
    movement: 'Giữ tư thế',
    difficulty: 'Cơ bản',
  },
];

type Props = {
  exercises: ExerciseItem[];
  editing?: ExerciseItem;
  onSave: (item: ExerciseItem) => void;
  onClose: () => void;
};

export function ExercisePicker({ exercises, editing, onSave, onClose }: Props) {
  const [keyboard, setKeyboard] = useState(false);
  useEffect(() => {
    const open = Keyboard.addListener('keyboardDidShow', () => setKeyboard(true));
    const close = Keyboard.addListener('keyboardDidHide', () => setKeyboard(false));
    return () => {
      open.remove();
      close.remove();
    };
  }, []);
  const [query, setQuery] = useState('');
  const [muscle, setMuscle] = useState('');
  const [gear, setGear] = useState('');
  const [panel, setPanel] = useState<'muscle' | 'gear' | 'source' | 'detail' | 'list'>(
    editing ? 'detail' : 'list',
  );
  const [entry, setEntry] = useState<Entry | undefined>(() =>
    mobileEntries.find((item) => item.id === editing?.id),
  );
  const results = searchCatalog(query, muscle, gear, mobileEntries);
  const list = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const back = () => {
    if (editing || panel === 'list') onClose();
    else setPanel('list');
  };
  const titles = {
    list: 'Chọn bài tập',
    detail: editing ? 'Chỉnh bài tập' : 'Chi tiết bài tập',
    source: 'Nguồn dữ liệu',
    muscle: 'Nhóm cơ',
    gear: 'Dụng cụ',
  };
  const top = () => list.current?.scrollTo({ y: 0, animated: false });
  const choose = (value: string) => {
    if (panel === 'muscle') setMuscle(value);
    else setGear(value);
    top();
    back();
  };
  const show = (next: typeof panel) => {
    Keyboard.dismiss();
    setPanel(next);
  };
  return (
    <BottomSheetModal visible onClose={back}>
      <View style={s.header}>
        {panel !== 'list' && !editing && (
          <Pressable accessibilityRole="button" accessibilityLabel="Quay lại" onPress={back} style={s.icon}>
            <Icon name="arrow_back" size={20} color={colors.charcoal} />
          </Pressable>
        )}
        <Text accessibilityRole="header" style={s.title}>
          {titles[panel]}
        </Text>
        <Pressable accessibilityRole="button" accessibilityLabel="Đóng" onPress={onClose} style={s.icon}>
          <Icon name="close" size={20} color={colors.charcoal} />
        </Pressable>
      </View>
      <View style={[s.body, panel !== 'list' && { display: 'none' }]}>
        <TextInput
          style={s.input}
          accessibilityLabel="Tìm bài tập"
          placeholder="Tìm tên tiếng Việt hoặc tiếng Anh"
          placeholderTextColor={colors.mutedText}
          value={query}
          autoCorrect={false}
          returnKeyType="search"
          onChangeText={(text) => {
            setQuery(text);
            top();
          }}
        />
        <View style={[s.fields, keyboard && { display: 'none' }]}>
          {(['muscle', 'gear'] as const).map((key) => {
            const value = key === 'muscle' ? muscle : gear;
            return (
              <Pressable
                key={key}
                accessibilityRole="button"
                accessibilityLabel={titles[key] + ' ' + value}
                style={[s.filter, !!value && s.chosen]}
                onPress={() => show(key)}
              >
                <Text style={s.label}>{value || titles[key]}</Text>
                <Icon name="expand_more" size={16} color={colors.mutedText} />
              </Pressable>
            );
          })}
        </View>
        <View style={s.summary}>
          <Text accessibilityLiveRegion="polite" style={s.meta}>
            {results.length} bài tập
          </Text>
          {!!(query || gear || muscle) && (
            <Pressable
              accessibilityRole="button"
              hitSlop={8}
              onPress={() => {
                setQuery('');
                setMuscle('');
                setGear('');
                top();
              }}
            >
              <Text style={s.label}>Xóa bộ lọc</Text>
            </Pressable>
          )}
        </View>
        <ScrollView
          ref={list}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          style={s.body}
        >
          {!results.length && (
            <Text style={s.empty}>Không tìm thấy bài tập. Thử tên khác hoặc xóa bộ lọc.</Text>
          )}
          {results.map((item) => (
            <Pressable
              accessibilityRole="button"
              key={item.id}
              style={s.row}
              onPress={() => {
                setEntry(item);
                show('detail');
              }}
            >
              <View style={s.flex}>
                <Text style={s.name}>{item.name}</Text>
                <Text style={s.meta}>
                  {item.muscles[0]} · {item.gear[0]}
                </Text>
              </View>
              {includesExercise(exercises, item) && <Text style={s.added}>Đã có</Text>}
              <Icon name="chevron_right" color={colors.mutedText} size={19} />
            </Pressable>
          ))}
        </ScrollView>
        <Pressable
          style={[s.credit, keyboard && { display: 'none' }]}
          accessibilityRole="button"
          onPress={() => show('source')}
        >
          <Text style={s.source}>{credit}</Text>
        </Pressable>
      </View>
      {(panel === 'muscle' || panel === 'gear') && (
        <ScrollView style={s.body} keyboardShouldPersistTaps="handled">
          {['', ...(panel === 'muscle' ? muscleOptions : equipmentOptions)].map((value) => {
            const selected = value === (panel === 'muscle' ? muscle : gear);
            return (
              <Pressable
                key={value}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                style={s.row}
                onPress={() => choose(value)}
              >
                <Text style={[s.name, s.flex]}>{value || 'Tất cả'}</Text>
                {selected && <Icon name="check" size={18} color={colors.darkOlive} />}
              </Pressable>
            );
          })}
        </ScrollView>
      )}
      {panel === 'source' && (
        <ScrollView style={s.body}>
          <Text style={s.name}>{credit}</Text>
          <Text style={s.meta} selectable>
            {attribution}
          </Text>
        </ScrollView>
      )}
      {panel === 'detail' && (
        <Details entry={entry} exercises={exercises} editing={editing} onSave={onSave} />
      )}
    </BottomSheetModal>
  );
}

function Details({ entry, exercises, editing, onSave }: Omit<Props, 'onClose'> & { entry?: Entry }) {
  const timed = entry?.id === 'plank' || editing?.reps.includes('giây');
  const [sets, setSets] = useState(String(editing?.sets ?? 3));
  const [reps, setReps] = useState(editing?.reps.replace(/\s*(giây|lần)$/, '') ?? (timed ? '60' : '10'));
  const [kg, setKg] = useState(String(editing?.weightKg ?? 0).replace('.', ','));
  const [error, setError] = useState(false);
  const included = !editing && entry && includesExercise(exercises, entry);
  const item = editing ?? entry;
  if (!item) return null;
  const save = () => {
    const result = target(sets, reps, kg);
    if (!result) return setError(true);
    onSave({
      id: item.id,
      name: item.name,
      muscle: item.muscle,
      sets: result.sets,
      reps: result.reps + (timed ? ' giây' : ' lần'),
      weightKg: result.weight,
    });
  };
  return (
    <ScrollView style={s.body} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
      <Text style={s.title}>{item.name}</Text>
      <ExerciseDemo exercise={item} />
      {entry && (
        <>
          <Text style={s.meta}>{entry.english}</Text>
          {[
            ['Nhóm cơ', entry.muscle],
            ['Dụng cụ', entry.gear.join(', ')],
            ['Chuyển động', entry.movement],
            ['Độ khó', entry.difficulty],
          ].map(([label, value]) => (
            <View key={label} style={s.row}>
              <Text style={s.meta}>{label}</Text>
              <Text style={[s.label, s.flex, { textAlign: 'right' }]}>{value}</Text>
            </View>
          ))}
        </>
      )}
      {included ? (
        <Text style={s.added}>Đã có trong giáo án</Text>
      ) : (
        <>
          <View style={s.fields}>
            {(
              [
                ['Hiệp', sets, setSets],
                [timed ? 'Giây' : 'Lần', reps, setReps],
                ['kg', kg, setKg],
              ] as const
            ).map(([label, value, change], i) => (
              <View style={s.flex} key={label}>
                <Text style={s.meta}>{label}</Text>
                <TextInput
                  style={s.input}
                  accessibilityLabel={label}
                  value={value}
                  onChangeText={change}
                  keyboardType={i === 0 ? 'number-pad' : i === 2 ? 'decimal-pad' : 'default'}
                />
              </View>
            ))}
          </View>
          {error && (
            <Text accessibilityRole="alert" style={{ color: colors.danger }}>
              Nhập 1–10 hiệp, số lần (VD 8–12) và kg từ 0.
            </Text>
          )}
          <Pressable accessibilityRole="button" onPress={save} style={s.submit}>
            <Text style={s.submitText}>{editing ? 'Lưu thay đổi' : 'Thêm vào giáo án'}</Text>
          </Pressable>
        </>
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  flex: { flex: 1 },
  body: { flexShrink: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 10 },
  icon: { width: 40, height: 44, alignItems: 'center', justifyContent: 'center' },
  title: { flexGrow: 1, flexShrink: 1, fontFamily: fonts.displayBold, fontSize: 20, color: colors.charcoal },
  fields: { flexDirection: 'row', gap: 8, marginTop: 10 },
  input: {
    fontSize: 15,
    fontFamily: fonts.bodyMedium,
    color: colors.charcoal,
    borderRadius: radius.default,
    minHeight: 44,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: colors.outline,
  },
  filter: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 44,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: colors.outline,
    borderRadius: radius.default,
  },
  chosen: { backgroundColor: colors.softSand, borderColor: colors.alluvialBrown },
  summary: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 42 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 13,
    borderTopWidth: 1,
    borderTopColor: colors.outlineSoft,
  },
  meta: { color: colors.mutedText, fontFamily: fonts.bodyRegular, fontSize: 13, lineHeight: 20 },
  label: { fontFamily: fonts.bodyMedium, fontSize: 14, color: colors.deepEarth },
  name: { fontFamily: fonts.bodySemiBold, fontSize: 15, color: colors.charcoal },
  added: { color: colors.darkOlive, fontFamily: fonts.bodySemiBold, fontSize: 13 },
  empty: { fontSize: 14, color: colors.mutedText, textAlign: 'center', paddingVertical: 28 },
  credit: { minHeight: 42, justifyContent: 'center', borderTopWidth: 1, borderTopColor: colors.outlineSoft },
  source: { color: colors.mutedText, fontSize: 12, textAlign: 'center' },
  submit: {
    minHeight: 48,
    backgroundColor: colors.deepEarth,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
    marginTop: 18,
  },
  submitText: { fontFamily: fonts.bodySemiBold, fontSize: 15, color: colors.warmIvory },
});

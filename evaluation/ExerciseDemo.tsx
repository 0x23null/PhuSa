// Copied only into the private Android project by prepare-movekit-android.mjs.
import React, { useEffect, useState } from 'react';
import { AppState, Keyboard, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useEvent } from 'expo';
import { Image } from 'expo-image';
import { useIsFocused } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import Svg, { Circle, Path } from 'react-native-svg';
import { Icon } from './Icon';
import { exercisePreview, type ExerciseRef } from '../data/exercisePreview';
import { colors, fonts } from '../theme/tokens';

type Clip = NonNullable<ReturnType<typeof exercisePreview>>;

export function ExerciseDemo({ exercise, dark }: { exercise: ExerciseRef; dark?: boolean }) {
  const focused = useIsFocused();
  const [opened, setOpened] = useState<string>();
  const key = JSON.stringify([exercise.id, exercise.name]);
  const visible = focused && opened === key;
  const close = () => setOpened(undefined);
  useEffect(() => {
    if (!visible) {
      setOpened(undefined);
      return;
    }
    const subscription = AppState.addEventListener('change', (state) => {
      if (state !== 'active') setOpened(undefined);
    });
    return () => subscription.remove();
  }, [visible]);
  const color = dark ? colors.softSand : '#884620';
  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={'Xem mẫu 3D · ' + exercise.name}
        style={s.link}
        onPress={() => {
          Keyboard.dismiss();
          setOpened(key);
        }}
      >
        <Svg width={20} height={20} viewBox="0 0 20 20">
          <Circle cx={10} cy={10} r={8.5} stroke={color} strokeWidth={1.5} fill="none" />
          <Path d="M8 6.5v7l5.5-3.5Z" fill={color} />
        </Svg>
        <Text style={[s.label, { color }]}>Xem mẫu 3D</Text>
      </Pressable>
      {visible && <DemoDialog clip={exercisePreview(exercise)} close={close} />}
    </>
  );
}

function DemoDialog({ clip, close }: { clip?: Clip; close: () => void }) {
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState(false);
  return (
    <Modal visible transparent animationType="none" onRequestClose={close}>
      <View style={s.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={close} accessible={false} />
        <View style={s.card} accessibilityViewIsModal>
          <ScrollView>
            <View style={s.row}>
              <View style={s.flex}>
                <Text style={s.credit}>MoveKit · Bản đánh giá</Text>
                <Text accessibilityRole="header" style={s.name}>
                  {clip?.name ?? 'Mẫu động tác'}
                </Text>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Đóng video"
                style={s.close}
                onPress={close}
              >
                <Icon name="close" size={19} color={colors.deepEarth} />
              </Pressable>
            </View>
            {!clip ? (
              <View style={s.row}>
                <Text style={s.meta}>Chưa có video cho bài này.</Text>
              </View>
            ) : failed ? (
              <View style={s.row}>
                <Text style={s.meta} accessibilityLiveRegion="polite">
                  Không tải được video. Kiểm tra kết nối mạng.
                </Text>
                <Pressable
                  style={s.action}
                  accessibilityRole="button"
                  onPress={() => {
                    setAttempt((n) => n + 1);
                    setFailed(false);
                  }}
                >
                  <Text style={s.play}>Thử lại</Text>
                </Pressable>
              </View>
            ) : (
              <Player key={attempt} clip={clip} onFailure={setFailed} />
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

function Player({ clip, onFailure }: { clip: Clip; onFailure: (failed: boolean) => void }) {
  // useVideoPlayer releases its native object when this view leaves the tree.
  const player = useVideoPlayer({ uri: clip.video, useCaching: false }, (p) => {
    p.loop = true;
    p.muted = true;
    p.staysActiveInBackground = false;
    p.audioMixingMode = 'mixWithOthers';
  });
  const { status } = useEvent(player, 'statusChange', { status: player.status });
  const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });
  const [frame, setFrame] = useState(false);
  const ready = status === 'readyToPlay';
  useEffect(() => {
    if (status === 'error') return onFailure(true);
    if (ready) return;
    const timeout = setTimeout(() => onFailure(true), 18000);
    return () => clearTimeout(timeout);
  }, [status, ready, onFailure]);
  return (
    <>
      <View style={s.stage}>
        <VideoView
          style={{ width: '100%', height: '100%' }}
          player={player}
          contentFit="contain"
          surfaceType="textureView"
          nativeControls={false}
          onFirstFrameRender={() => setFrame(true)}
        />
        {!frame && (
          <Image
            source={{ uri: clip.poster }}
            contentFit="contain"
            cachePolicy="none"
            style={StyleSheet.absoluteFill}
          />
        )}
      </View>
      <View style={s.row}>
        <Text style={s.meta} accessibilityLiveRegion="polite">
          {!ready ? 'Đang tải video…' : isPlaying ? 'Đang phát lặp' : 'Tự lặp khi phát'}
        </Text>
        {ready && (
          <Pressable
            style={s.action}
            accessibilityRole="button"
            onPress={() => (player.playing ? player.pause() : player.play())}
          >
            <Text style={s.play}>{isPlaying ? 'Tạm dừng' : 'Phát'}</Text>
          </Pressable>
        )}
      </View>
    </>
  );
}

const s = StyleSheet.create({
  link: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 7, minHeight: 44 },
  label: { fontFamily: fonts.bodySemiBold, fontSize: 14 },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(30,19,12,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
  },
  card: {
    maxWidth: 390,
    width: '100%',
    maxHeight: '95%',
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: colors.warmPaper,
  },
  flex: { flex: 1 },
  row: {
    paddingVertical: 16,
    paddingHorizontal: 18,
    gap: 12,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 76,
  },
  name: { fontFamily: fonts.displayBold, fontSize: 18, color: colors.deepEarth, marginTop: 5 },
  credit: { fontFamily: fonts.bodySemiBold, fontSize: 12, color: '#865435' },
  close: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#f1e8db',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stage: { width: '100%', aspectRatio: 866 / 480, backgroundColor: '#eee6db' },
  meta: { flex: 1, color: colors.mutedText, fontFamily: fonts.bodyMedium, fontSize: 13 },
  action: {
    minHeight: 44,
    minWidth: 94,
    paddingHorizontal: 16,
    borderRadius: 30,
    backgroundColor: colors.deepEarth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  play: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.warmPaper },
});

export function ExerciseDemoHint() {
  return (
    <Text style={{ fontFamily: fonts.bodyMedium, fontSize: 13, color: colors.mutedText }}>
      Chọn bài để xem mẫu 3D hoặc chỉnh mục tiêu.
    </Text>
  );
}

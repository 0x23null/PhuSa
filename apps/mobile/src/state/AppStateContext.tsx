import { ptWarning } from '../data/ptHours';
import { classWarning } from '../data/classHours';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import * as Updates from 'expo-updates';
import React, { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  BookingItem,
  ClassItem,
  ExerciseItem,
  INITIAL_BOOKINGS,
  INITIAL_CLASSES,
  INITIAL_HISTORY,
  INITIAL_NOTIFICATIONS,
  INITIAL_ROUTINES,
  LoggedSet,
  NotificationItem,
  WorkoutHistoryItem,
  WorkoutRoutine,
} from '@/data/demoData';
import { workoutDate } from '@/data/workoutDate';
import { feedbackKey } from '@/data/feedback';
import { DEMO_STATE_KEY as STORAGE_KEY, demoRevision, readDemoState } from './demoRevision';

export type MascotMood = 'idle' | 'thinking' | 'success' | 'crowded';

export interface MemberProfile {
  name: string;
  fullName: string;
  memberId: string;
  phone: string;
  planName: string;
  daysLeft: number;
  expiryDate: string;
  heightCm: number;
  weightKg: number;
  goal: 'Tăng cơ' | 'Giữ dáng' | 'Sức bền';
}

export interface ActiveWorkoutState {
  startedAt: number;
  plan: WorkoutRoutine;
  minimized: boolean;
  restUntil: number;
  routineTitle: string;
  currentExerciseIndex: number;
  setsByExercise: Record<string, LoggedSet[]>;
}

export interface SedimentRevealConfig {
  motion?: 'compact';
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  onCta?: () => void;
}

export interface RippleOrigin {
  cx: number;
  cy: number;
  onMidpoint?: () => void;
}

export interface FluidOrigin {
  x: number;
  y: number;
  width: number;
  height: number;
  onComplete?: () => void;
}

export interface NotificationPrefs {
  workoutReminder: boolean;
  crowdAlerts: boolean;
  renewalReminder: boolean;
  maintenanceAlerts: boolean;
}

interface PersistedState {
  member: MemberProfile;
  hasOnboarded: boolean;
  isSignedIn: boolean;
  weeklyGoal: number;
  completedThisWeek: number;
  ptRemaining: number;
  routines: WorkoutRoutine[];
  selectedRoutineId: string;
  history: WorkoutHistoryItem[];
  classes: ClassItem[];
  bookings: BookingItem[];
  notifications: NotificationItem[];
  prefs: NotificationPrefs;
}

const DEFAULT_MEMBER: MemberProfile = {
  name: 'Hải',
  fullName: 'Nguyễn Minh Hải',
  memberId: 'PS-2026-0842',
  phone: '0908123412',
  planName: 'Premium',
  daysLeft: 24,
  expiryDate: '19/01/2027',
  heightCm: 174,
  weightKg: 68,
  goal: 'Tăng cơ',
};

// Demo membership dates are calendar dates, independent of the device's timezone.
export function renewalPeriod(expiryDate: string, months: number): { expiry: string; days: number } {
  const [day, month, year] = expiryDate.split('/').map(Number);
  const start = new Date(Date.UTC(year, month - 1, day));
  if (!Number.isFinite(start.getTime()) || start.getUTCDate() !== day || start.getUTCMonth() !== month - 1)
    return renewalPeriod(DEFAULT_MEMBER.expiryDate, months);
  const end = new Date(Date.UTC(year, month + months, 0));
  end.setUTCDate(Math.min(day, end.getUTCDate()));
  const expiry = [String(end.getUTCDate()).padStart(2, '0'), String(end.getUTCMonth() + 1).padStart(2, '0'), end.getUTCFullYear()].join('/');
  return { expiry, days: (end.getTime() - start.getTime()) / 86400000 };
}

const DEFAULT_PREFS: NotificationPrefs = {
  workoutReminder: true,
  crowdAlerts: true,
  renewalReminder: true,
  maintenanceAlerts: true,
};

const DEFAULT_PERSISTED: PersistedState = {
  member: DEFAULT_MEMBER,
  hasOnboarded: false,
  isSignedIn: false,
  weeklyGoal: 5,
  completedThisWeek: 3,
  ptRemaining: 6,
  routines: INITIAL_ROUTINES,
  selectedRoutineId: 'nguc',
  history: INITIAL_HISTORY,
  classes: INITIAL_CLASSES,
  bookings: INITIAL_BOOKINGS,
  notifications: INITIAL_NOTIFICATIONS,
  prefs: DEFAULT_PREFS,
};

interface AppStateContextValue extends RevealActions {
  hydrated: boolean;
  demoResetOnLaunch: boolean;
  member: MemberProfile;
  hasOnboarded: boolean;
  isSignedIn: boolean;
  weeklyGoal: number;
  completedThisWeek: number;
  ptRemaining: number;
  routines: WorkoutRoutine[];
  todayPlan: WorkoutRoutine;
  selectedRoutineId: string;
  history: WorkoutHistoryItem[];
  classes: ClassItem[];
  bookings: BookingItem[];
  notifications: NotificationItem[];
  unreadCount: number;
  prefs: NotificationPrefs;
  mascotMood: MascotMood;
  activeWorkout: ActiveWorkoutState | null;
  splashVisible: boolean;
  // Actions
  updateMember: (patch: Partial<MemberProfile>) => void;
  setHasOnboarded: (v: boolean) => void;
  setIsSignedIn: (v: boolean) => void;
  setWeeklyGoal: (n: number) => void;
  selectRoutine: (id: string) => void;
  saveRoutine: (routine: WorkoutRoutine) => void;
  createRoutine: (title: string, exercises: ExerciseItem[]) => WorkoutRoutine;
  toggleClassBooking: (classId: string) => boolean;
  addPtBooking: (trainerName: string, dayLabel: string, timeLabel: string) => boolean;
  cancelBooking: (bookingId: string) => void;
  toggleNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  updatePrefs: (patch: Partial<NotificationPrefs>) => void;
  setMascotMood: (mood: MascotMood) => void;
  extendMembership: (months: number) => void;
  addPtSessions: (sessions: number) => void;
  // Workout session controls
  startWorkout: (forceFresh?: boolean, savedPlan?: WorkoutRoutine) => void;
  minimizeWorkout: () => void;
  resumeWorkout: () => void;
  adjustRest: (seconds: number) => void;
  setCurrentExerciseIndex: (idx: number) => void;
  logWorkoutSet: (exerciseId: string, weightKg: number, reps: number) => void;
  undoWorkoutSet: (exerciseId: string) => void;
  finishWorkout: () => WorkoutHistoryItem;
  // Overlays
  showToast: (msg: string) => void;
  replaySplash: () => void;
  dismissSplash: () => void;
  resetDemoState: () => void;
}

// These transitions are ephemeral UI state, not part of the membership/workout
// model. Mounting or dismissing an overlay shouldn't wake every screen.
interface RevealActions {
  showSedimentReveal: (config: SedimentRevealConfig) => void;
  dismissSedimentReveal: (runCta?: boolean) => void;
  triggerAskRipple: (cx: number, cy: number, onMidpoint: () => void) => void;
  clearAskRipple: () => void;
  triggerFluidReveal: (origin: FluidOrigin) => void;
  reportFluidDestinationReady: (origin: FluidOrigin) => void;
  clearFluidReveal: () => void;
}

interface RevealSnapshot {
  sedimentReveal: SedimentRevealConfig | null;
  askRipple: RippleOrigin | null;
  fluidReveal: FluidOrigin | null;
  fluidDestinationReady: boolean;
}

const RevealActionsContext = createContext<RevealActions | null>(null);
const RevealStateContext = createContext<(RevealSnapshot & RevealActions) | null>(null);

function RevealProvider({ children }: { children: React.ReactNode }) {
  const [snapshot, setSnapshot] = useState<RevealSnapshot>({
    sedimentReveal: null, askRipple: null, fluidReveal: null, fluidDestinationReady: false,
  });
  const current = useRef(snapshot);
  const update = useCallback((patch: Partial<RevealSnapshot>) => {
    current.current = { ...current.current, ...patch };
    setSnapshot(current.current);
  }, []);
  const actions = useMemo<RevealActions>(() => ({
    showSedimentReveal(config) {
      if (current.current.sedimentReveal) return;
      update({ sedimentReveal: config });
    },
    dismissSedimentReveal(runCta = false) {
      const config = current.current.sedimentReveal;
      if (!config) return;
      // Clear synchronously so repeated button presses or completion callbacks
      // can't run the CTA twice before the next React commit.
      update({ sedimentReveal: null });
      if (runCta) config.onCta?.();
    },
    triggerAskRipple(cx, cy, onMidpoint) {
      if (current.current.askRipple) return;
      let called = false;
      const ripple: RippleOrigin = {
        cx, cy,
        onMidpoint: () => {
          if (called || current.current.askRipple !== ripple) return;
          called = true;
          onMidpoint();
        },
      };
      update({ askRipple: ripple });
    },
    clearAskRipple() {
      if (current.current.askRipple) update({ askRipple: null });
    },
    triggerFluidReveal(origin) {
      if (current.current.fluidReveal) return;
      let called = false;
      const reveal: FluidOrigin = {
        ...origin,
        onComplete: () => {
          if (called || current.current.fluidReveal !== reveal) return;
          called = true;
          origin.onComplete?.();
        },
      };
      update({ fluidReveal: reveal, fluidDestinationReady: false });
    },
    reportFluidDestinationReady(origin) {
      if (current.current.fluidReveal === origin && !current.current.fluidDestinationReady) {
        update({ fluidDestinationReady: true });
      }
    },
    clearFluidReveal() {
      if (current.current.fluidReveal) update({ fluidReveal: null, fluidDestinationReady: false });
    },
  }), [update]);
  const value = useMemo(() => ({ ...snapshot, ...actions }), [snapshot, actions]);
  return (
    <RevealActionsContext.Provider value={actions}>
      <RevealStateContext.Provider value={value}>
        {children}
      </RevealStateContext.Provider>
    </RevealActionsContext.Provider>
  );
}

/** Only reveal overlay components need to subscribe to these transient values. */
export function useRevealState(): RevealSnapshot & RevealActions {
  const ctx = useContext(RevealStateContext);
  if (!ctx) throw new Error('useRevealState must be used inside AppStateProvider');
  return ctx;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  return (
    <RevealProvider>
      <ToastProvider>
        <PersistedAppStateProvider>{children}</PersistedAppStateProvider>
      </ToastProvider>
    </RevealProvider>
  );
}

// Logging a set may show a toast. Only the banner needs the notification
// text, especially when the timeout fires while another set is being edited.
const ToastAction = createContext<AppStateContextValue['showToast'] | null>(null);
const ToastText = createContext<string | null>(null);
export const useToastMessage = () => useContext(ToastText);

function ToastProvider({ children }: React.PropsWithChildren) {
  const [message, setMessage] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const show = useCallback((text: string) => {
    if (timer.current) clearTimeout(timer.current);
    setMessage(text);
    timer.current = setTimeout(() => setMessage(null), 2400);
  }, []);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);
  return (
    <ToastAction.Provider value={show}>
      <ToastText.Provider value={message}>{children}</ToastText.Provider>
    </ToastAction.Provider>
  );
}

function PersistedAppStateProvider({ children }: { children: React.ReactNode }) {
  const revealActions = useContext(RevealActionsContext)!;
  const [hydrated, setHydrated] = useState(false);
  const [demoResetOnLaunch, setDemoResetOnLaunch] = useState(false);
  const [state, setState] = useState<PersistedState>(DEFAULT_PERSISTED);
  const [mascotMood, setMascotMood] = useState<MascotMood>('idle');
  const [activeWorkout, setActiveWorkout] = useState<ActiveWorkoutState | null>(null);
  const showToast = useContext(ToastAction)!;
  const [splashVisible, setSplashVisible] = useState(true);

  const lastStoredState = useRef<PersistedState | null>(null);

  // Hydrate persisted state from AsyncStorage
  useEffect(() => {
    let mounted = true;
    const revision = demoRevision({
      channel: Updates.channel,
      updateId: Updates.updateId,
      runtimeVersion: Updates.runtimeVersion,
      nativeBuild: Constants.platform?.android?.versionCode ?? Constants.platform?.ios?.buildNumber ?? null,
      emergency: Updates.isEmergencyLaunch,
    });
    readDemoState(AsyncStorage, revision)
      .then(({ raw, reset }) => {
        if (!mounted) return;
        setDemoResetOnLaunch(reset);
        if (raw) {
          try {
            const parsed = JSON.parse(raw) as Partial<PersistedState>;
            const bookings = (parsed.bookings ?? INITIAL_BOOKINGS).map((b) =>
              b.id === 'bk-yoga' || b.id === 'bk-pt-1'
                ? (INITIAL_BOOKINGS.find((initial) => initial.id === b.id) ?? b)
                : b
            );
            // Restore enrolments by stable ID when upgrading from the four-class schedule.
            const classes = INITIAL_CLASSES.map((c) => {
              const isBooked = bookings.some((b) => b.classId === c.id && b.isUpcoming);
              return {
                ...c,
                isBooked,
                spotsLeft: c.isFull ? 0 : c.spotsLeft + Number(c.isBooked) - Number(isBooked),
              };
            });
            setState((prev) => ({
              ...prev,
              ...parsed,
              // Refresh only published demo copy in saved notices, preserving read state and order.
              notifications: (parsed.notifications ?? INITIAL_NOTIFICATIONS).map(n => {
                if (n.id !== 'n1' && n.id !== 'n2') return n;
                const notice = INITIAL_NOTIFICATIONS.find(item => item.id === n.id);
                return notice ? { ...n, title: notice.title, subtitle: notice.subtitle, body: notice.body } : n;
              }),
              bookings,
              classes,
              member: { ...prev.member, ...(parsed.member || {}) },
              prefs: { ...prev.prefs, ...(parsed.prefs || {}) },
            }));
          } catch {
            // ignore corrupted storage
          }
        }
      })
      .catch(() => { /* Keep reading errors from blocking launch. */ })
      .finally(() => {
        if (mounted) setHydrated(true);
      });
    return () => {
      mounted = false;
    };
  }, []);

  // Save state changes to AsyncStorage
  useEffect(() => {
    if (!hydrated) return;
    // No need to serialize and immediately rewrite the entire workout history
    // on each cold start. Save the migrated snapshot on the next actual edit.
    if (!lastStoredState.current) {
      lastStoredState.current = state;
      return;
    }
    if (lastStoredState.current === state) return;
    lastStoredState.current = state;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => {});
  }, [state, hydrated]);

  const updateMember = useCallback((patch: Partial<MemberProfile>) => {
    setState((prev) => ({
      ...prev,
      member: { ...prev.member, ...patch },
    }));
  }, []);

  const setHasOnboarded = useCallback((v: boolean) => {
    setState((prev) => ({ ...prev, hasOnboarded: v }));
  }, []);

  const setIsSignedIn = useCallback((v: boolean) => {
    setState((prev) => ({ ...prev, isSignedIn: v, hasOnboarded: prev.hasOnboarded || v }));
    if (!v) setActiveWorkout(null);
  }, []);

  const setWeeklyGoal = useCallback((n: number) => {
    const clamped = Math.max(1, Math.min(7, n));
    setState((prev) => ({ ...prev, weeklyGoal: clamped }));
  }, []);

  const selectRoutine = useCallback((id: string) => {
    setState((prev) => ({ ...prev, selectedRoutineId: id }));
  }, []);

  const saveRoutine = useCallback((routine: WorkoutRoutine) => {
    setState((prev) => {
      const exists = prev.routines.some((r) => r.id === routine.id);
      const routines = exists
        ? prev.routines.map((r) => (r.id === routine.id ? routine : r))
        : [routine, ...prev.routines];
      return { ...prev, routines, selectedRoutineId: routine.id };
    });
  }, []);

  const createRoutine = useCallback((title: string, exercises: ExerciseItem[]) => {
    const routine: WorkoutRoutine = {
      id: `custom-${Date.now()}`,
      title: title.trim() || 'Buổi tập mới',
      exercises,
    };
    setState((prev) => ({
      ...prev,
      routines: [routine, ...prev.routines],
      selectedRoutineId: routine.id,
    }));
    return routine;
  }, []);

  const toggleClassBooking = useCallback(
    (classId: string): boolean => {
      const current = state.classes.find((c) => c.id === classId);
      if (!current || (!current.isBooked && classWarning(current.dayIndex, current.time))) return false;
      const bookedNow = !current.isBooked;
      setState((prev) => {
        const target = prev.classes.find((c) => c.id === classId);
        if (!target || target.isBooked === bookedNow) return prev;
        if (bookedNow && classWarning(target.dayIndex, target.time)) return prev;
        const classes = prev.classes.map((c) =>
          c.id === classId
            ? {
                ...c,
                isBooked: bookedNow,
                spotsLeft: c.isFull
                  ? 0
                  : Math.max(0, Math.min(c.capacity, c.spotsLeft + (bookedNow ? -1 : 1))),
              }
            : c
        );
        let bookings = prev.bookings;
        if (bookedNow) {
          const exists = bookings.some((b) => b.classId === classId && b.isUpcoming);
          if (!exists) {
            bookings = [
              {
                id: `bk-${classId}-${Date.now()}`,
                kind: 'class',
                title: target.title,
                timeLabel: `${target.dayLabel} · ${target.time}`,
                subtitle: `${target.room} · HLV ${target.instructor}`,
                statusLabel: target.isFull ? 'Đang chờ' : 'Đã đặt',
                statusTone: 'sage',
                isUpcoming: true,
                classId,
              },
              ...bookings,
            ];
          }
        } else {
          bookings = bookings.filter((b) => !(b.classId === classId && b.isUpcoming));
        }
        return { ...prev, classes, bookings };
      });
      return bookedNow;
    },
    [state.classes]
  );

  // A confirmation belongs to one committed balance and booking list. Consume it
  // synchronously so a second tap in the same render can't report another success.
  const ptSnapshot = useMemo(
    () => ({ bookings: state.bookings, credits: state.ptRemaining }),
    [state.bookings, state.ptRemaining]
  );
  const currentPt = useRef<typeof ptSnapshot | null>(null);
  useLayoutEffect(() => {
    currentPt.current = hydrated ? ptSnapshot : null;
    return () => { currentPt.current = null; };
  }, [hydrated, ptSnapshot]);

  const addPtBooking = useCallback(
    (trainerName: string, dayLabel: string, timeLabel: string): boolean => {
      if (currentPt.current !== ptSnapshot || ptWarning(trainerName, dayLabel, timeLabel)) return false;
      const title = 'PT 1:1 · ' + trainerName;
      const time = dayLabel + ' · ' + timeLabel;
      const duplicate = (b: BookingItem) =>
        b.isUpcoming && b.title === title && b.timeLabel === time;
      if (!Number.isInteger(ptSnapshot.credits) || ptSnapshot.credits <= 0 || ptSnapshot.bookings.some(duplicate)) return false;
      currentPt.current = null;
      setState((prev) => {
        if (prev.ptRemaining <= 0 || prev.bookings.some(duplicate)) return prev;
        const nextRemaining = Math.max(0, prev.ptRemaining - 1);
        const newBooking: BookingItem = {
          id: `bk-pt-${Date.now()}`,
          kind: 'pt',
          title,
          timeLabel: time,
          subtitle: 'Khu tạ tự do',
          statusLabel: 'Đã xác nhận',
          statusTone: 'clay',
          isUpcoming: true,
        };
        return {
          ...prev,
          ptRemaining: nextRemaining,
          bookings: [newBooking, ...prev.bookings],
        };
      });
      return true;
    },
    [ptSnapshot]
  );

  const cancelBooking = useCallback((bookingId: string) => {
    setState((prev) => {
      const target = prev.bookings.find((b) => b.id === bookingId);
      if (!target) return prev;
      const bookings = prev.bookings.filter((b) => b.id !== bookingId);
      const classes = target.classId
        ? prev.classes.map((c) =>
            c.id === target.classId
              ? {
                  ...c,
                  isBooked: false,
                  spotsLeft: c.isFull ? 0 : Math.min(c.capacity, c.spotsLeft + 1),
                }
              : c
          )
        : prev.classes;
      const ptRemaining = target.kind === 'pt' ? prev.ptRemaining + 1 : prev.ptRemaining;
      return { ...prev, bookings, classes, ptRemaining };
    });
  }, []);

  const toggleNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, unread: !n.unread } : n)),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, unread: false })),
    }));
  }, []);

  const updatePrefs = useCallback((patch: Partial<NotificationPrefs>) => {
    setState((prev) => ({ ...prev, prefs: { ...prev.prefs, ...patch } }));
  }, []);

  const extendMembership = useCallback((months: number) => {
    setState((prev) => {
      const period = renewalPeriod(prev.member.expiryDate, months);
      return {
        ...prev,
        member: { ...prev.member, daysLeft: prev.member.daysLeft + period.days, expiryDate: period.expiry },
        ptRemaining: prev.ptRemaining + 2 * months,
      };
    });
  }, []);

  const addPtSessions = useCallback((sessions: number) => {
    setState((prev) => ({
      ...prev,
      ptRemaining: prev.ptRemaining + sessions,
    }));
  }, []);

  const todayPlan =
    activeWorkout?.plan ||
    state.routines.find((r) => r.id === state.selectedRoutineId) ||
    state.routines[0] ||
    INITIAL_ROUTINES[0];

  const startWorkout = useCallback(
    (forceFresh = false, savedPlan = todayPlan) => {
      setActiveWorkout((prev) => {
        if (prev && !forceFresh) {
          return { ...prev, minimized: false };
        }
        return {
          startedAt: Date.now(),
          plan: savedPlan,
          minimized: false,
          restUntil: 0,
          routineTitle: savedPlan.title,
          currentExerciseIndex: 0,
          setsByExercise: {},
        };
      });
    },
    [todayPlan]
  );

  const minimizeWorkout = useCallback(() => {
    setActiveWorkout((prev) => (prev ? { ...prev, minimized: true } : null));
  }, []);

  const resumeWorkout = useCallback(() => {
    setActiveWorkout((prev) => (prev ? { ...prev, minimized: false } : null));
  }, []);

  const setCurrentExerciseIndex = useCallback((idx: number) => {
    setActiveWorkout((prev) => (prev ? { ...prev, currentExerciseIndex: idx } : null));
  }, []);

  const adjustRest = useCallback((seconds: number) => {
    const now = Date.now();
    setActiveWorkout((prev) =>
      prev
        ? {
            ...prev,
            restUntil: seconds ? Math.max(now, prev.restUntil) + seconds * 1000 : 0,
          }
        : null
    );
  }, []);

  const logWorkoutSet = useCallback((exerciseId: string, weightKg: number, reps: number) => {
    setActiveWorkout((prev) => {
      if (!prev) return null;
      const list = prev.setsByExercise[exerciseId] || [];
      return {
        ...prev,
        restUntil: Date.now() + 60000,
        setsByExercise: {
          ...prev.setsByExercise,
          [exerciseId]: [
            ...list,
            { id: `set-${Date.now()}-${list.length}`, weightKg, reps, completedAt: Date.now() },
          ],
        },
      };
    });
  }, []);

  const undoWorkoutSet = useCallback((exerciseId: string) => {
    setActiveWorkout((prev) => {
      if (!prev) return null;
      const list = prev.setsByExercise[exerciseId] || [];
      if (list.length === 0) return prev;
      return {
        ...prev,
        setsByExercise: {
          ...prev.setsByExercise,
          [exerciseId]: list.slice(0, -1),
        },
      };
    });
  }, []);

  const finishWorkout = useCallback((): WorkoutHistoryItem => {
    const seconds = (Date.now() - (activeWorkout?.startedAt ?? Date.now())) / 1000;
    const durationMin = Math.max(1, Math.round(seconds / 60));
    const exerciseSummaries = todayPlan.exercises.flatMap((ex) => {
      const logged = activeWorkout?.setsByExercise[ex.id] || [];
      if (!logged.length) return [];
      const last = logged[logged.length - 1];
      return [
        {
          id: ex.id,
          name: ex.name,
          sets: logged,
          unit: ex.reps.includes('giây') ? 'giây' as const : 'lần' as const,
          summary: `${logged.length} hiệp · Hiệp cuối ${last.reps} ${ex.reps.includes('giây') ? 'giây' : 'lần'} · ${last.weightKg > 0 ? last.weightKg + ' kg' : 'Không tạ'}`,
          volumeKg: logged.reduce((sum, set) => sum + set.weightKg * set.reps, 0),
        },
      ];
    });
    const completedAt = Date.now();
    const newItem: WorkoutHistoryItem = {
      id: `session-${completedAt}`,
      completedAt,
      title: todayPlan.title,
      dateLabel: `Hôm nay · ${workoutDate(completedAt)}`,
      shortDate: `Hôm nay · ${durationMin} phút · ${exerciseSummaries.length} bài`,
      durationMin,
      volumeKg: exerciseSummaries.reduce((sum, ex) => sum + ex.volumeKg, 0),
      exercises: exerciseSummaries,
    };

    setState((prev) => ({
      ...prev,
      completedThisWeek: prev.completedThisWeek + 1,
      history: [newItem, ...prev.history],
    }));
    setActiveWorkout(null);
    return newItem;
  }, [activeWorkout, todayPlan]);

  const replaySplash = useCallback(() => setSplashVisible(true), []);
  const dismissSplash = useCallback(() => setSplashVisible(false), []);

  const resetDemoState = useCallback(() => {
    setState(DEFAULT_PERSISTED);
    setActiveWorkout(null);
    AsyncStorage.removeItem(STORAGE_KEY).catch(() => {});
    AsyncStorage.removeItem(feedbackKey(state.member.memberId)).catch(() => {});
  }, [state.member.memberId]);

  const unreadCount = state.notifications.filter((n) => n.unread).length;

  return (
    <AppStateContext.Provider
      value={{
        hydrated,
        demoResetOnLaunch,
        member: state.member,
        hasOnboarded: state.hasOnboarded,
        isSignedIn: state.isSignedIn,
        weeklyGoal: state.weeklyGoal,
        completedThisWeek: state.completedThisWeek,
        ptRemaining: state.ptRemaining,
        routines: state.routines,
        todayPlan,
        selectedRoutineId: state.selectedRoutineId,
        history: state.history,
        classes: state.classes,
        bookings: state.bookings,
        notifications: state.notifications,
        unreadCount,
        prefs: state.prefs,
        mascotMood,
        activeWorkout,
        splashVisible,
        updateMember,
        setHasOnboarded,
        setIsSignedIn,
        setWeeklyGoal,
        selectRoutine,
        saveRoutine,
        createRoutine,
        toggleClassBooking,
        addPtBooking,
        cancelBooking,
        toggleNotificationRead,
        markAllNotificationsRead,
        updatePrefs,
        setMascotMood,
        extendMembership,
        addPtSessions,
        startWorkout,
        minimizeWorkout,
        resumeWorkout,
        adjustRest,
        setCurrentExerciseIndex,
        logWorkoutSet,
        undoWorkoutSet,
        finishWorkout,
        showToast,
        replaySplash,
        dismissSplash,
        ...revealActions,
        resetDemoState,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
}

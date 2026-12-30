import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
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
  elapsedSec: number;
  minimized: boolean;
  routineTitle: string;
  currentExerciseIndex: number;
  setsByExercise: Record<string, LoggedSet[]>;
}

export interface SedimentRevealConfig {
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

const STORAGE_KEY = 'phusa_mobile_demo_state_v1';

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

const DEFAULT_PREFS: NotificationPrefs = {
  workoutReminder: true,
  crowdAlerts: true,
  renewalReminder: true,
  maintenanceAlerts: true,
};

const DEFAULT_PERSISTED: PersistedState = {
  member: DEFAULT_MEMBER,
  hasOnboarded: false,
  isSignedIn: true,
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

interface AppStateContextValue {
  hydrated: boolean;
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
  toastMessage: string | null;
  splashVisible: boolean;
  sedimentReveal: SedimentRevealConfig | null;
  askRipple: RippleOrigin | null;
  fluidReveal: FluidOrigin | null;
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
  extendMembership: (months: number, newExpiry: string) => void;
  addPtSessions: (sessions: number) => void;
  // Workout session controls
  startWorkout: (forceFresh?: boolean) => void;
  minimizeWorkout: () => void;
  resumeWorkout: () => void;
  setCurrentExerciseIndex: (idx: number) => void;
  logWorkoutSet: (exerciseId: string, weightKg: number, reps: number) => void;
  undoWorkoutSet: (exerciseId: string) => void;
  finishWorkout: () => WorkoutHistoryItem;
  // Overlays
  showToast: (msg: string) => void;
  replaySplash: () => void;
  dismissSplash: () => void;
  showSedimentReveal: (config: SedimentRevealConfig) => void;
  dismissSedimentReveal: (runCta?: boolean) => void;
  triggerAskRipple: (cx: number, cy: number, onMidpoint: () => void) => void;
  clearAskRipple: () => void;
  triggerFluidReveal: (origin: FluidOrigin) => void;
  clearFluidReveal: () => void;
  resetDemoState: () => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [state, setState] = useState<PersistedState>(DEFAULT_PERSISTED);
  const [mascotMood, setMascotMood] = useState<MascotMood>('idle');
  const [activeWorkout, setActiveWorkout] = useState<ActiveWorkoutState | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [splashVisible, setSplashVisible] = useState(true);
  const [sedimentReveal, setSedimentReveal] = useState<SedimentRevealConfig | null>(null);
  const [askRipple, setAskRipple] = useState<RippleOrigin | null>(null);
  const [fluidReveal, setFluidReveal] = useState<FluidOrigin | null>(null);

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Hydrate persisted state from AsyncStorage
  useEffect(() => {
    let mounted = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!mounted) return;
        if (raw) {
          try {
            const parsed = JSON.parse(raw) as Partial<PersistedState>;
            setState((prev) => ({
              ...prev,
              ...parsed,
              member: { ...prev.member, ...(parsed.member || {}) },
              prefs: { ...prev.prefs, ...(parsed.prefs || {}) },
            }));
          } catch {
            // ignore corrupted storage
          }
        }
      })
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
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => {});
  }, [state, hydrated]);

  // Live workout elapsed timer (runs cleanly whenever an active workout exists)
  useEffect(() => {
    if (!activeWorkout) return;
    const id = setInterval(() => {
      setActiveWorkout((prev) =>
        prev ? { ...prev, elapsedSec: Math.floor((Date.now() - prev.startedAt) / 1000) } : null
      );
    }, 1000);
    return () => clearInterval(id);
  }, [Boolean(activeWorkout)]);

  const showToast = useCallback((msg: string) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastMessage(msg);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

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
    setState((prev) => ({ ...prev, isSignedIn: v }));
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
      let bookedNow = false;
      setState((prev) => {
        const target = prev.classes.find((c) => c.id === classId);
        if (!target || (target.isFull && !target.isBooked)) return prev;
        bookedNow = !target.isBooked;
        const classes = prev.classes.map((c) =>
          c.id === classId
            ? {
                ...c,
                isBooked: bookedNow,
                spotsLeft: Math.max(0, Math.min(c.capacity, c.spotsLeft + (bookedNow ? -1 : 1))),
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
                statusLabel: 'Đã đặt chỗ',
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
    []
  );

  const addPtBooking = useCallback(
    (trainerName: string, dayLabel: string, timeLabel: string): boolean => {
      let ok = false;
      setState((prev) => {
        if (prev.ptRemaining <= 0) return prev;
        ok = true;
        const nextRemaining = Math.max(0, prev.ptRemaining - 1);
        const newBooking: BookingItem = {
          id: `bk-pt-${Date.now()}`,
          kind: 'pt',
          title: `PT 1:1 · ${trainerName}`,
          timeLabel: `${dayLabel} · ${timeLabel}`,
          subtitle: `Khu tạ tự do · Còn ${nextRemaining}/10 buổi PT`,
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
      return ok;
    },
    []
  );

  const cancelBooking = useCallback((bookingId: string) => {
    setState((prev) => {
      const target = prev.bookings.find((b) => b.id === bookingId);
      if (!target) return prev;
      const bookings = prev.bookings.filter((b) => b.id !== bookingId);
      const classes = target.classId
        ? prev.classes.map((c) =>
            c.id === target.classId
              ? { ...c, isBooked: false, spotsLeft: Math.min(c.capacity, c.spotsLeft + 1) }
              : c
          )
        : prev.classes;
      const ptRemaining = target.kind === 'pt' ? Math.min(10, prev.ptRemaining + 1) : prev.ptRemaining;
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

  const extendMembership = useCallback((months: number, newExpiry: string) => {
    setState((prev) => ({
      ...prev,
      member: {
        ...prev.member,
        daysLeft: prev.member.daysLeft + months * 30,
        expiryDate: newExpiry,
      },
    }));
  }, []);

  const addPtSessions = useCallback((sessions: number) => {
    setState((prev) => ({
      ...prev,
      ptRemaining: prev.ptRemaining + sessions,
    }));
  }, []);

  const todayPlan =
    state.routines.find((r) => r.id === state.selectedRoutineId) || state.routines[0] || INITIAL_ROUTINES[0];

  const startWorkout = useCallback(
    (forceFresh = false) => {
      setActiveWorkout((prev) => {
        if (prev && !forceFresh) {
          return { ...prev, minimized: false };
        }
        return {
          startedAt: Date.now(),
          elapsedSec: 0,
          minimized: false,
          routineTitle: todayPlan.title,
          currentExerciseIndex: 0,
          setsByExercise: {},
        };
      });
    },
    [todayPlan.title]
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

  const logWorkoutSet = useCallback((exerciseId: string, weightKg: number, reps: number) => {
    setActiveWorkout((prev) => {
      if (!prev) return null;
      const list = prev.setsByExercise[exerciseId] || [];
      return {
        ...prev,
        setsByExercise: {
          ...prev.setsByExercise,
          [exerciseId]: [...list, { id: `set-${Date.now()}-${list.length}`, weightKg, reps, completedAt: Date.now() }],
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
    const durationMin = Math.max(1, Math.round((activeWorkout?.elapsedSec || 2700) / 60));
    let totalVol = 0;
    const exerciseSummaries = todayPlan.exercises.map((ex) => {
      const logged = activeWorkout?.setsByExercise[ex.id] || [];
      if (logged.length > 0) {
        const vol = logged.reduce((sum, s) => sum + (s.weightKg || 1) * s.reps, 0);
        totalVol += vol;
        const last = logged[logged.length - 1];
        return {
          name: ex.name,
          summary: `${logged.length} hiệp × ${last.reps} lần · ${last.weightKg > 0 ? `${last.weightKg} kg` : 'Không tạ'}`,
          volumeKg: Math.round(vol),
        };
      }
      const vol = ex.sets * 10 * (ex.weightKg || 0);
      totalVol += vol;
      return {
        name: ex.name,
        summary: `${ex.sets} hiệp × ${ex.reps} · ${ex.weightKg > 0 ? `${ex.weightKg} kg` : 'Không tạ'}`,
        volumeKg: Math.round(vol),
      };
    });

    const newItem: WorkoutHistoryItem = {
      id: `session-${Date.now()}`,
      title: todayPlan.title,
      dateLabel: 'Hôm nay · 30/12/2026',
      shortDate: `Hôm nay · ${durationMin} phút · ${todayPlan.exercises.length} bài`,
      durationMin,
      volumeKg: Math.max(totalVol, 4340),
      exercises: exerciseSummaries,
    };

    setState((prev) => ({
      ...prev,
      completedThisWeek: Math.min(prev.weeklyGoal, prev.completedThisWeek + 1),
      history: [newItem, ...prev.history],
    }));
    setActiveWorkout(null);
    return newItem;
  }, [activeWorkout, todayPlan]);

  const replaySplash = useCallback(() => setSplashVisible(true), []);
  const dismissSplash = useCallback(() => setSplashVisible(false), []);

  const showSedimentReveal = useCallback((config: SedimentRevealConfig) => {
    setSedimentReveal(config);
  }, []);

  const dismissSedimentReveal = useCallback(
    (runCta = false) => {
      const cb = runCta ? sedimentReveal?.onCta : undefined;
      setSedimentReveal(null);
      if (cb) cb();
    },
    [sedimentReveal]
  );

  const triggerAskRipple = useCallback((cx: number, cy: number, onMidpoint: () => void) => {
    setAskRipple({ cx, cy, onMidpoint });
  }, []);

  const clearAskRipple = useCallback(() => setAskRipple(null), []);

  const triggerFluidReveal = useCallback((origin: FluidOrigin) => {
    setFluidReveal(origin);
  }, []);

  const clearFluidReveal = useCallback(() => setFluidReveal(null), []);

  const resetDemoState = useCallback(() => {
    setState(DEFAULT_PERSISTED);
    setActiveWorkout(null);
    AsyncStorage.removeItem(STORAGE_KEY).catch(() => {});
  }, []);

  const unreadCount = state.notifications.filter((n) => n.unread).length;

  return (
    <AppStateContext.Provider
      value={{
        hydrated,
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
        toastMessage,
        splashVisible,
        sedimentReveal,
        askRipple,
        fluidReveal,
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
        setCurrentExerciseIndex,
        logWorkoutSet,
        undoWorkoutSet,
        finishWorkout,
        showToast,
        replaySplash,
        dismissSplash,
        showSedimentReveal,
        dismissSedimentReveal,
        triggerAskRipple,
        clearAskRipple,
        triggerFluidReveal,
        clearFluidReveal,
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

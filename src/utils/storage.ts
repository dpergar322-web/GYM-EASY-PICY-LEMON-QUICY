import {
  Routine,
  WorkoutLog,
  ProgressPhoto,
  BodyMeasurement,
  PersonalRecord
} from '../types/fitness';
import { DEFAULT_ROUTINES } from '../data/routinesData';
import {
  INITIAL_PROGRESS_PHOTOS,
  INITIAL_WORKOUT_LOGS,
  INITIAL_BODY_MEASUREMENTS,
  INITIAL_PERSONAL_RECORDS
} from '../data/initialData';

const KEYS = {
  ROUTINES: 'kinetix_routines_v1',
  WORKOUT_LOGS: 'kinetix_workout_logs_v1',
  PROGRESS_PHOTOS: 'kinetix_progress_photos_v1',
  MEASUREMENTS: 'kinetix_measurements_v1',
  PRS: 'kinetix_prs_v1',
  ACTIVE_WORKOUT: 'kinetix_active_workout_v1'
};

export const getStoredRoutines = (): Routine[] => {
  try {
    const raw = localStorage.getItem(KEYS.ROUTINES);
    if (!raw) return DEFAULT_ROUTINES;
    return JSON.parse(raw);
  } catch {
    return DEFAULT_ROUTINES;
  }
};

export const saveRoutines = (routines: Routine[]): void => {
  try {
    localStorage.setItem(KEYS.ROUTINES, JSON.stringify(routines));
  } catch (e) {
    console.error('Error saving routines', e);
  }
};

export const getStoredLogs = (): WorkoutLog[] => {
  try {
    const raw = localStorage.getItem(KEYS.WORKOUT_LOGS);
    if (!raw) return INITIAL_WORKOUT_LOGS;
    return JSON.parse(raw);
  } catch {
    return INITIAL_WORKOUT_LOGS;
  }
};

export const saveWorkoutLog = (log: WorkoutLog): WorkoutLog[] => {
  const current = getStoredLogs();
  const updated = [log, ...current];
  try {
    localStorage.setItem(KEYS.WORKOUT_LOGS, JSON.stringify(updated));
  } catch (e) {
    console.error('Error saving workout log', e);
  }
  return updated;
};

export const getStoredPhotos = (): ProgressPhoto[] => {
  try {
    const raw = localStorage.getItem(KEYS.PROGRESS_PHOTOS);
    if (!raw) return INITIAL_PROGRESS_PHOTOS;
    return JSON.parse(raw);
  } catch {
    return INITIAL_PROGRESS_PHOTOS;
  }
};

export const saveProgressPhotos = (photos: ProgressPhoto[]): void => {
  try {
    localStorage.setItem(KEYS.PROGRESS_PHOTOS, JSON.stringify(photos));
  } catch (e) {
    console.error('Error saving progress photos', e);
  }
};

export const getStoredMeasurements = (): BodyMeasurement[] => {
  try {
    const raw = localStorage.getItem(KEYS.MEASUREMENTS);
    if (!raw) return INITIAL_BODY_MEASUREMENTS;
    return JSON.parse(raw);
  } catch {
    return INITIAL_BODY_MEASUREMENTS;
  }
};

export const saveBodyMeasurements = (measurements: BodyMeasurement[]): void => {
  try {
    localStorage.setItem(KEYS.MEASUREMENTS, JSON.stringify(measurements));
  } catch (e) {
    console.error('Error saving measurements', e);
  }
};

export const getStoredPRs = (): PersonalRecord[] => {
  try {
    const raw = localStorage.getItem(KEYS.PRS);
    if (!raw) return INITIAL_PERSONAL_RECORDS;
    return JSON.parse(raw);
  } catch {
    return INITIAL_PERSONAL_RECORDS;
  }
};

export const saveStoredPRs = (prs: PersonalRecord[]): void => {
  try {
    localStorage.setItem(KEYS.PRS, JSON.stringify(prs));
  } catch (e) {
    console.error('Error saving PRs', e);
  }
};

/** Epley formula: 1RM = Weight * (1 + Reps / 30) */
export const calculate1RM = (weight: number, reps: number): number => {
  if (reps <= 0 || weight <= 0) return 0;
  if (reps === 1) return weight;
  return Math.round(weight * (1 + reps / 30));
};

/** Web Audio API Beep for rest timer alerts */
export const playTimerBeep = (type: 'tick' | 'complete' = 'tick') => {
  try {
    const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'tick') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.setValueAtTime(1174, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    }
  } catch {
    // Ignore audio permission restrictions if browser blocks autoplay
  }
};

export type MuscleGroup =
  | 'pecho'
  | 'espalda'
  | 'hombros'
  | 'biceps'
  | 'triceps'
  | 'cuadriceps'
  | 'femorales'
  | 'gluteos'
  | 'core'
  | 'gemelos'
  | 'antebrazos'
  | 'trapecios';

export type MuscleCategory = 'superior' | 'inferior' | 'core';

export type EquipmentType =
  | 'barra'
  | 'mancuernas'
  | 'polea'
  | 'maquina'
  | 'peso_corporal';

export interface Exercise {
  id: string;
  name: string;
  musclePrimary: MuscleGroup;
  musclesSecondary: MuscleGroup[];
  equipment: EquipmentType;
  difficulty: 'Principiante' | 'Intermedio' | 'Avanzado';
  tier: 'S (Imprescindible)' | 'A (Excelente)' | 'B (Accesorio)';
  whyBest: string;
  steps: string[];
  commonMistakes: string[];
  tips: string[];
  targetRepsRange: string;
}

export interface RoutineExercise {
  exerciseId: string;
  sets: number;
  reps: string;
  restSec: number;
  notes?: string;
}

export interface RoutineDay {
  dayName: string;
  focus: string;
  exercises: RoutineExercise[];
}

export interface Routine {
  id: string;
  title: string;
  subtitle: string;
  splitType: 'PPL' | 'Torso/Pierna' | 'Full Body' | 'Arnold' | 'Específico';
  daysPerWeek: number;
  durationMin: number;
  level: 'Principiante' | 'Intermedio' | 'Avanzado' | 'Todos los niveles';
  description: string;
  days: RoutineDay[];
  isCustom?: boolean;
}

export interface WorkoutSet {
  setNumber: number;
  weightKg: number;
  reps: number;
  completed: boolean;
  rpe?: number;
}

export interface ActiveWorkoutExercise {
  exerciseId: string;
  exerciseName: string;
  muscle: MuscleGroup;
  sets: WorkoutSet[];
}

export interface ActiveWorkout {
  routineId?: string;
  routineTitle: string;
  startTime: number;
  exercises: ActiveWorkoutExercise[];
}

export interface WorkoutLogSet {
  weightKg: number;
  reps: number;
}

export interface WorkoutLogExercise {
  exerciseId: string;
  exerciseName: string;
  sets: WorkoutLogSet[];
}

export interface WorkoutLog {
  id: string;
  date: string;
  timestamp: number;
  title: string;
  durationMin: number;
  totalVolumeKg: number;
  totalSets: number;
  exercises: WorkoutLogExercise[];
}

export interface ProgressPhoto {
  id: string;
  date: string;
  timestamp: number;
  pose: 'frente' | 'perfil' | 'espalda';
  weightKg: number;
  bodyFatPercent?: number;
  notes?: string;
  imageUrl: string;
}

export interface BodyMeasurement {
  id: string;
  date: string;
  timestamp: number;
  weightKg: number;
  chestCm?: number;
  waistCm?: number;
  armCm?: number;
  thighCm?: number;
  notes?: string;
}

export interface PersonalRecord {
  exerciseId: string;
  exerciseName: string;
  maxWeightKg: number;
  reps: number;
  estimated1RM: number;
  date: string;
}

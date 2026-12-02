import React, { useState, useEffect } from 'react';
import {
  ActiveWorkout,
  ActiveWorkoutExercise,
  WorkoutLog,
  PersonalRecord
} from '../types/fitness';
import { calculate1RM, playTimerBeep } from '../utils/storage';
import { EXERCISES_DATABASE } from '../data/exercisesData';
import confetti from 'canvas-confetti';
import {
  Check,
  Clock,
  Flame,
  Plus,
  Trash2,
  X,
  Trophy,
  Minimize2,
  Maximize2
} from 'lucide-react';

interface Props {
  activeWorkout: ActiveWorkout;
  onUpdateWorkout: (workout: ActiveWorkout) => void;
  onFinishWorkout: (log: WorkoutLog, newPRs: PersonalRecord[]) => void;
  onCancelWorkout: () => void;
  storedPRs: PersonalRecord[];
}

export const ActiveWorkoutModal: React.FC<Props> = ({
  activeWorkout,
  onUpdateWorkout,
  onFinishWorkout,
  onCancelWorkout,
  storedPRs
}) => {
  const [elapsedSec, setElapsedSec] = useState(0);
  const [restTimerSec, setRestTimerSec] = useState<number | null>(null);
  const [restTimerInitial, setRestTimerInitial] = useState<number>(90);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showAddExerciseList, setShowAddExerciseList] = useState(false);

  // Track elapsed workout time
  useEffect(() => {
    const timer = setInterval(() => {
      const seconds = Math.floor((Date.now() - activeWorkout.startTime) / 1000);
      setElapsedSec(seconds);
    }, 1000);
    return () => clearInterval(timer);
  }, [activeWorkout.startTime]);

  // Rest countdown timer
  useEffect(() => {
    if (restTimerSec === null) return;
    if (restTimerSec <= 0) {
      playTimerBeep('complete');
      setRestTimerSec(null);
      return;
    }

    const interval = setInterval(() => {
      setRestTimerSec((prev) => {
        if (prev === null || prev <= 1) {
          playTimerBeep('complete');
          return null;
        }
        if (prev <= 4) {
          playTimerBeep('tick');
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [restTimerSec]);

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Calculate live volume
  const totalVolumeKg = activeWorkout.exercises.reduce((acc, ex) => {
    return (
      acc +
      ex.sets.reduce((setAcc, s) => {
        return setAcc + (s.completed ? s.weightKg * s.reps : 0);
      }, 0)
    );
  }, 0);

  const totalSetsCompleted = activeWorkout.exercises.reduce((acc, ex) => {
    return acc + ex.sets.filter((s) => s.completed).length;
  }, 0);

  const handleToggleSet = (exIdx: number, setIdx: number) => {
    const updatedExercises = [...activeWorkout.exercises];
    const targetSet = updatedExercises[exIdx].sets[setIdx];
    const willBeCompleted = !targetSet.completed;
    targetSet.completed = willBeCompleted;

    onUpdateWorkout({
      ...activeWorkout,
      exercises: updatedExercises
    });

    if (willBeCompleted) {
      // Trigger rest timer
      setRestTimerSec(restTimerInitial);
      // Check PR
      const ex = updatedExercises[exIdx];
      const prevPR = storedPRs.find((p) => p.exerciseId === ex.exerciseId);
      const est1RM = calculate1RM(targetSet.weightKg, targetSet.reps);
      if (!prevPR || est1RM > prevPR.estimated1RM) {
        try {
          confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.8 }
          });
        } catch {}
      }
    }
  };

  const handleUpdateSetValue = (
    exIdx: number,
    setIdx: number,
    field: 'weightKg' | 'reps',
    value: number
  ) => {
    const updatedExercises = [...activeWorkout.exercises];
    updatedExercises[exIdx].sets[setIdx][field] = Math.max(0, value);
    onUpdateWorkout({
      ...activeWorkout,
      exercises: updatedExercises
    });
  };

  const handleAddSetToExercise = (exIdx: number) => {
    const updatedExercises = [...activeWorkout.exercises];
    const currentSets = updatedExercises[exIdx].sets;
    const lastSet = currentSets[currentSets.length - 1];

    currentSets.push({
      setNumber: currentSets.length + 1,
      weightKg: lastSet ? lastSet.weightKg : 40,
      reps: lastSet ? lastSet.reps : 10,
      completed: false
    });

    onUpdateWorkout({
      ...activeWorkout,
      exercises: updatedExercises
    });
  };

  const handleRemoveSet = (exIdx: number, setIdx: number) => {
    const updatedExercises = [...activeWorkout.exercises];
    updatedExercises[exIdx].sets = updatedExercises[exIdx].sets
      .filter((_, idx) => idx !== setIdx)
      .map((s, idx) => ({ ...s, setNumber: idx + 1 }));

    onUpdateWorkout({
      ...activeWorkout,
      exercises: updatedExercises
    });
  };

  const handleRemoveExercise = (exIdx: number) => {
    const updatedExercises = activeWorkout.exercises.filter((_, idx) => idx !== exIdx);
    onUpdateWorkout({
      ...activeWorkout,
      exercises: updatedExercises
    });
  };

  const handleAddExerciseFromLibrary = (exerciseId: string) => {
    const found = EXERCISES_DATABASE.find((e) => e.id === exerciseId);
    if (!found) return;

    const newEx: ActiveWorkoutExercise = {
      exerciseId: found.id,
      exerciseName: found.name,
      muscle: found.musclePrimary,
      sets: [
        { setNumber: 1, weightKg: 40, reps: 10, completed: false },
        { setNumber: 2, weightKg: 40, reps: 10, completed: false },
        { setNumber: 3, weightKg: 40, reps: 10, completed: false }
      ]
    };

    onUpdateWorkout({
      ...activeWorkout,
      exercises: [...activeWorkout.exercises, newEx]
    });
    setShowAddExerciseList(false);
  };

  const handleFinish = () => {
    // Collect PRs broken during this workout
    const newPRs: PersonalRecord[] = [];
    const dateStr = new Date().toISOString().split('T')[0];

    activeWorkout.exercises.forEach((ex) => {
      const completedSets = ex.sets.filter((s) => s.completed && s.reps > 0 && s.weightKg > 0);
      if (completedSets.length === 0) return;

      completedSets.forEach((s) => {
        const est1RM = calculate1RM(s.weightKg, s.reps);
        const existingPR = storedPRs.find((p) => p.exerciseId === ex.exerciseId);

        if (!existingPR || est1RM > existingPR.estimated1RM) {
          const alreadyFoundInThisWorkout = newPRs.find((p) => p.exerciseId === ex.exerciseId);
          if (!alreadyFoundInThisWorkout || est1RM > alreadyFoundInThisWorkout.estimated1RM) {
            newPRs.push({
              exerciseId: ex.exerciseId,
              exerciseName: ex.exerciseName,
              maxWeightKg: s.weightKg,
              reps: s.reps,
              estimated1RM: est1RM,
              date: dateStr
            });
          }
        }
      });
    });

    const finalDuration = Math.max(1, Math.round(elapsedSec / 60));

    const workoutLog: WorkoutLog = {
      id: `log-${Date.now()}`,
      date: dateStr,
      timestamp: Date.now(),
      title: activeWorkout.routineTitle,
      durationMin: finalDuration,
      totalVolumeKg,
      totalSets: totalSetsCompleted,
      exercises: activeWorkout.exercises.map((ex) => ({
        exerciseId: ex.exerciseId,
        exerciseName: ex.exerciseName,
        sets: ex.sets
          .filter((s) => s.completed)
          .map((s) => ({ weightKg: s.weightKg, reps: s.reps }))
      }))
    };

    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {}

    onFinishWorkout(workoutLog, newPRs);
  };

  // Minimized floating bubble
  if (isMinimized) {
    return (
      <div className="fixed bottom-20 right-4 sm:right-6 z-50 bg-neutral-900 border border-amber-500/50 rounded-2xl p-4 shadow-2xl flex items-center gap-4 animate-in slide-in-from-bottom-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              Entrenamiento en Curso
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs font-mono text-neutral-300 mt-1">
            <span className="text-amber-400 font-bold">{formatTime(elapsedSec)}</span>
            <span>·</span>
            <span>{totalVolumeKg.toLocaleString()} kg</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsMinimized(false)}
          className="p-2.5 bg-amber-500 text-neutral-950 font-bold rounded-xl hover:bg-amber-400 transition-colors"
          title="Maximizar sesión"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex flex-col justify-between overflow-hidden">
      {/* Top Header */}
      <div className="bg-neutral-900/95 border-b border-neutral-800 px-4 sm:px-6 py-3.5 flex items-center justify-between shrink-0">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              Sesión Activa
            </span>
          </div>
          <h2 className="text-base sm:text-lg font-black text-white truncate max-w-md">
            {activeWorkout.routineTitle}
          </h2>
        </div>

        {/* Live Metrics Summary */}
        <div className="flex items-center gap-3 sm:gap-6">
          <div className="text-right font-mono">
            <div className="flex items-center gap-1.5 text-xs text-neutral-400">
              <Clock className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-sm font-bold text-white">{formatTime(elapsedSec)}</span>
            </div>
            <div className="text-[11px] text-neutral-400">
              <strong className="text-amber-400">{totalVolumeKg.toLocaleString()}</strong> kg movidos
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsMinimized(true)}
              className="p-2 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800"
              title="Minimizar"
            >
              <Minimize2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (window.confirm('¿Seguro que deseas cancelar el entrenamiento? Los datos no guardados se perderán.')) {
                  onCancelWorkout();
                }
              }}
              className="p-2 text-neutral-400 hover:text-red-400 rounded-lg hover:bg-neutral-800"
              title="Cancelar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Rest Timer Floating Banner if running */}
      {restTimerSec !== null && (
        <div className="bg-neutral-900/95 border-b border-amber-500/40 px-4 py-2 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-2 text-xs">
            <Clock className="w-4 h-4 text-amber-400 animate-spin" />
            <span className="text-neutral-300 font-medium">Tiempo de Descanso:</span>
            <span className="text-lg font-black font-mono text-amber-400">
              {formatTime(restTimerSec)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRestTimerSec((prev) => (prev !== null ? prev + 30 : 30))}
              className="px-2 py-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs rounded-md"
            >
              +30s
            </button>
            <button
              type="button"
              onClick={() => setRestTimerSec(null)}
              className="px-2 py-1 bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold rounded-md"
            >
              Saltar
            </button>
          </div>
        </div>
      )}

      {/* Main Exercises Body - Scrollable */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
        {activeWorkout.exercises.map((exercise, exIdx) => {
          const currentPR = storedPRs.find((p) => p.exerciseId === exercise.exerciseId);

          return (
            <div
              key={exIdx}
              className="bg-neutral-900/90 border border-neutral-800 rounded-2xl p-4 sm:p-5 space-y-3 shadow-md"
            >
              {/* Exercise Header */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-amber-400 capitalize">
                      {exercise.muscle}
                    </span>
                    {currentPR && (
                      <span className="text-[11px] text-neutral-400 flex items-center gap-1">
                        <Trophy className="w-3 h-3 text-amber-500" />
                        <span>Récord: {currentPR.maxWeightKg} kg × {currentPR.reps}</span>
                      </span>
                    )}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
                    {exercise.exerciseName}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => handleRemoveExercise(exIdx)}
                  className="text-neutral-500 hover:text-red-400 p-1.5 transition-colors"
                  title="Quitar ejercicio"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Sets Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="text-neutral-400 border-b border-neutral-800/80 font-medium text-[11px] uppercase tracking-wider">
                      <th className="pb-2 w-12 text-center">Serie</th>
                      <th className="pb-2 min-w-[100px]">Peso (kg)</th>
                      <th className="pb-2 min-w-[90px]">Reps</th>
                      <th className="pb-2 w-14 text-center">Hecho</th>
                      <th className="pb-2 w-8"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-800/50">
                    {exercise.sets.map((set, sIdx) => {
                      return (
                        <tr
                          key={sIdx}
                          className={`transition-colors ${
                            set.completed ? 'bg-emerald-950/20' : 'hover:bg-neutral-800/30'
                          }`}
                        >
                          <td className="py-2.5 text-center font-mono font-bold text-neutral-400">
                            {set.setNumber}
                          </td>

                          {/* Weight input with quick buttons */}
                          <td className="py-2.5 pr-2">
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdateSetValue(
                                    exIdx,
                                    sIdx,
                                    'weightKg',
                                    set.weightKg - 2.5
                                  )
                                }
                                className="w-7 h-7 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-300 hover:text-white font-mono flex items-center justify-center text-xs"
                              >
                                -
                              </button>
                              <input
                                type="number"
                                step="0.5"
                                value={set.weightKg}
                                onChange={(e) =>
                                  handleUpdateSetValue(
                                    exIdx,
                                    sIdx,
                                    'weightKg',
                                    Number(e.target.value) || 0
                                  )
                                }
                                className="w-16 px-2 py-1 bg-neutral-950 border border-neutral-800 rounded-lg text-center font-mono text-white text-xs sm:text-sm focus:border-amber-500 focus:outline-none"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdateSetValue(
                                    exIdx,
                                    sIdx,
                                    'weightKg',
                                    set.weightKg + 2.5
                                  )
                                }
                                className="w-7 h-7 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-300 hover:text-white font-mono flex items-center justify-center text-xs"
                              >
                                +
                              </button>
                            </div>
                          </td>

                          {/* Reps input with quick buttons */}
                          <td className="py-2.5 pr-2">
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdateSetValue(
                                    exIdx,
                                    sIdx,
                                    'reps',
                                    set.reps - 1
                                  )
                                }
                                className="w-7 h-7 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-300 hover:text-white font-mono flex items-center justify-center text-xs"
                              >
                                -
                              </button>
                              <input
                                type="number"
                                min="0"
                                value={set.reps}
                                onChange={(e) =>
                                  handleUpdateSetValue(
                                    exIdx,
                                    sIdx,
                                    'reps',
                                    Number(e.target.value) || 0
                                  )
                                }
                                className="w-14 px-2 py-1 bg-neutral-950 border border-neutral-800 rounded-lg text-center font-mono text-white text-xs sm:text-sm focus:border-amber-500 focus:outline-none"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdateSetValue(
                                    exIdx,
                                    sIdx,
                                    'reps',
                                    set.reps + 1
                                  )
                                }
                                className="w-7 h-7 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-300 hover:text-white font-mono flex items-center justify-center text-xs"
                              >
                                +
                              </button>
                            </div>
                          </td>

                          {/* Completed Checkbox */}
                          <td className="py-2.5 text-center">
                            <button
                              type="button"
                              onClick={() => handleToggleSet(exIdx, sIdx)}
                              className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all mx-auto ${
                                set.completed
                                  ? 'bg-emerald-500 text-neutral-950 shadow-md shadow-emerald-500/30'
                                  : 'bg-neutral-800 border border-neutral-700 text-neutral-400 hover:border-neutral-500'
                              }`}
                            >
                              <Check className="w-4 h-4 stroke-[3]" />
                            </button>
                          </td>

                          {/* Delete Set */}
                          <td className="py-2.5 text-right">
                            {exercise.sets.length > 1 && (
                              <button
                                type="button"
                                onClick={() => handleRemoveSet(exIdx, sIdx)}
                                className="text-neutral-600 hover:text-red-400 p-1"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Add set button */}
              <button
                type="button"
                onClick={() => handleAddSetToExercise(exIdx)}
                className="w-full py-2 bg-neutral-950 hover:bg-neutral-800/80 border border-neutral-800 rounded-xl text-xs font-semibold text-neutral-300 hover:text-white transition-colors flex items-center justify-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Añadir Serie</span>
              </button>
            </div>
          );
        })}

        {/* Add another exercise button */}
        <div className="pt-2">
          {!showAddExerciseList ? (
            <button
              type="button"
              onClick={() => setShowAddExerciseList(true)}
              className="w-full py-3.5 border-2 border-dashed border-neutral-800 hover:border-amber-500/50 rounded-2xl text-xs sm:text-sm font-bold text-neutral-300 hover:text-amber-400 transition-colors flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Añadir otro ejercicio a esta sesión</span>
            </button>
          ) : (
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Elige un Ejercicio
                </span>
                <button
                  type="button"
                  onClick={() => setShowAddExerciseList(false)}
                  className="text-neutral-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="max-h-60 overflow-y-auto space-y-1.5 divide-y divide-neutral-800/40">
                {EXERCISES_DATABASE.map((ex) => (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => handleAddExerciseFromLibrary(ex.id)}
                    className="w-full p-2 text-left hover:bg-neutral-800 rounded-lg flex items-center justify-between text-xs transition-colors"
                  >
                    <div>
                      <span className="font-semibold text-white block">{ex.name}</span>
                      <span className="text-neutral-400 capitalize">{ex.musclePrimary} · {ex.equipment}</span>
                    </div>
                    <Plus className="w-4 h-4 text-amber-400 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Sticky Action Bar */}
      <div className="bg-neutral-900 border-t border-neutral-800 px-4 sm:px-6 py-3.5 flex items-center justify-between shrink-0">
        <div className="text-xs text-neutral-400">
          <span>Series completadas: <strong className="text-white">{totalSetsCompleted}</strong></span>
        </div>

        <button
          type="button"
          onClick={handleFinish}
          disabled={totalSetsCompleted === 0}
          className={`px-5 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-lg flex items-center gap-2 ${
            totalSetsCompleted > 0
              ? 'bg-amber-500 hover:bg-amber-400 text-neutral-950 shadow-amber-500/20 active:scale-[0.98]'
              : 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
          }`}
        >
          <Flame className="w-4 h-4" />
          <span>Finalizar Entrenamiento</span>
        </button>
      </div>
    </div>
  );
};

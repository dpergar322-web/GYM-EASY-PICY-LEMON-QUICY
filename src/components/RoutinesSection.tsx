import React, { useState } from 'react';
import { Routine, RoutineDay, RoutineExercise } from '../types/fitness';
import { EXERCISES_DATABASE } from '../data/exercisesData';
import {
  Calendar,
  Clock,
  Flame,
  Play,
  Plus,
  ChevronDown,
  ChevronUp,
  Trash2,
  X,
  Dumbbell
} from 'lucide-react';

interface Props {
  routines: Routine[];
  onStartRoutineDay: (routine: Routine, dayIndex: number) => void;
  onSaveCustomRoutine: (routine: Routine) => void;
  onDeleteCustomRoutine?: (routineId: string) => void;
}

export const RoutinesSection: React.FC<Props> = ({
  routines,
  onStartRoutineDay,
  onSaveCustomRoutine,
  onDeleteCustomRoutine
}) => {
  const [filterSplit, setFilterSplit] = useState<string>('todos');
  const [expandedRoutineId, setExpandedRoutineId] = useState<string | null>(routines[0]?.id || null);
  const [selectedDayIdx, setSelectedDayIdx] = useState<Record<string, number>>({});
  const [isCreatingCustom, setIsCreatingCustom] = useState(false);

  // New Custom Routine Form State
  const [customTitle, setCustomTitle] = useState('');
  const [customSubtitle, setCustomSubtitle] = useState('');
  const [customDaysPerWeek, setCustomDaysPerWeek] = useState(4);
  const [customDuration, setCustomDuration] = useState(60);
  const [customDays, setCustomDays] = useState<RoutineDay[]>([
    {
      dayName: 'Día 1: Empuje & Pectoral',
      focus: 'Pecho, Hombro, Tríceps',
      exercises: [
        { exerciseId: 'press-inclinado-mancuernas', sets: 4, reps: '8-10', restSec: 120 }
      ]
    }
  ]);

  const filteredRoutines = routines.filter((r) => {
    if (filterSplit === 'todos') return true;
    return r.splitType.toLowerCase() === filterSplit.toLowerCase();
  });

  const getExerciseDetails = (id: string) => {
    return EXERCISES_DATABASE.find((e) => e.id === id);
  };

  const handleAddDayToCustom = () => {
    setCustomDays((prev) => [
      ...prev,
      {
        dayName: `Día ${prev.length + 1}: Nuevo Día`,
        focus: 'Enfoque muscular',
        exercises: [{ exerciseId: 'press-banca-barra', sets: 3, reps: '8-10', restSec: 90 }]
      }
    ]);
  };

  const handleRemoveDayFromCustom = (index: number) => {
    if (customDays.length <= 1) return;
    setCustomDays((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAddExerciseToCustomDay = (dayIdx: number) => {
    setCustomDays((prev) => {
      const updated = [...prev];
      updated[dayIdx].exercises.push({
        exerciseId: EXERCISES_DATABASE[0].id,
        sets: 3,
        reps: '10-12',
        restSec: 90
      });
      return updated;
    });
  };

  const handleRemoveExerciseFromCustomDay = (dayIdx: number, exIdx: number) => {
    setCustomDays((prev) => {
      const updated = [...prev];
      updated[dayIdx].exercises = updated[dayIdx].exercises.filter((_, i) => i !== exIdx);
      return updated;
    });
  };

  const handleSaveRoutineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim()) return;

    const newRoutine: Routine = {
      id: `custom-${Date.now()}`,
      title: customTitle.trim(),
      subtitle: customSubtitle.trim() || 'Rutina personalizada diseñada por ti',
      splitType: 'Específico',
      daysPerWeek: customDaysPerWeek,
      durationMin: customDuration,
      level: 'Todos los niveles',
      description: 'Rutina creada a medida para adaptarse a tus objetivos personales.',
      days: customDays,
      isCustom: true
    };

    onSaveCustomRoutine(newRoutine);
    setIsCreatingCustom(false);
    // Reset
    setCustomTitle('');
    setCustomSubtitle('');
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Creation Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-neutral-900/90 border border-neutral-800 p-5 sm:p-6 rounded-2xl">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white">
            Rutinas Estructuradas de Gimnasio
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1 max-w-xl">
            Programaciones basadas en principios biomecánicos modernos con volumen y frecuencia científicamente balanceados.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreatingCustom(true)}
          className="self-start sm:self-auto px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs sm:text-sm rounded-xl transition-all shadow-lg shadow-amber-500/10 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Crear Rutina Personalizada</span>
        </button>
      </div>

      {/* Split Tabs Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {['todos', 'ppl', 'torso/pierna', 'full body', 'arnold'].map((split) => (
          <button
            key={split}
            type="button"
            onClick={() => setFilterSplit(split)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg capitalize whitespace-nowrap transition-colors ${
              filterSplit === split
                ? 'bg-amber-500 text-neutral-950 shadow-sm'
                : 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white'
            }`}
          >
            {split === 'todos' ? 'Todas las Rutinas' : split}
          </button>
        ))}
      </div>

      {/* Routines List */}
      <div className="space-y-4">
        {filteredRoutines.map((routine) => {
          const isExpanded = expandedRoutineId === routine.id;
          const currentDayIdx = selectedDayIdx[routine.id] || 0;
          const currentDay = routine.days[currentDayIdx] || routine.days[0];

          return (
            <div
              key={routine.id}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden transition-all shadow-md"
            >
              {/* Routine Header Card */}
              <div className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2 text-xs text-neutral-400">
                    <span className="font-semibold text-amber-400 uppercase tracking-wider">
                      {routine.splitType}
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {routine.daysPerWeek} días / semana
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      ~{routine.durationMin} min
                    </span>
                    <span>·</span>
                    <span>{routine.level}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    {routine.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    {routine.subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-3 self-end md:self-center shrink-0">
                  {routine.isCustom && onDeleteCustomRoutine && (
                    <button
                      type="button"
                      onClick={() => onDeleteCustomRoutine(routine.id)}
                      className="p-2 text-neutral-500 hover:text-red-400 transition-colors"
                      title="Eliminar rutina personalizada"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      setExpandedRoutineId(isExpanded ? null : routine.id)
                    }
                    className="px-3.5 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5"
                  >
                    <span>{isExpanded ? 'Ocultar Días' : 'Ver Plan Detallado'}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onStartRoutineDay(routine, currentDayIdx)}
                    className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md shadow-amber-500/10 flex items-center gap-2"
                  >
                    <Play className="w-4 h-4 fill-neutral-950" />
                    <span>Iniciar Día {currentDayIdx + 1}</span>
                  </button>
                </div>
              </div>

              {/* Expanded Days Breakdown */}
              {isExpanded && (
                <div className="border-t border-neutral-800/80 bg-neutral-950/60 p-5 sm:p-6 space-y-5">
                  <p className="text-xs text-neutral-400 max-w-3xl leading-relaxed">
                    {routine.description}
                  </p>

                  {/* Day Selector Tabs */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {routine.days.map((day, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() =>
                          setSelectedDayIdx((prev) => ({
                            ...prev,
                            [routine.id]: idx
                          }))
                        }
                        className={`px-3 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap text-left border ${
                          currentDayIdx === idx
                            ? 'bg-amber-500/10 border-amber-500/40 text-amber-400'
                            : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
                        }`}
                      >
                        <span className="block">{day.dayName}</span>
                        <span className="text-[10px] text-neutral-400 block font-normal">
                          {day.focus}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Exercises Table in Selected Day */}
                  {currentDay && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Flame className="w-4 h-4 text-amber-500" />
                          <h4 className="text-sm font-bold text-white">
                            {currentDay.dayName} · {currentDay.focus}
                          </h4>
                        </div>
                        <span className="text-xs text-neutral-400">
                          {currentDay.exercises.length} ejercicios planificados
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-2.5">
                        {currentDay.exercises.map((item, exIdx) => {
                          const exInfo = getExerciseDetails(item.exerciseId);

                          return (
                            <div
                              key={exIdx}
                              className="bg-neutral-900/90 border border-neutral-800/80 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                            >
                              <div className="flex items-center gap-3">
                                <span className="w-6 h-6 rounded-lg bg-neutral-800 text-amber-400 font-mono text-xs flex items-center justify-center font-bold shrink-0">
                                  {exIdx + 1}
                                </span>
                                <div>
                                  <h5 className="text-sm font-semibold text-white">
                                    {exInfo?.name || item.exerciseId}
                                  </h5>
                                  <div className="flex items-center gap-2 text-xs text-neutral-400 mt-0.5">
                                    <span className="capitalize text-amber-400/90">
                                      {exInfo?.musclePrimary}
                                    </span>
                                    {item.notes && (
                                      <>
                                        <span>·</span>
                                        <span className="text-neutral-300 italic">
                                          "{item.notes}"
                                        </span>
                                      </>
                                    )}
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-4 text-xs font-mono self-end sm:self-auto bg-neutral-950 px-3 py-1.5 rounded-lg border border-neutral-800">
                                <span className="text-neutral-300">
                                  <strong className="text-white">{item.sets}</strong> series
                                </span>
                                <span className="text-neutral-500">×</span>
                                <span className="text-neutral-300">
                                  <strong className="text-white">{item.reps}</strong> reps
                                </span>
                                <span className="text-neutral-500">|</span>
                                <span className="text-amber-400">
                                  {item.restSec}s desc.
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Launch Day Button in expanded view */}
                      <div className="pt-2 flex justify-end">
                        <button
                          type="button"
                          onClick={() => onStartRoutineDay(routine, currentDayIdx)}
                          className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs rounded-xl transition-all shadow-md shadow-amber-500/20 flex items-center gap-2"
                        >
                          <Play className="w-4 h-4 fill-neutral-950" />
                          <span>Empezar este día en el Gimnasio</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Modal: Create Custom Routine */}
      {isCreatingCustom && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto p-5 sm:p-7 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setIsCreatingCustom(false)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-neutral-800 hover:bg-neutral-700 flex items-center justify-center text-neutral-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <Dumbbell className="w-5 h-5 text-amber-500" />
              <h3 className="text-xl font-black text-white">
                Diseñar Rutina a Medida
              </h3>
            </div>
            <p className="text-xs text-neutral-400 mb-6">
              Elige los días de entrenamiento, selecciona los mejores ejercicios y personaliza series, repeticiones y descansos.
            </p>

            <form onSubmit={handleSaveRoutineSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-neutral-300 block mb-1">
                    Nombre de la Rutina *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Mi Rutina Fuerza e Hipertrofia"
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-neutral-300 block mb-1">
                    Subtítulo / Objetivo
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Enfoque en volumen de pecho y torso"
                    value={customSubtitle}
                    onChange={(e) => setCustomSubtitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-neutral-300 block mb-1">
                    Días por Semana
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="7"
                    value={customDaysPerWeek}
                    onChange={(e) => setCustomDaysPerWeek(Number(e.target.value) || 1)}
                    className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-sm text-white font-mono"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-neutral-300 block mb-1">
                    Duración Estimada (min)
                  </label>
                  <input
                    type="number"
                    min="20"
                    max="180"
                    value={customDuration}
                    onChange={(e) => setCustomDuration(Number(e.target.value) || 60)}
                    className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-sm text-white font-mono"
                  />
                </div>
              </div>

              {/* Days Editor */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                    Estructura de Días y Ejercicios
                  </h4>
                  <button
                    type="button"
                    onClick={handleAddDayToCustom}
                    className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Añadir Día</span>
                  </button>
                </div>

                {customDays.map((day, dIdx) => (
                  <div
                    key={dIdx}
                    className="bg-neutral-950 p-4 rounded-2xl border border-neutral-800 space-y-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 flex-1">
                        <input
                          type="text"
                          value={day.dayName}
                          onChange={(e) => {
                            const val = e.target.value;
                            setCustomDays((prev) => {
                              const copy = [...prev];
                              copy[dIdx].dayName = val;
                              return copy;
                            });
                          }}
                          className="px-3 py-1.5 bg-neutral-900 border border-neutral-800 rounded-lg text-xs font-bold text-white"
                          placeholder="Nombre del día"
                        />
                        <input
                          type="text"
                          value={day.focus}
                          onChange={(e) => {
                            const val = e.target.value;
                            setCustomDays((prev) => {
                              const copy = [...prev];
                              copy[dIdx].focus = val;
                              return copy;
                            });
                          }}
                          className="px-3 py-1.5 bg-neutral-900 border border-neutral-800 rounded-lg text-xs text-neutral-300"
                          placeholder="Grupos musculares foco"
                        />
                      </div>

                      {customDays.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveDayFromCustom(dIdx)}
                          className="text-neutral-500 hover:text-red-400 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {/* Exercises in Day */}
                    <div className="space-y-2">
                      {day.exercises.map((ex, exIdx) => (
                        <div
                          key={exIdx}
                          className="grid grid-cols-12 gap-2 items-center bg-neutral-900/80 p-2.5 rounded-xl border border-neutral-800/80 text-xs"
                        >
                          <div className="col-span-12 sm:col-span-5">
                            <select
                              value={ex.exerciseId}
                              onChange={(e) => {
                                const val = e.target.value;
                                setCustomDays((prev) => {
                                  const copy = [...prev];
                                  copy[dIdx].exercises[exIdx].exerciseId = val;
                                  return copy;
                                });
                              }}
                              className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-amber-500"
                            >
                              {EXERCISES_DATABASE.map((item) => (
                                <option key={item.id} value={item.id}>
                                  {item.name} ({item.musclePrimary})
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="col-span-3 sm:col-span-2">
                            <label className="text-[10px] text-neutral-500 block">Series</label>
                            <input
                              type="number"
                              min="1"
                              max="10"
                              value={ex.sets}
                              onChange={(e) => {
                                const val = Number(e.target.value) || 1;
                                setCustomDays((prev) => {
                                  const copy = [...prev];
                                  copy[dIdx].exercises[exIdx].sets = val;
                                  return copy;
                                });
                              }}
                              className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-lg px-2 py-1 font-mono text-center"
                            />
                          </div>

                          <div className="col-span-4 sm:col-span-2">
                            <label className="text-[10px] text-neutral-500 block">Reps</label>
                            <input
                              type="text"
                              value={ex.reps}
                              onChange={(e) => {
                                const val = e.target.value;
                                setCustomDays((prev) => {
                                  const copy = [...prev];
                                  copy[dIdx].exercises[exIdx].reps = val;
                                  return copy;
                                });
                              }}
                              placeholder="8-10"
                              className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-lg px-2 py-1 font-mono text-center"
                            />
                          </div>

                          <div className="col-span-3 sm:col-span-2">
                            <label className="text-[10px] text-neutral-500 block">Descanso(s)</label>
                            <input
                              type="number"
                              step="15"
                              value={ex.restSec}
                              onChange={(e) => {
                                const val = Number(e.target.value) || 60;
                                setCustomDays((prev) => {
                                  const copy = [...prev];
                                  copy[dIdx].exercises[exIdx].restSec = val;
                                  return copy;
                                });
                              }}
                              className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-lg px-2 py-1 font-mono text-center"
                            />
                          </div>

                          <div className="col-span-2 sm:col-span-1 flex justify-end">
                            <button
                              type="button"
                              onClick={() => handleRemoveExerciseFromCustomDay(dIdx, exIdx)}
                              className="text-neutral-500 hover:text-red-400 p-1"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={() => handleAddExerciseToCustomDay(dIdx)}
                        className="text-xs text-neutral-400 hover:text-amber-400 flex items-center gap-1 font-medium mt-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Añadir otro ejercicio a {day.dayName}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-neutral-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsCreatingCustom(false)}
                  className="px-4 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs font-semibold rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs sm:text-sm rounded-xl transition-all shadow-lg shadow-amber-500/10"
                >
                  Guardar Rutina
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

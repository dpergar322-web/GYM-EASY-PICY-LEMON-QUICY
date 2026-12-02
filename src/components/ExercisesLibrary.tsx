import React, { useState, useMemo } from 'react';
import {
  Exercise,
  MuscleGroup,
  EquipmentType
} from '../types/fitness';
import { EXERCISES_DATABASE, MUSCLE_GROUPS_META } from '../data/exercisesData';
import { calculate1RM } from '../utils/storage';
import {
  Search,
  Dumbbell,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Calculator,
  ChevronRight,
  X,
  Plus
} from 'lucide-react';

interface Props {
  selectedMuscle: MuscleGroup | 'todos';
  onSelectMuscle: (muscle: MuscleGroup | 'todos') => void;
  onAddExerciseToActiveWorkout?: (exercise: Exercise) => void;
  activeWorkoutRunning?: boolean;
}

export const ExercisesLibrary: React.FC<Props> = ({
  selectedMuscle,
  onSelectMuscle,
  onAddExerciseToActiveWorkout,
  activeWorkoutRunning
}) => {
  const [search, setSearch] = useState('');
  const [selectedEquipment, setSelectedEquipment] = useState<EquipmentType | 'todos'>('todos');
  const [selectedTier, setSelectedTier] = useState<string>('todos');
  const [activeModalExercise, setActiveModalExercise] = useState<Exercise | null>(null);

  // 1RM calculator state in modal
  const [calcWeight, setCalcWeight] = useState<number>(80);
  const [calcReps, setCalcReps] = useState<number>(8);

  const filteredExercises = useMemo(() => {
    return EXERCISES_DATABASE.filter((ex) => {
      const matchMuscle =
        selectedMuscle === 'todos' ||
        ex.musclePrimary === selectedMuscle ||
        ex.musclesSecondary.includes(selectedMuscle as MuscleGroup);

      const matchEquipment =
        selectedEquipment === 'todos' || ex.equipment === selectedEquipment;

      const matchTier =
        selectedTier === 'todos' || ex.tier.startsWith(selectedTier);

      const matchSearch =
        search.trim() === '' ||
        ex.name.toLowerCase().includes(search.toLowerCase()) ||
        ex.whyBest.toLowerCase().includes(search.toLowerCase());

      return matchMuscle && matchEquipment && matchTier && matchSearch;
    });
  }, [selectedMuscle, selectedEquipment, selectedTier, search]);

  const estimated1RM = useMemo(() => {
    return calculate1RM(calcWeight, calcReps);
  }, [calcWeight, calcReps]);

  const equipmentLabels: Record<EquipmentType, string> = {
    barra: 'Barra Olímpica',
    mancuernas: 'Mancuernas',
    polea: 'Polea / Cable',
    maquina: 'Máquina Guiada',
    peso_corporal: 'Peso Corporal'
  };

  return (
    <div className="space-y-6">
      {/* Search and Filter Controls */}
      <div className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              placeholder="Buscar ejercicio por nombre o técnica..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            <select
              value={selectedEquipment}
              onChange={(e) =>
                setSelectedEquipment(e.target.value as EquipmentType | 'todos')
              }
              className="bg-neutral-950 border border-neutral-800 rounded-xl text-xs sm:text-sm text-neutral-200 px-3 py-2.5 focus:outline-none focus:border-amber-500"
            >
              <option value="todos">Todo Equipamiento</option>
              <option value="barra">Barra</option>
              <option value="mancuernas">Mancuernas</option>
              <option value="polea">Poleas</option>
              <option value="maquina">Máquinas</option>
              <option value="peso_corporal">Peso Corporal</option>
            </select>

            <select
              value={selectedTier}
              onChange={(e) => setSelectedTier(e.target.value)}
              className="bg-neutral-950 border border-neutral-800 rounded-xl text-xs sm:text-sm text-neutral-200 px-3 py-2.5 focus:outline-none focus:border-amber-500"
            >
              <option value="todos">Todos los Tiers</option>
              <option value="S">Tier S (Imprescindibles)</option>
              <option value="A">Tier A (Excelentes)</option>
            </select>
          </div>
        </div>

        {/* Active Filters Display */}
        <div className="flex items-center justify-between text-xs text-neutral-400 border-t border-neutral-800/60 pt-3">
          <div className="flex items-center gap-2">
            <span>
              Mostrando <strong className="text-amber-400">{filteredExercises.length}</strong> de {EXERCISES_DATABASE.length} ejercicios
            </span>
            {selectedMuscle !== 'todos' && (
              <>
                <span>·</span>
                <span className="capitalize text-neutral-300">
                  Músculo: {MUSCLE_GROUPS_META.find((m) => m.id === selectedMuscle)?.name || selectedMuscle}
                </span>
              </>
            )}
          </div>
          {(selectedMuscle !== 'todos' ||
            selectedEquipment !== 'todos' ||
            selectedTier !== 'todos' ||
            search !== '') && (
            <button
              type="button"
              onClick={() => {
                onSelectMuscle('todos');
                setSelectedEquipment('todos');
                setSelectedTier('todos');
                setSearch('');
              }}
              className="text-amber-400 hover:text-amber-300 underline font-medium"
            >
              Restablecer filtros
            </button>
          )}
        </div>
      </div>

      {/* Exercise Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredExercises.map((exercise) => {
          const isTierS = exercise.tier.startsWith('S');

          return (
            <div
              key={exercise.id}
              className="bg-neutral-900 border border-neutral-800 hover:border-neutral-700 transition-all rounded-2xl p-5 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Subtle top indicator bar */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 ${
                  isTierS ? 'bg-amber-500' : 'bg-blue-500'
                }`}
              />

              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider ${
                      isTierS ? 'text-amber-400' : 'text-blue-400'
                    }`}
                  >
                    {exercise.tier}
                  </span>
                  <span className="text-xs text-neutral-400 font-mono">
                    {exercise.targetRepsRange}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-2">
                  {exercise.name}
                </h3>

                {/* Metadata tags */}
                <div className="flex items-center gap-1.5 text-xs text-neutral-400 mt-2">
                  <span className="capitalize text-neutral-300 font-medium">
                    {exercise.musclePrimary}
                  </span>
                  <span>·</span>
                  <span>{equipmentLabels[exercise.equipment]}</span>
                  <span>·</span>
                  <span>{exercise.difficulty}</span>
                </div>

                {/* Biomechanical Why */}
                <p className="text-xs text-neutral-300 mt-3 line-clamp-3 leading-relaxed bg-neutral-950/60 p-2.5 rounded-lg border border-neutral-800/60">
                  <span className="text-amber-400 font-semibold block mb-0.5">
                    ¿Por qué es top tier?
                  </span>
                  {exercise.whyBest}
                </p>
              </div>

              {/* Actions */}
              <div className="mt-4 pt-3 border-t border-neutral-800/60 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveModalExercise(exercise);
                    setCalcWeight(70);
                    setCalcReps(8);
                  }}
                  className="flex items-center gap-1.5 text-xs font-semibold text-neutral-200 hover:text-amber-400 transition-colors"
                >
                  <span>Técnica & Detalles</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>

                {activeWorkoutRunning && onAddExerciseToActiveWorkout && (
                  <button
                    type="button"
                    onClick={() => onAddExerciseToActiveWorkout(exercise)}
                    className="flex items-center gap-1 px-2.5 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 text-xs font-semibold rounded-lg transition-colors border border-amber-500/30"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Añadir a sesión</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredExercises.length === 0 && (
        <div className="text-center py-12 bg-neutral-900/40 rounded-2xl border border-neutral-800">
          <Dumbbell className="w-10 h-10 text-neutral-600 mx-auto mb-3" />
          <h4 className="text-base font-semibold text-white">
            No se encontraron ejercicios
          </h4>
          <p className="text-xs text-neutral-400 mt-1 max-w-sm mx-auto">
            Prueba a cambiar el filtro de músculo, equipamiento o término de búsqueda.
          </p>
        </div>
      )}

      {/* Detailed Modal */}
      {activeModalExercise && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-7 shadow-2xl relative animate-in fade-in zoom-in-95 duration-150">
            {/* Close button */}
            <button
              type="button"
              onClick={() => setActiveModalExercise(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-neutral-800 hover:bg-neutral-700 flex items-center justify-center text-neutral-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="pr-10">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  {activeModalExercise.tier}
                </span>
                <span className="text-neutral-500">·</span>
                <span className="text-xs text-neutral-400">
                  {equipmentLabels[activeModalExercise.equipment]}
                </span>
                <span className="text-neutral-500">·</span>
                <span className="text-xs text-neutral-400">
                  {activeModalExercise.difficulty}
                </span>
              </div>
              <h2 className="text-2xl font-extrabold text-white mt-1">
                {activeModalExercise.name}
              </h2>
              <div className="flex items-center gap-2 text-xs text-neutral-400 mt-1.5">
                <span>Músculo primario: <strong className="text-amber-400 capitalize">{activeModalExercise.musclePrimary}</strong></span>
                {activeModalExercise.musclesSecondary.length > 0 && (
                  <>
                    <span>·</span>
                    <span>Secundarios: <span className="capitalize">{activeModalExercise.musclesSecondary.join(', ')}</span></span>
                  </>
                )}
              </div>
            </div>

            {/* Why it is the best */}
            <div className="mt-5 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm mb-1">
                <Lightbulb className="w-4 h-4" />
                <span>¿Por qué es superior para la hipertrofia?</span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed">
                {activeModalExercise.whyBest}
              </p>
            </div>

            {/* Step-by-Step execution */}
            <div className="mt-6">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Técnica Paso a Paso</span>
              </h4>
              <ol className="space-y-2.5">
                {activeModalExercise.steps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-neutral-300">
                    <span className="w-5 h-5 rounded-full bg-neutral-800 text-amber-400 font-mono text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Common Mistakes */}
            <div className="mt-6">
              <h4 className="text-sm font-bold text-red-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                <span>Errores Comunes a Evitar</span>
              </h4>
              <ul className="space-y-2">
                {activeModalExercise.commonMistakes.map((mistake, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-300 bg-red-950/20 border border-red-900/30 p-2.5 rounded-lg">
                    <span className="text-red-400 font-bold shrink-0">✕</span>
                    <span>{mistake}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pro Tips */}
            {activeModalExercise.tips.length > 0 && (
              <div className="mt-6">
                <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider mb-3">
                  Consejos de Rendimiento
                </h4>
                <ul className="space-y-1.5">
                  {activeModalExercise.tips.map((tip, idx) => (
                    <li key={idx} className="text-xs sm:text-sm text-neutral-300 flex items-start gap-2">
                      <span className="text-amber-500">★</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Interactive 1RM Calculator for this exercise */}
            <div className="mt-6 p-4 rounded-2xl bg-neutral-950 border border-neutral-800">
              <div className="flex items-center gap-2 text-white font-bold text-sm mb-3">
                <Calculator className="w-4 h-4 text-amber-400" />
                <span>Calculadora de 1RM Estimado (Fórmula Epley)</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 items-end">
                <div>
                  <label className="text-[11px] text-neutral-400 block mb-1">
                    Peso levantado (kg)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="500"
                    value={calcWeight}
                    onChange={(e) => setCalcWeight(Number(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-neutral-900 border border-neutral-700 rounded-lg text-sm text-white font-mono"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-neutral-400 block mb-1">
                    Repeticiones logradas
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={calcReps}
                    onChange={(e) => setCalcReps(Number(e.target.value) || 1)}
                    className="w-full px-3 py-2 bg-neutral-900 border border-neutral-700 rounded-lg text-sm text-white font-mono"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1 bg-amber-500/10 border border-amber-500/30 p-2.5 rounded-xl text-center">
                  <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">
                    1RM Estimado
                  </span>
                  <span className="text-xl font-extrabold text-amber-400 font-mono">
                    {estimated1RM} kg
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="mt-7 pt-4 border-t border-neutral-800 flex items-center justify-end gap-3">
              {activeWorkoutRunning && onAddExerciseToActiveWorkout && (
                <button
                  type="button"
                  onClick={() => {
                    onAddExerciseToActiveWorkout(activeModalExercise);
                    setActiveModalExercise(null);
                  }}
                  className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs rounded-xl transition-colors flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Añadir a la sesión actual</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setActiveModalExercise(null)}
                className="px-4 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold rounded-xl transition-colors"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

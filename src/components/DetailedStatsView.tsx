import React, { useState } from 'react';
import {
  WorkoutLog,
  PersonalRecord,
  BodyMeasurement
} from '../types/fitness';
import { calculate1RM } from '../utils/storage';
import { EXERCISES_DATABASE } from '../data/exercisesData';
import {
  TrendingUp,
  Award,
  Flame,
  Dumbbell,
  Scale,
  Calendar,
  Plus,
  X,
  Activity,
  Zap
} from 'lucide-react';

interface Props {
  logs: WorkoutLog[];
  prs: PersonalRecord[];
  measurements: BodyMeasurement[];
  onAddPR: (pr: PersonalRecord) => void;
  onAddMeasurement: (measurement: BodyMeasurement) => void;
}

export const DetailedStatsView: React.FC<Props> = ({
  logs,
  prs,
  measurements,
  onAddPR,
  onAddMeasurement
}) => {
  const [isPRModalOpen, setIsPRModalOpen] = useState(false);
  const [isMeasureModalOpen, setIsMeasureModalOpen] = useState(false);

  // New PR form
  const [newPRExerciseId, setNewPRExerciseId] = useState(
    EXERCISES_DATABASE[0].id
  );
  const [newPRWeight, setNewPRWeight] = useState<number>(100);
  const [newPRReps, setNewPRReps] = useState<number>(5);
  const [newPRDate, setNewPRDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );

  // New Measurement form
  const [newMDate, setNewMDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [newMWeight, setNewMWeight] = useState<number>(82.0);
  const [newMChest, setNewMChest] = useState<number>(108);
  const [newMWaist, setNewMWaist] = useState<number>(81);
  const [newMArm, setNewMArm] = useState<number>(40);
  const [newMThigh, setNewMThigh] = useState<number>(62);
  const [newMNotes, setNewMNotes] = useState<string>('');

  // Computations
  const totalVolumeAllKg = logs.reduce((acc, log) => acc + log.totalVolumeKg, 0);
  const totalTons = (totalVolumeAllKg / 1000).toFixed(1);
  const totalWorkouts = logs.length;
  const avgDurationMin =
    totalWorkouts > 0
      ? Math.round(
          logs.reduce((acc, log) => acc + log.durationMin, 0) / totalWorkouts
        )
      : 0;

  // Muscle group frequency / sets breakdown
  const muscleSetsMap: Record<string, number> = {};
  logs.forEach((log) => {
    log.exercises.forEach((ex) => {
      const dbEx = EXERCISES_DATABASE.find((e) => e.id === ex.exerciseId);
      const muscle = dbEx?.musclePrimary || 'otros';
      muscleSetsMap[muscle] = (muscleSetsMap[muscle] || 0) + ex.sets.length;
    });
  });

  const totalTrackedSets = Object.values(muscleSetsMap).reduce((a, b) => a + b, 0);

  // Sorted volume chart data (up to last 10 logs)
  const volumeLogsChronological = [...logs]
    .sort((a, b) => a.timestamp - b.timestamp)
    .slice(-10);

  const maxVolumeInLogs = Math.max(
    ...volumeLogsChronological.map((l) => l.totalVolumeKg),
    1000
  );

  const handleSavePR = (e: React.FormEvent) => {
    e.preventDefault();
    const ex = EXERCISES_DATABASE.find((e) => e.id === newPRExerciseId);
    if (!ex) return;

    const est1RM = calculate1RM(newPRWeight, newPRReps);
    onAddPR({
      exerciseId: ex.id,
      exerciseName: ex.name,
      maxWeightKg: newPRWeight,
      reps: newPRReps,
      estimated1RM: est1RM,
      date: newPRDate
    });
    setIsPRModalOpen(false);
  };

  const handleSaveMeasurement = (e: React.FormEvent) => {
    e.preventDefault();
    onAddMeasurement({
      id: `meas-${Date.now()}`,
      date: newMDate,
      timestamp: new Date(newMDate).getTime(),
      weightKg: newMWeight,
      chestCm: newMChest || undefined,
      waistCm: newMWaist || undefined,
      armCm: newMArm || undefined,
      thighCm: newMThigh || undefined,
      notes: newMNotes.trim() || undefined
    });
    setIsMeasureModalOpen(false);
  };

  return (
    <div className="space-y-8">
      {/* Executive KPI Overview Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 sm:p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-neutral-400 mb-2">
            <span className="text-xs font-semibold">Volumen Total Movido</span>
            <Dumbbell className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
            {totalTons} <span className="text-sm font-sans font-normal text-amber-400">Ton</span>
          </div>
          <span className="text-[11px] text-neutral-400 mt-1 block">
            {totalVolumeAllKg.toLocaleString()} kg acumulados
          </span>
        </div>

        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 sm:p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-neutral-400 mb-2">
            <span className="text-xs font-semibold">Entrenamientos Realizados</span>
            <Flame className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
            {totalWorkouts}
          </div>
          <span className="text-[11px] text-emerald-400 mt-1 block">
            Alta consistencia registrada
          </span>
        </div>

        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 sm:p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-neutral-400 mb-2">
            <span className="text-xs font-semibold">Récords Personales (PRs)</span>
            <Award className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-400 font-mono">
            {prs.length}
          </div>
          <span className="text-[11px] text-neutral-400 mt-1 block">
            Marcas máximas registradas
          </span>
        </div>

        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 sm:p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-neutral-400 mb-2">
            <span className="text-xs font-semibold">Tiempo Medio Sesión</span>
            <Activity className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
            {avgDurationMin} <span className="text-sm font-sans font-normal text-neutral-400">min</span>
          </div>
          <span className="text-[11px] text-neutral-400 mt-1 block">
            Rango ideal de hipertrofia
          </span>
        </div>
      </div>

      {/* Chart: Volume Progression per Workout */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-5 sm:p-7 shadow-xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-amber-500" />
              <h3 className="text-lg font-bold text-white">
                Progresión de Volumen por Sesión (kg)
              </h3>
            </div>
            <p className="text-xs text-neutral-400 mt-0.5">
              Sobrecarga progresiva: el motor principal para el estímulo hipertrófico continuo.
            </p>
          </div>
        </div>

        {/* Bar Visualizer */}
        <div className="pt-4">
          <div className="h-56 flex items-end gap-2 sm:gap-4 border-b border-neutral-800 pb-2">
            {volumeLogsChronological.map((log) => {
              const heightPct = Math.max(15, Math.round((log.totalVolumeKg / maxVolumeInLogs) * 100));

              return (
                <div
                  key={log.id}
                  className="flex-1 flex flex-col items-center gap-2 h-full justify-end group relative"
                >
                  {/* Tooltip on Hover */}
                  <div className="absolute -top-12 bg-neutral-950 border border-neutral-700 px-2.5 py-1 rounded-lg text-[11px] text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20 shadow-xl">
                    <span className="text-amber-400 font-bold block">{log.totalVolumeKg.toLocaleString()} kg</span>
                    <span className="text-neutral-400">{log.title.split(':')[0]} · {log.date}</span>
                  </div>

                  {/* Volume Bar */}
                  <div
                    style={{ height: `${heightPct}%` }}
                    className="w-full max-w-[48px] bg-gradient-to-t from-amber-600/40 via-amber-500 to-amber-400 rounded-t-xl transition-all duration-300 group-hover:brightness-125"
                  />

                  {/* Date label */}
                  <span className="text-[10px] text-neutral-500 font-mono truncate max-w-full">
                    {log.date.slice(5)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Grid: Muscle Group Volume Balance & Hall of Fame PRs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Muscle Volume Balance (5 cols) */}
        <div className="lg:col-span-5 bg-neutral-900 border border-neutral-800 rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-500" />
            <h3 className="text-base sm:text-lg font-bold text-white">
              Balance de Volumen Muscular
            </h3>
          </div>
          <p className="text-xs text-neutral-400">
            Distribución de series efectivas por grupo muscular para evitar rezagos o sobrecargas articulares.
          </p>

          <div className="space-y-3 pt-2">
            {Object.entries(muscleSetsMap)
              .sort(([, a], [, b]) => b - a)
              .map(([muscle, setsCount]) => {
                const pct = totalTrackedSets > 0 ? Math.round((setsCount / totalTrackedSets) * 100) : 0;

                return (
                  <div key={muscle} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="capitalize font-semibold text-neutral-200">
                        {muscle}
                      </span>
                      <span className="text-neutral-400 font-mono">
                        {setsCount} series ({pct}%)
                      </span>
                    </div>
                    <div className="w-full h-2 bg-neutral-950 rounded-full overflow-hidden border border-neutral-800">
                      <div
                        style={{ width: `${pct}%` }}
                        className="h-full bg-amber-500 rounded-full transition-all duration-500"
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        {/* PRs Hall of Fame (7 cols) */}
        <div className="lg:col-span-7 bg-neutral-900 border border-neutral-800 rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              <h3 className="text-base sm:text-lg font-bold text-white">
                Récords Personales & 1RM
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsPRModalOpen(true)}
              className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-amber-400 text-xs font-semibold rounded-xl flex items-center gap-1 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Añadir PR</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="text-neutral-400 border-b border-neutral-800 pb-2 text-[11px] uppercase tracking-wider">
                  <th className="pb-2">Ejercicio</th>
                  <th className="pb-2">Marca Máx.</th>
                  <th className="pb-2 text-amber-400 font-bold">1RM Estimado</th>
                  <th className="pb-2 text-right">Fecha</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/60">
                {prs.map((pr, idx) => (
                  <tr key={idx} className="hover:bg-neutral-800/30">
                    <td className="py-2.5 font-semibold text-white">
                      {pr.exerciseName}
                    </td>
                    <td className="py-2.5 font-mono text-neutral-300">
                      {pr.maxWeightKg} kg × {pr.reps}
                    </td>
                    <td className="py-2.5 font-mono font-bold text-amber-400">
                      {pr.estimated1RM} kg
                    </td>
                    <td className="py-2.5 text-right font-mono text-neutral-400 text-xs">
                      {pr.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Body Measurements Tracker */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-5 sm:p-7 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Scale className="w-5 h-5 text-amber-500" />
              <h3 className="text-lg font-bold text-white">
                Medidas Corporales & Antropometría
              </h3>
            </div>
            <p className="text-xs text-neutral-400 mt-0.5">
              Controla los perímetros musculares (pecho, cintura, brazos, muslos) y peso a lo largo del tiempo.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsMeasureModalOpen(true)}
            className="self-start sm:self-auto px-4 py-2 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all shadow-md shadow-amber-500/10"
          >
            <Plus className="w-4 h-4" />
            <span>Registrar Medición</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="text-neutral-400 border-b border-neutral-800 text-[11px] uppercase tracking-wider">
                <th className="pb-2.5">Fecha</th>
                <th className="pb-2.5">Peso</th>
                <th className="pb-2.5">Pecho</th>
                <th className="pb-2.5">Cintura</th>
                <th className="pb-2.5">Brazo</th>
                <th className="pb-2.5">Muslo</th>
                <th className="pb-2.5">Observaciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800/60 font-mono">
              {[...measurements]
                .sort((a, b) => b.timestamp - a.timestamp)
                .map((m) => (
                  <tr key={m.id} className="hover:bg-neutral-800/30">
                    <td className="py-3 text-neutral-300 font-sans font-medium">
                      {m.date}
                    </td>
                    <td className="py-3 text-amber-400 font-bold">
                      {m.weightKg} kg
                    </td>
                    <td className="py-3 text-neutral-300">
                      {m.chestCm ? `${m.chestCm} cm` : '—'}
                    </td>
                    <td className="py-3 text-neutral-300">
                      {m.waistCm ? `${m.waistCm} cm` : '—'}
                    </td>
                    <td className="py-3 text-emerald-400 font-bold">
                      {m.armCm ? `${m.armCm} cm` : '—'}
                    </td>
                    <td className="py-3 text-neutral-300">
                      {m.thighCm ? `${m.thighCm} cm` : '—'}
                    </td>
                    <td className="py-3 font-sans text-xs text-neutral-400 italic max-w-xs truncate">
                      {m.notes || '—'}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Add PR */}
      {isPRModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setIsPRModalOpen(false)}
              className="absolute top-5 right-5 text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-5 h-5 text-amber-500" />
              <h3 className="text-lg font-bold text-white">Registrar Récord Personal</h3>
            </div>
            <form onSubmit={handleSavePR} className="space-y-4 mt-4">
              <div>
                <label className="text-xs text-neutral-300 block mb-1">Ejercicio</label>
                <select
                  value={newPRExerciseId}
                  onChange={(e) => setNewPRExerciseId(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs sm:text-sm text-white"
                >
                  {EXERCISES_DATABASE.map((ex) => (
                    <option key={ex.id} value={ex.id}>
                      {ex.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-neutral-300 block mb-1">Peso (kg)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={newPRWeight}
                    onChange={(e) => setNewPRWeight(Number(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-sm font-mono text-white"
                  />
                </div>
                <div>
                  <label className="text-xs text-neutral-300 block mb-1">Repeticiones</label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={newPRReps}
                    onChange={(e) => setNewPRReps(Number(e.target.value) || 1)}
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-sm font-mono text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-neutral-300 block mb-1">Fecha</label>
                <input
                  type="date"
                  value={newPRDate}
                  onChange={(e) => setNewPRDate(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-sm text-white"
                />
              </div>

              <div className="pt-3 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsPRModalOpen(false)}
                  className="px-4 py-2 bg-neutral-800 text-neutral-300 rounded-xl text-xs font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold rounded-xl text-xs"
                >
                  Guardar PR
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Add Body Measurement */}
      {isMeasureModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setIsMeasureModalOpen(false)}
              className="absolute top-5 right-5 text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 mb-2">
              <Scale className="w-5 h-5 text-amber-500" />
              <h3 className="text-lg font-bold text-white">Nueva Medición Corporal</h3>
            </div>
            <form onSubmit={handleSaveMeasurement} className="space-y-3 mt-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-neutral-300 block mb-1">Fecha</label>
                  <input
                    type="date"
                    value={newMDate}
                    onChange={(e) => setNewMDate(e.target.value)}
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs sm:text-sm text-white"
                  />
                </div>
                <div>
                  <label className="text-xs text-neutral-300 block mb-1">Peso (kg) *</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={newMWeight}
                    onChange={(e) => setNewMWeight(Number(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-sm font-mono text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-neutral-300 block mb-1">Pecho (cm)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={newMChest}
                    onChange={(e) => setNewMChest(Number(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-sm font-mono text-white"
                  />
                </div>
                <div>
                  <label className="text-xs text-neutral-300 block mb-1">Cintura (cm)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={newMWaist}
                    onChange={(e) => setNewMWaist(Number(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-sm font-mono text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-neutral-300 block mb-1">Brazo / Bíceps (cm)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={newMArm}
                    onChange={(e) => setNewMArm(Number(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-sm font-mono text-white"
                  />
                </div>
                <div>
                  <label className="text-xs text-neutral-300 block mb-1">Muslo (cm)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={newMThigh}
                    onChange={(e) => setNewMThigh(Number(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-sm font-mono text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-neutral-300 block mb-1">Observaciones</label>
                <input
                  type="text"
                  placeholder="Ej. Medición en ayunas"
                  value={newMNotes}
                  onChange={(e) => setNewMNotes(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs sm:text-sm text-white"
                />
              </div>

              <div className="pt-3 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsMeasureModalOpen(false)}
                  className="px-4 py-2 bg-neutral-800 text-neutral-300 rounded-xl text-xs font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold rounded-xl text-xs"
                >
                  Guardar Medición
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

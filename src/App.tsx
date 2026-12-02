import React, { useState, useEffect } from 'react';
import {
  Routine,
  Exercise,
  MuscleGroup,
  WorkoutLog,
  ProgressPhoto,
  BodyMeasurement,
  PersonalRecord,
  ActiveWorkout
} from './types/fitness';
import {
  getStoredRoutines,
  saveRoutines,
  getStoredLogs,
  saveWorkoutLog,
  getStoredPhotos,
  saveProgressPhotos,
  getStoredMeasurements,
  saveBodyMeasurements,
  getStoredPRs,
  saveStoredPRs
} from './utils/storage';
import { EXERCISES_DATABASE } from './data/exercisesData';
import { InteractiveBodyMap } from './components/InteractiveBodyMap';
import { ExercisesLibrary } from './components/ExercisesLibrary';
import { RoutinesSection } from './components/RoutinesSection';
import { ProgressPhotosView } from './components/ProgressPhotosView';
import { DetailedStatsView } from './components/DetailedStatsView';
import { ActiveWorkoutModal } from './components/ActiveWorkoutModal';
import {
  Dumbbell,
  BookOpen,
  Camera,
  BarChart3,
  Play,
  Flame,
  ChevronRight
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'rutinas' | 'ejercicios' | 'progreso' | 'estadisticas'>('rutinas');
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleGroup | 'todos'>('todos');

  // Persistent States
  const [routines, setRoutines] = useState<Routine[]>([]);
  const [workoutLogs, setWorkoutLogs] = useState<WorkoutLog[]>([]);
  const [progressPhotos, setProgressPhotos] = useState<ProgressPhoto[]>([]);
  const [measurements, setMeasurements] = useState<BodyMeasurement[]>([]);
  const [prs, setPRs] = useState<PersonalRecord[]>([]);

  // Live Workout State
  const [activeWorkout, setActiveWorkout] = useState<ActiveWorkout | null>(null);

  useEffect(() => {
    setRoutines(getStoredRoutines());
    setWorkoutLogs(getStoredLogs());
    setProgressPhotos(getStoredPhotos());
    setMeasurements(getStoredMeasurements());
    setPRs(getStoredPRs());
  }, []);

  const handleStartRoutineDay = (routine: Routine, dayIndex: number) => {
    const day = routine.days[dayIndex] || routine.days[0];
    const newActiveWorkout: ActiveWorkout = {
      routineId: routine.id,
      routineTitle: `${routine.title} · ${day.dayName}`,
      startTime: Date.now(),
      exercises: day.exercises.map((item) => {
        const exDb = EXERCISES_DATABASE.find((e) => e.id === item.exerciseId);
        const targetReps = parseInt(item.reps.split('-')[0]) || 10;

        return {
          exerciseId: item.exerciseId,
          exerciseName: exDb?.name || item.exerciseId,
          muscle: exDb?.musclePrimary || 'pecho',
          sets: Array.from({ length: item.sets }, (_, i) => ({
            setNumber: i + 1,
            weightKg: 40,
            reps: targetReps,
            completed: false
          }))
        };
      })
    };

    setActiveWorkout(newActiveWorkout);
  };

  const handleStartFreeWorkout = () => {
    const freeWorkout: ActiveWorkout = {
      routineTitle: 'Sesión Libre de Gimnasio',
      startTime: Date.now(),
      exercises: [
        {
          exerciseId: 'press-inclinado-mancuernas',
          exerciseName: 'Press Inclinado con Mancuernas (30°)',
          muscle: 'pecho',
          sets: [
            { setNumber: 1, weightKg: 30, reps: 10, completed: false },
            { setNumber: 2, weightKg: 34, reps: 8, completed: false },
            { setNumber: 3, weightKg: 34, reps: 8, completed: false }
          ]
        },
        {
          exerciseId: 'remo-apoyo-pecho-mancuerna',
          exerciseName: 'Remo con Mancuernas con Apoyo en Banco',
          muscle: 'espalda',
          sets: [
            { setNumber: 1, weightKg: 30, reps: 10, completed: false },
            { setNumber: 2, weightKg: 32, reps: 10, completed: false },
            { setNumber: 3, weightKg: 34, reps: 8, completed: false }
          ]
        }
      ]
    };
    setActiveWorkout(freeWorkout);
  };

  const handleFinishWorkout = (log: WorkoutLog, newPRs: PersonalRecord[]) => {
    const updatedLogs = saveWorkoutLog(log);
    setWorkoutLogs(updatedLogs);

    if (newPRs.length > 0) {
      const mergedPRs = [...prs];
      newPRs.forEach((np) => {
        const idx = mergedPRs.findIndex((p) => p.exerciseId === np.exerciseId);
        if (idx >= 0) {
          mergedPRs[idx] = np;
        } else {
          mergedPRs.push(np);
        }
      });
      saveStoredPRs(mergedPRs);
      setPRs(mergedPRs);
    }

    setActiveWorkout(null);
  };

  const handleAddExerciseToActiveWorkout = (exercise: Exercise) => {
    if (!activeWorkout) return;
    const newEx = {
      exerciseId: exercise.id,
      exerciseName: exercise.name,
      muscle: exercise.musclePrimary,
      sets: [
        { setNumber: 1, weightKg: 40, reps: 10, completed: false },
        { setNumber: 2, weightKg: 40, reps: 10, completed: false },
        { setNumber: 3, weightKg: 40, reps: 10, completed: false }
      ]
    };
    setActiveWorkout({
      ...activeWorkout,
      exercises: [...activeWorkout.exercises, newEx]
    });
  };

  const handleSaveCustomRoutine = (newRoutine: Routine) => {
    const updated = [newRoutine, ...routines];
    saveRoutines(updated);
    setRoutines(updated);
  };

  const handleDeleteCustomRoutine = (routineId: string) => {
    const updated = routines.filter((r) => r.id !== routineId);
    saveRoutines(updated);
    setRoutines(updated);
  };

  const handleAddPhoto = (photo: ProgressPhoto) => {
    const updated = [photo, ...progressPhotos];
    saveProgressPhotos(updated);
    setProgressPhotos(updated);
  };

  const handleDeletePhoto = (id: string) => {
    const updated = progressPhotos.filter((p) => p.id !== id);
    saveProgressPhotos(updated);
    setProgressPhotos(updated);
  };

  const handleAddPR = (pr: PersonalRecord) => {
    const existingIdx = prs.findIndex((p) => p.exerciseId === pr.exerciseId);
    let updated: PersonalRecord[];
    if (existingIdx >= 0) {
      updated = [...prs];
      updated[existingIdx] = pr;
    } else {
      updated = [pr, ...prs];
    }
    saveStoredPRs(updated);
    setPRs(updated);
  };

  const handleAddMeasurement = (m: BodyMeasurement) => {
    const updated = [m, ...measurements];
    saveBodyMeasurements(updated);
    setMeasurements(updated);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col selection:bg-amber-500 selection:text-neutral-950 pb-20 md:pb-10">
      {/* Top Bar - Adhering to Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-neutral-950/90 backdrop-blur-md border-b border-neutral-800/80 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => setActiveTab('rutinas')}
          className="text-lg font-black tracking-tight text-white hover:text-amber-400 transition-colors flex items-center gap-2"
        >
          <span className="w-7 h-7 rounded-lg bg-amber-500 text-neutral-950 flex items-center justify-center font-black text-sm">
            K
          </span>
          <span className="font-display">Kinetix Gym</span>
        </button>

        {/* Zone 2: 4 clean text navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-semibold uppercase tracking-wider text-neutral-400">
          <button
            type="button"
            onClick={() => setActiveTab('rutinas')}
            className={`transition-colors hover:text-white ${
              activeTab === 'rutinas' ? 'text-amber-400 font-bold border-b-2 border-amber-400 pb-0.5' : ''
            }`}
          >
            Rutinas
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('ejercicios')}
            className={`transition-colors hover:text-white ${
              activeTab === 'ejercicios' ? 'text-amber-400 font-bold border-b-2 border-amber-400 pb-0.5' : ''
            }`}
          >
            Mejores Ejercicios
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('progreso')}
            className={`transition-colors hover:text-white ${
              activeTab === 'progreso' ? 'text-amber-400 font-bold border-b-2 border-amber-400 pb-0.5' : ''
            }`}
          >
            Progreso & Fotos
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('estadisticas')}
            className={`transition-colors hover:text-white ${
              activeTab === 'estadisticas' ? 'text-amber-400 font-bold border-b-2 border-amber-400 pb-0.5' : ''
            }`}
          >
            Estadísticas
          </button>
        </nav>

        {/* Zone 3: 1-2 primary actions */}
        <div className="flex items-center gap-3">
          {activeWorkout ? (
            <button
              type="button"
              onClick={() => setActiveWorkout({ ...activeWorkout })}
              className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 text-xs font-bold rounded-xl transition-all shadow-md shadow-emerald-500/20 flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-neutral-950 animate-ping" />
              <span>Sesión en Curso</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleStartFreeWorkout}
              className="px-3.5 py-2 bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold rounded-xl transition-all shadow-md shadow-amber-500/20 flex items-center gap-1.5"
            >
              <Play className="w-3.5 h-3.5 fill-neutral-950" />
              <span>Entrenar Ahora</span>
            </button>
          )}
        </div>
      </header>

      {/* Hero Banner (Only when on rutinas to avoid visual clutter) */}
      {activeTab === 'rutinas' && (
        <section className="relative overflow-hidden border-b border-neutral-800 bg-neutral-900">
          <div className="absolute inset-0 z-0">
            <img
              src="/src/assets/images/gym_hero_dark_1791196366218.jpg"
              alt="Gym Weightroom"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/70 to-neutral-950/30" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-16">
            <div className="max-w-2xl space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest">
                <Flame className="w-4 h-4" />
                <span>Sobrecarga Progresiva & Biomecánica</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight text-balance">
                Entrena con Rigor Científico. Documenta tu Transformación.
              </h1>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                Descubre las rutinas de hipertrofia más efectivas, la selección de los mejores ejercicios por cada grupo muscular y un registro exhaustivo de tu volumen, cargas y fotos comparativas.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleStartFreeWorkout}
                  className="px-5 py-3 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs sm:text-sm rounded-xl transition-all shadow-lg shadow-amber-500/20 flex items-center gap-2"
                >
                  <Play className="w-4 h-4 fill-neutral-950" />
                  <span>Empezar Entrenamiento Rápido</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('ejercicios')}
                  className="px-5 py-3 bg-neutral-900/80 hover:bg-neutral-800 text-neutral-200 border border-neutral-700 font-semibold text-xs sm:text-sm rounded-xl transition-colors flex items-center gap-2"
                >
                  <span>Explorar Anatomía & Ejercicios</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-8">
        {/* TAB 1: RUTINAS */}
        {activeTab === 'rutinas' && (
          <RoutinesSection
            routines={routines}
            onStartRoutineDay={handleStartRoutineDay}
            onSaveCustomRoutine={handleSaveCustomRoutine}
            onDeleteCustomRoutine={handleDeleteCustomRoutine}
          />
        )}

        {/* TAB 2: MEJORES EJERCICIOS POR MÚSCULO */}
        {activeTab === 'ejercicios' && (
          <div className="space-y-8">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                Los Mejores Ejercicios por Grupo Muscular
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400 mt-1 max-w-2xl">
                Selección basada en la longitud óptima del sarcómero, curvas de resistencia constantes y activación electromiográfica (EMG) probada.
              </p>
            </div>

            {/* Interactive Body Muscle Map */}
            <InteractiveBodyMap
              selectedMuscle={selectedMuscle}
              onSelectMuscle={(m) => setSelectedMuscle(m)}
            />

            {/* Exercise Encyclopedia List */}
            <ExercisesLibrary
              selectedMuscle={selectedMuscle}
              onSelectMuscle={(m) => setSelectedMuscle(m)}
              onAddExerciseToActiveWorkout={handleAddExerciseToActiveWorkout}
              activeWorkoutRunning={Boolean(activeWorkout)}
            />
          </div>
        )}

        {/* TAB 3: SEGUIMIENTO DE PROGRESO & FOTOS */}
        {activeTab === 'progreso' && (
          <ProgressPhotosView
            photos={progressPhotos}
            onAddPhoto={handleAddPhoto}
            onDeletePhoto={handleDeletePhoto}
          />
        )}

        {/* TAB 4: ESTADÍSTICAS DETALLADAS */}
        {activeTab === 'estadisticas' && (
          <DetailedStatsView
            logs={workoutLogs}
            prs={prs}
            measurements={measurements}
            onAddPR={handleAddPR}
            onAddMeasurement={handleAddMeasurement}
          />
        )}
      </main>

      {/* Active Workout Live Session Modal / Drawer */}
      {activeWorkout && (
        <ActiveWorkoutModal
          activeWorkout={activeWorkout}
          onUpdateWorkout={setActiveWorkout}
          onFinishWorkout={handleFinishWorkout}
          onCancelWorkout={() => setActiveWorkout(null)}
          storedPRs={prs}
        />
      )}

      {/* Mobile Fixed Bottom Navigation Bar (Mobile pattern 1 from mobile touch reference) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-neutral-950/95 backdrop-blur-md border-t border-neutral-800 grid grid-cols-4 items-center h-16 pb-safe">
        <button
          type="button"
          onClick={() => setActiveTab('rutinas')}
          className={`flex flex-col items-center justify-center h-full min-h-[44px] transition-colors ${
            activeTab === 'rutinas' ? 'text-amber-400 font-bold' : 'text-neutral-400'
          }`}
        >
          <Dumbbell className="w-5 h-5" />
          <span className="text-[10px] tracking-tight mt-1">Rutinas</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('ejercicios')}
          className={`flex flex-col items-center justify-center h-full min-h-[44px] transition-colors ${
            activeTab === 'ejercicios' ? 'text-amber-400 font-bold' : 'text-neutral-400'
          }`}
        >
          <BookOpen className="w-5 h-5" />
          <span className="text-[10px] tracking-tight mt-1">Ejercicios</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('progreso')}
          className={`flex flex-col items-center justify-center h-full min-h-[44px] transition-colors ${
            activeTab === 'progreso' ? 'text-amber-400 font-bold' : 'text-neutral-400'
          }`}
        >
          <Camera className="w-5 h-5" />
          <span className="text-[10px] tracking-tight mt-1">Fotos</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('estadisticas')}
          className={`flex flex-col items-center justify-center h-full min-h-[44px] transition-colors ${
            activeTab === 'estadisticas' ? 'text-amber-400 font-bold' : 'text-neutral-400'
          }`}
        >
          <BarChart3 className="w-5 h-5" />
          <span className="text-[10px] tracking-tight mt-1">Estadísticas</span>
        </button>
      </nav>
    </div>
  );
}

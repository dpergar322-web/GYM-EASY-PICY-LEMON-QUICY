import React, { useState } from 'react';
import { MuscleGroup } from '../types/fitness';
import { MUSCLE_GROUPS_META } from '../data/exercisesData';

interface Props {
  selectedMuscle: MuscleGroup | 'todos';
  onSelectMuscle: (muscle: MuscleGroup | 'todos') => void;
}

export const InteractiveBodyMap: React.FC<Props> = ({
  selectedMuscle,
  onSelectMuscle
}) => {
  const [view, setView] = useState<'front' | 'back'>('front');

  const isSelected = (m: MuscleGroup) => selectedMuscle === m;

  return (
    <div className="bg-neutral-900/90 border border-neutral-800 rounded-2xl p-4 sm:p-6 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
            <h3 className="text-lg font-bold text-white tracking-tight">
              Mapa Anatómico Interactivo
            </h3>
          </div>
          <p className="text-xs text-neutral-400 mt-0.5">
            Toca cualquier grupo muscular en el diagrama para ver sus ejercicios biomecánicamente óptimos.
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex items-center bg-neutral-950 p-1 rounded-xl border border-neutral-800 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setView('front')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              view === 'front'
                ? 'bg-amber-500 text-neutral-950 shadow-md'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Vista Frontal
          </button>
          <button
            type="button"
            onClick={() => setView('back')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              view === 'back'
                ? 'bg-amber-500 text-neutral-950 shadow-md'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Vista Dorsal
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Anatomical SVG Diagram */}
        <div className="md:col-span-6 flex justify-center py-2 relative">
          <div className="w-full max-w-[280px] aspect-[1/1.5] relative select-none flex items-center justify-center">
            {view === 'front' ? (
              <svg
                viewBox="0 0 300 460"
                className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
              >
                {/* Silhouette Backdrop */}
                <path
                  d="M150 15 C165 15, 175 25, 175 48 C175 62, 168 72, 150 72 C132 72, 125 62, 125 48 C125 25, 135 15, 150 15 Z"
                  fill="#1c1917"
                  stroke="#292524"
                  strokeWidth="2"
                />
                {/* Head */}
                <circle cx="150" cy="42" r="24" fill="#262626" stroke="#404040" strokeWidth="1.5" />

                {/* Trapecios / Neck */}
                <path
                  d="M132 58 L168 58 L185 80 L115 80 Z"
                  onClick={() => onSelectMuscle('trapecios')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('trapecios')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />

                {/* Hombros (Deltoides anteriores/laterales) */}
                {/* Left Shoulder (viewer's left) */}
                <path
                  d="M115 80 C100 85, 88 100, 85 118 C92 124, 102 120, 110 110 C114 98, 115 90, 115 80 Z"
                  onClick={() => onSelectMuscle('hombros')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('hombros')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />
                {/* Right Shoulder */}
                <path
                  d="M185 80 C200 85, 212 100, 215 118 C208 124, 198 120, 190 110 C186 98, 185 90, 185 80 Z"
                  onClick={() => onSelectMuscle('hombros')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('hombros')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />

                {/* Pecho (Pectorales) */}
                <path
                  d="M117 84 C132 82, 147 88, 148 122 C132 126, 116 122, 112 105 Z"
                  onClick={() => onSelectMuscle('pecho')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('pecho')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />
                <path
                  d="M183 84 C168 82, 153 88, 152 122 C168 126, 184 122, 188 105 Z"
                  onClick={() => onSelectMuscle('pecho')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('pecho')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />

                {/* Bíceps */}
                <path
                  d="M87 122 C84 135, 85 152, 92 165 C97 165, 103 155, 104 140 C104 128, 97 121, 87 122 Z"
                  onClick={() => onSelectMuscle('biceps')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('biceps')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />
                <path
                  d="M213 122 C216 135, 215 152, 208 165 C203 165, 197 155, 196 140 C196 128, 203 121, 213 122 Z"
                  onClick={() => onSelectMuscle('biceps')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('biceps')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />

                {/* Antebrazos */}
                <path
                  d="M82 170 C75 190, 70 215, 66 235 C74 235, 82 220, 88 198 C91 184, 88 174, 82 170 Z"
                  onClick={() => onSelectMuscle('antebrazos')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('antebrazos')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />
                <path
                  d="M218 170 C225 190, 230 215, 234 235 C226 235, 218 220, 212 198 C209 184, 212 174, 218 170 Z"
                  onClick={() => onSelectMuscle('antebrazos')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('antebrazos')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />

                {/* Abdomen / Core */}
                <path
                  d="M125 128 L175 128 L170 195 L130 195 Z"
                  onClick={() => onSelectMuscle('core')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('core')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />
                {/* 6-pack segments visual lines */}
                <line x1="150" y1="130" x2="150" y2="192" stroke="#171717" strokeWidth="1.5" pointerEvents="none" />
                <line x1="132" y1="150" x2="168" y2="150" stroke="#171717" strokeWidth="1" pointerEvents="none" />
                <line x1="133" y1="172" x2="167" y2="172" stroke="#171717" strokeWidth="1" pointerEvents="none" />

                {/* Cuádriceps (Piernas delanteras) */}
                <path
                  d="M118 205 C116 230, 114 275, 126 315 C136 315, 145 285, 147 235 C147 215, 140 205, 118 205 Z"
                  onClick={() => onSelectMuscle('cuadriceps')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('cuadriceps')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />
                <path
                  d="M182 205 C184 230, 186 275, 174 315 C164 315, 155 285, 153 235 C153 215, 160 205, 182 205 Z"
                  onClick={() => onSelectMuscle('cuadriceps')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('cuadriceps')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />

                {/* Rodillas */}
                <circle cx="129" cy="326" r="7" fill="#262626" stroke="#404040" />
                <circle cx="171" cy="326" r="7" fill="#262626" stroke="#404040" />

                {/* Gemelos / Tibia */}
                <path
                  d="M122 336 C116 355, 118 395, 124 430 L136 430 C138 395, 137 355, 134 336 Z"
                  onClick={() => onSelectMuscle('gemelos')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('gemelos')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />
                <path
                  d="M178 336 C184 355, 182 395, 176 430 L164 430 C162 395, 163 355, 166 336 Z"
                  onClick={() => onSelectMuscle('gemelos')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('gemelos')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />
              </svg>
            ) : (
              <svg
                viewBox="0 0 300 460"
                className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
              >
                {/* Back Silhouette */}
                {/* Head Back */}
                <circle cx="150" cy="42" r="24" fill="#262626" stroke="#404040" strokeWidth="1.5" />

                {/* Trapecios y Cuello Posterior */}
                <path
                  d="M130 58 L170 58 L185 85 L150 120 L115 85 Z"
                  onClick={() => onSelectMuscle('trapecios')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('trapecios')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />

                {/* Deltoides Posterior */}
                <path
                  d="M115 85 C98 90, 86 104, 84 122 C92 126, 104 120, 110 110 Z"
                  onClick={() => onSelectMuscle('hombros')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('hombros')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />
                <path
                  d="M185 85 C202 90, 214 104, 216 122 C208 126, 196 120, 190 110 Z"
                  onClick={() => onSelectMuscle('hombros')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('hombros')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />

                {/* Tríceps Posterior */}
                <path
                  d="M84 125 C82 140, 84 158, 90 170 C96 168, 102 155, 104 138 C96 130, 89 125, 84 125 Z"
                  onClick={() => onSelectMuscle('triceps')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('triceps')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />
                <path
                  d="M216 125 C218 140, 216 158, 210 170 C204 168, 198 155, 196 138 C204 130, 211 125, 216 125 Z"
                  onClick={() => onSelectMuscle('triceps')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('triceps')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />

                {/* Espalda Dorsal Ancho & Media */}
                <path
                  d="M115 110 C108 135, 110 160, 126 190 L174 190 C190 160, 192 135, 185 110 L150 135 Z"
                  onClick={() => onSelectMuscle('espalda')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('espalda')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />

                {/* Glúteos */}
                <path
                  d="M126 195 C114 205, 112 235, 124 255 C138 255, 148 245, 149 215 L149 195 Z"
                  onClick={() => onSelectMuscle('gluteos')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('gluteos')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />
                <path
                  d="M174 195 C186 205, 188 235, 176 255 C162 255, 152 245, 151 215 L151 195 Z"
                  onClick={() => onSelectMuscle('gluteos')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('gluteos')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />

                {/* Isquiosurales / Femorales */}
                <path
                  d="M123 258 C118 280, 118 305, 125 322 C135 322, 144 300, 147 265 L123 258 Z"
                  onClick={() => onSelectMuscle('femorales')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('femorales')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />
                <path
                  d="M177 258 C182 280, 182 305, 175 322 C165 322, 156 300, 153 265 L177 258 Z"
                  onClick={() => onSelectMuscle('femorales')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('femorales')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />

                {/* Gemelos Posteriores (Gastrocnemio) */}
                <path
                  d="M123 336 C115 355, 116 385, 124 430 L136 430 C140 385, 139 355, 134 336 Z"
                  onClick={() => onSelectMuscle('gemelos')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('gemelos')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />
                <path
                  d="M177 336 C185 355, 184 385, 176 430 L164 430 C160 385, 161 355, 166 336 Z"
                  onClick={() => onSelectMuscle('gemelos')}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected('gemelos')
                      ? 'fill-amber-500 stroke-amber-300'
                      : 'fill-neutral-800 hover:fill-amber-500/40 stroke-neutral-700'
                  }`}
                  strokeWidth="1.5"
                />
              </svg>
            )}
          </div>
        </div>

        {/* Muscle Selector Info & Quick Chips */}
        <div className="md:col-span-6 space-y-4">
          <div className="bg-neutral-950/70 p-4 rounded-xl border border-neutral-800/80">
            <span className="text-xs text-neutral-400">Selección Actual</span>
            <div className="flex items-center justify-between mt-1">
              <h4 className="text-xl font-bold text-white capitalize">
                {selectedMuscle === 'todos'
                  ? 'Todos los Músculos'
                  : MUSCLE_GROUPS_META.find((m) => m.id === selectedMuscle)?.name ||
                    selectedMuscle}
              </h4>
              {selectedMuscle !== 'todos' && (
                <button
                  type="button"
                  onClick={() => onSelectMuscle('todos')}
                  className="text-xs text-amber-400 hover:text-amber-300 underline font-medium"
                >
                  Ver todos
                </button>
              )}
            </div>
            <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
              {selectedMuscle === 'todos'
                ? 'Explorando la enciclopedia completa con los ejercicios científicamente avalados de mayor activación.'
                : MUSCLE_GROUPS_META.find((m) => m.id === selectedMuscle)?.description}
            </p>
          </div>

          <div>
            <div className="text-xs text-neutral-400 mb-2 font-medium">
              Acceso Rápido por Músculo:
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => onSelectMuscle('todos')}
                className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-colors ${
                  selectedMuscle === 'todos'
                    ? 'bg-amber-500 text-neutral-950 font-bold'
                    : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                }`}
              >
                Todos
              </button>
              {MUSCLE_GROUPS_META.map((m) => {
                const active = selectedMuscle === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      onSelectMuscle(m.id);
                      if (['espalda', 'triceps', 'femorales', 'gluteos'].includes(m.id)) {
                        setView('back');
                      } else if (['pecho', 'biceps', 'cuadriceps', 'core'].includes(m.id)) {
                        setView('front');
                      }
                    }}
                    className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-colors ${
                      active
                        ? 'bg-amber-500 text-neutral-950 font-bold'
                        : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                    }`}
                  >
                    {m.name.split(' / ')[0]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

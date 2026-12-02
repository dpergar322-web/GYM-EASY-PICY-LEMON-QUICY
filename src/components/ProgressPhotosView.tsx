import React, { useState } from 'react';
import { ProgressPhoto } from '../types/fitness';
import {
  Camera,
  Plus,
  Trash2,
  Calendar,
  Scale,
  Percent,
  Sliders,
  X,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface Props {
  photos: ProgressPhoto[];
  onAddPhoto: (photo: ProgressPhoto) => void;
  onDeletePhoto: (id: string) => void;
}

export const ProgressPhotosView: React.FC<Props> = ({
  photos,
  onAddPhoto,
  onDeletePhoto
}) => {
  const [filterPose, setFilterPose] = useState<string>('todos');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Before & After comparison selection
  // Sort photos chronologically
  const sortedPhotos = [...photos].sort((a, b) => a.timestamp - b.timestamp);
  const [beforePhotoId, setBeforePhotoId] = useState<string>(
    sortedPhotos[0]?.id || ''
  );
  const [afterPhotoId, setAfterPhotoId] = useState<string>(
    sortedPhotos[sortedPhotos.length - 1]?.id || ''
  );

  // Interactive slider position (0 to 100)
  const [sliderPos, setSliderPos] = useState<number>(50);

  // New photo modal form state
  const [newImageBase64, setNewImageBase64] = useState<string>('');
  const [newDate, setNewDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [newPose, setNewPose] = useState<'frente' | 'perfil' | 'espalda'>('frente');
  const [newWeight, setNewWeight] = useState<number>(82.0);
  const [newBodyFat, setNewBodyFat] = useState<string>('12.0');
  const [newNotes, setNewNotes] = useState<string>('');

  const beforePhoto = photos.find((p) => p.id === beforePhotoId) || sortedPhotos[0];
  const afterPhoto =
    photos.find((p) => p.id === afterPhotoId) || sortedPhotos[sortedPhotos.length - 1];

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setNewImageBase64(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSavePhotoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImageBase64) return;

    const photoObj: ProgressPhoto = {
      id: `photo-${Date.now()}`,
      date: newDate,
      timestamp: new Date(newDate).getTime(),
      pose: newPose,
      weightKg: Number(newWeight) || 0,
      bodyFatPercent: newBodyFat ? Number(newBodyFat) : undefined,
      notes: newNotes.trim() || undefined,
      imageUrl: newImageBase64
    };

    onAddPhoto(photoObj);
    setIsAddModalOpen(false);
    // Reset
    setNewImageBase64('');
    setNewNotes('');
  };

  const filteredPhotos = photos.filter((p) => {
    if (filterPose === 'todos') return true;
    return p.pose === filterPose;
  });

  // Calculate transformation deltas
  const weightDelta =
    beforePhoto && afterPhoto ? afterPhoto.weightKg - beforePhoto.weightKg : 0;
  const daysDiff =
    beforePhoto && afterPhoto
      ? Math.round(
          Math.abs(afterPhoto.timestamp - beforePhoto.timestamp) /
            (1000 * 60 * 60 * 24)
        )
      : 0;

  return (
    <div className="space-y-8">
      {/* Header and Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-neutral-900/90 border border-neutral-800 p-5 sm:p-6 rounded-2xl">
        <div>
          <div className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-amber-500" />
            <h2 className="text-xl sm:text-2xl font-black text-white">
              Seguimiento Visual & Comparativa de Fotos
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1 max-w-xl">
            La báscula no cuenta toda la historia. Compara tu evolución física con nuestro visor interactivo antes/después y documenta tu metamorfosis.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAddModalOpen(true)}
          className="self-start sm:self-auto px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs sm:text-sm rounded-xl transition-all shadow-lg shadow-amber-500/10 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Añadir Foto de Progreso</span>
        </button>
      </div>

      {/* Interactive Before & After Comparison Slider */}
      {beforePhoto && afterPhoto && (
        <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-5 sm:p-7 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sliders className="w-5 h-5 text-amber-500" />
              <h3 className="text-lg font-bold text-white">
                Comparador Dinámico Antes / Después
              </h3>
            </div>

            {/* Selectors for comparison */}
            <div className="flex items-center gap-2 text-xs">
              <div className="flex items-center gap-1.5 bg-neutral-950 px-2.5 py-1.5 rounded-lg border border-neutral-800">
                <span className="text-neutral-400">Antes:</span>
                <select
                  value={beforePhotoId}
                  onChange={(e) => setBeforePhotoId(e.target.value)}
                  className="bg-transparent text-amber-400 font-semibold focus:outline-none"
                >
                  {photos.map((p) => (
                    <option key={p.id} value={p.id} className="bg-neutral-900 text-white">
                      {p.date} ({p.weightKg} kg)
                    </option>
                  ))}
                </select>
              </div>

              <span className="text-neutral-500">vs</span>

              <div className="flex items-center gap-1.5 bg-neutral-950 px-2.5 py-1.5 rounded-lg border border-neutral-800">
                <span className="text-neutral-400">Después:</span>
                <select
                  value={afterPhotoId}
                  onChange={(e) => setAfterPhotoId(e.target.value)}
                  className="bg-transparent text-amber-400 font-semibold focus:outline-none"
                >
                  {photos.map((p) => (
                    <option key={p.id} value={p.id} className="bg-neutral-900 text-white">
                      {p.date} ({p.weightKg} kg)
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Transformation Stats Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-neutral-950/70 p-4 rounded-2xl border border-neutral-800/80">
            <div>
              <span className="text-[11px] text-neutral-400 block">Tiempo Transcurrido</span>
              <span className="text-base sm:text-lg font-extrabold text-white font-mono">
                {daysDiff} días
              </span>
            </div>
            <div>
              <span className="text-[11px] text-neutral-400 block">Evolución de Peso</span>
              <span
                className={`text-base sm:text-lg font-extrabold font-mono ${
                  weightDelta >= 0 ? 'text-amber-400' : 'text-emerald-400'
                }`}
              >
                {weightDelta > 0 ? `+${weightDelta.toFixed(1)}` : weightDelta.toFixed(1)} kg
              </span>
            </div>
            <div>
              <span className="text-[11px] text-neutral-400 block">Foto Inicial</span>
              <span className="text-xs sm:text-sm font-semibold text-neutral-200">
                {beforePhoto.date} · {beforePhoto.weightKg} kg
              </span>
            </div>
            <div>
              <span className="text-[11px] text-neutral-400 block">Foto Comparada</span>
              <span className="text-xs sm:text-sm font-semibold text-neutral-200">
                {afterPhoto.date} · {afterPhoto.weightKg} kg
              </span>
            </div>
          </div>

          {/* Interactive Split-View Comparison Canvas */}
          <div className="relative w-full max-w-xl mx-auto aspect-[3/4] rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl select-none group">
            {/* After Image (Background layer) */}
            <img
              src={afterPhoto.imageUrl}
              alt="Después"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-neutral-950/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-amber-400 border border-neutral-800">
              DESPUÉS ({afterPhoto.date})
            </div>

            {/* Before Image (Clipped layer) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPos}%` }}
            >
              <img
                src={beforePhoto.imageUrl}
                alt="Antes"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover max-w-none"
                style={{ width: '100%', height: '100%' }}
              />
              <div className="absolute top-4 left-4 bg-neutral-950/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-neutral-300 border border-neutral-800">
                ANTES ({beforePhoto.date})
              </div>
            </div>

            {/* Vertical Divider Line with handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.8)] pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-amber-500 border-2 border-neutral-950 flex items-center justify-center text-neutral-950 shadow-xl">
                <Sliders className="w-3.5 h-3.5 rotate-90" />
              </div>
            </div>

            {/* Native range slider overlay for drag accessibility */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Deslizador comparativo de fotos"
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
            />
          </div>

          <div className="text-center text-xs text-neutral-400">
            Arrastra el deslizador horizontalmente para comparar la masa muscular y definición
          </div>
        </div>
      )}

      {/* Gallery Section */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-white">
            Galería Cronológica ({photos.length} fotos)
          </h3>

          <div className="flex items-center gap-1.5 bg-neutral-900 p-1 rounded-xl border border-neutral-800 self-start sm:self-auto">
            {['todos', 'frente', 'perfil', 'espalda'].map((pose) => (
              <button
                key={pose}
                type="button"
                onClick={() => setFilterPose(pose)}
                className={`px-3 py-1 text-xs font-semibold rounded-lg capitalize transition-colors ${
                  filterPose === pose
                    ? 'bg-amber-500 text-neutral-950 font-bold'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {pose}
              </button>
            ))}
          </div>
        </div>

        {/* Photos Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-md flex flex-col justify-between group"
            >
              <div className="relative aspect-[3/4] bg-neutral-950 overflow-hidden">
                <img
                  src={photo.imageUrl}
                  alt={`Progreso ${photo.date}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-neutral-950/80 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-bold text-amber-400 capitalize border border-neutral-800">
                  {photo.pose}
                </div>

                <button
                  type="button"
                  onClick={() => onDeletePhoto(photo.id)}
                  className="absolute top-3 right-3 p-1.5 bg-neutral-950/80 hover:bg-red-950/80 text-neutral-400 hover:text-red-400 rounded-lg transition-colors border border-neutral-800"
                  title="Eliminar foto"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="p-4 space-y-2">
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                    {photo.date}
                  </span>
                  <span className="flex items-center gap-1 font-mono font-bold text-white">
                    <Scale className="w-3.5 h-3.5 text-amber-500" />
                    {photo.weightKg} kg
                  </span>
                  {photo.bodyFatPercent && (
                    <span className="flex items-center gap-1 font-mono text-emerald-400">
                      <Percent className="w-3.5 h-3.5" />
                      {photo.bodyFatPercent}%
                    </span>
                  )}
                </div>

                {photo.notes && (
                  <p className="text-xs text-neutral-300 leading-relaxed bg-neutral-950/50 p-2.5 rounded-lg border border-neutral-800/60 italic">
                    "{photo.notes}"
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal: Add New Progress Photo */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl max-w-lg w-full max-h-[92vh] overflow-y-auto p-5 sm:p-7 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-neutral-800 hover:bg-neutral-700 flex items-center justify-center text-neutral-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <Camera className="w-5 h-5 text-amber-500" />
              <h3 className="text-xl font-black text-white">
                Registrar Foto de Progreso
              </h3>
            </div>
            <p className="text-xs text-neutral-400 mb-5">
              Sube una foto de tu estado físico actual para registrar tu peso, porcentaje graso y compararla con tus inicios.
            </p>

            <form onSubmit={handleSavePhotoSubmit} className="space-y-4">
              {/* Photo Upload Area */}
              <div>
                <label className="text-xs font-semibold text-neutral-300 block mb-1">
                  Fotografía *
                </label>
                {newImageBase64 ? (
                  <div className="relative aspect-[3/4] max-h-64 rounded-xl overflow-hidden border border-neutral-700 mx-auto">
                    <img
                      src={newImageBase64}
                      alt="Previsualización"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setNewImageBase64('')}
                      className="absolute top-2 right-2 bg-neutral-950/80 text-white p-1.5 rounded-lg hover:bg-red-900"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label className="border-2 border-dashed border-neutral-700 hover:border-amber-500 rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer transition-colors bg-neutral-950/50">
                    <Camera className="w-8 h-8 text-neutral-500 mb-2" />
                    <span className="text-xs font-semibold text-neutral-200">
                      Haz clic para seleccionar o tomar foto
                    </span>
                    <span className="text-[11px] text-neutral-500 mt-0.5">
                      PNG, JPG o WEBP
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileChange}
                      className="hidden"
                      required
                    />
                  </label>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-neutral-300 block mb-1">
                    Fecha
                  </label>
                  <input
                    type="date"
                    required
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs sm:text-sm text-white focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-300 block mb-1">
                    Ángulo / Pose
                  </label>
                  <select
                    value={newPose}
                    onChange={(e) =>
                      setNewPose(e.target.value as 'frente' | 'perfil' | 'espalda')
                    }
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs sm:text-sm text-white focus:border-amber-500"
                  >
                    <option value="frente">Frente</option>
                    <option value="perfil">Perfil</option>
                    <option value="espalda">Espalda</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-neutral-300 block mb-1">
                    Peso Corporal (kg)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="30"
                    max="250"
                    required
                    value={newWeight}
                    onChange={(e) => setNewWeight(Number(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs sm:text-sm text-white font-mono focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-300 block mb-1">
                    % Grasa Corporal (opcional)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="3"
                    max="60"
                    value={newBodyFat}
                    onChange={(e) => setNewBodyFat(e.target.value)}
                    placeholder="12.5"
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs sm:text-sm text-white font-mono focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-neutral-300 block mb-1">
                  Notas sobre sensaciones o medidas
                </label>
                <textarea
                  rows={2}
                  placeholder="Ej. Notoria vascularización matutina, recuperación óptima..."
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs sm:text-sm text-white focus:border-amber-500"
                />
              </div>

              <div className="pt-3 border-t border-neutral-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs font-semibold rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={!newImageBase64}
                  className="px-5 py-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-neutral-950 font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md shadow-amber-500/20"
                >
                  Guardar Foto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

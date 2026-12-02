import { Routine } from '../types/fitness';

export const DEFAULT_ROUTINES: Routine[] = [
  {
    id: 'ppl-hipertrofia',
    title: 'Push Pull Legs (PPL) Hipertrofia Científica',
    subtitle: 'El estándar de oro para ganar masa muscular y estética simétrica',
    splitType: 'PPL',
    daysPerWeek: 6,
    durationMin: 65,
    level: 'Intermedio',
    description:
      'Divide el entrenamiento según los patrones motores fundamentales: Empuje (Pecho, Hombro, Tríceps), Tirón (Espalda, Deltoides Posterior, Bíceps) y Pierna (Cuádriceps, Femorales, Glúteos, Gemelos). Frecuencia 2 óptima por grupo muscular.',
    days: [
      {
        dayName: 'Día 1: Empuje (Push A)',
        focus: 'Pecho, Deltoides anterior/lateral y Tríceps',
        exercises: [
          { exerciseId: 'press-inclinado-mancuernas', sets: 4, reps: '8-10', restSec: 120, notes: 'Pausa de 1s en estiramiento' },
          { exerciseId: 'press-banca-barra', sets: 3, reps: '6-8', restSec: 150, notes: 'Sobrecarga pesada con técnica estricta' },
          { exerciseId: 'cruces-polea-alta-baja', sets: 3, reps: '12-15', restSec: 90, notes: 'Cruza muñecas al final' },
          { exerciseId: 'elevaciones-laterales-polea', sets: 4, reps: '12-15', restSec: 75, notes: 'Plano escapular a la altura de la cadera' },
          { exerciseId: 'extension-katana-polea', sets: 3, reps: '10-12', restSec: 90, notes: 'Cabeza larga del tríceps' },
          { exerciseId: 'pushdown-triceps-barra-v', sets: 3, reps: '12-15', restSec: 60, notes: 'Drop set en la última serie' }
        ]
      },
      {
        dayName: 'Día 2: Tirón (Pull A)',
        focus: 'Espalda completa, Bíceps y Deltoides posterior',
        exercises: [
          { exerciseId: 'jalon-al-pecho-unilateral', sets: 4, reps: '10-12', restSec: 120, notes: 'Concéntrate en la dirección del codo' },
          { exerciseId: 'remo-apoyo-pecho-mancuerna', sets: 4, reps: '8-10', restSec: 120, notes: 'Abre codos a 60° para espalda media' },
          { exerciseId: 'cruces-posteriores-polea', sets: 4, reps: '12-15', restSec: 75, notes: 'No juntes escápulas en exceso' },
          { exerciseId: 'curl-bayesiano-polea', sets: 3, reps: '10-12', restSec: 90, notes: 'Estiramiento en extensión de hombro' },
          { exerciseId: 'curl-martillo-cuerda', sets: 3, reps: '12-14', restSec: 60, notes: 'Grosor de brazo y braquial' },
          { exerciseId: 'encogimientos-banco-inclinado', sets: 3, reps: '12-15', restSec: 75, notes: 'Pausa de 2s en la cima' }
        ]
      },
      {
        dayName: 'Día 3: Pierna (Legs A)',
        focus: 'Cuádriceps, Isquiosurales, Glúteos y Gemelos',
        exercises: [
          { exerciseId: 'sentadilla-bulgara-mancuerna', sets: 4, reps: '8-10', restSec: 120, notes: 'Torso erguido para énfasis en cuádriceps' },
          { exerciseId: 'hack-squat-maquina', sets: 3, reps: '8-10', restSec: 150, notes: 'Flexión profunda de rodillas' },
          { exerciseId: 'peso-muerto-rumano-mancuernas', sets: 4, reps: '8-10', restSec: 120, notes: 'Empuja cadera hacia atrás' },
          { exerciseId: 'curl-femoral-sentado', sets: 3, reps: '12-15', restSec: 90, notes: 'Control excéntrico de 3 segundos' },
          { exerciseId: 'elevacion-talones-pie', sets: 4, reps: '12-15', restSec: 75, notes: 'Pausa de 2 segundos en el fondo' },
          { exerciseId: 'elevaciones-piernas-colgado', sets: 3, reps: '12-15', restSec: 60, notes: 'Enrolla la pelvis hacia arriba' }
        ]
      }
    ]
  },
  {
    id: 'torso-pierna-4dias',
    title: 'Torso / Pierna (Upper / Lower) 4 Días',
    subtitle: 'El balance ideal entre hipertrofia, recuperación y vida social',
    splitType: 'Torso/Pierna',
    daysPerWeek: 4,
    durationMin: 60,
    level: 'Todos los niveles',
    description:
      'Estructura ideal para quienes disponen de 4 días de entrenamiento semanales (Lunes/Martes - Jueves/Viernes). Maximiza la recuperación neuromuscular y permite entrenar cada grupo muscular 2 veces por semana con volumen concentrado.',
    days: [
      {
        dayName: 'Día 1: Torso Potencia & Densidad',
        focus: 'Pecho, Espalda, Hombro y Brazos',
        exercises: [
          { exerciseId: 'press-banca-barra', sets: 4, reps: '6-8', restSec: 150, notes: 'Sobrecarga de fuerza en haz esternal' },
          { exerciseId: 'dominadas-lastradas', sets: 4, reps: '6-8', restSec: 150, notes: 'Rango completo de recorrido' },
          { exerciseId: 'press-militar-mancuernas', sets: 3, reps: '8-10', restSec: 120, notes: 'Banco a 75°' },
          { exerciseId: 'remo-apoyo-pecho-mancuerna', sets: 3, reps: '10-12', restSec: 90, notes: 'Retracción escapular limpia' },
          { exerciseId: 'curl-bayesiano-polea', sets: 3, reps: '10-12', restSec: 75, notes: 'Bíceps en tensión constante' },
          { exerciseId: 'extension-katana-polea', sets: 3, reps: '10-12', restSec: 75, notes: 'Tríceps por encima de la cabeza' }
        ]
      },
      {
        dayName: 'Día 2: Pierna & Cadena Posterior',
        focus: 'Cuádriceps, Isquios y Glúteos',
        exercises: [
          { exerciseId: 'hack-squat-maquina', sets: 4, reps: '8-10', restSec: 150, notes: 'Profundidad controlada' },
          { exerciseId: 'peso-muerto-rumano-mancuernas', sets: 4, reps: '8-10', restSec: 120, notes: 'Estiramiento máximo en isquios' },
          { exerciseId: 'hip-thrust-barra', sets: 3, reps: '10-12', restSec: 120, notes: 'Pausa de 2s en contracción' },
          { exerciseId: 'extension-cuadriceps-maquina', sets: 3, reps: '12-15', restSec: 75, notes: 'Aprieta en el punto alto' },
          { exerciseId: 'elevacion-talones-pie', sets: 4, reps: '12-15', restSec: 60, notes: 'Sin rebotar' },
          { exerciseId: 'crunch-polea-alta', sets: 3, reps: '12-15', restSec: 60, notes: 'Flexiona la columna con las caderas fijas' }
        ]
      },
      {
        dayName: 'Día 3: Torso Hipertrofia & Bombeo',
        focus: 'Pectoral superior, Dorsales y Deltoides',
        exercises: [
          { exerciseId: 'press-inclinado-mancuernas', sets: 4, reps: '8-10', restSec: 120, notes: 'Inclinación 30°' },
          { exerciseId: 'jalon-al-pecho-unilateral', sets: 4, reps: '10-12', restSec: 90, notes: 'Tensión unilateral' },
          { exerciseId: 'fondos-paralelas-lastrados', sets: 3, reps: '8-10', restSec: 120, notes: 'Torso hacia adelante' },
          { exerciseId: 'elevaciones-laterales-polea', sets: 4, reps: '12-15', restSec: 60, notes: 'Hombros 3D' },
          { exerciseId: 'cruces-posteriores-polea', sets: 3, reps: '12-15', restSec: 60, notes: 'Deltoides posterior' },
          { exerciseId: 'curl-predicador-mancuerna', sets: 3, reps: '10-12', restSec: 75, notes: 'Aislamiento estricto de bíceps' }
        ]
      },
      {
        dayName: 'Día 4: Pierna Unilateral & Detalle',
        focus: 'Sentadilla búlgara, Femorales y Glúteos',
        exercises: [
          { exerciseId: 'sentadilla-bulgara-mancuerna', sets: 4, reps: '8-10', restSec: 120, notes: 'Máxima tensión en cuádriceps' },
          { exerciseId: 'curl-femoral-sentado', sets: 4, reps: '10-12', restSec: 90, notes: 'Isquios en posición alargada' },
          { exerciseId: 'extension-cuadriceps-maquina', sets: 3, reps: '12-15', restSec: 60, notes: 'Bombeo al fallo' },
          { exerciseId: 'elevacion-talones-pie', sets: 4, reps: '15-20', restSec: 60, notes: 'Quema metabólica' },
          { exerciseId: 'elevaciones-piernas-colgado', sets: 3, reps: '12-15', restSec: 60, notes: 'Core funcional' }
        ]
      }
    ]
  },
  {
    id: 'full-body-3dias',
    title: 'Full Body Eficiencia Máxima 3 Días',
    subtitle: 'Resultados descomunales optimizando el tiempo al extremo',
    splitType: 'Full Body',
    daysPerWeek: 3,
    durationMin: 55,
    level: 'Todos los niveles',
    description:
      'La rutina preferida por atletas ocupados o estudiantes. Al estimular el cuerpo completo 3 veces por semana (ej. Lunes, Miércoles, Viernes), la síntesis proteica se mantiene elevada durante toda la semana sin acumular fatiga excesiva en una sola sesión.',
    days: [
      {
        dayName: 'Día A: Estructura y Empuje Pesado',
        focus: 'Cuerpo completo con énfasis en empuje y sentadilla',
        exercises: [
          { exerciseId: 'press-inclinado-mancuernas', sets: 4, reps: '8-10', restSec: 120 },
          { exerciseId: 'hack-squat-maquina', sets: 4, reps: '8-10', restSec: 150 },
          { exerciseId: 'jalon-al-pecho-unilateral', sets: 4, reps: '10-12', restSec: 90 },
          { exerciseId: 'curl-femoral-sentado', sets: 3, reps: '12-15', restSec: 90 },
          { exerciseId: 'elevaciones-laterales-polea', sets: 4, reps: '12-15', restSec: 60 },
          { exerciseId: 'extension-katana-polea', sets: 3, reps: '10-12', restSec: 60 }
        ]
      },
      {
        dayName: 'Día B: Bisagra y Tirón Pesado',
        focus: 'Cadena posterior, Espalda y Brazos',
        exercises: [
          { exerciseId: 'peso-muerto-rumano-mancuernas', sets: 4, reps: '8-10', restSec: 120 },
          { exerciseId: 'remo-apoyo-pecho-mancuerna', sets: 4, reps: '8-10', restSec: 120 },
          { exerciseId: 'press-banca-barra', sets: 3, reps: '6-8', restSec: 150 },
          { exerciseId: 'sentadilla-bulgara-mancuerna', sets: 3, reps: '8-10', restSec: 120 },
          { exerciseId: 'curl-bayesiano-polea', sets: 3, reps: '10-12', restSec: 75 },
          { exerciseId: 'elevaciones-piernas-colgado', sets: 3, reps: '12-15', restSec: 60 }
        ]
      },
      {
        dayName: 'Día C: Hipertrofia y Aislamiento',
        focus: 'Volumen muscular total y bombeo',
        exercises: [
          { exerciseId: 'hip-thrust-barra', sets: 4, reps: '10-12', restSec: 120 },
          { exerciseId: 'fondos-paralelas-lastrados', sets: 3, reps: '8-10', restSec: 120 },
          { exerciseId: 'dominadas-lastradas', sets: 3, reps: '8-10', restSec: 120 },
          { exerciseId: 'cruces-posteriores-polea', sets: 4, reps: '12-15', restSec: 60 },
          { exerciseId: 'curl-martillo-cuerda', sets: 3, reps: '12-14', restSec: 60 },
          { exerciseId: 'elevacion-talones-pie', sets: 4, reps: '12-15', restSec: 60 }
        ]
      }
    ]
  },
  {
    id: 'arnold-split-legendario',
    title: 'Arnold Split Pro (Masa y Densidad)',
    subtitle: 'La legendaria división de la era dorada del culturismo',
    splitType: 'Arnold',
    daysPerWeek: 6,
    durationMin: 70,
    level: 'Avanzado',
    description:
      'Popularizado por Arnold Schwarzenegger. Agrupa músculos antagonistas: Pecho y Espalda el mismo día (generando un bombeo torácico sobrehumano), Hombros y Brazos juntos, y Piernas con volumen dedicado.',
    days: [
      {
        dayName: 'Día 1: Pecho & Espalda (Antagonistas)',
        focus: 'Superseries y congestión torácica superior',
        exercises: [
          { exerciseId: 'press-inclinado-mancuernas', sets: 4, reps: '8-10', restSec: 120 },
          { exerciseId: 'remo-apoyo-pecho-mancuerna', sets: 4, reps: '8-10', restSec: 120 },
          { exerciseId: 'press-banca-barra', sets: 3, reps: '6-8', restSec: 120 },
          { exerciseId: 'jalon-al-pecho-unilateral', sets: 4, reps: '10-12', restSec: 90 },
          { exerciseId: 'cruces-polea-alta-baja', sets: 3, reps: '12-15', restSec: 60 }
        ]
      },
      {
        dayName: 'Día 2: Hombros & Brazos (Arm Day)',
        focus: 'Deltoides redondos, Bíceps y Tríceps al fallo',
        exercises: [
          { exerciseId: 'press-militar-mancuernas', sets: 4, reps: '8-10', restSec: 120 },
          { exerciseId: 'elevaciones-laterales-polea', sets: 5, reps: '12-15', restSec: 60 },
          { exerciseId: 'cruces-posteriores-polea', sets: 4, reps: '12-15', restSec: 60 },
          { exerciseId: 'curl-bayesiano-polea', sets: 4, reps: '10-12', restSec: 75 },
          { exerciseId: 'extension-katana-polea', sets: 4, reps: '10-12', restSec: 75 },
          { exerciseId: 'curl-martillo-cuerda', sets: 3, reps: '12-14', restSec: 60 }
        ]
      },
      {
        dayName: 'Día 3: Piernas Completas',
        focus: 'Cuádriceps, Isquios, Glúteos y Gemelos',
        exercises: [
          { exerciseId: 'hack-squat-maquina', sets: 4, reps: '8-10', restSec: 150 },
          { exerciseId: 'peso-muerto-rumano-mancuernas', sets: 4, reps: '8-10', restSec: 120 },
          { exerciseId: 'sentadilla-bulgara-mancuerna', sets: 3, reps: '8-10', restSec: 120 },
          { exerciseId: 'curl-femoral-sentado', sets: 3, reps: '12-15', restSec: 90 },
          { exerciseId: 'elevacion-talones-pie', sets: 4, reps: '15-20', restSec: 60 }
        ]
      }
    ]
  }
];

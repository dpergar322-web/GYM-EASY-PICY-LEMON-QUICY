import { WorkoutLog, ProgressPhoto, BodyMeasurement, PersonalRecord } from '../types/fitness';

export const INITIAL_PROGRESS_PHOTOS: ProgressPhoto[] = [
  {
    id: 'photo-1',
    date: '2026-05-10',
    timestamp: new Date('2026-05-10').getTime(),
    pose: 'frente',
    weightKg: 78.5,
    bodyFatPercent: 18.5,
    notes: 'Inicio del plan de recomposición corporal e hipertrofia. Enfoque en dominar la técnica y crear consistencia.',
    imageUrl: '/src/assets/images/gym_physique_start_1791196378019.jpg'
  },
  {
    id: 'photo-2',
    date: '2026-09-28',
    timestamp: new Date('2026-09-28').getTime(),
    pose: 'frente',
    weightKg: 82.2,
    bodyFatPercent: 11.8,
    notes: 'Tras 20 semanas de PPL y sobrecarga progresiva estricta. Notoria definición en pecho superior, deltoides lateral y brazos (+3.5 cm de bíceps).',
    imageUrl: '/src/assets/images/gym_physique_current_1791196390829.jpg'
  }
];

export const INITIAL_WORKOUT_LOGS: WorkoutLog[] = [
  {
    id: 'log-1',
    date: '2026-10-04',
    timestamp: new Date('2026-10-04T18:30:00').getTime(),
    title: 'Día 1: Empuje (Push A)',
    durationMin: 62,
    totalVolumeKg: 7420,
    totalSets: 20,
    exercises: [
      {
        exerciseId: 'press-inclinado-mancuernas',
        exerciseName: 'Press Inclinado con Mancuernas (30°)',
        sets: [
          { weightKg: 34, reps: 10 },
          { weightKg: 36, reps: 9 },
          { weightKg: 36, reps: 8 },
          { weightKg: 38, reps: 7 }
        ]
      },
      {
        exerciseId: 'press-banca-barra',
        exerciseName: 'Press de Banca Plano con Barra',
        sets: [
          { weightKg: 95, reps: 8 },
          { weightKg: 100, reps: 7 },
          { weightKg: 105, reps: 6 }
        ]
      },
      {
        exerciseId: 'cruces-polea-alta-baja',
        exerciseName: 'Cruce en Poleas para Pectoral',
        sets: [
          { weightKg: 18, reps: 15 },
          { weightKg: 20, reps: 13 },
          { weightKg: 20, reps: 12 }
        ]
      },
      {
        exerciseId: 'elevaciones-laterales-polea',
        exerciseName: 'Elevaciones Laterales en Polea (Altura Cadera)',
        sets: [
          { weightKg: 12, reps: 15 },
          { weightKg: 14, reps: 14 },
          { weightKg: 14, reps: 12 },
          { weightKg: 16, reps: 10 }
        ]
      },
      {
        exerciseId: 'extension-katana-polea',
        exerciseName: 'Extensión Katana Unilateral / Cross-Body en Polea',
        sets: [
          { weightKg: 16, reps: 12 },
          { weightKg: 18, reps: 11 },
          { weightKg: 18, reps: 10 }
        ]
      },
      {
        exerciseId: 'pushdown-triceps-barra-v',
        exerciseName: 'Pushdown de Tríceps con Barra en V',
        sets: [
          { weightKg: 32, reps: 15 },
          { weightKg: 36, reps: 12 },
          { weightKg: 40, reps: 10 }
        ]
      }
    ]
  },
  {
    id: 'log-2',
    date: '2026-10-02',
    timestamp: new Date('2026-10-02T19:00:00').getTime(),
    title: 'Día 2: Tirón (Pull A)',
    durationMin: 58,
    totalVolumeKg: 8150,
    totalSets: 21,
    exercises: [
      {
        exerciseId: 'jalon-al-pecho-unilateral',
        exerciseName: 'Jalón al Pecho Unilateral en Polea',
        sets: [
          { weightKg: 42, reps: 12 },
          { weightKg: 46, reps: 11 },
          { weightKg: 50, reps: 10 },
          { weightKg: 52, reps: 8 }
        ]
      },
      {
        exerciseId: 'remo-apoyo-pecho-mancuerna',
        exerciseName: 'Remo con Mancuernas con Apoyo en Banco',
        sets: [
          { weightKg: 32, reps: 10 },
          { weightKg: 34, reps: 10 },
          { weightKg: 36, reps: 8 },
          { weightKg: 38, reps: 8 }
        ]
      },
      {
        exerciseId: 'cruces-posteriores-polea',
        exerciseName: 'Pájaros en Polea Cruzada',
        sets: [
          { weightKg: 10, reps: 15 },
          { weightKg: 12, reps: 14 },
          { weightKg: 12, reps: 12 },
          { weightKg: 14, reps: 10 }
        ]
      },
      {
        exerciseId: 'curl-bayesiano-polea',
        exerciseName: 'Curl Bayesiano en Polea',
        sets: [
          { weightKg: 14, reps: 12 },
          { weightKg: 16, reps: 11 },
          { weightKg: 18, reps: 9 }
        ]
      },
      {
        exerciseId: 'curl-martillo-cuerda',
        exerciseName: 'Curl Martillo con Cuerda en Polea',
        sets: [
          { weightKg: 24, reps: 14 },
          { weightKg: 28, reps: 12 },
          { weightKg: 30, reps: 10 }
        ]
      },
      {
        exerciseId: 'encogimientos-banco-inclinado',
        exerciseName: 'Encogimientos con Mancuernas en Banco a 70°',
        sets: [
          { weightKg: 36, reps: 14 },
          { weightKg: 40, reps: 12 },
          { weightKg: 42, reps: 10 }
        ]
      }
    ]
  },
  {
    id: 'log-3',
    date: '2026-09-30',
    timestamp: new Date('2026-09-30T17:45:00').getTime(),
    title: 'Día 3: Pierna (Legs A)',
    durationMin: 68,
    totalVolumeKg: 9380,
    totalSets: 21,
    exercises: [
      {
        exerciseId: 'hack-squat-maquina',
        exerciseName: 'Sentadilla Hack en Máquina',
        sets: [
          { weightKg: 130, reps: 10 },
          { weightKg: 150, reps: 9 },
          { weightKg: 160, reps: 8 }
        ]
      },
      {
        exerciseId: 'sentadilla-bulgara-mancuerna',
        exerciseName: 'Sentadilla Búlgara con Mancuerna',
        sets: [
          { weightKg: 26, reps: 10 },
          { weightKg: 28, reps: 10 },
          { weightKg: 30, reps: 8 },
          { weightKg: 32, reps: 8 }
        ]
      },
      {
        exerciseId: 'peso-muerto-rumano-mancuernas',
        exerciseName: 'Peso Muerto Rumano (RDL) con Mancuernas',
        sets: [
          { weightKg: 40, reps: 10 },
          { weightKg: 44, reps: 10 },
          { weightKg: 48, reps: 8 },
          { weightKg: 50, reps: 8 }
        ]
      },
      {
        exerciseId: 'curl-femoral-sentado',
        exerciseName: 'Curl Femoral Sentado en Máquina',
        sets: [
          { weightKg: 55, reps: 14 },
          { weightKg: 60, reps: 12 },
          { weightKg: 65, reps: 10 }
        ]
      },
      {
        exerciseId: 'elevacion-talones-pie',
        exerciseName: 'Elevación de Talones de Pie en Máquina',
        sets: [
          { weightKg: 80, reps: 15 },
          { weightKg: 90, reps: 14 },
          { weightKg: 95, reps: 12 },
          { weightKg: 100, reps: 10 }
        ]
      }
    ]
  },
  {
    id: 'log-4',
    date: '2026-09-27',
    timestamp: new Date('2026-09-27T18:00:00').getTime(),
    title: 'Torso Hipertrofia & Bombeo',
    durationMin: 60,
    totalVolumeKg: 7850,
    totalSets: 19,
    exercises: [
      {
        exerciseId: 'press-inclinado-mancuernas',
        exerciseName: 'Press Inclinado con Mancuernas (30°)',
        sets: [
          { weightKg: 34, reps: 10 },
          { weightKg: 36, reps: 9 },
          { weightKg: 38, reps: 8 }
        ]
      },
      {
        exerciseId: 'dominadas-lastradas',
        exerciseName: 'Dominadas con Agarre Neutro',
        sets: [
          { weightKg: 15, reps: 8 },
          { weightKg: 20, reps: 7 },
          { weightKg: 20, reps: 6 }
        ]
      }
    ]
  },
  {
    id: 'log-5',
    date: '2026-09-24',
    timestamp: new Date('2026-09-24T18:15:00').getTime(),
    title: 'Pierna & Cadena Posterior',
    durationMin: 64,
    totalVolumeKg: 8900,
    totalSets: 20,
    exercises: [
      {
        exerciseId: 'hip-thrust-barra',
        exerciseName: 'Hip Thrust con Barra',
        sets: [
          { weightKg: 140, reps: 10 },
          { weightKg: 160, reps: 9 },
          { weightKg: 175, reps: 8 }
        ]
      }
    ]
  }
];

export const INITIAL_BODY_MEASUREMENTS: BodyMeasurement[] = [
  {
    id: 'meas-1',
    date: '2026-05-10',
    timestamp: new Date('2026-05-10').getTime(),
    weightKg: 78.5,
    chestCm: 101,
    waistCm: 84.5,
    armCm: 36.2,
    thighCm: 57.0,
    notes: 'Inicio de la medición antropométrica.'
  },
  {
    id: 'meas-2',
    date: '2026-07-01',
    timestamp: new Date('2026-07-01').getTime(),
    weightKg: 79.8,
    chestCm: 104,
    waistCm: 83.0,
    armCm: 37.8,
    thighCm: 59.2,
    notes: 'Incremento de fuerza general y recuperación rápida.'
  },
  {
    id: 'meas-3',
    date: '2026-08-15',
    timestamp: new Date('2026-08-15').getTime(),
    weightKg: 81.0,
    chestCm: 106.5,
    waistCm: 82.0,
    armCm: 39.1,
    thighCm: 60.8,
    notes: 'Cintura más estrecha con espalda en V más notable.'
  },
  {
    id: 'meas-4',
    date: '2026-10-01',
    timestamp: new Date('2026-10-01').getTime(),
    weightKg: 82.2,
    chestCm: 109.0,
    waistCm: 80.5,
    armCm: 40.5,
    thighCm: 62.0,
    notes: 'Hombros redondeados, 40+ cm de brazo en frío.'
  }
];

export const INITIAL_PERSONAL_RECORDS: PersonalRecord[] = [
  {
    exerciseId: 'press-banca-barra',
    exerciseName: 'Press de Banca Plano con Barra',
    maxWeightKg: 105,
    reps: 6,
    estimated1RM: 126,
    date: '2026-10-04'
  },
  {
    exerciseId: 'hack-squat-maquina',
    exerciseName: 'Sentadilla Hack en Máquina',
    maxWeightKg: 160,
    reps: 8,
    estimated1RM: 202,
    date: '2026-09-30'
  },
  {
    exerciseId: 'hip-thrust-barra',
    exerciseName: 'Hip Thrust con Barra',
    maxWeightKg: 175,
    reps: 8,
    estimated1RM: 221,
    date: '2026-09-24'
  },
  {
    exerciseId: 'press-inclinado-mancuernas',
    exerciseName: 'Press Inclinado con Mancuernas',
    maxWeightKg: 38,
    reps: 7,
    estimated1RM: 47,
    date: '2026-10-04'
  },
  {
    exerciseId: 'dominadas-lastradas',
    exerciseName: 'Dominadas Lastradas (+kg)',
    maxWeightKg: 20,
    reps: 7,
    estimated1RM: 25,
    date: '2026-09-27'
  }
];

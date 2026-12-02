import { Exercise, MuscleGroup } from '../types/fitness';

export const EXERCISES_DATABASE: Exercise[] = [
  // --- PECHO ---
  {
    id: 'press-inclinado-mancuernas',
    name: 'Press Inclinado con Mancuernas (30°)',
    musclePrimary: 'pecho',
    musclesSecondary: ['hombros', 'triceps'],
    equipment: 'mancuernas',
    difficulty: 'Intermedio',
    tier: 'S (Imprescindible)',
    whyBest:
      'Mayor activación electromiográfica (EMG) del haz clavicular (pecho superior). Permite una convergencia natural al subir y mayor rango de movimiento que la barra sin castigar el hombro.',
    steps: [
      'Ajusta el banco a 30° de inclinación (un ángulo mayor recluta en exceso el deltoides anterior).',
      'Retrae y deprime escápulas contra el respaldo formando una base sólida.',
      'Baja controlando en 2-3 segundos hasta sentir un estiramiento profundo en el pecho a la altura del pezón superior.',
      'Empuja en arco convergente sin bloquear los codos bruscamente arriba.'
    ],
    commonMistakes: [
      'Usar un banco a 45° o 60°, convirtiéndolo en un press de hombro.',
      'Rebotar el peso o perder la retracción escapular al empujar.',
      'Codos abiertos a 90° con respecto al torso (lesivo para el manguito rotador; mantén 45-60°).'
    ],
    tips: [
      'Pausa de 1 segundo en la posición de estiramiento para maximizar la hipertrofia mediada por estiramiento.',
      'Apoya los pies con firmeza en el suelo (leg drive).'
    ],
    targetRepsRange: '8 - 12 reps'
  },
  {
    id: 'press-banca-barra',
    name: 'Press de Banca Plano con Barra',
    musclePrimary: 'pecho',
    musclesSecondary: ['triceps', 'hombros'],
    equipment: 'barra',
    difficulty: 'Intermedio',
    tier: 'S (Imprescindible)',
    whyBest:
      'El rey de la sobrecarga progresiva para el haz esterno-costal del pectoral mayor. Permite manejar altas cargas absolutas y desarrollar fuerza fundamental.',
    steps: [
      'Acuéstate con los ojos directamente debajo de la barra.',
      'Agarre ligeramente más ancho que los hombros, muñecas alineadas sin flexión excesiva.',
      'Crea un arco lumbar anatómico natural manteniendo glúteos y parte superior de la espalda en el banco.',
      'Baja la barra al esternón medio en una trayectoria diagonal suave ("J invertida").',
      'Empuja explosivamente manteniendo los talones clavados al suelo.'
    ],
    commonMistakes: [
      'Levantar los glúteos del banco para engañar en el peso.',
      'Bajar la barra al cuello en línea recta en lugar de al esternón.',
      'No usar seguro ni spotter al tirar al fallo.'
    ],
    tips: [
      'Visualiza doblar la barra con las manos para empaquetar los dorsales y estabilizar hombros.'
    ],
    targetRepsRange: '5 - 8 reps'
  },
  {
    id: 'cruces-polea-alta-baja',
    name: 'Cruce en Poleas para Pectoral',
    musclePrimary: 'pecho',
    musclesSecondary: ['hombros'],
    equipment: 'polea',
    difficulty: 'Principiante',
    tier: 'A (Excelente)',
    whyBest:
      'A diferencia de las mancuernas, la polea mantiene tensión constante durante todo el rango de movimiento, especialmente en la contracción máxima donde las fibras se cruzan.',
    steps: [
      'Coloca las poleas a la altura del pecho o ligeramente por encima.',
      'Da un paso al frente para sentir tensión desde el inicio, con una leve inclinación del torso hacia adelante.',
      'Junta las manos como si estuvieras abrazando un árbol grande, con los codos semi-flexionados y fijos.',
      'Aprieta 1 segundo en el punto de máximo acortamiento cruzando ligeramente las muñecas.'
    ],
    commonMistakes: [
      'Convertir el ejercicio en un press empujando con los tríceps.',
      'Balancear el torso hacia adelante y atrás para mover el peso.'
    ],
    tips: [
      'Cruza una mano sobre la otra de forma alterna para exprimir el pectoral esternal.'
    ],
    targetRepsRange: '12 - 15 reps'
  },
  {
    id: 'fondos-paralelas-lastrados',
    name: 'Fondos en Paralelas (Enfoque Pectoral)',
    musclePrimary: 'pecho',
    musclesSecondary: ['triceps', 'hombros'],
    equipment: 'peso_corporal',
    difficulty: 'Avanzado',
    tier: 'S (Imprescindible)',
    whyBest:
      'Considerado el "press declinado definitivo". Gran elongación del pectoral inferior y tremenda activación cuando se inclina el torso 30° hacia adelante.',
    steps: [
      'Agárrate a barras paralelas más anchas que los hombros.',
      'Inclina el torso hacia adelante unos 30°, doblando las rodillas hacia atrás.',
      'Desciende hasta que los codos formen un ángulo de 90° sintiendo el estiramiento en el pecho.',
      'Empuja con el pecho extendiendo los brazos sin hiper-extender los codos arriba.'
    ],
    commonMistakes: [
      'Mantener el cuerpo totalmente vertical (transfiere casi todo el trabajo al tríceps).',
      'Bajar demasiado rápido provocando choque articular en los hombros.'
    ],
    tips: [
      'Usa un cinturón de lastre con discos cuando logres 12 repeticiones limpias con peso corporal.'
    ],
    targetRepsRange: '6 - 10 reps'
  },

  // --- ESPALDA ---
  {
    id: 'jalon-al-pecho-unilateral',
    name: 'Jalón al Pecho Unilateral en Polea',
    musclePrimary: 'espalda',
    musclesSecondary: ['biceps', 'antebrazos'],
    equipment: 'polea',
    difficulty: 'Intermedio',
    tier: 'S (Imprescindible)',
    whyBest:
      'Alinea la línea de fuerza perfectamente con el origen e inserción de las fibras del dorsal ancho ilíaco. Elimina asimetrías y permite un estiramiento dorsal incomparable.',
    steps: [
      'Coloca un agarre individual en la polea alta y arrodíllate o siéntate de lado.',
      'Inicia con el brazo completamente estirado dejando que el omóplato suba (depresión escapular guiada).',
      'Tira llevando el codo hacia la cremallera del bolsillo trasero, sin rotar el torso.',
      'Sostén la contracción 1 segundo y sube en 3 segundos sintiendo la apertura del dorsal.'
    ],
    commonMistakes: [
      'Tirar con la mano hacia el hombro en lugar de guiar con el codo hacia la cadera.',
      'Girar el tronco excesivamente para compensar peso.'
    ],
    tips: [
      'Usa muñequeras de agarre (straps) para anular la fatiga del antebrazo y conectar directo con el dorsal.'
    ],
    targetRepsRange: '10 - 12 reps'
  },
  {
    id: 'remo-apoyo-pecho-mancuerna',
    name: 'Remo con Mancuernas con Apoyo en Banco (Chest-Supported Row)',
    musclePrimary: 'espalda',
    musclesSecondary: ['trapecios', 'biceps', 'antebrazos'],
    equipment: 'mancuernas',
    difficulty: 'Principiante',
    tier: 'S (Imprescindible)',
    whyBest:
      'Aísla la espalda media (romboides, trapecio medio e inferior, dorsal) eliminando la fatiga lumbar. Puedes llegar al fallo muscular real con cero riesgo para la columna baja.',
    steps: [
      'Coloca un banco a 30-45° y apoya el pecho firme contra el respaldo.',
      'Deja caer los brazos estirados sosteniendo las mancuernas con agarre neutro o prono.',
      'Tira llevando los codos hacia atrás y hacia arriba juntando activamente las escápulas.',
      'Pausa en el pico de contracción antes de descender de forma controlada.'
    ],
    commonMistakes: [
      'Levantar el pecho del banco arqueando la espalda lumbar.',
      'Utilizar impulso con las piernas.'
    ],
    tips: [
      'Abre más los codos a 60° si buscas espalda alta/trapecio, o codos pegados a 30° para dorsal ancho.'
    ],
    targetRepsRange: '8 - 12 reps'
  },
  {
    id: 'dominadas-lastradas',
    name: 'Dominadas con Agarre Neutro o Prono',
    musclePrimary: 'espalda',
    musclesSecondary: ['biceps', 'core', 'antebrazos'],
    equipment: 'peso_corporal',
    difficulty: 'Avanzado',
    tier: 'S (Imprescindible)',
    whyBest:
      'El test definitivo de fuerza relativa y amplitud dorsal. Desarrolla la espalda en V clásica y recluta fuertemente toda la musculatura del tren superior.',
    steps: [
      'Cuélgate de la barra con los brazos completamente estirados (dead hang).',
      'Activa las escápulas deprimiéndolas antes de flexionar los brazos.',
      'Lleva el pecho hacia la barra empujando los codos hacia el suelo.',
      'Supera la barra con la barbilla sin balancear las piernas y baja controlado.'
    ],
    commonMistakes: [
      'Hacer "kipping" o pataleo para subir por inercia.',
      'Quedarse a medio recorrido sin estirar los brazos abajo.'
    ],
    tips: [
      'Si no completas 6 dominadas estrictas, usa bandas elásticas o jalones pesados.'
    ],
    targetRepsRange: '6 - 10 reps'
  },

  // --- HOMBROS ---
  {
    id: 'elevaciones-laterales-polea',
    name: 'Elevaciones Laterales en Polea (Altura Cadera)',
    musclePrimary: 'hombros',
    musclesSecondary: ['trapecios'],
    equipment: 'polea',
    difficulty: 'Principiante',
    tier: 'S (Imprescindible)',
    whyBest:
      'El deltoides lateral es el responsable del efecto visual de hombros redondos y anchos. Con mancuernas no hay resistencia abajo; la polea a la cadera ofrece tensión desde el primer grado de abducción.',
    steps: [
      'Ajusta la polea a la altura del muslo/cadera y usa un maneral o tobillera en la muñeca.',
      'Colócate de lado y cruza el cable por detrás o por delante del cuerpo.',
      'Eleva el brazo en el plano escapular (30° adelantado respecto al cuerpo) hasta la altura del hombro.',
      'Piensa en "empujar la pared hacia afuera" en vez de levantar el peso hacia arriba.'
    ],
    commonMistakes: [
      'Encoger los hombros activando el trapecio superior.',
      'Usar un peso excesivo requiriendo balanceo del tronco.'
    ],
    tips: [
      'Usar una tobillera en la muñeca elimina el agarre y aísla al 100% el deltoides lateral.'
    ],
    targetRepsRange: '12 - 16 reps'
  },
  {
    id: 'press-militar-mancuernas',
    name: 'Press Militar Sentado con Mancuernas',
    musclePrimary: 'hombros',
    musclesSecondary: ['triceps', 'trapecios'],
    equipment: 'mancuernas',
    difficulty: 'Intermedio',
    tier: 'A (Excelente)',
    whyBest:
      'Sobrecarga masiva para el deltoides anterior con asistencia del haz clavicular y tríceps. El respaldo a 75-80° previene hiperextensión lumbar.',
    steps: [
      'Coloca el respaldo a 75° o 80° (no 90° para no pellizcar el acromion).',
      'Sube las mancuernas con las rodillas a la altura de los hombros con codos a 45°.',
      'Empuja verticalmente hasta casi extender los brazos sin chocar las mancuernas arriba.',
      'Desciende de forma controlada hasta la altura de las orejas.'
    ],
    commonMistakes: [
      'Chocar las mancuernas arriba (pierde tensión en el pico del movimiento).',
      'Arquear la espalda baja despegando los lumbares del respaldo.'
    ],
    tips: [
      'Mantén los codos ligeramente por delante del cuerpo en el plano escapular.'
    ],
    targetRepsRange: '6 - 10 reps'
  },
  {
    id: 'cruces-posteriores-polea',
    name: 'Pájaros en Polea Cruzada (Deltoides Posterior)',
    musclePrimary: 'hombros',
    musclesSecondary: ['trapecios', 'espalda'],
    equipment: 'polea',
    difficulty: 'Intermedio',
    tier: 'S (Imprescindible)',
    whyBest:
      'El deltoides posterior equilibra la salud del hombro y da volumen 3D ímpar. Las poleas cruzadas sin manerales ofrecen una resistencia constante en todo el arco.',
    steps: [
      'Coloca las poleas a la altura de la vista sin accesorios (agarrando directamente el cable o la bola).',
      'Cruza las manos: mano derecha agarra cable izquierdo, mano izquierda agarra cable derecho.',
      'Da un paso atrás con brazos estirados.',
      'Abre los brazos en diagonal hacia atrás y abajo manteniendo los codos fijos.'
    ],
    commonMistakes: [
      'Juntar excesivamente las escápulas (transfiere el trabajo a romboides y trapecio medio).',
      'Doblar los codos convirtiéndolo en un remo.'
    ],
    tips: [
      'Concéntrate en alejar las manos de ti mientras abres el ángulo.'
    ],
    targetRepsRange: '12 - 15 reps'
  },

  // --- BÍCEPS ---
  {
    id: 'curl-bayesiano-polea',
    name: 'Curl Bayesiano en Polea (Detrás del Cuerpo)',
    musclePrimary: 'biceps',
    musclesSecondary: ['antebrazos'],
    equipment: 'polea',
    difficulty: 'Intermedio',
    tier: 'S (Imprescindible)',
    whyBest:
      'Coloca el bíceps braquial en posición de estiramiento extremo gracias a la extensión de hombro. La evidencia científica demuestra que el estiramiento bajo tensión produce máxima hipertrofia.',
    steps: [
      'Coloca la polea en el punto más bajo con un maneral de estribo.',
      'Ponte de espaldas a la polea y da uno o dos pasos adelante hasta que el brazo quede extendido hacia atrás.',
      'Mantén el codo fijo en esa posición retrasada y flexiona el antebrazo sin adelantar el codo.',
      'Siente la contracción pura en el bíceps y desciende resistiendo en 3 segundos.'
    ],
    commonMistakes: [
      'Adelantar el codo al subir para involucrar el deltoides anterior.',
      'Avanzar tanto que el cable roce violentamente la pierna o espalda.'
    ],
    tips: [
      'Realiza una ligera supinación de muñeca conforme completas la flexión.'
    ],
    targetRepsRange: '10 - 12 reps'
  },
  {
    id: 'curl-predicador-mancuerna',
    name: 'Curl Predicador Unilateral con Mancuerna',
    musclePrimary: 'biceps',
    musclesSecondary: ['antebrazos'],
    equipment: 'mancuernas',
    difficulty: 'Principiante',
    tier: 'A (Excelente)',
    whyBest:
      'El banco Scott bloquea por completo la inercia del cuerpo y del hombro, garantizando sobrecarga estricta en el braquial y cabeza corta del bíceps.',
    steps: [
      'Apoya la axila firmemente sobre el borde superior del banco predicador.',
      'Baja la mancuerna de manera controlada hasta extender el brazo casi en su totalidad (deja 5° de flexión por seguridad articular).',
      'Flexiona el codo contrayendo el bíceps con potencia.',
      'Mantén el torso estable sin empujar con el pecho.'
    ],
    commonMistakes: [
      'Hiperextender bruscamente el codo con peso excesivo (riesgo para el tendón distal).',
      'Despegar la axila del respaldo.'
    ],
    tips: [
      'Hazlo con mancuerna de forma unilateral para equilibrar brazos.'
    ],
    targetRepsRange: '8 - 12 reps'
  },
  {
    id: 'curl-martillo-cuerda',
    name: 'Curl Martillo con Cuerda en Polea',
    musclePrimary: 'biceps',
    musclesSecondary: ['antebrazos'],
    equipment: 'polea',
    difficulty: 'Principiante',
    tier: 'A (Excelente)',
    whyBest:
      'Recluta el braquial anterior y el braquiorradial (antebrazo), empujando el bíceps hacia arriba y dando grosor y densidad visual al brazo.',
    steps: [
      'Usa un accesorio de cuerda en la polea baja.',
      'Agarre neutro (las palmas se miran entre sí) con los pulgares hacia arriba.',
      'Sube flexionando los codos manteniendo la posición neutra de las muñecas.',
      'Separa ligeramente las puntas de la cuerda arriba para mayor pico de contracción.'
    ],
    commonMistakes: [
      'Balancear el tronco hacia atrás.',
      'Abrir los codos lateralmente.'
    ],
    tips: [
      'Excelente para antebrazos y previene molestias en el codo de golfista.'
    ],
    targetRepsRange: '10 - 14 reps'
  },

  // --- TRÍCEPS ---
  {
    id: 'extension-katana-polea',
    name: 'Extensión Katana Unilateral / Cross-Body en Polea',
    musclePrimary: 'triceps',
    musclesSecondary: [],
    equipment: 'polea',
    difficulty: 'Intermedio',
    tier: 'S (Imprescindible)',
    whyBest:
      'Permite trabajar la cabeza larga del tríceps en posición estirada por encima de la cabeza y con una trayectoria natural que no genera estrés ni dolor en el codo (a diferencia del press francés con barra).',
    steps: [
      'Coloca la polea a la altura del hombro o cabeza.',
      'Cruza el brazo por delante o por detrás sosteniendo el cable directamente por la bola.',
      'Alinea el codo con la dirección del cable hacia afuera y arriba.',
      'Extiende el codo en línea recta bloqueando el tríceps con fuerza.',
      'Regresa despacio dejando que el tríceps se estire detrás de la cabeza.'
    ],
    commonMistakes: [
      'Mover el hombro en lugar de articular únicamente el codo.',
      'Usar demasiado peso y desviar la muñeca.'
    ],
    tips: [
      'El tríceps representa el 60% del volumen del brazo; prioriza la cabeza larga para máxima circunferencia.'
    ],
    targetRepsRange: '10 - 15 reps'
  },
  {
    id: 'pushdown-triceps-barra-v',
    name: 'Pushdown de Tríceps con Barra en V / Cuerda',
    musclePrimary: 'triceps',
    musclesSecondary: [],
    equipment: 'polea',
    difficulty: 'Principiante',
    tier: 'A (Excelente)',
    whyBest:
      'Excelente aislamiento de la cabeza lateral y medial del tríceps ("la herradura"). Fácil de sobrecargar y con máxima estabilidad.',
    steps: [
      'Colócate de frente a la polea alta con las rodillas desbloqueadas y torso ligeramente inclinado.',
      'Pega los codos a los costados del cuerpo.',
      'Empuja hacia abajo extendiendo los brazos por completo.',
      'Sostén 1 segundo el bloqueo y sube hasta que los antebrazos toquen los bíceps (90° o algo más).'
    ],
    commonMistakes: [
      'Dejar que los codos se muevan hacia adelante y atrás durante la ejecución.',
      'Utilizar el peso corporal dejándose caer sobre la barra.'
    ],
    tips: [
      'Mantén las muñecas neutras y firmes en todo momento.'
    ],
    targetRepsRange: '10 - 12 reps'
  },

  // --- CUÁDRICEPS ---
  {
    id: 'sentadilla-bulgara-mancuerna',
    name: 'Sentadilla Búlgara con Mancuerna',
    musclePrimary: 'cuadriceps',
    musclesSecondary: ['gluteos', 'femorales'],
    equipment: 'mancuernas',
    difficulty: 'Intermedio',
    tier: 'S (Imprescindible)',
    whyBest:
      'Genera una activación descomunal del cuádriceps y glúteo sin compresión axial en la columna vertebral. Corrige asimetrías de fuerza entre piernas de manera inigualable.',
    steps: [
      'Apoya el empeine de una pierna sobre un banco o soporte acolchado detrás de ti.',
      'Da un paso amplio con la pierna delantera para una posición firme.',
      'Desciende de forma vertical: si buscas más cuádriceps, mantén el torso erguido y permite que la rodilla avance hacia adelante.',
      'Baja hasta que la rodilla trasera casi toque el suelo en una colchoneta.',
      'Empuja a través del talón y medio pie delantero para levantarte.'
    ],
    commonMistakes: [
      'Apoyar el pie trasero con la punta de los dedos en vez del empeine.',
      'Empujar con la pierna de atrás en vez de cargar el peso en la delantera.'
    ],
    tips: [
      'Puedes sostenerte de una barra o pared con una mano para duplicar la estabilidad y concentrarte en la pierna.'
    ],
    targetRepsRange: '8 - 10 reps por pierna'
  },
  {
    id: 'hack-squat-maquina',
    name: 'Sentadilla Hack en Máquina',
    musclePrimary: 'cuadriceps',
    musclesSecondary: ['gluteos'],
    equipment: 'maquina',
    difficulty: 'Intermedio',
    tier: 'S (Imprescindible)',
    whyBest:
      'La máquina Hack brinda un soporte total de espalda, eliminando el factor limitante del core o balance. Permite flexión de rodilla profunda y sobrecarga brutal en el vasto externo y recto femoral.',
    steps: [
      'Coloca los hombros y la espalda baja firmemente contra las almohadillas.',
      'Coloca los pies en la parte baja de la plataforma a la anchura de las caderas.',
      'Desbloquea los seguros y desciende lentamente hasta romper el paralelo (flexión máxima de rodilla sin levantar talones).',
      'Empuja la plataforma con potencia manteniendo los talones pegados.'
    ],
    commonMistakes: [
      'Colocar los pies demasiado altos (convirtiéndolo en un ejercicio de glúteo/femoral en lugar de cuádriceps).',
      'Despegar la zona lumbar del respaldo en el fondo (guiño de glúteo).'
    ],
    tips: [
      'Usa calzado de suela plana o zapatillas de halterofilia para facilitar la dorsiflexión del tobillo.'
    ],
    targetRepsRange: '6 - 10 reps'
  },
  {
    id: 'extension-cuadriceps-maquina',
    name: 'Extensión de Cuádriceps en Máquina',
    musclePrimary: 'cuadriceps',
    musclesSecondary: [],
    equipment: 'maquina',
    difficulty: 'Principiante',
    tier: 'A (Excelente)',
    whyBest:
      'El único ejercicio que aísla de manera directa el recto femoral en su función de extensión de rodilla en posición acortada. Ideal como calentamiento o finalizador de pierna.',
    steps: [
      'Ajusta la almohadilla para que descanse justo encima de los tobillos.',
      'Alinea el eje de rotación de la rodilla con el eje de la máquina.',
      'Extiende las piernas con control hasta llegar al bloqueo horizontal.',
      'Pausa 1 segundo arriba apretando los cuádriceps y desciende en 3 segundos.'
    ],
    commonMistakes: [
      'Lanzar el peso con impulso brusco dañando el tendón rotuliano.',
      'Despegar las caderas del asiento (sujétate con fuerza de los agarres laterales).'
    ],
    tips: [
      'Mantén los dedos de los pies apuntando hacia ti (dorsiflexión) para mayor tensión en el cuádriceps.'
    ],
    targetRepsRange: '12 - 15 reps'
  },

  // --- FEMORALES / ISQUIOSURALES ---
  {
    id: 'peso-muerto-rumano-mancuernas',
    name: 'Peso Muerto Rumano (RDL) con Mancuernas',
    musclePrimary: 'femorales',
    musclesSecondary: ['gluteos', 'espalda', 'antebrazos'],
    equipment: 'mancuernas',
    difficulty: 'Intermedio',
    tier: 'S (Imprescindible)',
    whyBest:
      'Carga los isquiosurales en su longitud máxima de estiramiento desde la cadera. Las mancuernas permiten llevar el centro de gravedad pegado a las tibias sin chocar con las rodillas.',
    steps: [
      'Párate con los pies al ancho de las caderas, rodillas con ligera micro-flexión fija (unos 15°).',
      'Inicia el movimiento empujando las caderas hacia atrás como si quisieras tocar la pared con los glúteos.',
      'Baja las mancuernas pegadas a los muslos hasta sentir una tensión intensa en la parte posterior del muslo (generalmente media tibia).',
      'Vuelve a la vertical contrayendo glúteos e isquios sin arquear la espalda hacia atrás arriba.'
    ],
    commonMistakes: [
      'Doblar progresivamente las rodillas transformándolo en una sentadilla.',
      'Curvar la espalda lumbar por intentar que las mancuernas toquen el suelo.'
    ],
    tips: [
      'El rango termina cuando tus caderas no pueden ir más hacia atrás. Bajar más solo curva la columna.'
    ],
    targetRepsRange: '8 - 12 reps'
  },
  {
    id: 'curl-femoral-sentado',
    name: 'Curl Femoral Sentado en Máquina',
    musclePrimary: 'femorales',
    musclesSecondary: ['gemelos'],
    equipment: 'maquina',
    difficulty: 'Principiante',
    tier: 'S (Imprescindible)',
    whyBest:
      'La ciencia de hipertrofia ha demostrado que el curl sentado es superior al tumbado: al tener la cadera flexionada a 90°, los isquiosurales ya parten estirados en su inserción proximal, produciendo mayor hipertrofia.',
    steps: [
      'Ajusta el respaldo para que las rodillas queden alineadas con el eje de la máquina.',
      'Baja el rodillo superior sobre los muslos para fijar las piernas con total firmeza.',
      'Flexiona los talones hacia abajo y atrás contrayendo con fuerza los isquios.',
      'Regresa lentamente en 3 segundos resistiendo el estiramiento.'
    ],
    commonMistakes: [
      'Dejar el rodillo superior suelto, lo que permite que las caderas se eleven.',
      'Hacer repeticiones a toda velocidad sin control excéntrico.'
    ],
    tips: [
      'Sujétate con fuerza a los manillares del asiento para anclar la pelvis.'
    ],
    targetRepsRange: '10 - 15 reps'
  },

  // --- GLÚTEOS ---
  {
    id: 'hip-thrust-barra',
    name: 'Hip Thrust con Barra (Empuje de Cadera)',
    musclePrimary: 'gluteos',
    musclesSecondary: ['femorales', 'core'],
    equipment: 'barra',
    difficulty: 'Intermedio',
    tier: 'S (Imprescindible)',
    whyBest:
      'Genera el mayor pico de tensión muscular en el punto de acortamiento máximo del glúteo mayor. Es el ejercicio que permite mayor sobrecarga progresiva sin fatiga axial.',
    steps: [
      'Apoya la parte inferior de los omóplatos sobre el borde de un banco estable.',
      'Coloca una barra acolchada con protector sobre la pelvis.',
      'Pies separados al ancho de los hombros, de modo que en la posición alta las tibias queden totalmente verticales a 90°.',
      'Extiende las caderas empujando a través de los talones hasta alinear torso, cadera y rodillas.',
      'Aprieta los glúteos fuertemente arriba 2 segundos con la mirada fija al frente (no hacia el techo).'
    ],
    commonMistakes: [
      'Mirar hacia el techo e hiperextender la columna lumbar en lugar de rotar la pelvis (retroversión pélvica).',
      'Poner los pies demasiado lejos (activa más isquios) o demasiado cerca (sobrecarga cuádriceps).'
    ],
    tips: [
      'Mantén la barbilla pegada al pecho (mentón tucked in) para bloquear la zona lumbar.'
    ],
    targetRepsRange: '8 - 12 reps'
  },

  // --- CORE / ABDOMEN ---
  {
    id: 'elevaciones-piernas-colgado',
    name: 'Elevación de Piernas Colgado en Barra',
    musclePrimary: 'core',
    musclesSecondary: ['antebrazos'],
    equipment: 'peso_corporal',
    difficulty: 'Avanzado',
    tier: 'S (Imprescindible)',
    whyBest:
      'Desarrolla el recto abdominal completo y la fuerza del agarre. Al elevar la pelvis flexionando la columna, produce una contracción abdominal brutal sin compresión discal de suelo.',
    steps: [
      'Cuélgate de una barra con agarre prono y cuerpo quieto.',
      'Eleva las rodillas o piernas extendidas hacia el pecho.',
      'El secreto: no solo levantes los muslos, ¡gira la pelvis hacia arriba acercando el pubis a la barbilla!',
      'Desciende de forma controlada sin dejarte caer para evitar el balanceo.'
    ],
    commonMistakes: [
      'Mover solo las piernas desde la cadera (ejercicio de flexores de cadera/psoas, no de abdomen).',
      'Balancearse como un péndulo aprovechando el impulso.'
    ],
    tips: [
      'Si te balanceas, flexiona las rodillas primero y concéntrate en redondear la pelvis hacia tu esternón.'
    ],
    targetRepsRange: '10 - 15 reps'
  },
  {
    id: 'crunch-polea-alta',
    name: 'Crunch Abdominal en Polea Alta (Kneeling Cable Crunch)',
    musclePrimary: 'core',
    musclesSecondary: [],
    equipment: 'polea',
    difficulty: 'Principiante',
    tier: 'A (Excelente)',
    whyBest:
      'Permite aplicar sobrecarga progresiva cuantificable con placas al abdomen (el abdomen es un músculo como cualquier otro y responde mejor a 10-15 reps pesadas que a 100 abdominales sin peso).',
    steps: [
      'Arrodíllate frente a una polea alta sosteniendo los extremos de una cuerda junto a las orejas.',
      'Fija las caderas en su lugar (no te sientes sobre los talones).',
      'Flexiona la columna vertebral curvando la espalda hacia abajo hasta llevar los codos a los muslos.',
      'Exhala todo el aire en la contracción y siente el abdomen arder.',
      'Regresa lentamente sin dejar que las caderas se muevan.'
    ],
    commonMistakes: [
      'Flexionar la cadera sentándose hacia atrás en lugar de redondear la columna.',
      'Tirar de la cuerda con los brazos y hombros.'
    ],
    tips: [
      'Imagina enrollar tu torso como una persiana.'
    ],
    targetRepsRange: '12 - 15 reps'
  },

  // --- GEMELOS / PANTORRILLAS ---
  {
    id: 'elevacion-talones-pie',
    name: 'Elevación de Talones de Pie en Máquina',
    musclePrimary: 'gemelos',
    musclesSecondary: [],
    equipment: 'maquina',
    difficulty: 'Principiante',
    tier: 'S (Imprescindible)',
    whyBest:
      'Con la rodilla completamente extendida, el gastrocnemio (músculo superficial biarticular del gemelo) trabaja en su máxima capacidad de generación de fuerza y estiramiento.',
    steps: [
      'Apoya la punta de los pies en el escalón y los hombros bajo las almohadillas.',
      'Rodillas estiradas pero no hiperextendidas con bloqueo doloroso.',
      'Baja los talones lo más posible sintiendo un estiramiento profundo del tendón de Aquiles.',
      'Pausa 2 segundos en el fondo para disipar la elasticidad del tendón.',
      'Impúlsate sobre el dedo gordo del pie y mantén la contracción 1 segundo arriba.'
    ],
    commonMistakes: [
      'Rebotar rápidamente usando el rebote elástico del tendón sin activar las fibras musculares.',
      'Doblar las rodillas durante la subida.'
    ],
    tips: [
      'La pausa de 2 segundos en el fondo del estiramiento es lo que hace crecer los gemelos resistentes.'
    ],
    targetRepsRange: '10 - 15 reps'
  },

  // --- ANTEBRAZOS ---
  {
    id: 'curl-muneca-barra-banco',
    name: 'Curl de Muñeca con Barra en Banco (Flexores)',
    musclePrimary: 'antebrazos',
    musclesSecondary: [],
    equipment: 'barra',
    difficulty: 'Principiante',
    tier: 'A (Excelente)',
    whyBest:
      'Aislamiento directo para el compartimento flexor del antebrazo, mejorando el agarre en pesos muertos y el grosor del tercio inferior del brazo.',
    steps: [
      'Siéntate y apoya los antebrazos sobre los muslos o sobre un banco plano, dejando las muñecas colgando al borde.',
      'Agarra una barra con las palmas hacia arriba.',
      'Deja que la barra ruede ligeramente hacia las yemas de los dedos en la bajada.',
      'Cierra las manos y flexiona las muñecas hacia arriba tanto como sea posible.'
    ],
    commonMistakes: [
      'Levantar los codos y antebrazos del banco para ayudarse.',
      'Usar pesos excesivos con rango de recorrido corto.'
    ],
    tips: [
      'Alterna con curl de muñeca prono (palmas hacia abajo) para trabajar los extensores.'
    ],
    targetRepsRange: '12 - 18 reps'
  },

  // --- TRAPECIOS ---
  {
    id: 'encogimientos-banco-inclinado',
    name: 'Encogimientos con Mancuernas en Banco a 70° (Kelso Shrug)',
    musclePrimary: 'trapecios',
    musclesSecondary: ['hombros'],
    equipment: 'mancuernas',
    difficulty: 'Intermedio',
    tier: 'S (Imprescindible)',
    whyBest:
      'A diferencia de los encogimientos rectos de pie que solo tocan la parte superior del cuello, la inclinación a 70° alinea el movimiento con las fibras oblicuas del trapecio medio y superior sin chocar el acromion.',
    steps: [
      'Apóyate de frente en un banco inclinado a 70° sosteniendo un par de mancuernas pesadas.',
      'Deja caer los brazos rectos.',
      'Encoge los hombros hacia arriba y ligeramente hacia atrás, llevando las escápulas hacia las orejas y hacia la columna.',
      'Aguanta la contracción máxima durante 2 segundos.'
    ],
    commonMistakes: [
      'Rotar los hombros en círculos (innecesario y desgasta el manguito rotador).',
      'Flexionar los codos haciendo trampa con los bíceps.'
    ],
    tips: [
      'Usa straps para poder usar peso pesado sin que el agarre limite el ejercicio.'
    ],
    targetRepsRange: '10 - 14 reps'
  }
];

export const MUSCLE_GROUPS_META: {
  id: MuscleGroup;
  name: string;
  category: 'superior' | 'inferior' | 'core';
  description: string;
}[] = [
  { id: 'pecho', name: 'Pecho / Pectoral', category: 'superior', description: 'Haz clavicular, esternal y costal' },
  { id: 'espalda', name: 'Espalda / Dorsales', category: 'superior', description: 'Dorsal ancho, romboides y redondos' },
  { id: 'hombros', name: 'Hombros / Deltoides', category: 'superior', description: 'Cabezas lateral, anterior y posterior' },
  { id: 'biceps', name: 'Bíceps', category: 'superior', description: 'Cabeza larga, cabeza corta y braquial' },
  { id: 'triceps', name: 'Tríceps', category: 'superior', description: 'Cabeza larga, lateral y medial' },
  { id: 'trapecios', name: 'Trapecios', category: 'superior', description: 'Trapecio superior, medio e inferior' },
  { id: 'antebrazos', name: 'Antebrazos', category: 'superior', description: 'Flexores, extensores y braquiorradial' },
  { id: 'cuadriceps', name: 'Cuádriceps', category: 'inferior', description: 'Vasto externo, interno, intermedio y recto' },
  { id: 'femorales', name: 'Isquios / Femorales', category: 'inferior', description: 'Bíceps femoral, semitendinoso y semimembranoso' },
  { id: 'gluteos', name: 'Glúteos', category: 'inferior', description: 'Glúteo mayor, medio y menor' },
  { id: 'gemelos', name: 'Gemelos / Pantorrillas', category: 'inferior', description: 'Gastrocnemio y sóleo' },
  { id: 'core', name: 'Abdomen / Core', category: 'core', description: 'Recto abdominal, oblicuos y transverso' }
];

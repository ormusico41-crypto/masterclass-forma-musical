/**
 * Masterclass Interactiva: La Arquitectura de la Música
 * Colegio CIEDI - Departamento de Música / IB Music Diploma
 * Lógica Principal & Motor de Gamificación con Web Audio API
 */

// =============================================================================
// 1. GESTOR DE EFECTOS DE SONIDO & SÍNTESIS WEB AUDIO API
// =============================================================================
class SoundEffectsManager {
  constructor() {
    this.ctx = null;
  }

  // Inicialización diferida (Lazy initialization para cumplir con políticas del navegador)
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // 1. Sonido para Respuesta Correcta (Arpegio Ascendente Brillante)
  playCorrect() {
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle'; // Sonido suave y retro de consola clásica
    osc.connect(gain);
    gain.connect(this.ctx.destination);

    // Secuencia rápida de notas felices (Do6 -> Mi6 -> Sol6)
    osc.frequency.setValueAtTime(1046.50, now); // C6
    osc.frequency.setValueAtTime(1318.51, now + 0.08); // E6
    osc.frequency.setValueAtTime(1567.98, now + 0.16); // G6

    // Envolvente de volumen (Fade-out)
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    osc.start(now);
    osc.stop(now + 0.35);
  }

  // 2. Sonido para Respuesta Incorrecta (Zumbido Descendente Opaco)
  playIncorrect() {
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth'; // Onda de sierra para dar sensación de "error"
    osc.connect(gain);
    gain.connect(this.ctx.destination);

    // Deslizamiento de frecuencia hacia abajo
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.linearRampToValueAtTime(90, now + 0.25);

    // Envolvente rápida
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    osc.start(now);
    osc.stop(now + 0.25);
  }

  // 3. Fanfarria de Victoria - Tarjeta Verde (Sucesión de Acordes Mayores)
  playVictory() {
    this.init();
    const now = this.ctx.currentTime;
    const playNote = (freq, delay, duration, type = 'sine') => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + delay);
      gain.gain.setValueAtTime(0.1, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + duration);
    };

    // Notas del acorde triunfal (C5 -> E5 -> G5 -> C6 sostenido al final)
    playNote(523.25, 0.0, 0.15, 'triangle'); // C5
    playNote(659.25, 0.12, 0.15, 'triangle'); // E5
    playNote(783.99, 0.24, 0.15, 'triangle'); // G5
    playNote(1046.50, 0.36, 0.6, 'sine');    // C6 (Sostenido)
    playNote(1318.51, 0.36, 0.6, 'triangle'); // E6 (Armónico superior)
  }

  // 4. Sonido de Advertencia / Reintento - Tarjetas Amarilla y Roja (Acorde Caótico)
  playWarning() {
    this.init();
    const now = this.ctx.currentTime;
    const playNote = (freq, delay, duration) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + delay);
      gain.gain.setValueAtTime(0.12, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + duration);
    };

    // Intervalo disonante de tritono descendente (Efecto "game over" retro)
    playNote(220.00, 0.0, 0.2); // A3
    playNote(155.56, 0.18, 0.5); // D#3 (Tritono disonante de tensión)
  }

  // Sintetizador Didáctico de Motivos (Para escuchar ejemplos en la Unidad Teórica)
  playMotifSample(type) {
    this.init();
    const now = this.ctx.currentTime;
    const playTone = (freq, startOffset, dur, typeWave = 'triangle', vol = 0.15) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = typeWave;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(vol, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + dur);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + dur);
    };

    switch (type) {
      case 'tetico':
        // Motivo Tético: Golpe directo en el tiempo 1 (fuerte y acentuado)
        playTone(523.25, 0.0, 0.45, 'triangle', 0.22); // C5 (Dar - fuerte)
        playTone(587.33, 0.5, 0.22, 'sine', 0.14);    // D5
        playTone(659.25, 0.75, 0.22, 'sine', 0.14);   // E5
        playTone(523.25, 1.0, 0.5, 'triangle', 0.2);  // C5 (Conclusivo)
        break;

      case 'anacrusico':
        // Motivo Anacrúsico: Alzar ligero que desemboca en el tiempo 1
        playTone(392.00, 0.0, 0.15, 'sine', 0.1);     // G4 (Alzar - débil)
        playTone(440.00, 0.18, 0.15, 'sine', 0.12);   // A4 (Alzar - débil)
        playTone(493.88, 0.36, 0.15, 'sine', 0.14);   // B4 (Alzar - preparación)
        playTone(523.25, 0.55, 0.5, 'triangle', 0.24); // C5 (DAR - Tiempo 1 Fuerte)
        playTone(659.25, 1.1, 0.4, 'triangle', 0.18);  // E5
        break;

      case 'acefalo':
        // Motivo Acéfalo: Silencio en tiempo 1, entrada en contratiempo
        // (Silencio virtual en 0.0s)
        playTone(659.25, 0.28, 0.18, 'sine', 0.14);   // E5 (Contratiempo)
        playTone(587.33, 0.52, 0.18, 'sine', 0.14);   // D5
        playTone(523.25, 0.75, 0.45, 'triangle', 0.2); // C5
        break;

      case 'dar-alzar-balance':
        // Demostración de compensación: Alzar rápido -> Dar prolongado
        playTone(392.00, 0.0, 0.09, 'sine', 0.09); // Alzar rápido
        playTone(440.00, 0.1, 0.09, 'sine', 0.11);
        playTone(493.88, 0.2, 0.09, 'sine', 0.13);
        playTone(523.25, 0.32, 0.8, 'triangle', 0.25); // Dar prolongado con peso
        break;
    }
  }
}

// Instancia global de SFX
const sfx = new SoundEffectsManager();

// =============================================================================
// 2. BANCO OFICIAL DE 20 PREGUNTAS (Estrictamente de los Parámetros)
// =============================================================================
const quizQuestions = [
  {
    id: 1,
    question: "¿Cuál es la unidad musical más pequeña con significado propio e identidad definida en una composición?",
    options: [
      "La semifrase",
      "El motivo",
      "La célula rítmica",
      "El compás"
    ],
    correctIndex: 1,
    category: "Sintaxis Formal",
    explanation: "El motivo es la unidad sintáctica mínima e indivisible que posee significado musical propio, perfil melódico y diseño rítmico reconocible."
  },
  {
    id: 2,
    question: "¿A qué teórico de la música se le atribuye históricamente la teoría dinámica del \"Dar\" y el \"Alzar\"?",
    options: [
      "Arnold Schoenberg",
      "William Caplin",
      "Julio Bas",
      "Heinrich Schenker"
    ],
    correctIndex: 2,
    category: "Dinámica del Motivo",
    explanation: "El maestro Julio Bas desarrolló en su 'Tratado de la Forma Musical' la dinámica cinética del Alzar (impulso/levare) y el Dar (reposo/peso)."
  },
  {
    id: 3,
    question: "En el análisis del motivo, ¿qué representa físicamente el \"Dar\"?",
    options: [
      "El momento de impulso y despegue",
      "La anacrusa inicial",
      "La caída, el acento métrico y el peso de la pulsación",
      "El silencio de compás completo"
    ],
    correctIndex: 2,
    category: "Dinámica del Motivo",
    explanation: "El 'Dar' representa el punto de gravedad, estabilidad y resolución que coincide con el acento métrico o tiempo fuerte del compás."
  },
  {
    id: 4,
    question: "¿Qué tipo de figuras rítmicas suelen conformar usualmente la fase del \"Alzar\"?",
    options: [
      "Figuras de mayor duración y estabilidad",
      "Figuras de menor duración, rápidas y ligeras que generan impulso",
      "Redondas y blancas en compás de 4/4",
      "Silencios prolongados"
    ],
    correctIndex: 1,
    category: "Dinámica del Motivo",
    explanation: "El 'Alzar' utiliza figuras más rápidas y breves para acumular energía cinética y proyectar el movimiento hacia el Dar."
  },
  {
    id: 5,
    question: "Si un compositor escribe un \"Alzar\" muy prolongado y rápido, ¿cómo debe actuar el \"Dar\" para mantener la compensación de fuerzas del motivo?",
    options: [
      "El \"Dar\" debe eliminarse por completo",
      "El \"Dar\" debe acortarse proporcionalmente (caída en seco)",
      "El \"Dar\" debe durar exactamente el doble que el Alzar",
      "El compás debe cambiar de métrica automáticamente"
    ],
    correctIndex: 1,
    category: "Dinámica del Motivo",
    explanation: "La ley de compensación de Julio Bas estipula que a mayor longitud y energía acumulada en el Alzar, más breve y contundente debe ser el Dar."
  },
  {
    id: 6,
    question: "¿Cómo se clasifica un motivo cuya primera nota coincide exactamente con el acento métrico del primer tiempo del compás?",
    options: [
      "Anacrúsico",
      "Acéfalo",
      "Tético",
      "Mixto"
    ],
    correctIndex: 2,
    category: "Tipos de Ataque",
    explanation: "Un motivo tético ataca con contundencia en el primer tiempo del compás (Dar inicial sin preparación previa)."
  },
  {
    id: 7,
    question: "Un motivo que comienza en una parte débil del compás, sirviendo de anticipación o impulso para caer en el tiempo fuerte, es un motivo:",
    options: [
      "Tético",
      "Acéfalo",
      "Anacrúsico",
      "Cadencial"
    ],
    correctIndex: 2,
    category: "Tipos de Ataque",
    explanation: "El motivo anacrúsico inicia en el tiempo débil (Alzar) y se proyecta hacia la caída en el tiempo fuerte (Dar)."
  },
  {
    id: 8,
    question: "¿Qué define a un motivo \"Acéfalo\"?",
    options: [
      "Comienza antes de la barra de compás",
      "Comienza después del primer tiempo fuerte, el cual está ocupado por un silencio",
      "No tiene notas rítmicas",
      "Termina en un silencio de blanca"
    ],
    correctIndex: 1,
    category: "Tipos de Ataque",
    explanation: "Acéfalo significa 'sin cabeza': el primer tiempo fuerte está vacante por un silencio y el motivo entra en contratiempo o tiempo débil posterior."
  },
  {
    id: 9,
    question: "¿Cuál es la diferencia entre un motivo con terminación \"masculina\" y uno con terminación \"femenina\"?",
    options: [
      "El masculino es fuerte y tético; el femenino es suave y anacrúsico",
      "El masculino coincide con el acento métrico (conclusivo); el femenino termina después del acento en parte débil (suspensivo)",
      "No existe diferencia rítmica, solo lírica",
      "El masculino dura 4 compases y el femenino 2 compases"
    ],
    correctIndex: 1,
    category: "Tipos de Desinencia",
    explanation: "La terminación masculina concluye en el tiempo acentuado (fuerte y seco), mientras que la femenina se extiende hacia un tiempo débil posterior (suave y suspensiva)."
  },
  {
    id: 10,
    question: "En la jerarquía de la sintaxis musical, ¿qué estructura se forma al agrupar dos o más motivos?",
    options: [
      "Un período completo",
      "Una semifrase o inciso",
      "Una sección formal",
      "Un movimiento de sonata"
    ],
    correctIndex: 1,
    category: "Sintaxis Formal",
    explanation: "La agrupación de dos o más motivos conforma una semifrase o inciso, que típicamente abarca 2 compases en el fraseo clásico."
  },
  {
    id: 11,
    question: "¿Cuál es la extensión estándar típica de una Frase musical completa?",
    options: [
      "2 compases",
      "8 compases",
      "32 compases",
      "1 compás"
    ],
    correctIndex: 1,
    category: "Sintaxis Formal",
    explanation: "Una frase clásica estándar suele estructurarse en 8 compases (4 de antecedente y 4 de consecuente)."
  },
  {
    id: 12,
    question: "¿Qué estructura formal se asocia con la unión de un antecedente (pregunta suspensiva) y un consecuente (respuesta conclusiva)?",
    options: [
      "La oración (sentence)",
      "El período",
      "El rondó",
      "La suite"
    ],
    correctIndex: 1,
    category: "Sintaxis Formal",
    explanation: "El período musical es la estructura articulada por excelencia mediante el diálogo de pregunta (antecedente) y respuesta (consecuente)."
  },
  {
    id: 13,
    question: "En la música popular, ¿cuál es la función principal del \"Precoro\"?",
    options: [
      "Introducir los instrumentos solistas",
      "Conectar el verso con el coro introduciendo tensión y un nuevo patrón armónico",
      "Terminar la canción poco a poco con un fade-out",
      "Contar la narrativa lírica principal"
    ],
    correctIndex: 1,
    category: "Canción Popular",
    explanation: "El Precoro (build) actúa como rampa de propulsión armónica y rítmica elevando la tensión antes del estallido del coro."
  },
  {
    id: 14,
    question: "¿Qué sección de la canción popular funciona como el \"gancho\" principal, se repite idéntica y condensa el mensaje de la obra?",
    options: [
      "El verso",
      "El coro o estribillo",
      "La intro",
      "El puente"
    ],
    correctIndex: 1,
    category: "Canción Popular",
    explanation: "El Coro (Hook) es el epicentro temático, emocional y melódico más recordable de la canción popular."
  },
  {
    id: 15,
    question: "¿De qué palabra medieval alemana deriva históricamente el concepto de \"puente\" (bridge)?",
    options: [
      "Satz",
      "Barform",
      "Steg",
      "Periode"
    ],
    correctIndex: 2,
    category: "Canción Popular",
    explanation: "El término procede del alemán medieval 'Steg' (puente/pasarela), utilizado por los Meistersinger en las formas Barform para conectar secciones."
  },
  {
    id: 16,
    question: "La estructura musical que repite constantemente la misma sección melódica con letras diferentes (AAA...) se denomina:",
    options: [
      "Forma binaria (AB)",
      "Forma estrófica",
      "Rondó",
      "Forma Sonata"
    ],
    correctIndex: 1,
    category: "Formas Seccionales",
    explanation: "La Forma Estrófica (AAA...) mantiene invariable el esquema musical a través de las diferentes estrofas poéticas (ej. Amazing Grace)."
  },
  {
    id: 17,
    question: "¿Qué canción clásica de The Beatles es un ejemplo histórico del formulario de 32 compases en estructura AABA?",
    options: [
      "Yesterday",
      "Help!",
      "Come Together",
      "Yellow Submarine"
    ],
    correctIndex: 0,
    category: "Formas Seccionales",
    explanation: "'Yesterday' de Paul McCartney / The Beatles es una obra maestra de la forma AABA (Standard de 32 compases)."
  },
  {
    id: 18,
    question: "En un Rondó clásico, ¿qué letra representa al tema principal o estribillo que siempre retorna?",
    options: [
      "La letra B",
      "La letra C",
      "La letra A",
      "La letra D"
    ],
    correctIndex: 2,
    category: "Formas Seccionales",
    explanation: "En la estructura ABACADA del Rondó, la sección 'A' es el tema principal recurrente que alterna con los episodios contrastantes."
  },
  {
    id: 19,
    question: "¿Cuáles son las tres secciones que articulan por excelencia la Forma Sonata clásica?",
    options: [
      "Intro, Verso y Coro",
      "Exposición, Desarrollo y Reexposición",
      "Rondó, Minueto y Trío",
      "Semifrase, Frase y Período"
    ],
    correctIndex: 1,
    category: "Formas Seccionales",
    explanation: "La Forma Sonata se estructura dramáticamente en Exposición (presentación de temas A y B), Desarrollo (conflicto y modulación) y Reexposición (resolución en tónica)."
  },
  {
    id: 20,
    question: "Si un estudiante obtiene 15 aciertos de 20 preguntas correctas, ¿qué porcentaje de puntuación tiene y qué tarjeta de color recibirá en el reporte?",
    options: [
      "75% - Tarjeta Verde",
      "50% - Tarjeta Roja",
      "60% - Tarjeta Amarilla",
      "80% - Tarjeta Amarilla"
    ],
    correctIndex: 0,
    category: "Evaluación CIEDI",
    explanation: "15 aciertos equivalen al 75% (75 puntos), lo cual califica dentro del rango de Tarjeta Verde de Excelencia (70 a 100 puntos)."
  }
];

// =============================================================================
// 3. ESTADO DE LA APLICACIÓN & CONTROLADOR DEL QUIZ
// =============================================================================
const appState = {
  currentView: 'theory', // 'theory', 'lab', 'evaluation'
  studentData: {
    name: '',
    course: '',
    reflection: ''
  },
  quiz: {
    inProgress: false,
    currentQuestionIndex: 0,
    userAnswers: [], // Array de { questionId, selectedIndex, isCorrect }
    score: 0,
    isFinished: false
  }
};

// =============================================================================
// 4. INICIALIZACIÓN DEL DOM & EVENT LISTENERS
// =============================================================================
document.addEventListener('DOMContentLoaded', () => {
  setupNavigation();
  setupTheoryInteractions();
  setupListeningLab();
  setupAssessmentForm();
});

// Navegación entre las 3 vistas principales
function setupNavigation() {
  const navBtns = document.querySelectorAll('.nav-tab-btn');
  const views = {
    theory: document.getElementById('theory-view'),
    lab: document.getElementById('listening-lab-view'),
    evaluation: document.getElementById('evaluation-view')
  };

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetView = btn.dataset.view;
      switchView(targetView);
    });
  });
}

function switchView(viewName) {
  appState.currentView = viewName;
  const navBtns = document.querySelectorAll('.nav-tab-btn');
  navBtns.forEach(b => {
    if (b.dataset.view === viewName) {
      b.classList.add('nav-tab-active', 'border-amber-400');
    } else {
      b.classList.remove('nav-tab-active', 'border-amber-400');
    }
  });

  const viewElementIds = {
    theory: 'theory-view',
    lab: 'listening-lab-view',
    evaluation: 'evaluation-view'
  };

  Object.entries(viewElementIds).forEach(([key, elementId]) => {
    const el = document.getElementById(elementId);
    if (el) {
      if (key === viewName) {
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    }
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Exponer switchView globalmente para botones inline
window.switchView = switchView;

// =============================================================================
// 5. INTERACTIVIDAD DEL CENTRO TEÓRICO
// =============================================================================
function setupTheoryInteractions() {
  // Simulador de Compensación de Fuerzas (Dar vs Alzar)
  const slider = document.getElementById('alzar-slider');
  const alzarMeter = document.getElementById('alzar-meter');
  const darMeter = document.getElementById('dar-meter');
  const alzarValueLabel = document.getElementById('alzar-val-label');
  const darValueLabel = document.getElementById('dar-val-label');
  const playBalanceBtn = document.getElementById('btn-play-balance');

  if (slider && alzarMeter && darMeter) {
    slider.addEventListener('input', (e) => {
      const alzarVal = parseInt(e.target.value, 10);
      const darVal = 100 - alzarVal;
      
      alzarMeter.style.width = `${alzarVal}%`;
      darMeter.style.width = `${darVal}%`;
      
      if (alzarValueLabel) alzarValueLabel.textContent = `${alzarVal}%`;
      if (darValueLabel) darValueLabel.textContent = `${darVal}%`;
    });
  }

  if (playBalanceBtn) {
    playBalanceBtn.addEventListener('click', () => {
      sfx.playMotifSample('dar-alzar-balance');
    });
  }

  // Botones de reproducción para tipos de motivo
  const motifPlayBtns = document.querySelectorAll('.btn-play-motif');
  motifPlayBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const motifType = btn.dataset.motif;
      sfx.playMotifSample(motifType);
    });
  });

  // Acordeones Teóricos
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const content = header.nextElementSibling;
      const icon = header.querySelector('.accordion-icon');
      
      if (content.classList.contains('hidden')) {
        content.classList.remove('hidden');
        if (icon) icon.style.transform = 'rotate(180deg)';
      } else {
        content.classList.add('hidden');
        if (icon) icon.style.transform = 'rotate(0deg)';
      }
    });
  });
}

// =============================================================================
// 6. LABORATORIO DE ESCUCHA Y ANÁLISIS VISUAL
// =============================================================================
function setupListeningLab() {
  const formCards = document.querySelectorAll('.form-visual-card');
  formCards.forEach(card => {
    const blocks = card.querySelectorAll('.form-block-interactive');
    blocks.forEach(block => {
      block.addEventListener('click', () => {
        blocks.forEach(b => b.classList.remove('ring-4', 'ring-amber-400', 'scale-110'));
        block.classList.add('ring-4', 'ring-amber-400', 'scale-110');
      });
    });
  });
}

// =============================================================================
// 7. ZONA DE EVALUACIÓN GAMIFICADA & REGISTRO
// =============================================================================
function setupAssessmentForm() {
  const nameInput = document.getElementById('student-name');
  const courseSelect = document.getElementById('student-course');
  const reflectionInput = document.getElementById('student-reflection');
  const startBtn = document.getElementById('btn-start-quiz');

  if (startBtn) {
    startBtn.addEventListener('click', (e) => {
      e.preventDefault();
      
      const rawName = nameInput ? nameInput.value.trim() : '';
      const rawCourse = courseSelect ? courseSelect.value : '';
      const rawReflection = reflectionInput ? reflectionInput.value.trim() : '';

      // Si no ha ingresado nombre o curso, asignar valores amigables por defecto
      appState.studentData.name = rawName.length > 0 ? rawName : 'Estudiante CIEDI';
      appState.studentData.course = rawCourse.length > 0 ? rawCourse : 'Bachillerato';
      appState.studentData.reflection = rawReflection.length > 0 
        ? rawReflection 
        : 'Comprensión y análisis del plano arquitectónico, jerarquía sintáctica y formas seccionales de la música.';

      // Inicializar contexto Web Audio en la primera interacción
      sfx.init();

      // Iniciar Quiz
      startQuiz();
    });
  }

  // Botón de reintento
  const retryBtn = document.getElementById('btn-retry-quiz');
  if (retryBtn) {
    retryBtn.addEventListener('click', resetQuiz);
  }

  // Botón de Descarga Directa en PDF
  const downloadPdfBtn = document.getElementById('btn-download-pdf');
  if (downloadPdfBtn) {
    downloadPdfBtn.addEventListener('click', downloadPDFReport);
  }

  // Botón de impresión / Vista Previa
  const printBtn = document.getElementById('btn-print-report');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
}

// Función para generar y descargar directamente el archivo PDF
function downloadPDFReport() {
  const reportElement = document.getElementById('report-card-container');
  const downloadBtn = document.getElementById('btn-download-pdf');
  
  if (!reportElement) return;

  const originalBtnText = downloadBtn ? downloadBtn.innerHTML : '';
  if (downloadBtn) {
    downloadBtn.disabled = true;
    downloadBtn.innerHTML = `<span>⏳</span><span>Generando PDF...</span>`;
  }

  // Nombre formateado para el archivo descargable
  const studentName = appState.studentData.name || 'Estudiante';
  const cleanName = studentName.trim().replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_áéíóúÁÉÍÓÚñÑ]/g, '');
  const fileName = `Reporte_Forma_Musical_CIEDI_${cleanName}.pdf`;

  // Comprobar si la librería html2pdf está cargada
  if (typeof html2pdf !== 'undefined') {
    const opt = {
      margin: [6, 6, 6, 6],
      filename: fileName,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2, 
        useCORS: true, 
        backgroundColor: '#0F1E36',
        logging: false 
      },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    };

    html2pdf().set(opt).from(reportElement).save().then(() => {
      if (downloadBtn) {
        downloadBtn.disabled = false;
        downloadBtn.innerHTML = `<span>✓</span><span>¡PDF Guardado!</span>`;
        setTimeout(() => {
          downloadBtn.innerHTML = originalBtnText;
        }, 3000);
      }
    }).catch(err => {
      console.warn('Fallo al generar con html2pdf, abriendo diálogo de impresión nativo:', err);
      window.print();
      if (downloadBtn) {
        downloadBtn.disabled = false;
        downloadBtn.innerHTML = originalBtnText;
      }
    });
  } else {
    // Si la librería no cargó por falta de conexión, abrir diálogo nativo
    window.print();
    if (downloadBtn) {
      downloadBtn.disabled = false;
      downloadBtn.innerHTML = originalBtnText;
    }
  }
}

// Iniciar Quiz
function startQuiz() {
  appState.quiz.inProgress = true;
  appState.quiz.currentQuestionIndex = 0;
  appState.quiz.userAnswers = [];
  appState.quiz.score = 0;
  appState.quiz.isFinished = false;

  document.getElementById('registration-card').classList.add('hidden');
  document.getElementById('results-report-zone').classList.add('hidden');
  document.getElementById('quiz-active-zone').classList.remove('hidden');

  renderCurrentQuestion();
}

// Renderizar Pregunta Actual
function renderCurrentQuestion() {
  const qIndex = appState.quiz.currentQuestionIndex;
  const qData = quizQuestions[qIndex];
  const totalQ = quizQuestions.length;

  // Actualizar Contador y Barra de Progreso
  const progressPercent = Math.round(((qIndex) / totalQ) * 100);
  const progressBar = document.getElementById('quiz-progress-bar');
  const progressText = document.getElementById('quiz-progress-text');
  const questionNumberBadge = document.getElementById('quiz-question-number');

  if (progressBar) progressBar.style.width = `${progressPercent}%`;
  if (progressText) progressText.textContent = `Pregunta ${qIndex + 1} de ${totalQ}`;
  if (questionNumberBadge) questionNumberBadge.textContent = `Categoría: ${qData.category}`;

  // Pregunta
  const questionTitle = document.getElementById('quiz-question-title');
  if (questionTitle) questionTitle.textContent = qData.question;

  // Renderizar opciones
  const optionsContainer = document.getElementById('quiz-options-container');
  optionsContainer.innerHTML = '';

  const optionLetters = ['a', 'b', 'c', 'd'];

  qData.options.forEach((optText, idx) => {
    const btn = document.createElement('button');
    btn.className = 'w-full text-left p-4 rounded-xl glass-card flex items-center justify-between border border-slate-700 hover:border-amber-400 hover:scale-[1.02] transition-all duration-200 group text-slate-100 font-medium focus:outline-none';
    btn.innerHTML = `
      <div class="flex items-center space-x-3">
        <span class="w-8 h-8 rounded-lg bg-navy-deep/80 border border-amber-400/40 text-amber-300 font-bold flex items-center justify-center text-sm group-hover:bg-amber-400 group-hover:text-navy-deep transition-colors">
          ${optionLetters[idx].toUpperCase()}
        </span>
        <span class="text-base">${optText}</span>
      </div>
      <span class="opt-status-icon text-lg hidden"></span>
    `;

    btn.addEventListener('click', () => handleOptionSelection(btn, idx, qData));
    optionsContainer.appendChild(btn);
  });
}

// Manejar selección de opción
function handleOptionSelection(selectedBtn, selectedIndex, questionData) {
  const isCorrect = selectedIndex === questionData.correctIndex;
  const allOptionBtns = document.querySelectorAll('#quiz-options-container button');

  // Deshabilitar todos los botones para evitar doble clic
  allOptionBtns.forEach(b => b.disabled = true);

  if (isCorrect) {
    // ACIERTO: Efecto Success Pop-in + SFX Feliz
    selectedBtn.classList.add('animate-success');
    const statusIcon = selectedBtn.querySelector('.opt-status-icon');
    if (statusIcon) {
      statusIcon.innerHTML = '✓';
      statusIcon.classList.remove('hidden');
      statusIcon.classList.add('text-emerald-400', 'font-bold');
    }
    sfx.playCorrect();
    appState.quiz.score += 5; // 5 puntos por acierto
  } else {
    // ERROR: Efecto Shake + SFX Sierra
    selectedBtn.classList.add('animate-shake');
    const statusIcon = selectedBtn.querySelector('.opt-status-icon');
    if (statusIcon) {
      statusIcon.innerHTML = '✗';
      statusIcon.classList.remove('hidden');
      statusIcon.classList.add('text-rose-400', 'font-bold');
    }
    sfx.playIncorrect();

    // Resaltar la respuesta correcta con borde verde tenue
    const correctBtn = allOptionBtns[questionData.correctIndex];
    if (correctBtn) {
      correctBtn.classList.add('border-emerald-500/80', 'bg-emerald-950/30');
    }
  }

  // Guardar en el historial del estudiante
  appState.quiz.userAnswers.push({
    questionId: questionData.id,
    questionText: questionData.question,
    selectedOption: questionData.options[selectedIndex],
    correctOption: questionData.options[questionData.correctIndex],
    isCorrect: isCorrect,
    explanation: questionData.explanation,
    category: questionData.category
  });

  // Pausa pedagógica breve antes de la siguiente pregunta (1.1 segundos)
  setTimeout(() => {
    appState.quiz.currentQuestionIndex++;
    if (appState.quiz.currentQuestionIndex < quizQuestions.length) {
      renderCurrentQuestion();
    } else {
      finishQuiz();
    }
  }, 1100);
}

// Finalizar Quiz y Generar Reporte Dinámico
function finishQuiz() {
  appState.quiz.inProgress = false;
  appState.quiz.isFinished = true;

  document.getElementById('quiz-active-zone').classList.add('hidden');
  const resultsZone = document.getElementById('results-report-zone');
  resultsZone.classList.remove('hidden');

  const totalPoints = appState.quiz.score; // Max 100
  const correctCount = appState.quiz.userAnswers.filter(a => a.isCorrect).length;
  const percentage = Math.round((totalPoints / 100) * 100);

  // Inyectar datos del estudiante
  document.getElementById('report-student-name').textContent = appState.studentData.name;
  document.getElementById('report-student-course').textContent = appState.studentData.course;
  document.getElementById('report-student-reflection').textContent = `"${appState.studentData.reflection}"`;
  document.getElementById('report-date').textContent = new Date().toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  // Elementos de la Tarjeta
  const cardContainer = document.getElementById('report-card-container');
  const badgeContainer = document.getElementById('report-badge-container');
  const titleElement = document.getElementById('report-result-title');
  const messageElement = document.getElementById('report-result-message');
  const scoreBadge = document.getElementById('report-score-display');
  const scorePercent = document.getElementById('report-score-percentage');

  scoreBadge.textContent = `${totalPoints} / 100 pts`;
  scorePercent.textContent = `Aciertos: ${correctCount} de 20 (${percentage}%)`;

  // Limpiar clases previas
  cardContainer.className = 'rounded-3xl p-8 transition-all duration-500 shadow-2xl relative overflow-hidden print-certificate-container';

  // Lógica de Triada de Calificación (Verde / Amarilla / Roja)
  if (totalPoints >= 70) {
    // 🟢 TARJETA VERDE (70 - 100 pts): Nivel Sobresaliente
    cardContainer.classList.add('report-card-green');
    titleElement.textContent = "¡Nivel Sobresaliente: Arquitecto del Sonido!";
    titleElement.className = "text-2xl md:text-3xl font-extrabold text-emerald-300 font-serif";
    messageElement.textContent = "¡Excelente nivel, Arquitecto del Sonido! Has dominado las estructuras sintácticas, el análisis del motivo y las grandes formas musicales.";
    messageElement.className = "text-emerald-100 text-base md:text-lg leading-relaxed mt-2";
    
    badgeContainer.innerHTML = `
      <div class="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-4xl shadow-lg shadow-emerald-500/30 glow-gold-pulse">
        🏆
      </div>
      <span class="text-xs uppercase tracking-widest font-bold text-emerald-400 mt-2 block">Dominio Sobresaliente</span>
    `;

    // Audio de Victoria + Confeti
    sfx.playVictory();
    triggerConfettiShower();

  } else if (totalPoints >= 51) {
    // 🟡 TARJETA AMARILLA (51 - 69 pts): Nivel En Desarrollo
    cardContainer.classList.add('report-card-yellow');
    titleElement.textContent = "Nivel En Desarrollo: Compensando Fuerzas";
    titleElement.className = "text-2xl md:text-3xl font-extrabold text-amber-300 font-serif";
    messageElement.textContent = "¡Buen intento! Estás compensando tus fuerzas como el Dar y el Alzar. Te recomendamos repasar los tipos de ataque motívico y las formas de 32 compases.";
    messageElement.className = "text-amber-100 text-base md:text-lg leading-relaxed mt-2";

    badgeContainer.innerHTML = `
      <div class="w-20 h-20 rounded-full bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center text-4xl shadow-lg shadow-amber-500/30">
        ⚖️
      </div>
      <span class="text-xs uppercase tracking-widest font-bold text-amber-400 mt-2 block">En Desarrollo</span>
    `;

    // Audio de advertencia
    sfx.playWarning();

  } else {
    // 🔴 TARJETA ROJA (<= 50 pts): Requiere Revisión
    cardContainer.classList.add('report-card-red');
    titleElement.textContent = "Requiere Revisión: Repaso Fundamental";
    titleElement.className = "text-2xl md:text-3xl font-extrabold text-rose-300 font-serif";
    messageElement.textContent = "Requiere revisión. Te recomendamos repasar en el Centro Teórico los conceptos fundamentales del motivo, la teoría de Julio Bas y la sintaxis formal antes de reintentar.";
    messageElement.className = "text-rose-100 text-base md:text-lg leading-relaxed mt-2";

    badgeContainer.innerHTML = `
      <div class="w-20 h-20 rounded-full bg-rose-500/20 border-2 border-rose-400 flex items-center justify-center text-4xl shadow-lg shadow-rose-500/30">
        📖
      </div>
      <span class="text-xs uppercase tracking-widest font-bold text-rose-400 mt-2 block">Repaso Requerido</span>
    `;

    // Audio de advertencia
    sfx.playWarning();
  }

  // Renderizar desglose pedagógico de preguntas
  renderPedagogicalBreakdown();
  resultsZone.scrollIntoView({ behavior: 'smooth' });
}

// Desglose Pedagógico de Respuestas
function renderPedagogicalBreakdown() {
  const container = document.getElementById('pedagogical-breakdown-list');
  if (!container) return;

  container.innerHTML = '';

  appState.quiz.userAnswers.forEach((ans, i) => {
    const item = document.createElement('div');
    item.className = `p-4 rounded-xl border ${ans.isCorrect ? 'bg-emerald-950/20 border-emerald-500/30' : 'bg-rose-950/20 border-rose-500/30'} flex flex-col space-y-2`;
    item.innerHTML = `
      <div class="flex items-start justify-between">
        <span class="font-bold text-sm text-slate-200">Pregunta ${i + 1} (${ans.category}):</span>
        <span class="text-xs font-semibold px-2 py-0.5 rounded ${ans.isCorrect ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}">
          ${ans.isCorrect ? '✓ Correcta (+5 pts)' : '✗ Incorrecta (0 pts)'}
        </span>
      </div>
      <p class="text-slate-300 text-sm">${ans.questionText}</p>
      <div class="text-xs space-y-1 mt-1">
        <p class="text-slate-400">Tu selección: <span class="${ans.isCorrect ? 'text-emerald-300 font-medium' : 'text-rose-300 line-through'}">${ans.selectedOption}</span></p>
        ${!ans.isCorrect ? `<p class="text-emerald-300 font-medium">Respuesta correcta: ${ans.correctOption}</p>` : ''}
        <p class="text-amber-200/90 italic pt-1 border-t border-slate-700/50">💡 Explicación: ${ans.explanation}</p>
      </div>
    `;
    container.appendChild(item);
  });
}

// Lluvia de Confeti Visual
function triggerConfettiShower() {
  const container = document.getElementById('confetti-canvas-container');
  if (!container) return;

  container.innerHTML = '';
  const colors = ['#D4AF37', '#10B981', '#38BDF8', '#F59E0B', '#FFFFFF'];
  const confettiCount = 50;

  for (let i = 0; i < confettiCount; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = `${2 + Math.random() * 2.5}s`;
    piece.style.animationDelay = `${Math.random() * 1.5}s`;
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    container.appendChild(piece);
  }

  setTimeout(() => {
    container.innerHTML = '';
  }, 6000);
}

// Reiniciar Quiz
function resetQuiz() {
  appState.quiz.inProgress = false;
  appState.quiz.currentQuestionIndex = 0;
  appState.quiz.userAnswers = [];
  appState.quiz.score = 0;
  appState.quiz.isFinished = false;

  document.getElementById('results-report-zone').classList.add('hidden');
  document.getElementById('quiz-active-zone').classList.add('hidden');
  document.getElementById('registration-card').classList.remove('hidden');

  document.getElementById('registration-card').scrollIntoView({ behavior: 'smooth' });
}

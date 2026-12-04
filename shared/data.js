// Shared realistic dataset & localStorage state engine for PistaYa demos
window.PISTA_SPORTS = [
  { id: 'all', name: 'Todos' },
  { id: 'futsal', name: 'Fútbol Sala' },
  { id: 'futbol7', name: 'Fútbol 7' },
  { id: 'baloncesto', name: 'Baloncesto' },
  { id: 'padel', name: 'Pádel' },
  { id: 'voley', name: 'Vóley' }
];

window.PISTA_WEEKS = [
  {
    id: 'this',
    label: 'Esta semana',
    days: [
      { id: 'vie', short: 'Vie', num: '4', full: 'Viernes 4 Dic' },
      { id: 'sab', short: 'Sáb', num: '5', full: 'Sábado 5 Dic' },
      { id: 'dom', short: 'Dom', num: '6', full: 'Domingo 6 Dic' }
    ]
  },
  {
    id: 'next',
    label: 'Próxima semana',
    days: [
      { id: 'lun', short: 'Lun', num: '7', full: 'Lunes 7 Dic' },
      { id: 'mar', short: 'Mar', num: '8', full: 'Martes 8 Dic' },
      { id: 'mie', short: 'Mié', num: '9', full: 'Miércoles 9 Dic' },
      { id: 'jue', short: 'Jue', num: '10', full: 'Jueves 10 Dic' },
      { id: 'vie2', short: 'Vie', num: '11', full: 'Viernes 11 Dic' }
    ]
  }
];

const INITIAL_MATCHES = [
  {
    id: 'm1',
    sport: 'futsal',
    title: 'Pachanga Fútbol Sala 5v5',
    week: 'this',
    day: 'vie',
    time: '19:00',
    duration: '60 min',
    venue: 'Polideportivo La Chopera · Pista 2',
    district: 'Retiro, Madrid',
    surface: 'indoor',
    organizer: 'Carlos M.',
    courtNote: 'Alquiler de pista gestionado por Carlos (5€ por jugador en mano o Bizum). Lleva petos de respaldo.',
    rules: [
      'Cambios volantes cada 7 minutos para jugar todos por igual.',
      'Sin entradas fuertes a ras de suelo; nivel intermedio.',
      'Llegar 10 min antes para calentar y confirmar porteros.'
    ],
    maxPerTeam: 5,
    teamWhite: ['Carlos M.', 'Javier R.', 'Diego S.', 'Marta G.'],
    teamNavy: ['Adrián L.', 'Raúl P.', 'Santi V.', 'Nico T.'],
    userTeam: null,
    status: 'active',
    alert: null,
    chat: [
      { id: 'c1', sender: 'Carlos M.', role: 'organizer', time: '14:15', type: 'normal', text: 'Pista 2 confirmada y pagada. Recordad traer zapatilla de suela lisa.' },
      { id: 'c2', sender: 'Adrián L.', role: 'player', time: '15:02', type: 'normal', text: 'Voy con camiseta azul oscuro, llevo un balón extra por si acaso.' },
      { id: 'c3', sender: 'Marta G.', role: 'player', time: '16:20', type: 'normal', text: 'Genial, nos faltan 2 plazas (1 blanco y 1 azul).' }
    ]
  },
  {
    id: 'm2',
    sport: 'futbol7',
    title: 'Fútbol 7 Nocturno Césped',
    week: 'this',
    day: 'vie',
    time: '20:30',
    duration: '75 min',
    venue: 'Campos Municipales Orcasitas · Campo B',
    district: 'Usera, Madrid',
    surface: 'outdoor',
    organizer: 'Héctor V.',
    courtNote: 'Campo alquilado por Héctor (6€). Lleva petos por si alguien olvida camiseta.',
    rules: [
      'Césped artificial: solo multitaco (AG/TF), prohibido taco de aluminio.',
      'Partido amistoso con ritmo alto, sin fuera de juego.',
      'Respetar la hora de cierre de focos (21:45).'
    ],
    maxPerTeam: 7,
    teamWhite: ['Héctor V.', 'Pablo D.', 'Iván C.', 'Álvaro N.', 'Rubén F.', 'Tomi K.'],
    teamNavy: ['Sergio B.', 'Dani O.', 'Lucas M.', 'Jordi E.', 'Óscar H.', 'Manu A.'],
    userTeam: null,
    status: 'rain_risk',
    alert: {
      level: 'warning',
      title: 'AVISO POR LLUVIA · PISTA AL AIRE LIBRE',
      message: 'Previsión de lluvia moderada a las 20:00 (75%). Si a las 19:15 sigue lloviendo, Héctor confirmará cancelación aquí en el chat.',
      updatedAt: 'Hace 18 min'
    },
    chat: [
      { id: 'c4', sender: 'Héctor V.', role: 'organizer', time: '17:40', type: 'alert', text: 'AVISO LLUVIA: Dan agua a las 20:00 en campo abierto. Decidimos a las 19:15 en este chat si se suspende para no mojarse en balde.' },
      { id: 'c5', sender: 'Sergio B.', role: 'player', time: '17:52', type: 'normal', text: 'Perfecto, estoy atento al móvil antes de salir de casa.' }
    ]
  },
  {
    id: 'm3',
    sport: 'baloncesto',
    title: 'Basket 5x5 Toda Cancha',
    week: 'this',
    day: 'vie',
    time: '21:00',
    duration: '60 min',
    venue: 'Pabellón Canal · Pista Central',
    district: 'Chamberí, Madrid',
    surface: 'indoor',
    organizer: 'Elena P.',
    courtNote: 'Pista cubierta reservada por Elena (4,50€). Tiene petos azules de emergencia.',
    rules: [
      'Partidos a 21 puntos o 15 minutos, ganador sigue.',
      'Autoarbitraje limpio: quien recibe la falta la canta.',
      'Suela limpia para parqué.'
    ],
    maxPerTeam: 5,
    teamWhite: ['Elena P.', 'Marcos J.', 'Hugo R.', 'Sofía L.'],
    teamNavy: ['David M.', 'Álex G.', 'Bruno C.'],
    userTeam: null,
    status: 'active',
    alert: null,
    chat: [
      { id: 'c6', sender: 'Elena P.', role: 'organizer', time: '13:05', type: 'normal', text: 'Pista cubierta, así que cero problema con el tiempo hoy.' }
    ]
  },
  {
    id: 'm4',
    sport: 'padel',
    title: 'Pádel Nivel Medio · Mixto',
    week: 'this',
    day: 'sab',
    time: '10:30',
    duration: '90 min',
    venue: 'Club Pádel Río · Pista Cristal 4',
    district: 'Arganzuela, Madrid',
    surface: 'outdoor',
    organizer: 'Laura T.',
    courtNote: 'Reserva a nombre de Laura (7€ por persona). Al aire libre.',
    rules: [
      'Nivel Playtomic orientativo 2.5 - 3.5.',
      'Punto de oro en 40-40 para agilizar sets.',
      'Bolas nuevas incluidas por la organizadora.'
    ],
    maxPerTeam: 2,
    teamWhite: ['Laura T.', 'Jorge A.'],
    teamNavy: ['Nuria S.'],
    userTeam: null,
    status: 'cancelled',
    alert: {
      level: 'cancelled',
      title: 'PARTIDO CANCELADO POR LLUVIA',
      message: 'La pista exterior está encharcada y el club ha cerrado pistas descubiertas esta mañana. Se mueve al lunes 19:30 (indoor).',
      updatedAt: 'Hace 42 min'
    },
    chat: [
      { id: 'c7', sender: 'Laura T.', role: 'organizer', time: '09:10', type: 'cancel', text: 'CANCELADO: El club acaba de avisar que las pistas exteriores están mojadas y peligrosas. No vengáis, abro partido nuevo para el lunes.' },
      { id: 'c8', sender: 'Nuria S.', role: 'player', time: '09:14', type: 'normal', text: '¡Gracias por avisar tan rápido! Me apunto al del lunes.' }
    ]
  },
  {
    id: 'm5',
    sport: 'futsal',
    title: 'Fútbol Sala Mañanero',
    week: 'this',
    day: 'sab',
    time: '11:30',
    duration: '60 min',
    venue: 'CDM Daoíz y Velarde · Pabellón',
    district: 'Pacífico, Madrid',
    surface: 'indoor',
    organizer: 'Andrés G.',
    courtNote: 'Alquiler cubierto por Andrés (4€). Lleva petos por si hace falta.',
    rules: [
      'Rotación de portero cada gol o cada 5 minutos.',
      'Buen rollo, ritmo tranquilo de sábado.'
    ],
    maxPerTeam: 5,
    teamWhite: ['Andrés G.', 'Paco L.', 'Samu R.'],
    teamNavy: ['Fer M.', 'Kike D.', 'Iker S.', 'Tito B.'],
    userTeam: null,
    status: 'active',
    alert: null,
    chat: [
      { id: 'c9', sender: 'Andrés G.', role: 'organizer', time: 'Ayer', type: 'normal', text: 'Quedan 3 huecos (2 en equipo blanco y 1 en azul oscuro).' }
    ]
  },
  {
    id: 'm6',
    sport: 'voley',
    title: 'Vóley 6v6 Red Oficial',
    week: 'this',
    day: 'dom',
    time: '18:00',
    duration: '90 min',
    venue: 'Polideportivo Marqués de Samaranch',
    district: 'Imperial, Madrid',
    surface: 'indoor',
    organizer: 'Clara R.',
    courtNote: 'Pista reservada por Clara (4€). Red montada a altura mixta.',
    rules: [
      'Rotación obligatoria tras recuperar saque.',
      'Mínimo saber recepcionar y colocar en 3 toques.'
    ],
    maxPerTeam: 6,
    teamWhite: ['Clara R.', 'Mateo P.', 'Irene V.', 'Noa D.', 'Pol M.'],
    teamNavy: ['Gabi F.', 'Sara T.', 'Luis C.', 'Alba N.'],
    userTeam: null,
    status: 'active',
    alert: null,
    chat: [
      { id: 'c10', sender: 'Clara R.', role: 'organizer', time: 'Ayer', type: 'normal', text: 'Traed camiseta blanca o azul oscuro según el equipo que elijáis.' }
    ]
  },
  {
    id: 'm7',
    sport: 'futsal',
    title: 'Fútbol Sala Lunes Post-Oficina',
    week: 'next',
    day: 'lun',
    time: '19:30',
    duration: '60 min',
    venue: 'Polideportivo La Chopera · Pista 1',
    district: 'Retiro, Madrid',
    surface: 'indoor',
    organizer: 'Carlos M.',
    courtNote: 'Alquiler reservado por Carlos (5€). Petos disponibles en mochila.',
    rules: [
      'Puntualidad estricta, la luz salta a las 20:30.',
      'Nivel intermedio, sin faltas innecesarias.'
    ],
    maxPerTeam: 5,
    teamWhite: ['Carlos M.', 'Diego S.', 'Raúl P.'],
    teamNavy: ['Adrián L.', 'Nico T.'],
    userTeam: null,
    status: 'active',
    alert: null,
    chat: [
      { id: 'c11', sender: 'Carlos M.', role: 'organizer', time: 'Hoy', type: 'normal', text: 'Abrimos convocatoria para arrancar bien la semana.' }
    ]
  },
  {
    id: 'm8',
    sport: 'futbol7',
    title: 'Fútbol 7 Entre Semana',
    week: 'next',
    day: 'mar',
    time: '20:00',
    duration: '60 min',
    venue: 'Instalación Deportiva Vallehermoso',
    district: 'Chamberí, Madrid',
    surface: 'outdoor',
    organizer: 'Héctor V.',
    courtNote: 'Campo alquilado por Héctor (6€). Lleva petos de respaldo.',
    rules: [
      'Botas multitaco recomendadas.',
      'Confirmar asistencia antes del martes a las 15:00.'
    ],
    maxPerTeam: 7,
    teamWhite: ['Héctor V.', 'Pablo D.', 'Iván C.', 'Álvaro N.'],
    teamNavy: ['Sergio B.', 'Dani O.', 'Lucas M.'],
    userTeam: null,
    status: 'active',
    alert: null,
    chat: [
      { id: 'c12', sender: 'Héctor V.', role: 'organizer', time: 'Hoy', type: 'normal', text: 'De momento dan despejado para el martes, ¡apuntaos!' }
    ]
  },
  {
    id: 'm9',
    sport: 'baloncesto',
    title: 'Basket 3x3 + 5x5 Exterior',
    week: 'next',
    day: 'mie',
    time: '19:00',
    duration: '75 min',
    venue: 'Canchas Parque Santander · Pista 3',
    district: 'Chamberí, Madrid',
    surface: 'outdoor',
    organizer: 'Elena P.',
    courtNote: 'Reserva municipal gestionada por Elena (3€).',
    rules: [
      'Si somos 10 jugamos 5x5; si somos 6-8 jugamos 3x3.',
      'Respetar el color elegido para no liar los pases.'
    ],
    maxPerTeam: 5,
    teamWhite: ['Elena P.', 'Marcos J.'],
    teamNavy: ['David M.', 'Álex G.'],
    userTeam: null,
    status: 'rain_risk',
    alert: {
      level: 'warning',
      title: 'POSIBLE CAMBIO DE PISTA · VIENEN CHUBASCOS',
      message: 'AEMET marca probabilidad de lluvia el miércoles por la tarde. Si empeora, avisaremos con 3h de antelación para pasar a cubierta.',
      updatedAt: 'Hoy 10:00'
    },
    chat: [
      { id: 'c13', sender: 'Elena P.', role: 'organizer', time: '10:00', type: 'alert', text: 'AVISO: Atentos al tiempo del miércoles, si llueve intentaremos mover a pabellón.' }
    ]
  },
  {
    id: 'm10',
    sport: 'padel',
    title: 'Pádel Indoor Post-Lluvia',
    week: 'next',
    day: 'jue',
    time: '20:30',
    duration: '90 min',
    venue: 'Indoor Pádel Méndez Álvaro · Pista 6',
    district: 'Arganzuela, Madrid',
    surface: 'indoor',
    organizer: 'Laura T.',
    courtNote: 'Pista cubierta reservada por Laura (8€).',
    rules: [
      'Nivel 2.5 - 3.5, partido equilibrado.',
      'Calentamiento de 5 minutos y 3 sets.'
    ],
    maxPerTeam: 2,
    teamWhite: ['Laura T.'],
    teamNavy: ['Nuria S.'],
    userTeam: null,
    status: 'active',
    alert: null,
    chat: [
      { id: 'c14', sender: 'Laura T.', role: 'organizer', time: 'Hoy', type: 'normal', text: 'Esta vez indoor 100% asegurada.' }
    ]
  },
  {
    id: 'm11',
    sport: 'futsal',
    title: 'Fútbol Sala Viernes Noche',
    week: 'next',
    day: 'vie2',
    time: '21:00',
    duration: '60 min',
    venue: 'CDM Pradillo · Pabellón Cubierto',
    district: 'Chamartín, Madrid',
    surface: 'indoor',
    organizer: 'Andrés G.',
    courtNote: 'Alquiler de pista por Andrés (5€). Lleva petos de emergencia.',
    rules: [
      'Fútbol sala clásico, balón 62cm.',
      'Sin discusiones; objetivo sudar y pasarlo bien.'
    ],
    maxPerTeam: 5,
    teamWhite: ['Andrés G.', 'Samu R.'],
    teamNavy: ['Fer M.', 'Iker S.'],
    userTeam: null,
    status: 'active',
    alert: null,
    chat: [
      { id: 'c15', sender: 'Andrés G.', role: 'organizer', time: 'Hoy', type: 'normal', text: 'Quedan 6 plazas libres para el viernes que viene.' }
    ]
  }
];

window.PistaStore = (function () {
  const STORAGE_KEY = 'pistaya_demo_state_v1';
  const CURRENT_USER = 'Tú (Jugador)';

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(INITIAL_MATCHES));
  }

  function save(matches) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(matches));
    } catch (e) {}
  }

  function reset() {
    const fresh = JSON.parse(JSON.stringify(INITIAL_MATCHES));
    save(fresh);
    return fresh;
  }

  function joinTeam(matches, matchId, team) {
    const m = matches.find(x => x.id === matchId);
    if (!m || m.status === 'cancelled') return { ok: false, reason: 'El partido está cancelado.' };

    // Remove from both teams first
    m.teamWhite = m.teamWhite.filter(p => p !== CURRENT_USER);
    m.teamNavy = m.teamNavy.filter(p => p !== CURRENT_USER);

    if (team === null) {
      m.userTeam = null;
      save(matches);
      return { ok: true, action: 'left' };
    }

    const target = team === 'white' ? m.teamWhite : m.teamNavy;
    if (target.length >= m.maxPerTeam) {
      // Restore previous if full
      if (m.userTeam === 'white') m.teamWhite.push(CURRENT_USER);
      if (m.userTeam === 'navy') m.teamNavy.push(CURRENT_USER);
      return { ok: false, reason: 'Ese equipo ya está completo. Prueba el otro color.' };
    }

    target.push(CURRENT_USER);
    m.userTeam = team;
    save(matches);
    return { ok: true, action: 'joined', team };
  }

  function addMessage(matches, matchId, text, type = 'normal') {
    const m = matches.find(x => x.id === matchId);
    if (!m || !text.trim()) return false;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    m.chat.push({
      id: 'c_' + Date.now(),
      sender: type === 'normal' ? CURRENT_USER : m.organizer,
      role: type === 'normal' ? 'player' : 'organizer',
      time: `${hh}:${mm}`,
      type,
      text: text.trim()
    });
    save(matches);
    return true;
  }

  function triggerAlert(matches, matchId, mode) {
    const m = matches.find(x => x.id === matchId);
    if (!m) return false;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');

    if (mode === 'rain') {
      m.status = 'rain_risk';
      m.alert = {
        level: 'warning',
        title: 'AVISO URGENTE POR LLUVIA',
        message: 'Ha empezado a chispear cerca de la pista. Confirmamos en el chat 45 min antes si se juega o se cancela.',
        updatedAt: `Ahora (${hh}:${mm})`
      };
      addMessage(matches, matchId, 'AVISO LLUVIA: Empieza a llover por la zona. Estad atentos al chat, confirmamos en breve si seguimos adelante.', 'alert');
    } else if (mode === 'cancel') {
      m.status = 'cancelled';
      m.alert = {
        level: 'cancelled',
        title: 'PARTIDO CANCELADO POR EL ORGANIZADOR',
        message: 'Suspendido por lluvia intensa en la cancha. No vengáis a la instalación; el alquiler se reprogramará.',
        updatedAt: `Ahora (${hh}:${mm})`
      };
      addMessage(matches, matchId, 'PARTIDO CANCELADO: Llueve demasiado y la pista resbala. Suspendemos por seguridad.', 'cancel');
    } else if (mode === 'clear') {
      m.status = 'active';
      m.alert = null;
      addMessage(matches, matchId, 'ACTUALIZACIÓN: Pista seca y confirmada. ¡Se juega con normalidad!', 'alert');
    }
    save(matches);
    return true;
  }

  function createMatch(matches, data) {
    const newMatch = {
      id: 'm_' + Date.now(),
      sport: data.sport,
      title: data.title.trim() || `${getSportName(data.sport)} Amistoso`,
      week: data.week,
      day: data.day,
      time: data.time,
      duration: '60 min',
      venue: data.venue.trim() || 'Polideportivo Municipal · Pista 1',
      district: data.district.trim() || 'Centro',
      surface: data.surface,
      organizer: CURRENT_USER,
      courtNote: 'Alquiler de cancha gestionado por ti como organizador. Petos de respaldo recomendados.',
      rules: data.rules.trim()
        ? data.rules.split('\n').map(r => r.trim()).filter(Boolean)
        : ['Respetar el color elegido (Blanco o Azul oscuro).', 'Llegar 10 min antes del inicio.'],
      maxPerTeam: Number(data.maxPerTeam) || 5,
      teamWhite: [CURRENT_USER],
      teamNavy: [],
      userTeam: 'white',
      status: 'active',
      alert: null,
      chat: [
        {
          id: 'c_' + Date.now(),
          sender: CURRENT_USER,
          role: 'organizer',
          time: 'Ahora',
          type: 'normal',
          text: '¡Partido creado y pista reservada! Elegid equipo Blanco o Azul oscuro al uniros.'
        }
      ]
    };
    matches.push(newMatch);
    save(matches);
    return newMatch;
  }

  function getSportName(id) {
    const s = window.PISTA_SPORTS.find(x => x.id === id);
    return s ? s.name : id;
  }

  return { load, save, reset, joinTeam, addMessage, triggerAlert, createMatch, getSportName, CURRENT_USER };
})();

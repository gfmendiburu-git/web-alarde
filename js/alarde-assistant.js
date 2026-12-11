/* ============================================================================
   CONSULTOR DOCUMENTAL DEL ALARDE DE SAN MARCIAL DE IRUN
   Asistente editorial 100 % local y sin servidor: responde exclusivamente
   con los más de 600 registros verificados de esta web.
   ============================================================================ */
(function () {
  'use strict';

  if (document.documentElement.classList.contains('is-construction-locked')) return;
  if (document.getElementById('assistant-fab')) return;

  function norm(s) {
    return String(s || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const STOPWORDS = new Set([
    'el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'de', 'del', 'al', 'a', 'en', 'con',
    'por', 'para', 'sin', 'sobre', 'entre', 'desde', 'hasta', 'que', 'quien', 'quienes', 'cual',
    'cuales', 'como', 'cuando', 'donde', 'cuanto', 'cuanta', 'cuantos', 'cuantas', 'porque',
    'es', 'son', 'fue', 'fueron', 'era', 'eran', 'esta', 'estan', 'hay', 'hubo', 'hace', 'hacen',
    'hizo', 'tiene', 'tienen', 'tuvo', 'me', 'te', 'se', 'le', 'les', 'nos', 'mi', 'tu', 'su',
    'sus', 'mas', 'muy', 'todo', 'toda', 'todos', 'todas', 'esto', 'ese', 'esa', 'dime',
    'cuentame', 'explicame', 'quiero', 'saber', 'puede', 'puedo', 'puedes', 'significa', 'pasa',
    'paso', 'ocurrio', 'historia', 'alarde', 'irun', 'san', 'marcial'
  ]);

  /* --------------------------------------------------------------------------
     1. Respuestas editoriales verificadas (100 % fieles al archivo web)
     -------------------------------------------------------------------------- */
  const DIRECT_QA = [
    {
      test: (q) => /^(hola|kaixo|buenos dias|buenas tardes|buenas noches|aupa|saludos|hey)\b/.test(q),
      kicker: 'Bienvenida · Archivo de Irun',
      answer:
        'Kaixo. Puedes consultarme cualquier dato sobre el <strong>Alarde Tradicional de San Marcial de Irun</strong>: hitos históricos (1522, 1813, 1881, 1937, 1976, 1997…), compañías, cantineras, marchas, horarios del 30 de junio o curiosidades documentadas.',
      links: [
        { label: 'Explorar 50 Anécdotas', url: 'historia-anecdotario.html' },
        { label: 'Ver las 15 Compañías', url: 'composicion.html#historia-companias' }
      ]
    },
    {
      test: (q) => /\b(quien eres|que eres|que haces|como funcionas|ayuda)\b/.test(q),
      kicker: 'Sobre este consultor',
      answer:
        'Este consultor busca en tiempo real dentro de los más de <strong>650 registros documentados</strong> de esta web (historia, 50 anécdotas, 15 compañías, 20 compañías desaparecidas, 247 cantineras, 29 Generales, 26 Comandantes, 12 marchas, glosario y 171 fuentes) y te ofrece el dato verificado junto al enlace directo al apartado exacto.',
      links: [
        { label: 'Resumen de Historia', url: 'historia.html' },
        { label: 'Fuentes y Bibliografía (171)', url: 'fuentes.html' }
      ]
    },
    {
      test: (q) => /\b(patron|patrona|juncal|por que san marcial)\b/.test(q),
      kicker: 'Identidad · Patronazgo de Irun',
      answer:
        '<strong>San Marcial no es el patrón de Irun</strong>: la patrona de la ciudad es <strong>Santa María del Juncal</strong>. San Marcial (primer obispo de Limoges) da nombre al monte, al Voto y al Alarde porque la victoria de la Peña de Aldabe tuvo lugar en su festividad, el <strong>30 de junio de 1522</strong>.',
      links: [
        { label: 'San Marcial y el Juncal', url: 'historia-1522.html#cap-2' }
      ]
    },
    {
      test: (q) => /\b(1522|aldabe|primera batalla|voto|400 antorchas|juan perez|beltran|ochoa de asua)\b/.test(q) && !/\b1813\b/.test(q),
      kicker: 'Historia · 30 de junio de 1522',
      answer:
        'El <strong>30 de junio de 1522</strong>, los capitanes <strong>Juan Pérez de Azkue</strong> y <strong>Miguel de Ambulodi</strong> guiaron a los vecinos iruneses y tropas lideradas por Beltrán de la Cueva en la <strong>Peña de Aldabe</strong>, derrotando a las fuerzas franco-navarras y lansquenetes. Según la tradición recogida por Garibay, mujeres y niños marcharon con antorchas para distraer al enemigo. Tras la victoria, Irun formuló el <strong>Voto a San Marcial</strong> de levantar una ermita y subir cada 30 de junio.',
      links: [
        { label: 'Crónica de 1522', url: 'historia-1522.html#cap-1' },
        { label: 'La Ermita del Voto', url: 'historia-1522.html#cap-6' }
      ]
    },
    {
      test: (q) => /\b(1813|segunda batalla|wellington|freire|soult|napoleon|1913)\b/.test(q),
      kicker: 'Historia · 31 de agosto de 1813',
      answer:
        'El <strong>31 de agosto de 1813</strong> se libró la <strong>Segunda Batalla de San Marcial</strong> (Guerra de la Independencia): el Cuarto Ejército español del general <strong>Manuel Freire</strong> rechazó en las laderas del monte a las tropas napoleónicas del mariscal <strong>Soult</strong>, mereciendo el célebre elogio del Duque de Wellington desde su puesto de mando en Anaka (caserío Puyana). En <strong>1913</strong> Irun celebró su Centenario.',
      links: [
        { label: 'II Batalla de San Marcial (1813)', url: 'historia-1522.html#cap-4' }
      ]
    },
    {
      test: (q) => /\b(13 huevos|trece huevos|huevos|siervas|clarisas|lluvia|buen tiempo)\b/.test(q),
      kicker: 'Tradición · Ofrenda de junio',
      answer:
        'Cada mes de junio, antes del Día Grande, las <strong>19 Cantineras</strong> acuden al <strong>Convento de las Siervas de Jesús de la Caridad</strong> (en Artaleku) llevando <strong>trece huevos</strong> como ofrenda tradicional para pedir que no llueva y luzca el sol el 30 de junio.',
      links: [
        { label: 'Origen de la Cantinera y los 13 huevos', url: 'historia-tradiciones.html#cap-2' },
        { label: 'Ciclo anual del Alarde', url: 'historia-tradiciones.html#cap-1' }
      ]
    },
    {
      test: (q) => /\b(arrancada|horario|a que hora|horas|programa|alborada|diana|fagina|tarde|mañana|recorrido)\b/.test(q) && /\b(hora|cuando|empieza|sale|horarios|arrancada|alborada|diana|tarde|mañana|revista)\b/.test(q),
      kicker: 'Programa · 29 y 30 de junio',
      answer:
        '<strong>30 de junio:</strong> 04:00 h La Alborada · 06:00 h Diana de Villarrobledo en Plaza San Juan · 06:50 h concentración en Urdanibia · <strong>07:40 h La Arrancada</strong> · 08:15 h Revista, Bandera y Descargas · 11:45 h Renovación del Voto en la Ermita · 18:30 h Alarde de la Tarde (pañuelo rojo al cuello) hasta la Fagina.<br><strong>29 de junio:</strong> Revista de Armas de 16:00 h (Uranzu) a 20:45 h (Real Unión) y Antorcheras a las 22:00 h.',
      links: [
        { label: 'Mapa y horarios del 30 de junio', url: 'recorrido.html#mapa' },
        { label: 'Revista de Armas (29 de junio)', url: 'recorrido.html#previos' }
      ]
    },
    {
      test: (q) => /\b(panuelo|pañuelo|uniforme|vestuario|ropa|txapela|boina|remington|escopeta|fusil|indumentaria)\b/.test(q),
      kicker: 'Composición · Indumentaria y Protocolo',
      answer:
        'El soldado de infantería viste <strong>paisano foral</strong>: txapela roja, chaqueta negra, camisa y pantalón blancos, corbata y faja rojas y alpargatas blancas con cinta negra. El <strong>pañuelo rojo</strong> se lleva anudado al <strong>brazo izquierdo</strong> por la mañana y pasa al <strong>cuello</strong> por la tarde. Para las descargas reglamentarias se emplea el <strong>fusil Remington</strong> homologado, con estricta prohibición de tiros sueltos.',
      links: [
        { label: 'Indumentaria, pañuelo y Remington', url: 'composicion.html#indumentaria' }
      ]
    },
    {
      test: (q) => /\b(cuantas companias|cuantas unidades|orden|formacion|composicion|barrios historicos|siete barrios)\b/.test(q),
      kicker: 'Estructura · 22 Unidades y 19 Cantineras',
      answer:
        'El Alarde Tradicional se compone de <strong>22 unidades</strong>: General y Estado Mayor (4 Ayudantes y Cornetín de Órdenes), <strong>5 unidades restringidas</strong> (Hacheros, Tamborrada, Banda de Música, Escolta de Caballería y Batería de Artillería) y <strong>15 Compañías de Infantería</strong> —siete barrios históricos (Behobia, Ventas, Meaka, Bidasoa, Olaberria, Anaka y Lapice) y ocho del pueblo y siglo XX (San Miguel, Ama Shantalen, Buenos Amigos, Uranzu, Santiago, Real Unión, Azken Portu y Belaskoenea)—.',
      links: [
        { label: 'Orden oficial de las 22 unidades', url: 'composicion.html#orden' },
        { label: 'Historia de las 15 Compañías', url: 'composicion.html#historia-companias' }
      ]
    },
    {
      test: (q) => /\b(1976|silencio|protesta silenciosa|santa elena)\b/.test(q),
      kicker: 'Historia Contemporánea · 1976',
      answer:
        'El <strong>30 de junio de 1976</strong> marcó un punto de inflexión en plena Transición: la tensión acumulada, la presencia policial y una detención en la calle Santa Elena desembocaron en una sentada y una <strong>protesta silenciosa vespertina a las 18:40 h</strong>, con los soldados desfilando en silencio y con la <strong>txapela en la mano</strong> ante la Casa Consistorial.',
      links: [
        { label: 'El conflictivo Alarde de 1976', url: 'historia-contemporanea.html#cap-1' }
      ]
    },
    {
      test: (q) => /\b(1996|1997|1998|dunboa|recorrido alternativo|conflicto|autogestion|bandera cosida)\b/.test(q),
      kicker: 'Historia Contemporánea · 1996–1998',
      answer:
        'Tras iniciarse el conflicto en <strong>1996</strong> y suspenderse el desfile municipal en junio de 1997, el <strong>30 de junio de 1997</strong> el Alarde Tradicional salió a las <strong>08:15 h desde Dunboa</strong> por un recorrido alternativo con una Bandera cosida contrarreloj por mujeres irunesas (Pilar Jiménez y Anttoni Alzugarai) bajo el General Francisco Javier Vergara y el Comandante Beñardo Urtizberea. En <strong>1998</strong> se consolidó la autogestión con la Junta de Mandos, la Banda del Alarde y el <strong>Alardealdia</strong>.',
      links: [
        { label: '1996 y Dunboa 1997', url: 'historia-contemporanea.html#cap-3' },
        { label: 'Autogestión desde 1998', url: 'historia-contemporanea.html#cap-5' }
      ]
    },
    {
      test: (q) => /\b(1937|fronton moderno|reconstruccion|incendio|1936|donostia|san sebastian)\b/.test(q) && /\b(1937|fronton|reconstruccion|incendio|hacheros)\b/.test(q),
      kicker: 'Archivo · 1937 (Frontón Moderno)',
      answer:
        'Tras el devastador incendio de Irun del <strong>4 de septiembre de 1936</strong> (144 edificios destruidos), en <strong>1937</strong> se celebró en el desaparecido <strong>Frontón Moderno de San Sebastián</strong> un <em>Festival Homenaje a Irun</em> para recaudar fondos destinados a la reconstrucción de la ciudad, al que acudió una representación uniformada de <strong>cuatro hacheros y cinco o seis cantineras</strong>.',
      links: [
        { label: 'Festival del Frontón Moderno (1937)', url: 'historia-foral.html#cap-6' },
        { label: 'Anécdota documentada', url: 'historia-anecdotario.html#anec-26' }
      ]
    },
    {
      test: (q) => /\b(pozuelo|solar irunes|madrid)\b/.test(q),
      kicker: 'Diáspora Ferroviaria · 1928–1936',
      answer:
        'Entre <strong>1928 y 1936</strong>, ferroviarios iruneses de la Compañía Internacional de Coches-Cama destinados en Aravaca fundaron el <strong>«Solar Irunés»</strong> y celebraron cada 30 de junio su propio <strong>Alarde de San Marcial en Pozuelo de Alarcón (Madrid)</strong>, con Diana de tambores, barriles, acordeón, txilibitos y escopetas hasta la pradera de <em>La Fuente de la Salud</em>.',
      links: [
        { label: 'El Alarde en Pozuelo (1928–1936)', url: 'historia-anecdotario.html#anec-24' },
        { label: 'Contexto de entreguerras', url: 'historia-foral.html#cap-5' }
      ]
    },
    {
      test: (q) => /\b(record|records|mas anos|mas años|mas veces|mas alardes|longevo)\b/.test(q),
      kicker: 'Récords Históricos Verificados',
      answer:
        '<strong>General Eusebio Pedrós</strong> (28 Alardes, 1911–1952) · <strong>Comandante Miguel Cortijo</strong> (17 Alardes, 1953–1969) · <strong>Capitán José M.ª Alustiza Ansa</strong> en Uranzu (<strong>46 Alardes</strong>, 1948–1997) · <strong>Director Teodoro Murua</strong> (42 años, 1919–1961) · <strong>Cornetín Juan Lekuona Galardi</strong> (29 consecutivos, 1982–2010) · <strong>Tambor Mayor Pepito Sánchez Vilchez</strong> (16 consecutivos, 1953–1968) · <strong>Calle Lucas de Berroa</strong> (11 cantineras de San Miguel, 1940–1994).',
      links: [
        { label: 'Generales y Comandantes', url: 'historia-instituciones.html#cap-4' },
        { label: 'Directores, Tambores y Cornetines', url: 'musica.html#directores' }
      ]
    },
    {
      test: (q) => /\b(bandera|pendon|abanderado|bidasoa.*bandera|quien lleva la bandera)\b/.test(q),
      kicker: 'Símbolos · Bandera de Irun y El Pendón',
      answer:
        'La <strong>Bandera de la Ciudad de Irun</strong> la porta <em>«por derecho propio»</em> la <strong>Compañía Bidasoa</strong> —única con un segundo Teniente, el <strong>Teniente Abanderado</strong>—, por ser históricamente el punto avanzado donde convergían las compañías irunesas (si Bidasoa faltase, correspondería a Meaka). El <strong>Pendón</strong> (símbolo del Voto de 1522) se recoge en el Juncal; la réplica de 1999 fue confeccionada por Inés Arregui y costeada con un concierto de piano de <strong>Ricardo Requejo</strong>.',
      links: [
        { label: 'Compañía Bidasoa y la Bandera', url: 'composicion.html#cia-bidasoa' },
        { label: 'Bandera y Pendón', url: 'historia-instituciones.html#cap-2' }
      ]
    },
    {
      test: (q) => /\b(suspension|suspensiones|cuando no hubo|años sin alarde|anos sin alarde|covid|pandemia)\b/.test(q),
      kicker: 'Registro Histórico · Suspensiones (1866–2021)',
      answer:
        'Únicamente guerras, duelos de Estado y la pandemia detuvieron las armas: <strong>1866–1877</strong> (Guerras Carlistas), <strong>1878–1879</strong> (duelo real y cautela posbélica), <strong>1898</strong> (Guerra de Cuba), <strong>1915–1918</strong> (I Guerra Mundial), <strong>1937–1938</strong> (Guerra Civil) y <strong>2020–2021</strong> (COVID-19). Aun así, el Voto de 1522 siguió vivo.',
      links: [
        { label: 'Registro completo de suspensiones', url: 'historia-tradiciones.html#cap-3' }
      ]
    },
    {
      test: (q) => /\b(asociaciones|pagoki|emakume|gordezan|mugarriluze|antorcheras|alardealdia)\b/.test(q),
      kicker: 'Tejido Social · Asociaciones y Alardealdia',
      answer:
        'Cuatro asociaciones de mujeres sostienen el Alarde Tradicional durante todo el año: <strong>Pagoki</strong> (1998, organizadora de las <em>Antorcheras</em> la noche del 29 de junio), <strong>Emakume Irundarrak</strong> (1999), <strong>GordeZAN</strong> (2007, surgida del 125.º aniversario de Anaka) y <strong>Mugarriluze</strong> (2015, ligada a Olaberria). Junto a más de 400 voluntarios hacen posible cada mayo el <strong>Alardealdia</strong>.',
      links: [
        { label: 'Las 4 asociaciones y Alardealdia', url: 'historia-contemporanea.html#cap-5' },
        { label: 'Rememoración de las Antorcheras', url: 'recorrido.html#previos' }
      ]
    },
    {
      test: (q) => /\b(banda|1708|marchas|cuantas marchas|apolinar|gal gainza|fagina|jolo|alborada|bastida)\b/.test(q) && /\b(musica|marchas|banda|compositor|autor|quien compuso|cuantas)\b/.test(q),
      kicker: 'Musicología · 12 Marchas y Banda desde 1708',
      answer:
        'El repertorio clásico reúne <strong>12 piezas y toques</strong> (de la <em>Alborada</em> de Julio Esteban Tife y Dionisio Zabala a la <em>Diana de Villarrobledo</em>, <em>Marcha de San Marcial</em>, <em>Joló</em>, <em>Rataplán</em> y <em>Fagina</em>). La banda de Irun está documentada ya en <strong>1708</strong> (la banda civil más antigua de España); <strong>Apolinar Gal Gainza</strong> compuso <em>Fagina</em> y reconstruyó el resto del repertorio en el XIX; y en 1998 nació la independiente <strong>Banda de Música del Alarde</strong>.',
      links: [
        { label: 'Las 12 Marchas', url: 'musica.html#marchas' },
        { label: 'Historia y partituras', url: 'musica.html#partituras' }
      ]
    },
    {
      test: (q) => /\b(subir foto|enviar foto|aportar foto|fotografias|contacto|escribir|correo|email)\b/.test(q),
      kicker: 'Colaboración · Fotografías y Contacto',
      answer:
        'Puedes enviar fotografías antiguas o actuales desde la sección <strong>Fotografías</strong> (1 a 5 fotos mediante formulario rápido o lotes grandes por enlace de Drive/WeTransfer, siempre con revisión previa), o escribir directamente al autor desde <strong>Sobre mí → Contacto</strong>.',
      links: [
        { label: 'Aportar fotografías', url: 'fotografias.html' },
        { label: 'Contacto directo', url: 'sobre-mi.html#contacto' }
      ]
    }
  ];

  /* --------------------------------------------------------------------------
     2. Carga perezosa del índice completo (js/search-index.js)
     -------------------------------------------------------------------------- */
  let indexLoading = false;
  function ensureIndex(cb) {
    if (Array.isArray(window.ALARDE_SEARCH_INDEX)) {
      cb();
      return;
    }
    if (indexLoading) {
      setTimeout(() => ensureIndex(cb), 60);
      return;
    }
    indexLoading = true;
    const s = document.createElement('script');
    s.src = 'js/search-index.js?v=34';
    s.onload = () => {
      indexLoading = false;
      cb();
    };
    s.onerror = () => {
      indexLoading = false;
      cb();
    };
    document.head.appendChild(s);
  }

  /* --------------------------------------------------------------------------
     3. Motor de consulta documental sobre DIRECT_QA + ALARDE_DATA + SEARCH_INDEX
     -------------------------------------------------------------------------- */
  function answerQuestion(rawQuery) {
    const q = norm(rawQuery);
    if (!q) {
      return {
        kicker: 'Consulta documental',
        answer: 'Introduce una pregunta, un año, una compañía, una marcha o un término del glosario para consultar el archivo.',
        links: []
      };
    }

    for (let i = 0; i < DIRECT_QA.length; i++) {
      if (DIRECT_QA[i].test(q)) {
        return {
          kicker: DIRECT_QA[i].kicker,
          answer: DIRECT_QA[i].answer,
          links: DIRECT_QA[i].links
        };
      }
    }

    const D = window.ALARDE_DATA || {};
    const words = q
      .replace(/[^a-z0-9ñ\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 1 && !STOPWORDS.has(w));
    const searchTerms = words.length ? words : q.split(/\s+/).filter(Boolean);

    if (/\bcantinera/.test(q) && Array.isArray(D.CANTINERAS)) {
      const yearMatch = q.match(/\b(19\d{2}|20\d{2})\b/);
      const filtered = D.CANTINERAS.filter((ct) => {
        const hay = norm(`${ct.name} ${ct.company} ${ct.year}`);
        if (yearMatch && String(ct.year) !== yearMatch[1]) return false;
        const extraTerms = searchTerms.filter((t) => t !== 'cantinera' && t !== 'cantineras' && (!yearMatch || t !== yearMatch[1]));
        return !extraTerms.length || extraTerms.every((t) => hay.includes(t));
      });
      if (filtered.length > 0 && filtered.length <= 6) {
        const listHtml = filtered
          .map((ct) => `<strong>${esc(ct.name)}</strong> (${esc(ct.company)}, ${esc(ct.year)})`)
          .join(' · ');
        return {
          kicker: 'Salón de las Cantineras',
          answer: `Coincidencias encontradas en el archivo de Cantineras: ${listHtml}.`,
          links: [
            {
              label: filtered.length === 1 ? `Abrir ficha de ${filtered[0].name}` : 'Abrir Salón de Cantineras',
              url: filtered.length === 1 ? `cantineras.html?q=${encodeURIComponent(filtered[0].name)}` : 'cantineras.html'
            }
          ]
        };
      } else if (filtered.length > 6 && yearMatch) {
        return {
          kicker: `Salón de Cantineras · ${yearMatch[1]}`,
          answer: `En <strong>${yearMatch[1]}</strong> constan <strong>${filtered.length} cantineras</strong> registradas en el archivo de esta web.`,
          links: [{ label: `Ver Cantineras de ${yearMatch[1]}`, url: `cantineras.html?q=${yearMatch[1]}` }]
        };
      }
    }

    if (/\b(general|generales)\b/.test(q) && Array.isArray(D.GENERALES_HISTORICOS)) {
      const termsNoGen = searchTerms.filter((t) => t !== 'general' && t !== 'generales');
      if (termsNoGen.length) {
        const foundG = D.GENERALES_HISTORICOS.filter((g) => {
          const hay = norm(`${g.name} ${g.years} ${g.note || ''}`);
          return termsNoGen.every((t) => hay.includes(t));
        });
        if (foundG.length) {
          return {
            kicker: 'Archivo de Generales (1880–2026)',
            answer: foundG
              .slice(0, 3)
              .map((g) => `<strong>General ${esc(g.name)}</strong> (${esc(g.years)}): ${esc(g.note || 'Mando supremo del Alarde de Irun')}.`)
              .join('<br>'),
            links: [{ label: 'Ver los 29 Generales', url: 'historia-instituciones.html#cap-4' }]
          };
        }
      } else {
        return {
          kicker: 'Archivo de Generales (1880–2026)',
          answer:
            'Se documentan <strong>29 Generales desde 1880 hasta 2026</strong> (hasta 1924 el cargo recaía en el Alcalde). El récord absoluto lo ostenta <strong>Eusebio Pedrós San Juan</strong> (28 Alardes), y en marzo de 2026 fue elegido <strong>Javier García Nieto</strong>.',
          links: [{ label: 'Ver los 29 Generales', url: 'historia-instituciones.html#cap-4' }]
        };
      }
    }

    if (/\b(comandante|comandantes)\b/.test(q) && Array.isArray(D.COMANDANTES_HISTORICOS)) {
      const termsNoCom = searchTerms.filter((t) => t !== 'comandante' && t !== 'comandantes');
      if (termsNoCom.length) {
        const foundC = D.COMANDANTES_HISTORICOS.filter((c) => {
          const hay = norm(`${c.name} ${c.years} ${c.note || ''}`);
          return termsNoCom.every((t) => hay.includes(t));
        });
        if (foundC.length) {
          return {
            kicker: 'Archivo de Comandantes (1881–2026)',
            answer: foundC
              .slice(0, 3)
              .map((c) => `<strong>Comandante ${esc(c.name)}</strong> (${esc(c.years)}): ${esc(c.note || 'Comandante de Infantería')}.`)
              .join('<br>'),
            links: [{ label: 'Ver los 26 Comandantes', url: 'historia-instituciones.html#cap-5' }]
          };
        }
      }
    }

    const pool = [];
    if (Array.isArray(window.ALARDE_SEARCH_INDEX)) {
      window.ALARDE_SEARCH_INDEX.forEach((it) => {
        pool.push({
          title: it.t,
          sub: it.s,
          tag: it.g,
          url: it.u,
          prio: it.p || 1,
          _t: norm(it.t),
          _s: norm(it.s),
          _k: it.k || norm(`${it.t} ${it.s}`)
        });
      });
    }
    (D.MARCHES || []).forEach((m) => {
      pool.push({
        title: m.title,
        sub: `${m.time || '30 de junio'} · ${m.place || ''} · ${m.description || ''}`,
        tag: 'Música',
        url: 'musica.html#marchas',
        prio: 3,
        _t: norm(m.title),
        _s: norm(m.description || ''),
        _k: norm(`${m.title} ${m.time} ${m.place} ${m.performers} ${m.description} ${m.author || ''}`)
      });
    });
    (D.CANTINERAS || []).forEach((ct) => {
      pool.push({
        title: `${ct.name} (${ct.year})`,
        sub: `Cantinera de ${ct.company} en el Alarde de ${ct.year}.`,
        tag: 'Cantinera',
        url: `cantineras.html?q=${encodeURIComponent(ct.name)}`,
        prio: 2,
        _t: norm(`${ct.name} ${ct.year}`),
        _s: norm(`cantinera ${ct.company} ${ct.year}`),
        _k: norm(`${ct.name} ${ct.company} ${ct.year} cantinera`)
      });
    });
    (D.DIRECTORES_BANDA || []).forEach((d) => {
      pool.push({
        title: `Director ${d.name} (${d.years})`,
        sub: d.note || 'Director de la Banda de Música del Alarde de Irun.',
        tag: 'Director',
        url: 'musica.html#directores',
        prio: 2,
        _t: norm(`${d.name} ${d.years}`),
        _s: norm(d.note || ''),
        _k: norm(`${d.name} ${d.years} ${d.note || ''} director banda musica`)
      });
    });
    (D.GENERALES_HISTORICOS || []).forEach((g) => {
      pool.push({
        title: `General ${g.name} (${g.years || ''})`,
        sub: g.note || g.notes || 'Mando supremo del Alarde de San Marcial de Irun.',
        tag: 'General',
        url: 'historia-instituciones.html#cap-4',
        prio: 3,
        _t: norm(`${g.name} ${g.years || ''}`),
        _s: norm(g.note || g.notes || ''),
        _k: norm(`${g.name} ${g.years || ''} ${g.note || g.notes || ''} general mando`)
      });
    });
    (D.COMANDANTES_HISTORICOS || []).forEach((c) => {
      pool.push({
        title: `Comandante ${c.name} (${c.years || ''})`,
        sub: c.note || c.notes || 'Comandante de Infantería del Alarde de Irun.',
        tag: 'Comandante',
        url: 'historia-instituciones.html#cap-5',
        prio: 3,
        _t: norm(`${c.name} ${c.years || ''}`),
        _s: norm(c.note || c.notes || ''),
        _k: norm(`${c.name} ${c.years || ''} ${c.note || c.notes || ''} comandante infanteria`)
      });
    });
    (D.COMPANIAS_DESAPARECIDAS || []).forEach((v) => {
      const detailsPlain = (v.details || []).join(' ').replace(/<[^>]+>/g, '');
      pool.push({
        title: `${v.name} (${v.years})`,
        sub: `${v.desc}${detailsPlain ? ' ' + detailsPlain : ''}`,
        tag: 'Desaparecida',
        url: v.id ? `composicion.html#${v.id}` : 'composicion.html#companias-desaparecidas',
        prio: 3,
        _t: norm(`${v.name} ${v.years}`),
        _s: norm(v.desc),
        _k: norm(`${v.name} ${v.years} ${v.type || ''} ${v.desc} ${detailsPlain} compania desaparecida`)
      });
    });

    const scored = [];
    for (let i = 0; i < pool.length; i++) {
      const it = pool[i];
      let matched = 0;
      let score = (it.prio || 1) * 4;
      for (let j = 0; j < searchTerms.length; j++) {
        const t = searchTerms[j];
        if (it._k.includes(t)) {
          matched += 1;
          if (it._t.includes(t)) score += 32;
          else if (it._s.includes(t)) score += 16;
          else score += 8;
        }
      }
      if (matched === 0) continue;
      const ratio = matched / searchTerms.length;
      if (ratio < 0.6 && matched < 2) continue;
      score += ratio * 60;
      if (it.tag === 'Glosario' && /\b(que es|que significa|definicion|glosario)\b/.test(q)) score += 50;
      if (it.tag === 'Fuente') score -= 18;
      scored.push({ it, score });
    }

    scored.sort((a, b) => b.score - a.score);

    if (scored.length) {
      const top = scored[0].it;
      const seenKeys = new Set([`${top.url}|${top.title}`]);
      const more = [];
      for (let i = 1; i < scored.length && more.length < 5; i++) {
        const cand = scored[i].it;
        const key = `${cand.url}|${cand.title}`;
        if (seenKeys.has(key)) continue;
        seenKeys.add(key);
        more.push({ title: cand.title, tag: cand.tag, url: cand.url });
      }

      return {
        kicker: `${top.tag} · Archivo verificado`,
        answer: `<strong>${esc(top.title)}</strong><br>${esc(top.sub)}`,
        links: [{ label: 'Abrir apartado completo', url: top.url }],
        more
      };
    }

    return {
      kicker: 'Sin coincidencia exacta',
      answer:
        'No consta una coincidencia exacta para esa consulta en el archivo de la web. Prueba con un año concreto (<em>1522, 1813, 1937, 1976, 1997</em>), una compañía (<em>Bidasoa, San Miguel, Uranzu, Lapice, RENFE</em>), una marcha (<em>Fagina, Joló</em>) o un nombre de cantinera o mando.',
      links: [
        { label: 'Explorar 50 Anécdotas', url: 'historia-anecdotario.html' },
        { label: 'Glosario A–Z', url: 'historia-tradiciones.html#cap-5' }
      ],
      more: []
    };
  }

  /* --------------------------------------------------------------------------
     4. Interfaz editorial sobria (? tipográfica + Mesa de Consulta del Archivo)
     -------------------------------------------------------------------------- */
  const STARTERS = [
    '¿Qué pasó en la batalla de 1522?',
    '¿Por qué se llevan 13 huevos a las Siervas?',
    '¿A qué hora es la Arrancada y la Tarde?',
    '¿Qué pasó en 1976 y en Dunboa 1997?',
    '¿Cuál es el récord de años de un capitán?',
    '¿Qué significa Fagina?'
  ];

  const fab = document.createElement('button');
  fab.type = 'button';
  fab.id = 'assistant-fab';
  fab.className = 'assistant-fab';
  fab.setAttribute('aria-expanded', 'false');
  fab.setAttribute('aria-controls', 'assistant-panel');
  fab.setAttribute('aria-label', 'Abrir consultas y búsqueda en el archivo del Alarde de Irun');
  fab.innerHTML = `
    <span class="assistant-fab-glyph" aria-hidden="true">?</span>
    <span class="assistant-fab-label">Consultas</span>
  `;

  const panel = document.createElement('aside');
  panel.id = 'assistant-panel';
  panel.className = 'assistant-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Consultas y buscador del archivo del Alarde de San Marcial de Irun');
  panel.hidden = true;

  function renderInitialBody() {
    return `
      <div class="assistant-welcome">
        <span class="assistant-kicker">Mesa de consulta · Archivo verificado</span>
        <p>Pregunta o busca cualquier dato sobre el <strong>Alarde Tradicional de San Marcial de Irun</strong> (años, compañías, cantineras, marchas, anécdotas o glosario) y te llevaré al apartado exacto.</p>
      </div>
      <div class="assistant-starters" aria-label="Consultas frecuentes">
        <span class="assistant-starters-title">Consultas frecuentes</span>
        ${STARTERS.map(
          (q) => `<button type="button" class="assistant-starter-row" data-astarter="${esc(q)}"><span>${esc(q)}</span><i aria-hidden="true">↗</i></button>`
        ).join('')}
      </div>
    `;
  }

  panel.innerHTML = `
    <div class="assistant-head">
      <div class="assistant-head-id">
        <span class="assistant-head-glyph" aria-hidden="true">?</span>
        <div>
          <strong>Consultas del Alarde</strong>
          <span>Buscador y archivo · Irun 1522–2026</span>
        </div>
      </div>
      <div class="assistant-head-actions">
        <button type="button" class="assistant-head-btn" id="assistant-reset" title="Nueva consulta" aria-label="Nueva consulta">↺</button>
        <button type="button" class="assistant-head-btn" id="assistant-close" title="Cerrar" aria-label="Cerrar consultas">✕</button>
      </div>
    </div>

    <div class="assistant-feed" id="assistant-feed" aria-live="polite">
      ${renderInitialBody()}
    </div>

    <form class="assistant-form" id="assistant-form" autocomplete="off">
      <div class="assistant-input-wrap">
        <label for="assistant-input" class="sr-only">Escribe tu pregunta o búsqueda sobre el Alarde de Irun</label>
        <input type="text" id="assistant-input" class="assistant-input" placeholder="Pregunta o busca (ej.: 1937, Bidasoa, RENFE, Fagina…)" maxlength="160" />
        <button type="submit" class="assistant-send" aria-label="Consultar">→</button>
      </div>
      <span class="assistant-footnote">Respuestas basadas exclusivamente en el archivo de esta web</span>
    </form>
  `;

  document.body.appendChild(fab);
  document.body.appendChild(panel);

  const feedEl = panel.querySelector('#assistant-feed');
  const formEl = panel.querySelector('#assistant-form');
  const inputEl = panel.querySelector('#assistant-input');
  const closeBtn = panel.querySelector('#assistant-close');
  const resetBtn = panel.querySelector('#assistant-reset');

  function appendTurn(questionText, res) {
    // Remove initial starter list on first real query to keep the workspace crisp
    const starters = feedEl.querySelector('.assistant-starters');
    if (starters) starters.remove();

    const qEl = document.createElement('div');
    qEl.className = 'assistant-query';
    qEl.textContent = questionText;
    feedEl.appendChild(qEl);

    const card = document.createElement('article');
    card.className = 'assistant-answer';
    card.innerHTML = `
      <span class="assistant-kicker">${esc(res.kicker || 'Archivo verificado')}</span>
      <p>${res.answer}</p>
    `;

    if (Array.isArray(res.links) && res.links.length) {
      const linksWrap = document.createElement('div');
      linksWrap.className = 'assistant-links';
      res.links.forEach((lk) => {
        const a = document.createElement('a');
        a.href = lk.url;
        a.className = 'assistant-link';
        a.textContent = `${lk.label} →`;
        linksWrap.appendChild(a);
      });
      card.appendChild(linksWrap);
    }

    if (Array.isArray(res.more) && res.more.length) {
      const moreWrap = document.createElement('div');
      moreWrap.className = 'assistant-more';
      moreWrap.innerHTML = `
        <span class="assistant-more-title">Más coincidencias en el archivo</span>
        ${res.more
          .map(
            (m) => `
            <a href="${esc(m.url)}" class="assistant-more-row">
              <span class="assistant-more-name">${esc(m.title)}</span>
              <span class="assistant-more-tag">${esc(m.tag)} ↗</span>
            </a>
          `
          )
          .join('')}
      `;
      card.appendChild(moreWrap);
    }

    feedEl.appendChild(card);
    feedEl.scrollTop = feedEl.scrollHeight;
  }

  function handleQuery(text) {
    const cleanText = String(text || '').trim();
    if (!cleanText) return;
    ensureIndex(() => {
      const res = answerQuestion(cleanText);
      appendTurn(cleanText, res);
    });
  }

  function openPanel() {
    panel.hidden = false;
    requestAnimationFrame(() => panel.classList.add('is-open'));
    fab.setAttribute('aria-expanded', 'true');
    fab.classList.add('is-hidden');
    ensureIndex(() => {});
    setTimeout(() => inputEl.focus(), 140);
  }

  function closePanel() {
    panel.classList.remove('is-open');
    fab.setAttribute('aria-expanded', 'false');
    fab.classList.remove('is-hidden');
    setTimeout(() => {
      if (!panel.classList.contains('is-open')) panel.hidden = true;
    }, 200);
  }

  fab.addEventListener('click', openPanel);
  closeBtn.addEventListener('click', closePanel);
  resetBtn.addEventListener('click', () => {
    feedEl.innerHTML = renderInitialBody();
    inputEl.value = '';
    inputEl.focus();
  });

  formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = inputEl.value;
    inputEl.value = '';
    handleQuery(val);
  });

  feedEl.addEventListener('click', (e) => {
    const starter = e.target.closest('[data-astarter]');
    if (starter) {
      handleQuery(starter.dataset.astarter);
      return;
    }
    const link = e.target.closest('.assistant-link, .assistant-more-row');
    if (link) {
      closePanel();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('is-open')) {
      closePanel();
    }
  });
})();

/* ============================================================================
   CONSULTOR DOCUMENTAL DEL ALARDE DE SAN MARCIAL DE IRUN
   Panel editorial deslizable 100 % local y sin servidor: combina búsqueda
   instantánea y fichas de respuesta sobre los más de 2.000 registros de la web.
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

  const HAS_ORIGIN_INTENT =
    /\b(primer\w*|aparici\w*|aparec\w*|indicio\w*|origen\w*|inicio\w*|comienzo\w*|nac\w*|surg\w*|empez\w*|mencion\w*|referencia\w*|constancia|documentad\w*|antigu\w*|cuando|ano|anio|fecha|desde cuando)\b/;

  const HAS_SPECIFIC_UNIT =
    /\b(caballeria|artilleria|tamborrada|banda|behobia|ventas|meaka|bidasoa|san miguel|olaberria|ama shantalen|buenos amigos|uranzu|santiago|lapice|real union|azken portu|belaskoenea|cruz roja)\b/;

  /* --------------------------------------------------------------------------
     1. Respuestas editoriales verificadas (100 % fieles al archivo web)
     -------------------------------------------------------------------------- */
  const DIRECT_QA = [
    {
      test: (q) => /^(hola|kaixo|buenos dias|buenas tardes|buenas noches|aupa|saludos|hey)\b/.test(q),
      kicker: 'Bienvenida · Archivo de Irun',
      title: 'Archivo documental del Alarde de San Marcial',
      answer:
        'Kaixo. Puedes consultar cualquier dato sobre el <strong>Alarde Tradicional de San Marcial de Irun</strong>: hitos históricos (1522, 1813, 1881, 1937, 1976, 1997…), compañías activas y desaparecidas, cantineras, marchas, horarios del 30 de junio o curiosidades documentadas.',
      links: [
        { label: 'Explorar 87 Anécdotas', url: 'historia-anecdotario.html' },
        { label: 'Ver las 15 Compañías', url: 'composicion.html#historia-companias' }
      ]
    },
    {
      test: (q) => /\b(quien eres|que eres|que haces|como funcionas|ayuda)\b/.test(q),
      kicker: 'Sobre este consultor',
      title: 'Cómo funciona el archivo de consultas',
      answer:
        'Este consultor busca en tiempo real dentro de los más de <strong>2.000 registros documentados</strong> de esta web (historia, 87 anécdotas, 933 documentos primarios de prensa, programas y obras 1738–2012, 15 compañías, 30 compañías desaparecidas, 1.664 cantineras confirmadas 1887–2026, 29 Generales, 26 Comandantes, 12 marchas, glosario de 27 términos y +170 fuentes) y te ofrece el dato verificado junto al enlace directo al apartado exacto.',
      links: [
        { label: 'Resumen de Historia', url: 'historia.html' },
        { label: 'Fuentes y Hemeroteca (1738–2012)', url: 'fuentes.html' }
      ]
    },
    {
      test: (q) =>
        /\b(serapio|mugica|mujica)\b/.test(q) ||
        (/\biolo\b/.test(q) && /\b(jolo|rataplan|1901|1903|monografia)\b/.test(q)),
      kicker: 'Cotejo Editorial · Serapio Múgica (1901 vs. 1903)',
      title: 'Cómo Serapio Múgica recicló y actualizó su libro de 1901 en la Monografía de 1903',
      answer:
        'Al comparar las transcripciones completas de <em>Alarde de San Marcial en Irún. Origen y detalles</em> (J. Baroja é Hijo, fechado el <strong>21 de mayo de 1901</strong>) y la <em>Monografía histórica de la villa de Irún</em> (Viuda de B. Valverde, <strong>1903</strong>), se comprueba que Múgica no redactó desde cero el capítulo del Alarde en 1903, sino que <strong>reutilizó ~82 % de su propio texto de 1901 casi palabra por palabra, poniéndolo al día</strong>: añadió <strong>«una sección de la cruz roja»</strong> entre las fuerzas (estrenada el 30 jun. 1901, 40 días después de firmar su opúsculo), corrigió las marchas de subida y descenso de <strong>«Iolo»</strong> y <strong>«Rataplan»</strong> (1901) a <strong>«Joló»</strong> y <strong>«Rataplán»</strong> acentuado (1903), actualizó el mando de Manuel Pedrós al relevo de <strong>Saturnino Lalanne (1903)</strong> y cambió el mandil de los Hacheros de <em>gamuza</em> a <em>cuero</em>.',
      links: [
        { label: 'Anécdota del cotejo (1901 → 1903)', url: 'historia-anecdotario.html#anec-87' },
        { label: 'Cronistas y Serapio Múgica', url: 'historia-tradiciones.html#cap-4' },
        { label: 'Evolución musical: Iolo → Joló', url: 'musica.html#partituras' }
      ]
    },
    {
      test: (q) =>
        /\b(1849|clamor publico)\b/.test(q) ||
        (/\bcantineras?\b/.test(q) &&
          !HAS_SPECIFIC_UNIT.test(q) &&
          !/\b(19\d\d|20\d\d)\b/.test(q) &&
          HAS_ORIGIN_INTENT.test(q)),
      kicker: 'Hemeroteca Primaria · 10 de julio de 1849',
      title: 'Primera aparición documentada de las Cantineras (1849)',
      answer:
        'La primera aparición directa documentada en prensa corresponde al <strong>30 de junio de 1849</strong>, recogida en <strong><em>El Clamor Público</em> (n.º 1.546, 10 de julio de 1849, «Fiesta Nacional»)</strong>, donde desfilaron <strong>dos «jóvenes lindas y garbosas vestidas de cantineras á la francesa»</strong> junto a tres compañías, la caballería, un cañón de madera tallado por un vecino de Irun y una música de aficionados. En 1880 constan cinco trajes; en <strong>1887–1888</strong> aparece la primera cantinera con nombre confirmado en archivo (<strong>Manuela Josefa Arregui Amantegui</strong>, Banda de Música), y en 1901 desfilan catorce, incluida la primera cantinera a caballo de Caballería (<strong>Paulina Saura</strong>, 1901–1905).',
      links: [
        { label: 'Historia de la Cantinera (1849–Hoy)', url: 'cantineras.html' },
        { label: 'Crónica de 1849 y siglo XIX', url: 'historia-foral.html#cap-2' }
      ]
    },
    {
      test: (q) => /\bhacheros?\b/.test(q) && HAS_ORIGIN_INTENT.test(q) && !/\b(1937|fronton)\b/.test(q),
      kicker: 'Archivo Municipal · 1804 y 1819',
      title: 'Primera aparición documentada de la Escuadra de Hacheros (1804)',
      answer:
        'La <strong>Escuadra de Hacheros (Gastadores)</strong> aparece documentada por primera vez en las ordenanzas municipales de <strong>1804</strong>; poco después, en <strong>octubre de 1819</strong>, el Archivo Municipal de Irun registra cinco gastadores al mando del <strong>Cabo Rafael Iribarren</strong> recibiendo a la reina María Amalia de Sajonia, y en 1849 constan tocados con altos gorros de piel antes de generalizarse la boina roja.',
      links: [
        { label: 'Ficha de la Escuadra de Hacheros', url: 'composicion.html#unidad-hacheros' },
        { label: 'Anécdota de 1819 (Rafael Iribarren)', url: 'historia-anecdotario.html#anec-03' }
      ]
    },
    {
      test: (q) => /\b(artilleria|canon|canones)\b/.test(q) && HAS_ORIGIN_INTENT.test(q),
      kicker: 'Hemeroteca Primaria · 1817 y 1849',
      title: 'Primeros orígenes de la Artillería y el cañón de madera (1817–1849)',
      answer:
        'Por <strong>Real Orden de 28 de julio de 1817</strong> se autorizó enviar un cañón y cuatro artilleros desde San Sebastián para las salvas de San Marcial (<em>Euskal-Erria</em>, 21 may. 1901). La primera aparición documentada de un piquete de artillería propio en el desfile aparece en <strong><em>El Clamor Público</em> (10 jul. 1849)</strong> arrastrando «un cañón de madera perfectamente trabajado por un vecino de Irun», y en la década de 1860 destaca el primer artillero irunés con nombre propio, <strong>José María Urristiola</strong>.',
      links: [
        { label: 'Batería de Artillería', url: 'composicion.html#unidad-artilleria' },
        { label: 'Anécdota del cañón de madera (1849)', url: 'historia-anecdotario.html#anec-05' }
      ]
    },
    {
      test: (q) => /\btamborrada\b/.test(q) && HAS_ORIGIN_INTENT.test(q),
      kicker: 'Hemeroteca Primaria · 1881–1919',
      title: 'Origen de la Tamborrada (independiente desde 1919) y primeros Tambores Mayores',
      answer:
        'Hasta <strong>1919</strong> la <strong>Tamborrada</strong> formaba una sola unidad con la Banda (<em>«la de la música»</em>), año en que se independizó como unidad propia bajo José Bellido Rodríguez. El cargo de Tambor Mayor ya consta mucho antes: en <strong>1849</strong> (Archivo Municipal), <strong>1881</strong> (Apolinar Gal Gainza), <strong>1889</strong> (<strong>Luis Cavanilles</strong>, <em>El Guipuzcoano</em>), <strong>1892</strong> (<strong>Ascha Schurten</strong>, <em>La Voz de Guipúzcoa</em>) y <strong>1908</strong> (<strong>Vicente Zaragüeta Camino</strong>, <em>El Pueblo Vasco</em>).',
      links: [
        { label: 'Ficha de la Tamborrada', url: 'composicion.html#unidad-tamborrada' },
        { label: 'Tambores Mayores históricos', url: 'musica.html#directores' }
      ]
    },
    {
      test: (q) => /\b(gayarre|julian gayarre|haberla perdido)\b/.test(q),
      kicker: 'Hemeroteca Primaria · La Voz de Guipúzcoa (1896)',
      title: 'Julián Gayarre en San Marcial: «¡Pues ya podían haberla perdido!»',
      answer:
        'Según recogió <strong><em>La Voz de Guipúzcoa</em> (1 de julio de 1896)</strong>, durante una estancia del gran tenor <strong>Julián Gayarre</strong> en Irun el 30 de junio, el estruendo de los tambores, cohetes y descargas le despertó de madrugada. Al preguntarle a qué venía tanto estrépito y responderle que se celebraba una batalla ganada en 1522, Gayarre replicó con humor medio dormido: <strong>«¡Pues ya podían haberla perdido!»</strong>.',
      links: [
        { label: 'Leer anécdota completa', url: 'historia-anecdotario.html#anec-58' }
      ]
    },
    {
      test: (q) => /\b(diluvio|al monte|1901.*lluvia|1904.*lluvia|tormenta.*1901|tormenta.*1904)\b/.test(q),
      kicker: 'Hemeroteca Primaria · 1901 y 1904',
      title: 'Los diluvios de 1901 y 1904 y el grito unánime «¡Al monte!»',
      answer:
        'Tanto el 30 de junio de <strong>1901</strong> como el de <strong>1904</strong> amanecieron bajo tormentas torrenciales. Al consultarse a las compañías empapadas si preferían suspender la subida a la ermita de San Marcial, los soldados respondieron al unísono con un rotundo <strong>«¡Al monte!»</strong>, cumpliendo el Voto bajo el aguacero (<em>La Voz de Guipúzcoa</em>, <em>La Patria</em> y <em>El Pueblo Vasco</em>).',
      links: [
        { label: 'Anécdota de los diluvios (1901 y 1904)', url: 'historia-anecdotario.html#anec-61' },
        { label: 'Crónica de 1901–1909', url: 'historia-foral.html#cap-5' }
      ]
    },
    {
      test: (q) => /\b(marsellesa|24 vagones|1895.*domingo|domingo.*1895|1895.*ensanche)\b/.test(q),
      kicker: 'Hemeroteca Primaria · 30 de junio de 1895',
      title: 'El domingo récord de 1895: La Marsellesa, Ensanche y 24 vagones',
      answer:
        'Al caer en domingo el <strong>30 de junio de 1895</strong>, Irun batió todos los récords decimonónicos de asistencia: llegó un <strong>tren especial de 24 vagones</strong>, en el monte San Marcial sonó incluso <strong><em>La Marsellesa</em></strong> en honor a los visitantes franceses, y la aglomeración en Plaza San Juan obligó a <strong>trasladar de urgencia el desfile vespertino a la Plaza del Ensanche</strong> (<em>La Voz de Guipúzcoa</em>, 1 jul. 1895).',
      links: [
        { label: 'Anécdota del domingo récord (1895)', url: 'historia-anecdotario.html#anec-57' }
      ]
    },
    {
      test: (q) => /\b(patron|patrona|juncal|por que san marcial)\b/.test(q),
      kicker: 'Identidad · Patronazgo de Irun',
      title: 'San Marcial y la patrona de Irun',
      answer:
        '<strong>San Marcial no es el patrón de Irun</strong>: la patrona de la ciudad es <strong>Santa María del Juncal</strong>. San Marcial (primer obispo de Limoges) da nombre al monte, al Voto y al Alarde porque la victoria de la Peña de Aldabe tuvo lugar en su festividad, el <strong>30 de junio de 1522</strong>.',
      links: [
        { label: 'San Marcial y el Juncal', url: 'historia-1522.html#cap-2' }
      ]
    },
    {
      test: (q) => /\b(1522|aldabe|primera batalla|voto|400 antorchas|juan perez|beltran|ochoa de asua)\b/.test(q) && !/\b1813\b/.test(q),
      kicker: 'Historia · 30 de junio de 1522',
      title: 'La Batalla de San Marcial y el Voto de 1522',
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
      title: 'Segunda Batalla de San Marcial (1813)',
      answer:
        'El <strong>31 de agosto de 1813</strong> se libró la <strong>Segunda Batalla de San Marcial</strong> (Guerra de la Independencia): el Cuarto Ejército español del general <strong>Manuel Freire</strong> rechazó en las laderas del monte a las tropas napoleónicas del mariscal <strong>Soult</strong>, mereciendo el célebre elogio del Duque de Wellington desde su puesto de mando en Anaka (caserío Puyana). En <strong>1913</strong> Irun celebró su Centenario.',
      links: [
        { label: 'II Batalla de San Marcial (1813)', url: 'historia-1522.html#cap-4' }
      ]
    },
    {
      test: (q) => /\b(13 huevos|trece huevos|huevos|siervas|clarisas|lluvia|buen tiempo)\b/.test(q),
      kicker: 'Tradición · Ofrenda de junio',
      title: 'Los trece huevos a las Siervas de Jesús',
      answer:
        'Cada mes de junio, antes del Día Grande, las <strong>19 Cantineras</strong> acuden al <strong>Convento de las Siervas de Jesús de la Caridad</strong> (en Artaleku) llevando <strong>trece huevos</strong> como ofrenda tradicional para pedir que no llueva y luzca el sol el 30 de junio.',
      links: [
        { label: 'Origen de la Cantinera y los 13 huevos', url: 'historia-tradiciones.html#cap-2' },
        { label: 'Ciclo anual del Alarde', url: 'historia-tradiciones.html#cap-1' }
      ]
    },
    {
      test: (q) => /\b(arrancada|horario|horarios|30j|a que hora|horas|programa|alborada|diana|fagina|tarde|mañana|recorrido)\b/.test(q) && /\b(hora|horarios|horario|30j|cuando|empieza|sale|arrancada|alborada|diana|tarde|mañana|revista)\b/.test(q),
      kicker: 'Programa · 29 y 30 de junio',
      title: 'Horarios del 29 y 30 de junio en Irun',
      answer:
        '<strong>30 de junio:</strong> 04:00 h La Alborada · 06:00 h Diana de Villarrobledo en Plaza San Juan · 06:50 h concentración en Urdanibia · <strong>07:40 h La Arrancada</strong> · 08:15 h Revista, Bandera y Descargas · 11:45 h Renovación del Voto en la Ermita · 18:30 h Alarde de la Tarde (pañuelo rojo al cuello) hasta la Fagina.<br><br><strong>29 de junio:</strong> Revista de Armas de 16:00 h (Uranzu) a 20:45 h (Real Unión) y Antorcheras a las 22:00 h.',
      links: [
        { label: 'Mapa y horarios del 30 de junio', url: 'recorrido.html#mapa' },
        { label: 'Revista de Armas (29 de junio)', url: 'recorrido.html#previos' }
      ]
    },
    {
      test: (q) => /\b(panuelo|pañuelo|uniforme|vestuario|ropa|txapela|boina|remington|escopeta|fusil|indumentaria)\b/.test(q),
      kicker: 'Composición · Indumentaria y Protocolo',
      title: 'Indumentaria foral, pañuelo rojo y Remington',
      answer:
        'El soldado de infantería viste <strong>paisano foral</strong>: txapela roja, chaqueta negra, camisa y pantalón blancos, corbata y faja rojas y alpargatas blancas con cinta negra. El <strong>pañuelo rojo</strong> descansa doblado en el <strong>bolsillo superior izquierdo de la chaqueta</strong> por la mañana y se anuda al <strong>cuello</strong> por la tarde. Para las descargas reglamentarias se emplea el <strong>fusil Remington</strong> homologado, con estricta prohibición de tiros sueltos.',
      links: [
        { label: 'Indumentaria, pañuelo y Remington', url: 'composicion.html#indumentaria' }
      ]
    },
    {
      test: (q) => /\b(cuantas companias|cuantas unidades|orden|formacion|composicion|barrios historicos|siete barrios)\b/.test(q),
      kicker: 'Estructura · 22 Unidades y 19 Cantineras',
      title: 'Formación oficial de las 22 unidades',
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
      title: 'El Alarde silencioso de 1976',
      answer:
        'El <strong>30 de junio de 1976</strong> (3.347 soldados) marcó un punto de inflexión en plena Transición sin llegar a suspenderse oficialmente: tras la detención de las <strong>17:40 h en la calle Santa Elena</strong>, el Alarde salió a las <strong>18:40 h</strong> —las 5 primeras unidades marcharon con normalidad hasta el Juncal y el resto desfiló sin boinas ni música hasta las 20:20 h—, culminando con una sentada de 45 minutos, según el <em>Informe Oficial de Mandos</em> (<em>Unidad</em>, 16 jul. 1976).',
      links: [
        { label: 'El conflictivo Alarde de 1976', url: 'historia-contemporanea.html#cap-1' }
      ]
    },
    {
      test: (q) => /\b(1996|1997|1998|dunboa|recorrido alternativo|conflicto|autogestion|bandera cosida)\b/.test(q),
      kicker: 'Historia Contemporánea · 1996–1998',
      title: 'Dunboa 1997 y autogestión desde 1998',
      answer:
        'Tras iniciarse el conflicto en <strong>1996</strong> y suspenderse el desfile municipal en junio de 1997, el <strong>30 de junio de 1997</strong> el Alarde Tradicional salió a las <strong>08:15 h desde Dunboa</strong> por un recorrido alternativo con una Bandera cosida contrarreloj por mujeres irunesas (Pilar Jiménez y Anttoni Alzugarai) bajo el General Francisco Javier Vergara y el Comandante Beñardo Urtizberea. En <strong>1998</strong> se consolidó la autogestión con la Junta de Mandos, la Banda del Alarde y el <strong>Alardealdia</strong>.',
      links: [
        { label: '1996 y Dunboa 1997', url: 'historia-contemporanea.html#cap-3' },
        { label: 'Autogestión desde 1998', url: 'historia-contemporanea.html#cap-5' }
      ]
    },
    {
      test: (q) => /\b(1937|fronton moderno|reconstruccion|incendio|1936|donostia|san sebastian)\b/.test(q) && /\b(1937|fronton|reconstruccion|incendio|hacheros|gastadores|alabarderos)\b/.test(q),
      kicker: 'Archivo · 6 de enero de 1937 (Frontón Moderno)',
      title: 'Festival Homenaje a Irun en el Frontón Moderno (6 ene. 1937)',
      answer:
        'Tras el devastador incendio de Irun del <strong>4 de septiembre de 1936</strong> (144 edificios destruidos), el <strong>6 de enero de 1937</strong> se celebró en el desaparecido <strong>Frontón Moderno de San Sebastián</strong> un <em>Festival Homenaje a Irun</em> para recaudar fondos destinados a la reconstrucción de la ciudad (~1.000 pesetas), al que acudió una representación uniformada de <strong>seis cantineras y tres alabarderos/gastadores</strong> junto a la Banda Municipal (<em>El Diario Vasco</em>, <em>La Voz de España</em> y <em>Unidad</em>, 6–7 ene. 1937).',
      links: [
        { label: 'Festival del Frontón Moderno (1937)', url: 'historia-foral.html#cap-6' },
        { label: 'Anécdota documentada', url: 'historia-anecdotario.html#anec-26' }
      ]
    },
    {
      test: (q) => /\b(pozuelo|solar irunes|madrid)\b/.test(q),
      kicker: 'Diáspora Ferroviaria · 1928–1936',
      title: 'El Alarde de San Marcial en Pozuelo de Alarcón',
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
      title: 'Récords de permanencia en el Alarde de Irun',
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
      title: 'La Bandera de la Ciudad y El Pendón',
      answer:
        'La <strong>Bandera de la Ciudad de Irun</strong> la porta <em>«por derecho propio»</em> la <strong>Compañía Bidasoa</strong> —única con un segundo Teniente, el <strong>Teniente Abanderado</strong>—, por ser históricamente el punto avanzado donde convergían las compañías irunesas (si Bidasoa faltase, correspondería a Meaka). El <strong>Pendón</strong> (símbolo del Voto de 1522) se recoge en el Juncal; la réplica de 1999 fue confeccionada por Inés Arregui y costeada con un concierto de piano de <strong>Ricardo Requejo</strong>.',
      links: [
        { label: 'Compañía Bidasoa y la Bandera', url: 'composicion.html#cia-bidasoa' },
        { label: 'Bandera y Pendón', url: 'historia-instituciones.html#cap-2' }
      ]
    },
    {
      test: (q) => /\b(suspension|suspensiones|cuando no hubo|años sin alarde|anos sin alarde|covid|pandemia)\b/.test(q),
      kicker: 'Registro Histórico · Suspensiones (1717–2021)',
      title: 'Años en los que se suspendió el Alarde',
      answer:
        'Únicamente guerras, crisis fronterizas, duelos de Estado y la pandemia detuvieron las armas: <strong>1717</strong> (cautela bélica), <strong>1807–1808</strong> (ocupación napoleónica), <strong>1866–1877</strong> (Guerras Carlistas), <strong>1878–1879</strong> (duelo real y cautela posbélica), <strong>1898</strong> (Guerra de Cuba), <strong>1915–1918</strong> (I Guerra Mundial), <strong>1937–1938</strong> (Guerra Civil) y <strong>2020–2021</strong> (COVID-19). Aun así, el Voto de 1522 siguió vivo.',
      links: [
        { label: 'Registro completo de suspensiones', url: 'historia-tradiciones.html#cap-3' }
      ]
    },
    {
      test: (q) => /\b(asociaciones|pagoki|emakume|gordezan|mugarriluze|antorcheras|alardealdia)\b/.test(q),
      kicker: 'Tejido Social · Asociaciones y Alardealdia',
      title: 'Asociaciones de mujeres y Alardealdia',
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
      title: 'El repertorio musical y la Banda de Irun',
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
      title: 'Cómo colaborar con fotografías o contactar',
      answer:
        'Puedes enviar fotografías antiguas o actuales desde la sección <strong>Fotografías</strong> (1 a 5 fotos mediante formulario rápido o lotes grandes por enlace de Drive/WeTransfer, siempre con revisión previa), o escribir directamente al autor desde <strong>Sobre mí → Contacto</strong>.',
      links: [
        { label: 'Aportar fotografías', url: 'fotografias.html' },
        { label: 'Contacto directo', url: 'sobre-mi.html#contacto' }
      ]
    }
  ];

  /* --------------------------------------------------------------------------
     2. Carga perezosa + caché del índice completo (700+ registros)
     -------------------------------------------------------------------------- */
  let indexLoading = false;
  let cachedPool = null;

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
    s.src = 'js/search-index.js?v=62';
    s.onload = () => {
      indexLoading = false;
      cachedPool = null;
      cb();
    };
    s.onerror = () => {
      indexLoading = false;
      cb();
    };
    document.head.appendChild(s);
  }

  function getPool() {
    if (cachedPool) return cachedPool;
    const D = window.ALARDE_DATA || {};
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
      const extra = ct.note ? ` ${ct.note}` : '';
      pool.push({
        title: `${ct.name} (${ct.year})`,
        sub: `Cantinera de ${ct.company} en el Alarde de ${ct.year}.${extra}`,
        tag: 'Cantinera',
        url: `cantineras.html?q=${encodeURIComponent(ct.name)}`,
        prio: 2,
        _t: norm(`${ct.name} ${ct.year}`),
        _s: norm(`cantinera ${ct.company} ${ct.year}${extra}`),
        _k: norm(`${ct.name} ${ct.company} ${ct.year} ${ct.note || ''} ${ct.source || ''} cantinera`)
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

    if (Array.isArray(window.ALARDE_SEARCH_INDEX)) {
      cachedPool = pool;
    }
    return pool;
  }

  function scorePool(rawQuery, limit) {
    const q = norm(rawQuery);
    if (!q) return [];
    const words = q
      .replace(/[^a-z0-9ñ\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 1 && !STOPWORDS.has(w));
    const searchTerms = words.length ? words : q.split(/\s+/).filter(Boolean);
    if (!searchTerms.length) return [];

    const pool = getPool();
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

    const out = [];
    const seen = new Set();
    for (let i = 0; i < scored.length && out.length < (limit || 6); i++) {
      const cand = scored[i].it;
      const key = `${cand.url}|${cand.title}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(cand);
    }
    return out;
  }

  /* --------------------------------------------------------------------------
     3. Motor de respuesta editorial sobre DIRECT_QA + ALARDE_DATA + SEARCH_INDEX
     -------------------------------------------------------------------------- */
  function answerQuestion(rawQuery) {
    const q = norm(rawQuery);
    if (!q) {
      return {
        kicker: 'Consulta documental',
        title: 'Archivo del Alarde de Irun',
        answer: 'Introduce una pregunta, un año, una compañía, una marcha o un término del glosario para consultar el archivo.',
        links: [],
        more: []
      };
    }

    const poolHits = scorePool(rawQuery, 6);

    for (let i = 0; i < DIRECT_QA.length; i++) {
      if (DIRECT_QA[i].test(q)) {
        const directUrls = new Set((DIRECT_QA[i].links || []).map((l) => l.url));
        const related = poolHits
          .filter((h) => !directUrls.has(h.url))
          .slice(0, 4)
          .map((m) => ({ title: m.title, tag: m.tag, url: m.url }));
        return {
          kicker: DIRECT_QA[i].kicker,
          title: DIRECT_QA[i].title,
          answer: DIRECT_QA[i].answer,
          links: DIRECT_QA[i].links,
          more: related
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
          title: filtered.length === 1 ? filtered[0].name : 'Cantineras localizadas en el archivo',
          answer: `Coincidencias encontradas en el archivo de Cantineras: ${listHtml}.`,
          links: [
            {
              label: filtered.length === 1 ? `Abrir ficha de ${filtered[0].name}` : 'Abrir Salón de Cantineras',
              url: filtered.length === 1 ? `cantineras.html?q=${encodeURIComponent(filtered[0].name)}` : 'cantineras.html'
            }
          ],
          more: []
        };
      } else if (filtered.length > 6 && yearMatch) {
        return {
          kicker: `Salón de Cantineras · ${yearMatch[1]}`,
          title: `Cantineras registradas en ${yearMatch[1]}`,
          answer: `En <strong>${yearMatch[1]}</strong> constan <strong>${filtered.length} cantineras</strong> registradas en el archivo de esta web.`,
          links: [{ label: `Ver Cantineras de ${yearMatch[1]}`, url: `cantineras.html?q=${yearMatch[1]}` }],
          more: []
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
            title: foundG.length === 1 ? `General ${foundG[0].name}` : 'Generales del Alarde de Irun',
            answer: foundG
              .slice(0, 3)
              .map((g) => `<strong>General ${esc(g.name)}</strong> (${esc(g.years)}): ${esc(g.note || 'Mando supremo del Alarde de Irun')}.`)
              .join('<br>'),
            links: [{ label: 'Ver los 29 Generales', url: 'historia-instituciones.html#cap-4' }],
            more: []
          };
        }
      } else {
        return {
          kicker: 'Archivo de Generales (1880–2026)',
          title: 'Los 29 Generales del Alarde',
          answer:
            'Se documentan <strong>29 Generales desde 1880 hasta 2026</strong> (hasta 1924 el cargo recaía en el Alcalde). El récord absoluto lo ostenta <strong>Eusebio Pedrós San Juan</strong> (28 Alardes), y en marzo de 2026 fue elegido <strong>Javier García Nieto</strong>.',
          links: [{ label: 'Ver los 29 Generales', url: 'historia-instituciones.html#cap-4' }],
          more: []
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
            title: foundC.length === 1 ? `Comandante ${foundC[0].name}` : 'Comandantes de Infantería',
            answer: foundC
              .slice(0, 3)
              .map((c) => `<strong>Comandante ${esc(c.name)}</strong> (${esc(c.years)}): ${esc(c.note || 'Comandante de Infantería')}.`)
              .join('<br>'),
            links: [{ label: 'Ver los 26 Comandantes', url: 'historia-instituciones.html#cap-5' }],
            more: []
          };
        }
      }
    }

    if (poolHits.length) {
      const top = poolHits[0];
      const more = poolHits.slice(1, 6).map((m) => ({ title: m.title, tag: m.tag, url: m.url }));
      return {
        kicker: `${top.tag} · Archivo verificado`,
        title: top.title,
        answer: esc(top.sub),
        links: [{ label: 'Abrir apartado completo', url: top.url }],
        more
      };
    }

    return {
      kicker: 'Sin coincidencia exacta',
      title: 'No se encontró una ficha exacta',
      answer:
        'No consta una coincidencia exacta para esa consulta en el archivo de la web. Prueba con un año concreto (<em>1522, 1813, 1937, 1976, 1997</em>), una compañía (<em>Bidasoa, San Miguel, Uranzu, Lapice, RENFE</em>), una marcha (<em>Fagina, Joló</em>) o el nombre de una cantinera o mando.',
      links: [
        { label: 'Explorar 87 Anécdotas', url: 'historia-anecdotario.html' },
        { label: 'Glosario A–Z', url: 'historia-tradiciones.html#cap-5' }
      ],
      more: []
    };
  }

  /* --------------------------------------------------------------------------
     4. Interfaz editorial deslizable (Panel de Archivo + Búsqueda Instantánea)
     -------------------------------------------------------------------------- */
  const QUICK_TOPICS = [
    { label: '1522 · Batalla', query: '¿Qué pasó en la batalla de 1522?' },
    { label: '1813 · San Marcial', query: 'Segunda Batalla de San Marcial 1813' },
    { label: 'Horarios 30J', query: '¿A qué hora es la Arrancada y la Tarde?' },
    { label: '13 huevos', query: '¿Por qué se llevan 13 huevos a las Siervas?' },
    { label: 'Dunboa 1997', query: '¿Qué pasó en Dunboa 1997?' },
    { label: 'Récords', query: '¿Cuáles son los récords históricos del Alarde?' },
    { label: 'Bidasoa y Bandera', query: '¿Por qué lleva Bidasoa la Bandera de Irun?' },
    { label: 'Fagina', query: 'Fagina' },
    { label: 'RENFE', query: 'Compañía RENFE' }
  ];

  const STARTERS = [
    '¿Por qué San Marcial no es el patrón de Irun?',
    '¿Qué pasó en la batalla de 1522 y el Voto?',
    '¿A qué hora empieza la Arrancada y el Alarde de la Tarde?',
    '¿Qué ocurrió en 1937 en el Frontón Moderno de San Sebastián?',
    '¿Qué empresas y barrios tuvieron compañías desaparecidas?'
  ];

  const ICON_SEARCH =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.8-3.8"></path></svg>';
  const ICON_CLOSE =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"></path></svg>';

  const fab = document.createElement('button');
  fab.type = 'button';
  fab.id = 'assistant-fab';
  fab.className = 'assistant-fab';
  fab.setAttribute('aria-expanded', 'false');
  fab.setAttribute('aria-controls', 'assistant-panel');
  fab.setAttribute('aria-label', 'Abrir consultas y búsqueda en el archivo del Alarde de Irun');
  fab.innerHTML = `
    <span class="assistant-fab-icon" aria-hidden="true">${ICON_SEARCH}</span>
    <span class="assistant-fab-label">Consultas</span>
  `;

  const backdrop = document.createElement('div');
  backdrop.id = 'assistant-backdrop';
  backdrop.className = 'assistant-backdrop';
  backdrop.setAttribute('aria-hidden', 'true');

  const panel = document.createElement('aside');
  panel.id = 'assistant-panel';
  panel.className = 'assistant-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'true');
  panel.setAttribute('aria-hidden', 'true');
  panel.setAttribute('aria-label', 'Consultas y archivo del Alarde de San Marcial de Irun');
  panel.inert = true;

  panel.innerHTML = `
    <div class="assistant-head">
      <div class="assistant-head-titles">
        <span class="assistant-eyebrow">Archivo Documental · Irun 1522–2026</span>
        <h2 class="assistant-title">Consultas del Alarde</h2>
      </div>
      <button type="button" class="assistant-close" id="assistant-close" title="Cerrar" aria-label="Cerrar consultas">${ICON_CLOSE}</button>
    </div>

    <form class="assistant-searchbar" id="assistant-form" autocomplete="off">
      <div class="assistant-search-field">
        <span class="assistant-search-ico" aria-hidden="true">${ICON_SEARCH}</span>
        <label for="assistant-input" class="sr-only">Pregunta o busca en el archivo del Alarde de Irun</label>
        <input type="text" id="assistant-input" class="assistant-input" placeholder="Pregunta o busca: 1522, Bidasoa, 13 huevos, Fagina…" maxlength="160" />
        <button type="button" class="assistant-clear" id="assistant-clear" aria-label="Limpiar búsqueda" hidden>${ICON_CLOSE}</button>
        <button type="submit" class="assistant-submit">Consultar</button>
      </div>
    </form>

    <div class="assistant-body" id="assistant-body" aria-live="polite"></div>

    <div class="assistant-foot">
      <span class="assistant-foot-dot" aria-hidden="true"></span>
      <span>Más de 2.000 registros verificados · Respuestas exclusivas de esta web</span>
    </div>
  `;

  document.body.appendChild(fab);
  document.body.appendChild(backdrop);
  document.body.appendChild(panel);

  const bodyEl = panel.querySelector('#assistant-body');
  const formEl = panel.querySelector('#assistant-form');
  const inputEl = panel.querySelector('#assistant-input');
  const clearBtn = panel.querySelector('#assistant-clear');
  const closeBtn = panel.querySelector('#assistant-close');

  const recentQueries = [];
  let currentMode = 'home'; // 'home' | 'live' | 'result'
  let liveTimer = null;

  function renderHome() {
    currentMode = 'home';
    const recentHtml = recentQueries.length
      ? `
        <section class="assistant-section">
          <div class="assistant-section-head">
            <span class="assistant-section-label">Consultas recientes</span>
            <button type="button" class="assistant-text-btn" data-action="clear-recent">Limpiar</button>
          </div>
          <div class="assistant-chips">
            ${recentQueries
              .map((rq) => `<button type="button" class="assistant-chip is-recent" data-aquery="${esc(rq)}">${esc(rq)}</button>`)
              .join('')}
          </div>
        </section>
      `
      : '';

    bodyEl.innerHTML = `
      ${recentHtml}
      <section class="assistant-section">
        <span class="assistant-section-label">Accesos rápidos</span>
        <div class="assistant-chips">
          ${QUICK_TOPICS.map(
            (t) => `<button type="button" class="assistant-chip" data-aquery="${esc(t.query)}">${esc(t.label)}</button>`
          ).join('')}
        </div>
      </section>

      <section class="assistant-section">
        <span class="assistant-section-label">Preguntas habituales</span>
        <div class="assistant-list">
          ${STARTERS.map(
            (q, idx) => `
              <button type="button" class="assistant-list-row" data-aquery="${esc(q)}">
                <span class="assistant-row-num">0${idx + 1}</span>
                <span class="assistant-row-text">${esc(q)}</span>
                <span class="assistant-row-arrow" aria-hidden="true">→</span>
              </button>
            `
          ).join('')}
        </div>
      </section>
    `;
    bodyEl.scrollTop = 0;
  }

  function renderLiveMatches(rawText) {
    currentMode = 'live';
    const normQ = norm(rawText);
    const directHit = DIRECT_QA.find((qa) => qa.test(normQ));
    const matches = scorePool(rawText, 7);
    const listHtml = matches.length
      ? matches
          .map(
            (m) => `
            <a href="${esc(m.url)}" class="assistant-hit-row">
              <div class="assistant-hit-main">
                <span class="assistant-hit-title">${esc(m.title)}</span>
                <span class="assistant-hit-sub">${esc((m.sub || '').slice(0, 115))}${(m.sub || '').length > 115 ? '…' : ''}</span>
              </div>
              <span class="assistant-hit-tag">${esc(m.tag)}</span>
            </a>
          `
          )
          .join('')
      : `<p class="assistant-empty-live">Pulsa <strong>Consultar</strong> para buscar una respuesta editorial sobre «${esc(rawText)}».</p>`;

    bodyEl.innerHTML = `
      <button type="button" class="assistant-ask-banner" data-aquery="${esc(rawText)}">
        <div>
          <span class="assistant-ask-kicker">${esc(directHit ? directHit.kicker : 'Consulta editorial completa')}</span>
          <strong>${esc(directHit ? directHit.title : `«${rawText}»`)}</strong>
        </div>
        <span class="assistant-ask-cta">${directHit ? 'Ver respuesta →' : 'Consultar →'}</span>
      </button>

      <section class="assistant-section">
        <span class="assistant-section-label">Coincidencias directas en el archivo (${matches.length})</span>
        <div class="assistant-hits">${listHtml}</div>
      </section>
    `;
  }

  function renderResult(questionText, res) {
    currentMode = 'result';
    const normQ = norm(questionText);
    const existingIdx = recentQueries.findIndex((item) => norm(item) === normQ);
    if (existingIdx !== -1) recentQueries.splice(existingIdx, 1);
    recentQueries.unshift(questionText);
    if (recentQueries.length > 5) recentQueries.pop();

    const linksHtml =
      Array.isArray(res.links) && res.links.length
        ? `
          <div class="assistant-dossier-actions">
            ${res.links
              .map(
                (lk, i) =>
                  `<a href="${esc(lk.url)}" class="assistant-cta ${i === 0 ? 'is-primary' : 'is-secondary'}">${esc(lk.label)} <span aria-hidden="true">→</span></a>`
              )
              .join('')}
          </div>
        `
        : '';

    const moreHtml =
      Array.isArray(res.more) && res.more.length
        ? `
          <section class="assistant-section">
            <span class="assistant-section-label">También en el archivo</span>
            <div class="assistant-hits">
              ${res.more
                .map(
                  (m) => `
                  <a href="${esc(m.url)}" class="assistant-hit-row is-compact">
                    <span class="assistant-hit-title">${esc(m.title)}</span>
                    <span class="assistant-hit-tag">${esc(m.tag)} ↗</span>
                  </a>
                `
                )
                .join('')}
            </div>
          </section>
        `
        : '';

    const nextSuggestions = QUICK_TOPICS.filter((t) => norm(t.query) !== normQ && norm(t.label) !== normQ).slice(0, 4);

    bodyEl.innerHTML = `
      <div class="assistant-result-bar">
        <button type="button" class="assistant-back-btn" data-action="home">← Todas las consultas</button>
        <span class="assistant-result-echo" title="${esc(questionText)}">${esc(questionText)}</span>
      </div>

      <article class="assistant-dossier">
        <span class="assistant-dossier-kicker">${esc(res.kicker || 'Archivo verificado')}</span>
        ${res.title ? `<h3 class="assistant-dossier-title">${esc(res.title)}</h3>` : ''}
        <p class="assistant-dossier-copy">${res.answer}</p>
        ${linksHtml}
      </article>

      ${moreHtml}

      <section class="assistant-section assistant-followups">
        <span class="assistant-section-label">Seguir explorando</span>
        <div class="assistant-chips">
          ${nextSuggestions
            .map((t) => `<button type="button" class="assistant-chip" data-aquery="${esc(t.query)}">${esc(t.label)}</button>`)
            .join('')}
        </div>
      </section>
    `;
    bodyEl.scrollTop = 0;
  }

  function runQuery(text) {
    const cleanText = String(text || '').trim();
    if (!cleanText) {
      renderHome();
      return;
    }
    inputEl.value = cleanText;
    clearBtn.hidden = false;
    ensureIndex(() => {
      const res = answerQuestion(cleanText);
      renderResult(cleanText, res);
    });
  }

  let focusTimer = null;
  renderHome();

  function openPanel() {
    clearTimeout(focusTimer);
    panel.inert = false;
    panel.setAttribute('aria-hidden', 'false');
    backdrop.setAttribute('aria-hidden', 'false');
    backdrop.classList.add('is-open');
    panel.classList.add('is-open');
    fab.setAttribute('aria-expanded', 'true');
    fab.classList.add('is-hidden');
    focusTimer = setTimeout(() => {
      if (panel.classList.contains('is-open')) {
        inputEl.focus({ preventScroll: true });
        ensureIndex(() => {});
      }
    }, 250);
  }

  function closePanel() {
    clearTimeout(focusTimer);
    if (panel.contains(document.activeElement)) {
      document.activeElement.blur();
    }
    backdrop.classList.remove('is-open');
    panel.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    backdrop.setAttribute('aria-hidden', 'true');
    panel.inert = true;
    fab.setAttribute('aria-expanded', 'false');
    fab.classList.remove('is-hidden');
  }

  fab.addEventListener('click', openPanel);
  closeBtn.addEventListener('click', closePanel);
  backdrop.addEventListener('click', closePanel);

  clearBtn.addEventListener('click', () => {
    inputEl.value = '';
    clearBtn.hidden = true;
    renderHome();
    inputEl.focus();
  });

  inputEl.addEventListener('input', () => {
    const val = inputEl.value.trim();
    clearBtn.hidden = !inputEl.value.length;
    clearTimeout(liveTimer);
    if (val.length < 2) {
      if (currentMode !== 'home') renderHome();
      return;
    }
    liveTimer = setTimeout(() => {
      ensureIndex(() => {
        if (inputEl.value.trim().length >= 2) {
          renderLiveMatches(inputEl.value.trim());
        }
      });
    }, 90);
  });

  formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    clearTimeout(liveTimer);
    runQuery(inputEl.value);
  });

  bodyEl.addEventListener('click', (e) => {
    const actionBtn = e.target.closest('[data-action]');
    if (actionBtn) {
      const act = actionBtn.dataset.action;
      if (act === 'home') {
        inputEl.value = '';
        clearBtn.hidden = true;
        renderHome();
        inputEl.focus();
      } else if (act === 'clear-recent') {
        recentQueries.length = 0;
        renderHome();
      }
      return;
    }

    const qBtn = e.target.closest('[data-aquery]');
    if (qBtn) {
      runQuery(qBtn.dataset.aquery);
      return;
    }

    const link = e.target.closest('.assistant-cta, .assistant-hit-row');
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

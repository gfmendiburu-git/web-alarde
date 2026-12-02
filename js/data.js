/* ==========================================================================
   EL ALARDE DE SAN MARCIAL DE IRUN — BASE DE DATOS EDITORIAL Y ARCHIVO
   ========================================================================== */

window.ALARDE_DATA = {
  /**
   * Escenas interactivas de la portada: El 30 de junio, hora a hora
   */
  HOME_MOMENTS: [
    {
      id: 'alborada',
      time: '04:00 h',
      title: 'La Alborada rompe el silencio',
      place: 'Barrios de Irun',
      music: 'Toque de Alborada',
      image: 'assets/images/musica-instrumentos.jpg',
      description: 'Cuando la ciudad todavía duerme, las trompetas y el tambor recorren los barrios desde 1942 anunciando que ha llegado el 30 de junio.',
      link: 'musica.html',
      cta: 'Escuchar en el Estudio Musical →'
    },
    {
      id: 'arrancada',
      time: '07:40 h',
      title: 'La Arrancada en la Cuesta',
      place: 'Plaza Urdanibia → Cuesta de San Marcial',
      music: 'Marcha de la Arrancada',
      image: 'assets/images/arrancada-irun.jpg',
      description: 'El instante más sobrecogedor del año: redobles cerrados, txilibitos y paso ligero subiendo la cuesta entre balcones abarrotados de blanco y rojo.',
      link: 'recorrido.html',
      cta: 'Seguir el recorrido animado →'
    },
    {
      id: 'descargas',
      time: '08:15 h',
      title: 'Las Descargas en San Juan',
      place: 'Plaza de San Juan Harria',
      music: 'Tteiro · Himno · Joló',
      image: 'assets/images/plaza-sanjuan-descarga.jpg',
      description: 'El General toma el mando, la Compañía Bidasoa incorpora la Bandera de la Ciudad y el cielo se tiñe de humo blanco tras las tres descargas.',
      link: 'composicion.html',
      cta: 'Explorar las 22 unidades →'
    },
    {
      id: 'monte',
      time: '12:00 h',
      title: 'El Voto en el Monte San Marcial',
      place: 'Ermita de San Marcial · Peña de Aldabe',
      music: 'Salvas y Trikitixas',
      image: 'assets/images/ermita-san-marcial.jpg',
      description: 'Sobre la colina de la batalla de 1522, Irun renueva cada año el voto secular de sus antepasados antes de celebrar la tradicional romería.',
      link: 'historia.html',
      cta: 'Viajar a la historia desde 1522 →'
    },
    {
      id: 'fagina',
      time: '21:00 h',
      title: 'Emoción nocturna y Fagina',
      place: 'Plaza de San Juan · Casco Histórico',
      music: 'Rataplán · Fagina',
      image: 'assets/images/fagina-atardecer.jpg',
      description: 'Con el pañuelo rojo al cuello y las farolas encendidas, Irun despide el Alarde entre abrazos, devolución de la Bandera y el adiós de la Fagina.',
      link: 'fotografias.html',
      cta: 'Abrir galería de Fotografías →'
    }
  ],

  /**
   * Colección fotográfica editorial para la página Fotografías (fotografias.html)
   */
  GALLERY_PHOTOS: [
    {
      id: 'ph-1',
      src: 'assets/images/arrancada-irun.jpg',
      title: 'El pulso de la Arrancada',
      category: 'desfile',
      categoryLabel: 'Desfile y Calles',
      place: 'Cuesta de San Marcial',
      time: '07:40 h',
      span: 'wide',
      caption: 'Tambores y txilibitos avanzando entre el aplauso incesante de los balcones irundarras.'
    },
    {
      id: 'ph-2',
      src: 'assets/images/cantinera-desfile.jpg',
      title: 'Saludo con abanico en pleno desfile',
      category: 'cantineras',
      categoryLabel: 'Cantineras',
      place: 'Calle Mayor · Irun',
      time: '09:45 h',
      span: 'tall',
      caption: 'Sonrisa, terciopelo negro, boina roja y barrilito recibiendo el cariño de toda la ciudad.'
    },
    {
      id: 'ph-3',
      src: 'assets/images/plaza-sanjuan-descarga.jpg',
      title: 'Pólvora sobre el Ayuntamiento',
      category: 'desfile',
      categoryLabel: 'Desfile y Calles',
      place: 'Plaza de San Juan Harria',
      time: '08:25 h',
      span: 'wide',
      caption: 'Las descargas de infantería tras la incorporación de la Bandera de la Ciudad de Irun.'
    },
    {
      id: 'ph-4',
      src: 'assets/images/cantinera-caballo.jpg',
      title: 'Cantinera a caballo saludando con fusta',
      category: 'cantineras',
      categoryLabel: 'Cantineras',
      place: 'Casco Histórico',
      time: '08:50 h',
      span: 'tall',
      caption: 'Elegancia ecuestre en la Escolta de Caballería y la Batería de Artillería.'
    },
    {
      id: 'ph-5',
      src: 'assets/images/ermita-san-marcial.jpg',
      title: 'Amanecer en la Peña de Aldabe',
      category: 'monte',
      categoryLabel: 'Monte San Marcial',
      place: 'Ermita de San Marcial',
      time: '12:00 h',
      span: 'standard',
      caption: 'La ermita histórica vigilando el valle del Bidasoa en el escenario de la batalla de 1522.'
    },
    {
      id: 'ph-6',
      src: 'assets/images/musica-instrumentos.jpg',
      title: 'Txapela, txilibitos y redoble',
      category: 'musica',
      categoryLabel: 'Música y Detalles',
      place: 'Ensayos y Alborada',
      time: '04:00 h',
      span: 'standard',
      caption: 'Los objetos esenciales que guardan la melodía y los colores de la fiesta: blanco, rojo y negro.'
    },
    {
      id: 'ph-7',
      src: 'assets/images/fagina-atardecer.jpg',
      title: 'El abrazo final de la Fagina',
      category: 'desfile',
      categoryLabel: 'Desfile y Calles',
      place: 'Plaza de San Juan',
      time: '21:00 h',
      span: 'wide',
      caption: 'Caída la noche, con el pañuelo rojo al cuello, Irun canta y celebra el cierre del 30 de junio.'
    },
    {
      id: 'ph-8',
      src: 'assets/images/cantinera-homenaje.jpg',
      title: 'Retrato tradicional de Cantinera',
      category: 'cantineras',
      categoryLabel: 'Cantineras',
      place: 'Homenaje de estudio',
      time: '30 de Junio',
      span: 'tall',
      caption: 'Detalle de los galones dorados, el delantal bordado, la falda blanca plisada y el barrilito.'
    },
    {
      id: 'ph-9',
      src: 'assets/images/hero-alarde.jpg',
      title: 'Marea de blanco, rojo y negro',
      category: 'desfile',
      categoryLabel: 'Desfile y Calles',
      place: 'Casco Histórico de Irun',
      time: '09:30 h',
      span: 'standard',
      caption: 'Las compañías de infantería en formación perfecta llenando las calles empedradas de Irun.'
    }
  ],

  /**
   * Capítulos interactivos de la Historia del Alarde (1522–Hoy)
   */
  HISTORY_ERAS: [
    {
      id: '1522',
      year: '1522',
      span: '30 de junio de 1522',
      title: 'La Batalla de la Peña de Aldabe y las Antorcheras',
      location: 'Monte Aldabe (San Marcial) y Gazteluzar',
      summary: 'Apenas 400 milicianos iruneses al mando de Juan Pérez de Azcue y Miguel de Ambulodi, reforzados por las tropas de Beltrán de la Cueva, derrotan al ejército franco-alemán en la madrugada del 30 de junio.',
      detail: 'El ingenio popular resultó decisivo: guiados por Mosén Pedro de Hirizar, las mujeres y niños de Irun —las célebres Antorcheras— marcharon en silencio por el Camino Real portando más de cuatrocientas hachas encendidas para hacer creer al enemigo que el grueso de la defensa permanecía en el casco urbano, mientras las tropas rodeaban la Peña de Aldabe. En 1523 el alcalde Lope de Irigoyen encabezó la primera conmemoración y el pueblo formuló el Voto perpetuo a San Marcial.',
      facts: [
        { label: 'Capitanes iruneses', value: 'Azcue y Ambulodi' },
        { label: 'Estratagema', value: '+400 antorchas en el Camino Real' },
        { label: 'Primer Voto', value: '30 de junio de 1523' }
      ]
    },
    {
      id: '1804',
      year: '1804',
      span: 'Siglos XVI – XIX',
      title: 'Del alarde foral de armas a la unificación de 1804',
      location: 'Irun-Uranzu y Ermita de San Marcial',
      summary: 'Durante siglos coexistieron dos actos distintos: la muestra obligatoria de armas del día de San Pedro (29 de junio) y la procesión religiosa del día de San Marcial (30 de junio).',
      detail: 'De acuerdo con los fueros guipuzcoanos, los pueblos debían pasar revista anual de sus milicias locales. En Irun, aquella obligación militar fue transformándose en un rito de autoafirmación colectiva. En 1804 los cabildos eclesiástico y secular decidieron unificar el alarde y el cumplimiento del Voto en la jornada del 30 de junio, apareciendo ese mismo año las primeras referencias documentales a los gastadores (Hacheros).',
      facts: [
        { label: 'Etimología', value: 'Raíz «ard-»: revista de tropas' },
        { label: 'Hito clave', value: 'Unificación de actos en 1804' },
        { label: 'Banda de música', value: 'Primera mención en 1844' }
      ]
    },
    {
      id: '1881',
      year: '1881',
      span: '1880 – 1901',
      title: 'Nacimiento del Alarde de San Marcial moderno',
      location: 'Plaza de San Juan y Ayuntamiento',
      summary: 'Tras desaparecer la obligatoriedad militar foral, el Alarde renace definitivamente como patrimonio cívico-festivo y recibe su denominación oficial en 1881.',
      detail: 'En 1881 el Gobierno Civil de Gipuzkoa expide la primera autorización bajo el nombre «Alarde de San Marcial». En 1887 queda documentada en acta municipal la Revista de Armas a las cinco de la tarde del 29 de junio, día de San Pedro. En 1901 Paulina Saura hace historia como la primera cantinera documentada de la Escolta de Caballería.',
      facts: [
        { label: 'Nombre oficial', value: 'Autorización civil de 1881' },
        { label: 'Revista de Armas', value: 'Documentada desde 1887' },
        { label: 'Pionera', value: 'Paulina Saura · Caballería 1901' }
      ]
    },
    {
      id: '1919',
      year: '1919',
      span: '1915 – 1939',
      title: 'El renacimiento de 1919 y el traje de Cantinera',
      location: 'Casco Histórico e Iglesia del Juncal',
      summary: 'Tras cuatro años de pausa por la Primera Guerra Mundial (1915–1918), Irun impulsa una gran campaña popular para rehabilitar su fiesta más querida.',
      detail: 'Nace la publicación quincenal «El Alarde» y en 1919 el desfile regresa con la presencia simbólica de representantes de Hendaya en el monte. Ese mismo año el Ayuntamiento sufraga la confección de 17 trajes y botas de cantinera, fijando la estética de terciopelo negro, franela blanca y boina roja. Durante la Guerra Civil (1937–1938) no hubo desfile armado, pero el pueblo volvió a subir en procesión al monte para no romper el Voto.',
      facts: [
        { label: 'Paréntesis', value: '1915–1918 y 1937–1938' },
        { label: 'Uniformidad', value: '17 trajes de cantinera en 1919' },
        { label: 'Hermandad', value: 'Invitación a Hendaya en 1919' }
      ]
    },
    {
      id: '1942',
      year: '1942–76',
      span: 'Siglo XX',
      title: 'La Alborada, los cañones de Lesaka y 1976',
      location: 'Barrios de Irun y Plaza San Juan',
      summary: 'El siglo XX consolida las señas sonoras y visuales del Alarde actual, convirtiéndolo en un símbolo irrenunciable de la vida irundarra.',
      detail: 'En 1942 Julio Esteban Tife y Dionisio Zabala tocan por primera vez la Alborada de madrugada. En 1944 se reconstruyen los uniformes históricos de Caballería y Ayudantes perdidos en un incendio de 1921. En 1954 la Artillería estrena los dos cañones de Lesaka y en 1959 su cantinera desfila por primera vez a caballo. En 1972 se conmemora el 450.º aniversario, y en 1976 las compañías protagonizan un gesto inolvidable desfilando con las txapelas en la mano y en silencio como muestra de dignidad ciudadana.',
      facts: [
        { label: 'Primera Alborada', value: '30 de junio de 1942' },
        { label: 'Artillería', value: 'Cañones (1954) · Cantinera a caballo (1959)' },
        { label: 'Alarde de 1976', value: 'Txapelas en la mano por la ciudad' }
      ]
    },
    {
      id: '2022',
      year: '2022–Hoy',
      span: 'Siglo XXI · V Centenario',
      title: '500 años de tradición viva (1522–2022)',
      location: 'Toda la ciudad de Irun',
      summary: 'Superado el paréntesis global de 2020 y 2021 por la pandemia de COVID-19, Irun celebró el 500.º Aniversario con una intensidad histórica.',
      detail: 'Medio milenio después de la batalla de la Peña de Aldabe, miles de participantes, 19 cantineras, músicos y familias enteras continúan tiñendo Irun de blanco, rojo y negro cada 30 de junio. Desde la Alborada a las 4:00 hasta la emotiva Fagina nocturna en San Juan, el Alarde sigue siendo el gran latido compartido de la ciudad.',
      facts: [
        { label: 'V Centenario', value: '1522 – 2022 (500 años)' },
        { label: 'Pausa sanitaria', value: '2020 y 2021 (Voto mantenido)' },
        { label: 'Legado vivo', value: 'Más de cinco siglos de memoria' }
      ]
    }
  ],

  /**
   * Las 19 Compañías y Unidades que cuentan con Cantinera (orden oficial de formación)
   */
  COMPANIES_WITH_CANTINERA: [
    'Tamborrada',
    'Banda de Música',
    'Escolta de Caballería',
    'Behobia',
    'Ventas',
    'Meaka',
    'Bidasoa',
    'San Miguel',
    'Olaberria',
    'Ama Shantalen',
    'Anaka',
    'Buenos Amigos',
    'Uranzu',
    'Santiago',
    'Lapice',
    'Real Unión',
    'Azken Portu',
    'Belaskoenea',
    'Batería de Artillería'
  ],

  /**
   * Composición completa del Alarde de San Marcial en orden oficial de desfile
   */
  UNITS: [
    {
      order: '01',
      name: 'Escuadra de Hacheros',
      group: 'especial',
      groupLabel: 'Unidad Especial',
      hasCantinera: false,
      uniform: 'Mandil de cuero, polainas, gorro de piel, hacha y pañuelo blanco (rojo en el Cabo).',
      description: 'Gastadores que abren solemnemente el paso del Alarde desde sus primeras menciones documentadas en 1804. Es la única unidad que desfila sin cantinera.'
    },
    {
      order: '02',
      name: 'Tamborrada',
      group: 'especial',
      groupLabel: 'Música y Unidad Especial',
      hasCantinera: true,
      companyKey: 'Tamborrada',
      uniform: 'Boina roja, chaqueta negra, pantalón blanco, faja roja y tambores, parches y txilibitos.',
      description: 'Dirigida por el Tambor Mayor y sus ayudantes. Interpreta la Diana de la Tamborrada, la Arrancada, el Tteiro y marca el pulso de toda la ciudad.'
    },
    {
      order: '03',
      name: 'Banda de Música',
      group: 'especial',
      groupLabel: 'Música y Unidad Especial',
      hasCantinera: true,
      companyKey: 'Banda de Música',
      uniform: 'Traje tradicional de infantería en blanco, rojo y negro con instrumentación de banda sinfónica de calle.',
      description: 'Reúne a más de 180 músicos iruneses. Llena Irun con la Diana de Villarrobledo, el Himno de San Marcial, el Joló por la mañana y el Rataplán y Fagina por la tarde.'
    },
    {
      order: '04',
      name: 'General y Estado Mayor',
      group: 'especial',
      groupLabel: 'Mando Supremo',
      hasCantinera: false,
      uniform: 'General de frac negro y bicornio; Ayudantes a caballo con uniformes históricos de las cuatro armas.',
      description: 'Máxima autoridad del desfile. El General asume el mando en la Plaza San Juan acompañado por los cuatro Ayudantes (Infantería, Caballería, Artillería y Estado Mayor) y el Cornetín de Órdenes.'
    },
    {
      order: '05',
      name: 'Escolta de Caballería',
      group: 'especial',
      groupLabel: 'Unidad Montada',
      hasCantinera: true,
      companyKey: 'Escolta de Caballería',
      uniform: 'Guerrera blanca con vivos azules, pantalón azul con franja blanca, boina roja y sable curvo.',
      description: 'Escolta montada que acompaña al General. Su cantinera desfila a caballo y saluda al público con fusta; Paulina Saura fue la primera en 1901.'
    },
    {
      order: '06',
      name: 'Comandante de Infantería',
      group: 'especial',
      groupLabel: 'Mando de Infantería',
      hasCantinera: false,
      uniform: 'Uniforme de oficial a caballo con dos galones de oro y plata en la bocamanga.',
      description: 'Dirige la concentración en la Plaza Urdanibia y encabeza la columna de las quince compañías de infantería a lo largo del recorrido.'
    },
    {
      order: '07',
      name: 'Compañía Behobia',
      group: 'infanteria',
      groupLabel: 'Infantería · 1.ª',
      hasCantinera: true,
      companyKey: 'Behobia',
      uniform: 'Uniforme tradicional de infantería: boina, faja, corbata y pañuelo rojos; chaqueta negra y pantalón blanco.',
      description: 'Representa al histórico barrio fronterizo de Behobia, a orillas del Bidasoa. Abre la formación de las compañías de infantería.'
    },
    {
      order: '08',
      name: 'Compañía Ventas',
      group: 'infanteria',
      groupLabel: 'Infantería · 2.ª',
      hasCantinera: true,
      companyKey: 'Ventas',
      uniform: 'Uniforme tradicional de infantería en blanco, rojo y negro con su banda de txilibitos y parches.',
      description: 'Compañía del barrio de Ventas de Irun (Landetxa), con profundo arraigo vecinal y una de las formaciones más antiguas del Alarde.'
    },
    {
      order: '09',
      name: 'Compañía Meaka',
      group: 'infanteria',
      groupLabel: 'Infantería · 3.ª',
      hasCantinera: true,
      companyKey: 'Meaka',
      uniform: 'Uniforme tradicional de infantería y banderín representativo del barrio de Meaka.',
      description: 'Lleva el nombre de uno de los barrios rurales más entrañables de Irun, a las faldas de Peñas de Aya.'
    },
    {
      order: '10',
      name: 'Compañía Bidasoa',
      group: 'infanteria',
      groupLabel: 'Infantería · 4.ª · Bandera',
      hasCantinera: true,
      companyKey: 'Bidasoa',
      uniform: 'Uniforme tradicional de infantería; escolta y porta la Bandera de la Ciudad de Irun.',
      description: 'Ostenta por derecho histórico el honor de recoger y custodiar la Bandera de la Ciudad de Irun en el Ayuntamiento al son del Tteiro.'
    },
    {
      order: '11',
      name: 'Compañía San Miguel',
      group: 'infanteria',
      groupLabel: 'Infantería · 5.ª',
      hasCantinera: true,
      companyKey: 'San Miguel',
      uniform: 'Uniforme tradicional de infantería con banda propia de pífanos, redobles y parches.',
      description: 'Una de las compañías más numerosas y emblemáticas, arraigada en el popular barrio irunés de San Miguel.'
    },
    {
      order: '12',
      name: 'Compañía Olaberria',
      group: 'infanteria',
      groupLabel: 'Infantería · 6.ª',
      hasCantinera: true,
      companyKey: 'Olaberria',
      uniform: 'Uniforme tradicional de infantería en blanco, rojo y negro.',
      description: 'Representa al valle de Olaberria, enclave de caseríos e historia ferrona que conserva un vínculo íntimo con el monte San Marcial.'
    },
    {
      order: '13',
      name: 'Compañía Ama Shantalen',
      group: 'infanteria',
      groupLabel: 'Infantería · 7.ª',
      hasCantinera: true,
      companyKey: 'Ama Shantalen',
      uniform: 'Uniforme tradicional de infantería y banderín de Santa Elena.',
      description: 'Vinculada a la calle Santa Elena y su ermita romana, punto clave donde se rompen filas por la mañana y arranca el Alarde de la tarde.'
    },
    {
      order: '14',
      name: 'Compañía Anaka',
      group: 'infanteria',
      groupLabel: 'Infantería · 8.ª',
      hasCantinera: true,
      companyKey: 'Anaka',
      uniform: 'Uniforme tradicional de infantería; interpreta su célebre Diana propia en la madrugada del 30.',
      description: 'Histórica compañía del barrio de Anaka, reconocida por su tradición musical, su disciplina en formación y el calor de su barrio.'
    },
    {
      order: '15',
      name: 'Compañía Buenos Amigos',
      group: 'infanteria',
      groupLabel: 'Infantería · 9.ª',
      hasCantinera: true,
      companyKey: 'Buenos Amigos',
      uniform: 'Uniforme tradicional de infantería con banda de txilibitos y tambores.',
      description: 'Compañía singular nacida del espíritu de fraternidad irundarra, muy querida por su ambiente festivo y su tradicional Diana.'
    },
    {
      order: '16',
      name: 'Compañía Uranzu',
      group: 'infanteria',
      groupLabel: 'Infantería · 10.ª',
      hasCantinera: true,
      companyKey: 'Uranzu',
      uniform: 'Uniforme tradicional de infantería y banderín con el histórico topónimo Uranzu.',
      description: 'Toma el antiguo nombre medieval de Irun («Irun-Uranzu»), uniendo el corazón de la Parte Vieja con la memoria de 1522.'
    },
    {
      order: '17',
      name: 'Compañía Santiago',
      group: 'infanteria',
      groupLabel: 'Infantería · 11.ª',
      hasCantinera: true,
      companyKey: 'Santiago',
      uniform: 'Uniforme tradicional de infantería; con Diana tradicional propia la mañana de San Marcial.',
      description: 'Representa al barrio de Santiago, junto al puente internacional y la vega del Bidasoa.'
    },
    {
      order: '18',
      name: 'Compañía Lapice',
      group: 'infanteria',
      groupLabel: 'Infantería · 12.ª',
      hasCantinera: true,
      companyKey: 'Lapice',
      uniform: 'Uniforme tradicional de infantería con banda propia y Diana tradicional.',
      description: 'Compañía del barrio de Lapitze, ejemplo histórico de fidelidad a las ordenanzas del Alarde desde principios del siglo XX.'
    },
    {
      order: '19',
      name: 'Compañía Real Unión',
      group: 'infanteria',
      groupLabel: 'Infantería · 13.ª',
      hasCantinera: true,
      companyKey: 'Real Unión',
      uniform: 'Uniforme tradicional de infantería vinculado a la memoria deportiva e histórica de Irun.',
      description: 'Nacida al calor del histórico club txuribeltz, une el orgullo deportivo irundarra con la tradición sanmarcialera.'
    },
    {
      order: '20',
      name: 'Compañía Azken Portu',
      group: 'infanteria',
      groupLabel: 'Infantería · 14.ª',
      hasCantinera: true,
      companyKey: 'Azken Portu',
      uniform: 'Uniforme tradicional de infantería con fuerte participación juvenil y familiar.',
      description: 'Compañía del barrio de Azken Portu, cuya incorporación amplió el latido del Alarde hacia los nuevos barrios de la ciudad.'
    },
    {
      order: '21',
      name: 'Compañía Belaskoenea',
      group: 'infanteria',
      groupLabel: 'Infantería · 15.ª',
      hasCantinera: true,
      companyKey: 'Belaskoenea',
      uniform: 'Uniforme tradicional de infantería en blanco, rojo y negro.',
      description: 'Cierra la columna de las quince compañías de infantería, aportando la energía y el entusiasmo del barrio de Belaskoenea.'
    },
    {
      order: '22',
      name: 'Batería de Artillería',
      group: 'especial',
      groupLabel: 'Cierre · Artillería',
      hasCantinera: true,
      companyKey: 'Batería de Artillería',
      uniform: 'Guerrera azul pastel con botones dorados, pantalón blanco con franja azul, polaina negra y boina roja.',
      description: 'Cierra el Alarde con dos cañones históricos tirados por caballos y su cantinera montada (desde 1959). Sus salvas estremecen Irun tras cada descarga.'
    }
  ],

  /**
   * Repertorio musical del 30 de junio con cadencias sintetizadas didácticas
   */
  MARCHES: [
    {
      id: 'alborada',
      title: 'La Alborada',
      period: 'manana',
      time: '04:00 h',
      place: 'Barrios de Irun',
      performers: 'Trompetas y tambor',
      description: 'Rompe el silencio de la madrugada desde 1942, cuando Julio Esteban Tife y Dionisio Zabala la interpretaron por primera vez anunciando que ya es San Marcial.',
      bpm: 88,
      notes: [523.25, 0, 659.25, 783.99, 659.25, 0, 783.99, 1046.5],
      drums: [1, 0, 0.5, 0, 1, 0, 0.7, 0.4]
    },
    {
      id: 'diana-villarrobledo',
      title: 'Diana de Villarrobledo',
      period: 'manana',
      time: '06:00 h',
      place: 'Plaza de San Juan',
      performers: 'Banda de Música Ciudad de Irun',
      description: 'El despertar solemne de la ciudad al alba. La Banda de Música interpreta la Diana de Villarrobledo en la Plaza de San Juan anunciando el comienzo de la gran jornada.',
      bpm: 108,
      notes: [587.33, 659.25, 783.99, 783.99, 880, 783.99, 659.25, 587.33],
      drums: [1, 0.4, 0.9, 0.4, 1, 0.5, 0.8, 0.4]
    },
    {
      id: 'diana-tamborrada',
      title: 'Diana de la Tamborrada',
      period: 'manana',
      time: '06:05 h',
      place: 'Plaza de San Juan',
      performers: 'Tamborrada',
      description: 'Nada más concluir la Banda, la Tamborrada responde con su propia Diana, haciendo retumbar la Plaza de San Juan con el redoble vibrante de tambores y pífanos.',
      bpm: 116,
      notes: [659.25, 783.99, 880, 783.99, 987.77, 880, 783.99, 659.25],
      drums: [1, 0.6, 1, 0.5, 1, 0.7, 0.9, 0.6]
    },
    {
      id: 'arrancada',
      title: 'La Arrancada',
      period: 'ambos',
      time: '07:40 h · 18:30 h',
      place: 'Cuesta de San Marcial · Santa Elena',
      performers: 'Tamborrada y Compañías',
      description: 'Uno de los instantes más sobrecogedores del año: la subida a paso ligero de la Cuesta de San Marcial entre el redoble cerrado de tambores, txilibitos y aplausos.',
      bpm: 136,
      notes: [783.99, 783.99, 880, 987.77, 1046.5, 987.77, 880, 783.99],
      drums: [1, 0.8, 1, 0.8, 1, 0.8, 1, 1]
    },
    {
      id: 'tteiro',
      title: 'Tteiro',
      period: 'ambos',
      time: 'Mañana y Tarde',
      place: 'Ayuntamiento · Plaza San Juan',
      performers: 'Tamborrada y Compañía Bidasoa',
      description: 'Toque ceremonial que escolta a la Compañía Bidasoa al recoger la Bandera de la Ciudad por la mañana y al devolverla al Ayuntamiento al caer la tarde.',
      bpm: 108,
      notes: [659.25, 0, 659.25, 783.99, 659.25, 587.33, 523.25, 0],
      drums: [1, 0.4, 0.9, 0.4, 1, 0.5, 0.9, 0.3]
    },
    {
      id: 'himno',
      title: 'Himno de San Marcial',
      period: 'ambos',
      time: 'Todo el día',
      place: 'Todo el recorrido',
      performers: 'Banda y las 15 Compañías',
      description: 'El corazón sonoro de la fiesta. Acompaña la entrega de la bandera y resuena sin descanso en los txilibitos, redobles y parches de cada compañía de infantería.',
      bpm: 120,
      notes: [523.25, 659.25, 783.99, 1046.5, 987.77, 880, 783.99, 659.25],
      drums: [1, 0.5, 0.8, 0.5, 1, 0.5, 0.9, 0.6]
    },
    {
      id: 'jolo',
      title: 'Joló',
      period: 'manana',
      time: 'Mañana',
      place: 'San Juan → Juncal → Urdanibia',
      performers: 'Banda de Música y Tamborrada',
      description: 'Estalla inmediatamente tras la tercera descarga de la mañana en la Plaza San Juan. Su compás luminoso y marcial llena las calles del casco histórico.',
      bpm: 124,
      notes: [659.25, 783.99, 880, 783.99, 987.77, 880, 783.99, 659.25],
      drums: [1, 0.4, 0.9, 0.6, 1, 0.4, 0.9, 0.7]
    },
    {
      id: 'subida',
      title: 'Subida a la Iglesia',
      period: 'ambos',
      time: 'Mañana y Tarde',
      place: 'Plazoleta del Juncal → Fermín Calbetón',
      performers: 'Tamborrada y Compañías',
      description: 'Marcha enérgica y reconocible al instante que acompaña la salida de la Iglesia Parroquial de Santa María del Juncal hasta enlazar con Fermín Calbetón.',
      bpm: 132,
      notes: [783.99, 880, 987.77, 783.99, 1046.5, 987.77, 880, 783.99],
      drums: [1, 0.7, 0.9, 0.7, 1, 0.7, 1, 0.8]
    },
    {
      id: 'rataplan',
      title: 'Rataplán',
      period: 'tarde',
      time: 'Tarde',
      place: 'Larretxipi → Juncal → Paseo de Colón → San Juan',
      performers: 'Banda de Música y Tamborrada',
      description: 'La gran marcha vespertina. Con el pañuelo rojo ya anudado al cuello, el Rataplán envuelve el Paseo de Colón y la Avenida de Gipuzkoa en un clamor festivo.',
      bpm: 122,
      notes: [587.33, 783.99, 783.99, 880, 987.77, 880, 783.99, 659.25],
      drums: [1, 0.6, 1, 0.5, 1, 0.6, 0.9, 0.7]
    },
    {
      id: 'descarga',
      title: 'Descarga',
      period: 'ambos',
      time: 'Mañana y Tarde',
      place: 'Plaza de San Juan',
      performers: 'Banda, Tamborrada, Infantería y Artillería',
      description: 'El momento de máxima solemnidad en la Plaza de San Juan: al toque de cornetín responden las descargas cerradas de fusilería y los cañonazos de la Batería de Artillería.',
      bpm: 112,
      notes: [783.99, 0, 783.99, 1046.5, 0, 880, 783.99, 0],
      drums: [1, 0.7, 1, 0.9, 0.3, 1, 0.8, 0.4]
    },
    {
      id: 'fagina',
      title: 'Fagina',
      period: 'tarde',
      time: 'Final de la tarde',
      place: 'Plaza de San Juan → Barrios',
      performers: 'Banda de Música y Tamborrada',
      description: 'El cierre más emotivo del 30 de junio. Tras la devolución de la Bandera al Ayuntamiento, suena la Fagina mientras cada compañía rompe filas y regresa a casa de su cantinera.',
      bpm: 116,
      notes: [1046.5, 987.77, 880, 783.99, 659.25, 783.99, 523.25, 523.25],
      drums: [1, 0.5, 0.8, 0.5, 1, 0.6, 1, 0]
    }
  ],

  /**
   * Itinerarios del 30 de junio (Mañana, Monte San Marcial y Tarde)
   */
  ROUTES: {
    manana: {
      title: 'Alarde de la Mañana',
      badge: '06:50 h — 11:00 h',
      streets: 'Plaza Urdanibia → Cuesta de San Marcial → Plaza San Juan Harria → Calle Iglesia → Escuelas → Plazoleta del Juncal → Fermín Calbetón → Plaza Jenaro Etxeandia → Fueros → Calle Mayor → Plaza San Juan → San Marcial → Sargía → Larretxipi → Plaza Urdanibia → Calle Santa Elena.',
      pathD: 'M 120 320 L 245 235 L 365 135 L 485 160 L 445 250 L 295 255 L 180 315 L 85 350',
      stops: [
        {
          id: 'urdanibia',
          time: '06:50 h',
          name: 'Plaza Urdanibia',
          music: 'Concentración',
          desc: 'Las compañías van llegando con el Himno de San Marcial para formar bajo las órdenes del Comandante de Infantería.',
          x: 120,
          y: 320
        },
        {
          id: 'arrancada-m',
          time: '07:40 h',
          name: 'Cuesta de San Marcial (Arrancada)',
          music: 'Arrancada',
          desc: 'A la señal del Cornetín y tras el redoble inicial, las tropas ascienden la empinada cuesta en uno de los momentos más emocionantes del día.',
          x: 195,
          y: 268
        },
        {
          id: 'sanjuan-m',
          time: '08:15 h',
          name: 'Plaza San Juan Harria',
          music: 'Tteiro · Himno · Joló',
          desc: 'El General toma el mando, pasa revista, la Compañía Bidasoa incorpora la Bandera de la Ciudad y retumban las tres descargas de ordenanza.',
          x: 245,
          y: 235
        },
        {
          id: 'juncal-m',
          time: '09:00 h',
          name: 'Iglesia de Santa María del Juncal',
          music: 'Subida a la Iglesia',
          desc: 'Nuevas descargas de infantería y salvas de artillería en la histórica plazoleta antes de emprender la Subida de la Iglesia.',
          x: 365,
          y: 135
        },
        {
          id: 'mayor-m',
          time: '09:45 h',
          name: 'Fermín Calbetón, Fueros y Calle Mayor',
          music: 'Joló · Himno',
          desc: 'El desfile serpentea por el corazón histórico de Irun abarrotado de público que vitorea sin cesar a las 19 cantineras.',
          x: 465,
          y: 205
        },
        {
          id: 'santaelena',
          time: '10:30 h',
          name: 'Calle Santa Elena',
          music: 'Rompan Filas',
          desc: 'Tras pasar de nuevo por San Juan, Sargía, Larretxipi y Urdanibia, las tropas rompen filas para ascender al monte San Marcial.',
          x: 85,
          y: 350
        }
      ]
    },
    monte: {
      title: 'Monte San Marcial y Cumplimiento del Voto',
      badge: '11:35 h — 17:00 h',
      streets: 'Ascenso al Monte Aldabe (San Marcial) → Formación en la campa → Ermita de San Marcial → Renovación del Voto de 1522 → Misa de campaña → Tradicional Romería.',
      pathD: 'M 95 330 Q 220 265 320 200 T 485 105',
      stops: [
        {
          id: 'subida-monte',
          time: '11:00 h',
          name: 'Ascenso a la Peña de Aldabe',
          music: 'Camino al Monte',
          desc: 'Cantineras, mandos, compañías y miles de iruneses suben al escenario histórico de la batalla del 30 de junio de 1522.',
          x: 135,
          y: 305
        },
        {
          id: 'campa',
          time: '11:35 h',
          name: 'Formación en la Campa',
          music: 'Himno de San Marcial',
          desc: 'Las fuerzas vuelven a formar en lo alto del monte junto a la representación de Hacheros, mandos, cantineras y la Compañía Bidasoa con la Bandera.',
          x: 320,
          y: 200
        },
        {
          id: 'ermita',
          time: '12:00 h',
          name: 'Ermita de San Marcial (Renovación del Voto)',
          music: 'Salvas de Honor',
          desc: 'Se cumple el Voto secular de 1522 en acción de gracias por la victoria. El eco de las descargas domina todo el valle del Bidasoa.',
          x: 485,
          y: 105
        },
        {
          id: 'romeria',
          time: '13:00 h — 17:00 h',
          name: 'Romería y Descenso',
          music: 'Trikitixas y Panderos',
          desc: 'Comida popular en las campas del monte con familias y cuadrillas hasta que, una hora antes de la tarde, suena la llamada para descender a la ciudad.',
          x: 390,
          y: 155
        }
      ]
    },
    tarde: {
      title: 'Alarde de la Tarde',
      badge: '18:30 h — 21:30 h',
      streets: 'Calle Santa Elena → Plaza Urdanibia → Larretxipi → Sargía → San Marcial → Plaza San Juan → Iglesia del Juncal → Paseo de Colón → Avenida de Gipuzkoa → Artaleku → Calle Mayor → Plaza San Juan Harria.',
      pathD: 'M 90 345 L 145 310 L 235 245 L 350 135 L 495 190 L 520 305 L 380 315 L 255 240',
      stops: [
        {
          id: 'santaelena-t',
          time: '18:30 h',
          name: 'Arrancada de la Tarde (Santa Elena)',
          music: 'Arrancada',
          desc: 'Con el pañuelo rojo anudado al cuello —seña inconfundible de la tarde—, se reanuda el Alarde desde Santa Elena hacia Urdanibia y Larretxipi.',
          x: 90,
          y: 345
        },
        {
          id: 'juncal-t',
          time: '19:15 h',
          name: 'Iglesia del Juncal',
          music: 'Rataplán · Descarga',
          desc: 'Al son del Rataplán llegan las compañías al Juncal, donde se repiten las tres descargas acompañadas por los cañones de la Batería de Artillería.',
          x: 350,
          y: 135
        },
        {
          id: 'colon',
          time: '19:50 h',
          name: 'Paseo de Colón y Avda. Gipuzkoa',
          music: 'Rataplán · Himno',
          desc: 'La arteria principal de Irun se convierte en un pasillo infinito de blanco, rojo y negro repleto de aplausos y confeti.',
          x: 505,
          y: 250
        },
        {
          id: 'artaleku',
          time: '20:30 h',
          name: 'Artaleku y Calle Mayor',
          music: 'Rataplán',
          desc: 'El Alarde regresa al casco histórico en los compases finales del recorrido, arropado por la emoción del atardecer sanmarcialero.',
          x: 380,
          y: 315
        },
        {
          id: 'sanjuan-fin',
          time: '21:00 h',
          name: 'Plaza San Juan (Entrega de Bandera y Fagina)',
          music: 'Tteiro · Fagina',
          desc: 'Últimas descargas, devolución de la Bandera de la Ciudad por la Compañía Bidasoa, orden de «Rompan Filas» y emotiva despedida al son de Fagina.',
          x: 255,
          y: 240
        }
      ]
    }
  },

  /**
   * Años históricos sin Alarde (para mostrar contexto fiel si alguien los busca)
   */
  SUSPENDED_YEARS: {
    2021: {
      title: 'Año 2021 — Alarde suspendido por la pandemia de COVID-19',
      text: 'Por segundo año consecutivo no se celebró el desfile tradicional debido a las restricciones sanitarias, manteniéndose los actos simbólicos y la renovación del Voto en San Marcial.'
    },
    2020: {
      title: 'Año 2020 — Alarde suspendido por la pandemia de COVID-19',
      text: 'La emergencia sanitaria obligó a suspender el Alarde del 30 de junio por primera vez desde 1938. Irun engalanó sus balcones de blanco, rojo y negro.'
    },
    1938: {
      title: 'Año 1938 — Guerra Civil Española',
      text: 'No se celebró el desfile de armas, pero el pueblo de Irun mantuvo el cumplimiento del Voto subiendo en procesión a la Ermita de San Marcial.'
    },
    1937: {
      title: 'Año 1937 — Guerra Civil Española',
      text: 'Al igual que en 1938, se suspendió el desfile armado pero se celebró la misa y procesión al monte el 30 de junio.'
    },
    1918: {
      title: 'Años 1915–1918 — Primera Guerra Mundial',
      text: 'Por respeto al país vecino durante la Gran Guerra y prudencia económica municipal, no hubo desfile de armas aunque sí Diana, procesión al monte y romería.'
    },
    1917: {
      title: 'Años 1915–1918 — Primera Guerra Mundial',
      text: 'No se celebró el desfile de armas durante la Primera Guerra Mundial; la fiesta se recuperaría con enorme impulso popular en 1919.'
    },
    1916: {
      title: 'Años 1915–1918 — Primera Guerra Mundial',
      text: 'No se celebró el desfile de armas durante la Primera Guerra Mundial; la tradición volvió en 1919 invitando a representantes de Hendaya.'
    },
    1915: {
      title: 'Años 1915–1918 — Primera Guerra Mundial',
      text: 'Primer año del paréntesis de la Gran Guerra. Se mantuvo viva la esencia del Voto en la ermita.'
    },
    1898: {
      title: 'Año 1898 — Guerra de Cuba',
      text: 'El Ayuntamiento acordó suspender el Alarde «en atención a las tristes circunstancias» derivadas de la crisis de 1898.'
    }
  },

  /**
   * ARCHIVO HISTÓRICO Y CONTEMPORÁNEO DE CANTINERAS (Datos reales verificados)
   * Estructura preparada para ampliarse indefinidamente año a año.
   */
  CANTINERAS: [
    // ==================== 2026 ====================
    { year: 2026, company: 'Tamborrada', name: 'Regina Fernández Manterola' },
    { year: 2026, company: 'Banda de Música', name: 'Irati Blanco Lizeaga' },
    { year: 2026, company: 'Escolta de Caballería', name: 'Elena Herrera Pastrana' },
    { year: 2026, company: 'Behobia', name: 'Naia Fraile Álvarez' },
    { year: 2026, company: 'Ventas', name: 'Sara Martínez Sánchez' },
    { year: 2026, company: 'Meaka', name: 'Maialen Legorburu Etxebeste' },
    { year: 2026, company: 'Bidasoa', name: 'Eider Encabo Santo' },
    { year: 2026, company: 'San Miguel', name: 'María Lanchas Armán' },
    { year: 2026, company: 'Olaberria', name: 'Iratxe Bollain Urkia' },
    { year: 2026, company: 'Ama Shantalen', name: 'Nerea Páez Morondo' },
    { year: 2026, company: 'Anaka', name: 'Ainara Villimar San Martin' },
    { year: 2026, company: 'Buenos Amigos', name: 'Juncal Carredano Solanilla' },
    { year: 2026, company: 'Uranzu', name: 'Gorane Sansiñena Emazabel' },
    { year: 2026, company: 'Santiago', name: 'Elene Gajate Diaz' },
    { year: 2026, company: 'Lapice', name: 'Claudia Garcia Beledo' },
    { year: 2026, company: 'Real Unión', name: 'Ane Eguiazabal Samora' },
    { year: 2026, company: 'Azken Portu', name: 'Zaira Mindeguia Álvarez' },
    { year: 2026, company: 'Belaskoenea', name: 'Ana Baro Arroyo' },
    { year: 2026, company: 'Batería de Artillería', name: 'Elur Grijalba Santos' },

    // ==================== 2025 ====================
    { year: 2025, company: 'Tamborrada', name: 'Elena Etxepare Buissan' },
    { year: 2025, company: 'Banda de Música', name: 'Marina Etxepare Ramírez' },
    { year: 2025, company: 'Escolta de Caballería', name: 'Junkal Thalamas Echeveste' },
    { year: 2025, company: 'Behobia', name: 'Irati Otamendi Maiz' },
    { year: 2025, company: 'Ventas', name: 'Miren González Cipitria' },
    { year: 2025, company: 'Meaka', name: 'María Orozco Urtizberea' },
    { year: 2025, company: 'Bidasoa', name: 'Eider Sánchez Ugartemendia' },
    { year: 2025, company: 'San Miguel', name: 'Maider Sánchez Díaz' },
    { year: 2025, company: 'Olaberria', name: 'Eider Zuzaya Pagola' },
    { year: 2025, company: 'Ama Shantalen', name: 'María Munduate Coello' },
    { year: 2025, company: 'Anaka', name: 'Ainara Oyarzabal Dip' },
    { year: 2025, company: 'Buenos Amigos', name: 'Olatz Bergés Chaves' },
    { year: 2025, company: 'Uranzu', name: 'Maite Bordonaba Olaizola' },
    { year: 2025, company: 'Santiago', name: 'Marina Zubieta Prieto' },
    { year: 2025, company: 'Lapice', name: 'Eider Torrano Cores' },
    { year: 2025, company: 'Real Unión', name: 'Aitana López García' },
    { year: 2025, company: 'Azken Portu', name: 'Iria Bernal Saiz' },
    { year: 2025, company: 'Belaskoenea', name: 'Paula Pérez Merino' },
    { year: 2025, company: 'Batería de Artillería', name: 'Ana Retuerto Diego' },

    // ==================== 2024 ====================
    { year: 2024, company: 'Tamborrada', name: 'Itziar Campo Juarros' },
    { year: 2024, company: 'Banda de Música', name: 'Maite Sagastizabal Silvo' },
    { year: 2024, company: 'Escolta de Caballería', name: 'Paula Martiarena Calvete' },
    { year: 2024, company: 'Behobia', name: 'Anne Mariño Galán' },
    { year: 2024, company: 'Ventas', name: 'Jone Madejon Cambra' },
    { year: 2024, company: 'Meaka', name: 'Eider Domínguez Leiva' },
    { year: 2024, company: 'Bidasoa', name: 'Olatz Aizpiolea Lekuona' },
    { year: 2024, company: 'San Miguel', name: 'Iciar Larruscain Azurza' },
    { year: 2024, company: 'Olaberria', name: 'Eneritz Martiarena Arocena' },
    { year: 2024, company: 'Ama Shantalen', name: 'Iraia González Urbistondo' },
    { year: 2024, company: 'Anaka', name: 'Onintza Olaizola Goicoechea' },
    { year: 2024, company: 'Buenos Amigos', name: 'Elvira Sanz González' },
    { year: 2024, company: 'Uranzu', name: 'Naiara Díaz Oliveri' },
    { year: 2024, company: 'Santiago', name: 'Ane Belzunce Martín' },
    { year: 2024, company: 'Lapice', name: 'Ane Valiente Fernández' },
    { year: 2024, company: 'Real Unión', name: 'Andrea Merino Muñoz' },
    { year: 2024, company: 'Azken Portu', name: 'María Rivas Etulain' },
    { year: 2024, company: 'Belaskoenea', name: 'Eva Graciarena Arias' },
    { year: 2024, company: 'Batería de Artillería', name: 'Alba Iglesias García' },

    // ==================== 2023 ====================
    { year: 2023, company: 'Tamborrada', name: 'Nahia Arana Bereciartua' },
    { year: 2023, company: 'Banda de Música', name: 'Uxue Frutos Arakistain' },
    { year: 2023, company: 'Escolta de Caballería', name: 'María Díez Jiménez' },
    { year: 2023, company: 'Behobia', name: 'Itziar Pombar Olmos' },
    { year: 2023, company: 'Ventas', name: 'Ainhoa Susperregui Eceiza' },
    { year: 2023, company: 'Meaka', name: 'Paula González Duarte' },
    { year: 2023, company: 'Bidasoa', name: 'Marta Oronoz Biurrarena' },
    { year: 2023, company: 'San Miguel', name: 'Irati Arana Garrido' },
    { year: 2023, company: 'Olaberria', name: 'Patricia López Alfonso' },
    { year: 2023, company: 'Ama Shantalen', name: 'Anne Rocha Urtizberea' },
    { year: 2023, company: 'Anaka', name: 'Uxue Lucas Alberdi' },
    { year: 2023, company: 'Buenos Amigos', name: 'Juncal Pombar Casado' },
    { year: 2023, company: 'Uranzu', name: 'Marta Chacón Semper' },
    { year: 2023, company: 'Santiago', name: 'Maia Darrieussecq Aranzabal' },
    { year: 2023, company: 'Lapice', name: 'Maite Cañas Gutiérrez' },
    { year: 2023, company: 'Real Unión', name: 'Ainhoa Mediavilla Iglesias' },
    { year: 2023, company: 'Azken Portu', name: 'Ainhitze Villafranca Mauriz' },
    { year: 2023, company: 'Belaskoenea', name: 'Laura Baro Arroyo' },
    { year: 2023, company: 'Batería de Artillería', name: 'Aintzane Galarza Albistur' },

    // ==================== 2022 (500.º Aniversario 1522–2022) ====================
    { year: 2022, company: 'Tamborrada', name: 'Ane Igiñiz Zubia', note: 'Edición del 500.º Aniversario de la Batalla de San Marcial (1522–2022).' },
    { year: 2022, company: 'Banda de Música', name: 'Marina Monserrat Sorondo', note: 'Edición del 500.º Aniversario (1522–2022).' },
    { year: 2022, company: 'Escolta de Caballería', name: 'Aia García Pascual', note: 'Edición del 500.º Aniversario (1522–2022).' },
    { year: 2022, company: 'Behobia', name: 'Leire Aguirrezabala Saiz', note: 'Edición del 500.º Aniversario (1522–2022).' },
    { year: 2022, company: 'Ventas', name: 'Alba Pérez Parra', note: 'Edición del 500.º Aniversario (1522–2022).' },
    { year: 2022, company: 'Meaka', name: 'Ane Encabo Aguirre', note: 'Edición del 500.º Aniversario (1522–2022).' },
    { year: 2022, company: 'Bidasoa', name: 'Nekane Galarza Mugika', note: 'Edición del 500.º Aniversario (1522–2022).' },
    { year: 2022, company: 'San Miguel', name: 'Marina Rodríguez Rodríguez', note: 'Edición del 500.º Aniversario (1522–2022).' },
    { year: 2022, company: 'Olaberria', name: 'Ixaro Ugarte Jáuregui', note: 'Edición del 500.º Aniversario (1522–2022).' },
    { year: 2022, company: 'Ama Shantalen', name: 'Nerea Merino Gaztelumendi', note: 'Edición del 500.º Aniversario (1522–2022).' },
    { year: 2022, company: 'Anaka', name: 'Aitana Llorente Pérez', note: 'Edición del 500.º Aniversario (1522–2022).' },
    { year: 2022, company: 'Buenos Amigos', name: 'Elena Narbarte Hernández', note: 'Edición del 500.º Aniversario (1522–2022).' },
    { year: 2022, company: 'Uranzu', name: 'Ane Alonso Eguiazabal', note: 'Edición del 500.º Aniversario (1522–2022).' },
    { year: 2022, company: 'Santiago', name: 'Nerea Paternain Navarro', note: 'Edición del 500.º Aniversario (1522–2022).' },
    { year: 2022, company: 'Lapice', name: 'Naiara Hermoso Hernández', note: 'Edición del 500.º Aniversario (1522–2022).' },
    { year: 2022, company: 'Real Unión', name: 'Marta Sagüés Olasagasti', note: 'Edición del 500.º Aniversario (1522–2022).' },
    { year: 2022, company: 'Azken Portu', name: 'Sandra Arocena Lopesino', note: 'Edición del 500.º Aniversario (1522–2022).' },
    { year: 2022, company: 'Belaskoenea', name: 'Celia Gravina Cortijo', note: 'Edición del 500.º Aniversario (1522–2022).' },

    // ==================== 2019 (Registros destacados) ====================
    { year: 2019, company: 'Tamborrada', name: 'Zoila Zaragüeta Aramburu', note: 'Último Alarde previo al paréntesis de 2020–2021.' },
    { year: 2019, company: 'Batería de Artillería', name: 'Míriam Amunarriz Larrañaga', note: 'Último Alarde previo al paréntesis de 2020–2021.' },

    // ==================== 2003 ====================
    { year: 2003, company: 'Tamborrada', name: 'Ana Fernández Fernández' },
    { year: 2003, company: 'Banda de Música', name: 'Leticia Vergara Pérez' },
    { year: 2003, company: 'Escolta de Caballería', name: 'Berta Miranda Salaverría' },
    { year: 2003, company: 'Behobia', name: 'Patricia Sánchez Larraza' },
    { year: 2003, company: 'Ventas', name: 'Larraitz Antzizar Lasa' },
    { year: 2003, company: 'Meaka', name: 'Leyre Aristizabal Jaunarena' },
    { year: 2003, company: 'Bidasoa', name: 'Nerea Campón Aguirre' },
    { year: 2003, company: 'San Miguel', name: 'Beatriz Sánchez Rodríguez' },
    { year: 2003, company: 'Olaberria', name: 'Mertxe Elizalde Carmona' },
    { year: 2003, company: 'Ama Shantalen', name: 'Jaione Albisu Arzak' },
    { year: 2003, company: 'Anaka', name: 'Raquel Morate Vergara' },
    { year: 2003, company: 'Buenos Amigos', name: 'Cristina Domínguez Aguirre' },
    { year: 2003, company: 'Uranzu', name: 'Naiara Larzabal Moreno' },
    { year: 2003, company: 'Santiago', name: 'Nagore Pikabea Gravina' },
    { year: 2003, company: 'Lapice', name: 'Marta Escudero San Martín' },
    { year: 2003, company: 'Real Unión', name: 'Amaia Cuende Isuskiza' },
    { year: 2003, company: 'Azken Portu', name: 'Gorane Ortega Sistiaga' },
    { year: 2003, company: 'Belaskoenea', name: 'Caterina Santamaria Usabarrena' },
    { year: 2003, company: 'Batería de Artillería', name: 'Anaia Zubialde Hernández' },

    // ==================== 2001 ====================
    { year: 2001, company: 'Tamborrada', name: 'Naroa Marcos Larrinaga' },
    { year: 2001, company: 'Banda de Música', name: 'Arantza Zunzundegui Narvarte' },
    { year: 2001, company: 'Escolta de Caballería', name: 'Jone Jurado Noriega' },
    { year: 2001, company: 'Behobia', name: 'Maite Tejedor Hernández' },
    { year: 2001, company: 'Ventas', name: 'Maider Martiarena Anastua' },
    { year: 2001, company: 'Meaka', name: 'Maribel Tapia Yenes' },
    { year: 2001, company: 'Bidasoa', name: 'Edurne Arruabarrena Zugasti' },
    { year: 2001, company: 'San Miguel', name: 'Gema García César' },
    { year: 2001, company: 'Olaberria', name: 'Edurne Liceaga Susperregui' },
    { year: 2001, company: 'Ama Shantalen', name: 'Beatriz Oiarzabal Larrarte' },
    { year: 2001, company: 'Anaka', name: 'Estíbaliz Santesteban Etxeberria' },
    { year: 2001, company: 'Buenos Amigos', name: 'Laura Barandiaran Díez' },
    { year: 2001, company: 'Uranzu', name: 'Maider Etxeberria Iturralde' },
    { year: 2001, company: 'Santiago', name: 'Maite Paternain Górriz' },
    { year: 2001, company: 'Lapice', name: 'Idoia Lorente Álvarez' },
    { year: 2001, company: 'Real Unión', name: 'Paula Apecechea Celaya' },
    { year: 2001, company: 'Azken Portu', name: 'Idoia Delgado Malpica' },
    { year: 2001, company: 'Belaskoenea', name: 'Iosune Oiartzabal Baraibar' },
    { year: 2001, company: 'Batería de Artillería', name: 'Blanca Salgado González' },

    // ==================== MEMORIA HISTÓRICA DEL SIGLO XX ====================
    { year: 1954, company: 'Tamborrada', name: 'Mª Juncal Rodríguez Artia', note: 'Año histórico en que la Batería de Artillería estrenó los dos cañones traídos de Lesaka.' },
    { year: 1932, company: 'Tamborrada', name: 'Ignacia Urtizberea', note: 'Desfiló como cantinera de la Tamborrada en 1931 y 1932.' },
    { year: 1931, company: 'Tamborrada', name: 'Ignacia Urtizberea', note: 'Desfiló dos años consecutivos al frente de la Tamborrada.' },
    { year: 1930, company: 'Tamborrada', name: 'Victoriana Acero Querejeta', note: 'Cantinera histórica de la Tamborrada en 1927, 1928 y 1930.' },
    { year: 1928, company: 'Tamborrada', name: 'Victoriana Acero Querejeta', note: 'Cantinera de la Tamborrada en 1927, 1928 y 1930.' },
    { year: 1927, company: 'Tamborrada', name: 'Victoriana Acero Querejeta', note: 'Cantinera de la Tamborrada en 1927, 1928 y 1930.' },
    { year: 1923, company: 'Tamborrada', name: 'Josefa Cubero Linazasoro', note: 'Cantinera de la Tamborrada en 1922 y 1923.' },
    { year: 1922, company: 'Tamborrada', name: 'Josefa Cubero Linazasoro', note: 'Cantinera de la Tamborrada en 1922 y 1923.' },
    { year: 1921, company: 'Tamborrada', name: 'Mónica Artia Arocena', note: 'Cantinera de la Tamborrada en los primeros Alardes tras la recuperación de 1919.' },
    { year: 1920, company: 'Tamborrada', name: 'Mónica Artia Arocena', note: 'Desfiló como cantinera en 1920 y 1921, tras la unificación del vestuario de 1919.' },
    { year: 1901, company: 'Escolta de Caballería', name: 'Paulina Saura', note: 'Primera cantinera documentada de la Escolta de Caballería; madre del posterior General Patxo Rodríguez.' }
  ]
};

/* ==========================================================================
   EL ALARDE TRADICIONAL DE SAN MARCIAL DE IRUN — BASE DE DATOS EDITORIAL
   Datos verificados sobre el Alarde Tradicional de Irun (Junta de Mandos y
   Junta del Alarde de San Marcial) · 1522–2026
   ========================================================================== */

window.ALARDE_DATA = {
  /**
   * Configuración de envíos para revisión editorial (Fotografías y Cantineras).
   * Ninguna fotografía ni registro se publica automáticamente: todo llega a este
   * correo para tu revisión previa (vía FormSubmit, gratuito y con adjuntos).
   * La primera vez que alguien envíe una propuesta, FormSubmit te enviará un
   * correo de activación de un solo clic.
   */
  SUBMISSION_CONFIG: {
    recipientEmail: 'TU-CORREO@ejemplo.com',
    customEndpoint: '',
    // Opcional: si creas un buzón externo (Dropbox File Request / Google Form) para lotes grandes, pega aquí la URL
    bulkUploadUrl: '',
    maxFilesPerEmail: 5,
    maxTotalMB: 5
  },

  /**
   * Escenas interactivas de la portada: El 30 de junio, hora a hora
   */
  HOME_MOMENTS: [
    {
      id: 'alborada',
      time: '04:00 h',
      shortTime: '04:00',
      label: 'Alborada',
      title: 'La Alborada rompe el silencio',
      place: 'Barrios de Irun',
      music: 'La Alborada',
      audio: 'assets/audio/alborada.mp3',
      image: 'assets/images/musica-instrumentos.jpg',
      description: 'Cuando la ciudad todavía duerme, las trompetas y el tambor recorren los barrios desde 1942–1943 —cuando Julio Esteban Tife y Dionisio Zabala la improvisaron por primera vez— anunciando que ya es San Marcial.',
      link: 'musica.html',
      cta: 'Abrir Estudio Musical →'
    },
    {
      id: 'dianas',
      time: '06:00 h',
      shortTime: '06:00',
      label: 'Dianas',
      title: 'Las dos Dianas al alba',
      place: 'Plaza de San Juan Harria',
      music: 'Diana de Villarrobledo · Diana de la Tamborrada',
      audio: 'assets/audio/diana-villarrobledo.mp3',
      image: 'assets/images/hero-alarde.jpg',
      description: 'El despertar solemne y vibrante de Irun: primero la Banda de Música del Alarde interpreta la Diana de Villarrobledo y, acto seguido, responde la Tamborrada con su propia Diana.',
      link: 'musica.html',
      cta: 'Escuchar ambas Dianas →'
    },
    {
      id: 'arrancada',
      time: '07:40 h',
      shortTime: '07:40',
      label: 'Arrancada',
      title: 'La Arrancada en la Cuesta',
      place: 'Plaza Urdanibia → Cuesta de San Marcial',
      music: 'La Arrancada',
      audio: 'assets/audio/arrancada.mp3',
      image: 'assets/images/arrancada-irun.jpg',
      description: 'Tras la llamada del Cornetín de Órdenes del Comandante, las compañías del Alarde Tradicional ascienden a paso ligero la Cuesta de San Marcial entre redobles cerrados, txilibitos y balcones teñidos de blanco y rojo.',
      link: 'recorrido.html',
      cta: 'Seguir el recorrido animado →'
    },
    {
      id: 'descargas',
      time: '08:15 h',
      shortTime: '08:15',
      label: 'San Juan',
      title: 'Revista y Descargas en San Juan',
      place: 'Plaza de San Juan Harria',
      music: 'Tteiro · Himno de San Marcial · Joló',
      audio: 'assets/audio/himno-san-marcial.mp3',
      image: 'assets/images/plaza-sanjuan-descarga.jpg',
      description: 'El General asume el mando y pasa revista, el Abanderado de la Compañía Bidasoa incorpora la Bandera de la Ciudad con los honores del Tteiro y el cielo se cubre de humo blanco con las tres descargas y los cañones.',
      link: 'composicion.html',
      cta: 'Explorar las 22 unidades →'
    },
    {
      id: 'monte',
      time: '11:45 h',
      shortTime: '11:45',
      label: 'Monte',
      title: 'Renovación del Voto en el Monte',
      place: 'Ermita de San Marcial · Peña de Aldabe',
      music: 'Subida a la Iglesia · Salvas de honor',
      audio: 'assets/audio/subida-iglesia.mp3',
      image: 'assets/images/ermita-san-marcial.jpg',
      description: 'En la cima donde las milicias irunesas vencieron en 1522, se forma desde las campas hasta la ermita para la renovación del Voto, ofrenda floral, descargas de honor y la tradicional romería familiar.',
      link: 'historia.html',
      cta: 'Recorrer la historia desde 1522 →'
    },
    {
      id: 'fagina',
      time: '21:00 h',
      shortTime: '21:00',
      label: 'Fagina',
      title: 'Entrega de Bandera y Fagina',
      place: 'Plaza de San Juan · Casco Histórico',
      music: 'Rataplán · Descarga · Tteiro · Fagina',
      audio: 'assets/audio/fagina.mp3',
      image: 'assets/images/fagina-atardecer.jpg',
      description: 'Con el pañuelo rojo anudado al cuello y tras recorrer el Paseo de Colón y la Avenida de Gipuzkoa al son del Rataplán, Irun despide el 30 de junio devolviendo la Bandera y rompiendo filas con la emocionante Fagina.',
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
      caption: 'A las 07:40 h las tropas ascienden la Cuesta de San Marcial al paso de la Arrancada; incluso la Banda sube en silencio para dejar sonar solo a la Tamborrada.'
    },
    {
      id: 'ph-2',
      src: 'assets/images/cantinera-desfile.jpg',
      title: 'Saludo con abanico en la Calle Mayor',
      category: 'cantineras',
      categoryLabel: 'Cantineras',
      place: 'Calle Mayor · Casco Histórico',
      time: '09:45 h',
      span: 'tall',
      caption: 'Boina roja, terciopelo negro con galones dorados, falda blanca plisada, banda bordada con barrilito y el saludo inconfundible con el abanico semiabierto.'
    },
    {
      id: 'ph-3',
      src: 'assets/images/plaza-sanjuan-descarga.jpg',
      title: 'Tres descargas sobre San Juan Harria',
      category: 'desfile',
      categoryLabel: 'Desfile y Calles',
      place: 'Plaza de San Juan Harria',
      time: '08:25 h',
      span: 'wide',
      caption: 'Tras incorporar la Bandera de la Ciudad portada por la Compañía Bidasoa, retumban las tres descargas de fusilería Remington y las salvas de la Batería de Artillería.'
    },
    {
      id: 'ph-4',
      src: 'assets/images/cantinera-caballo.jpg',
      title: 'Cantinera a la amazona saludando con fusta',
      category: 'cantineras',
      categoryLabel: 'Cantineras',
      place: 'Casco Histórico de Irun',
      time: '08:50 h',
      span: 'tall',
      caption: 'La Escolta de Caballería (con corpiño azul pastel y banda roja desde 1901) y la Batería de Artillería (azul marino a caballo desde 1959) saludan con fusta.'
    },
    {
      id: 'ph-5',
      src: 'assets/images/ermita-san-marcial.jpg',
      title: 'La Ermita sobre la Peña de Aldabe',
      category: 'monte',
      categoryLabel: 'Monte San Marcial',
      place: 'Monte San Marcial (Aldabe)',
      time: '11:45 h',
      span: 'standard',
      caption: 'Escenario de la victoria del 30 de junio de 1522 donde cada año Irun sube a renovar el Voto y realizar la ofrenda floral mirando sobre el valle del Bidasoa.'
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
      caption: 'Los instrumentos esenciales de las quince compañías de infantería —txilibitos, redobles y parches— que hacen vibrar la Marcha de San Marcial todo el día.'
    },
    {
      id: 'ph-7',
      src: 'assets/images/fagina-atardecer.jpg',
      title: 'El abrazo final de la Fagina',
      category: 'desfile',
      categoryLabel: 'Desfile y Calles',
      place: 'Plaza de San Juan Harria',
      time: '21:00 h',
      span: 'wide',
      caption: 'Con el pañuelo rojo anudado al cuello y tras la devolución de la Bandera, las compañías desfilan ante el General escuchando la Fagina antes de volver a sus barrios.'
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
      caption: 'Cada detalle del traje fijado desde 1919: corpiño de terciopelo negro, festones dorados, delantal bordado, botas altas de lona blanca y guantes blancos.'
    },
    {
      id: 'ph-9',
      src: 'assets/images/hero-alarde.jpg',
      title: 'Formación de blanco, rojo y negro',
      category: 'desfile',
      categoryLabel: 'Desfile y Calles',
      place: 'Casco Histórico de Irun',
      time: '09:30 h',
      span: 'standard',
      caption: 'Cerca de 8.000 participantes agrupados en 22 unidades y 19 compañías con cantinera llenando las calles empedradas de Irun en orden de Ordenanza.'
    }
  ],

  /**
   * Capítulos interactivos de la Historia del Alarde Tradicional de Irun (1522–Hoy)
   */
  HISTORY_ERAS: [
    {
      id: '1522',
      year: '1522',
      span: '28 – 30 de junio de 1522',
      title: 'La Batalla de la Peña de Aldabe y las Antorcheras',
      location: 'Peña de Aldabe (San Marcial), Gazteluzar y Camino Real',
      summary: 'En la madrugada del 30 de junio de 1522, las milicias irunesas al mando de Juan Pérez de Azcue y Miguel de Ambulodi —apoyadas por Beltrán de la Cueva— derrotan a 4.500 mercenarios franco-alemanes y formulan el Voto perpetuo a San Marcial.',
      detail: 'El 28 de junio de 1522 un ejército de 4.500 mercenarios (labortanos y alemanes) cruzó el Bidasoa tomando la Peña de Aldabe y, el 29, el castillo de Gazteluzar. Los capitanes Juan Pérez de Azcue y Miguel de Ambulodi reunieron a 400 vecinos y acudieron a Donostia en busca del Capitán General Beltrán de la Cueva, quien aportó 1.500 infantes y 150 caballos. En el valle de Saroya de Aguinaga, el señor del caserío Burutaran aconsejó silenciar los cascos y atar las lenguas de los caballos. Mientras tanto, el clérigo Mosén Pedro de Hirizar distribuyó más de 400 «hachas de palo» encendidas entre las mujeres y niños de Irun —las Antorcheras— para que marcharan en silencio por el Camino Real engañando al enemigo mientras las tropas atacaban por sorpresa la Peña de Aldabe. En 1523 el alcalde Lope de Irigoyen encabezó la primera conmemoración y se erigió la ermita del Voto.',
      facts: [
        { label: 'Capitanes locales', value: 'Juan Pérez de Azcue y Miguel de Ambulodi' },
        { label: 'Estratagema', value: '+400 antorchas en silencio por el Camino Real' },
        { label: 'Primer Voto', value: '30 de junio de 1523 (alcalde Lope de Irigoyen)' }
      ]
    },
    {
      id: '1804',
      year: '1804',
      span: 'Siglos XVI – XIX',
      title: 'De los alardes forales a la unificación de 1804',
      location: 'Irun-Uranzu y Ermita de San Marcial',
      summary: 'Durante siglos se celebraron dos actos distintos: el alarde foral obligatorio el día de San Pedro (29 de junio) y la procesión armada del Voto el día de San Marcial (30 de junio).',
      detail: 'La palabra «alarde» deriva de la raíz «ard-» (revista de tropas). Bajo los fueros de Gipuzkoa, todos los varones de entre 18 y 60 años debían acudir periódicamente con sus armas a las muestras forales, enviándose certificación a la Diputación. Por privilegio tras la victoria de 1522, Irun trasladó su alarde del 24 de junio (San Juan) al 29 de junio (San Pedro), origen directo de la actual Revista de Armas. En 1804, los cabildos eclesiástico y secular unificaron la procesión y el alarde de armas en el 30 de junio; ese mismo año aparecen las primeras referencias a la Escuadra de Hacheros, la banda civil irunesa consta ya desde 1708 (integrada en el Alarde en 1844) y en 1849 El Clamor Público (10 jul. 1849) documenta las dos primeras cantineras y el cañón de madera.',
      facts: [
        { label: 'Milicias forales', value: 'Varones de 18 a 60 años bajo los fueros' },
        { label: 'Unificación', value: 'Año 1804 (Cabildos secular y eclesiástico)' },
        { label: 'Primeras referencias', value: 'Banda (1708) · Hacheros (1804) · Cantineras (1849)' }
      ]
    },
    {
      id: '1881',
      year: '1881',
      span: '1876 – 1909',
      title: 'Nacimiento del Alarde de San Marcial moderno',
      location: 'Plaza de San Juan Harria y Ayuntamiento',
      summary: 'Abolidas las obligaciones forales tras la Tercera Guerra Carlista (1872–1876), el Alarde renace como patrimonio popular y adopta su estructura contemporánea.',
      detail: 'En 1880 Irun restaura el desfile con gran boato —la prensa ya documenta la Diana de Villarrobledo, la escolta de la bandera por Bidasoa y cinco trajes de cantinera— y en 1881 el Gobierno Civil expide la autorización oficial bajo la denominación «Alarde de San Marcial». En 1887 queda recogida en acta la Revista de Armas del 29 de junio a las cinco de la tarde. En mayo de 1901 Serapio Múgica detalla en Euskal-Erria la peseta por soldado destinada a cada cantinera y las tres descargas ante su domicilio; ese 30 de junio desfilan 14 cantineras y Paulina Saura se convierte en la primera cantinera documentada a caballo de la Escolta de Caballería.',
      facts: [
        { label: 'Restauración y nombre', value: 'Regreso (1880) · «Alarde de San Marcial» (1881)' },
        { label: 'Revista de Armas', value: 'Documentada en acta desde 1887' },
        { label: 'Pionera', value: 'Paulina Saura · Caballería (1901)' }
      ]
    },
    {
      id: '1919',
      year: '1919',
      span: '1915 – 1939',
      title: 'Renacimiento de 1919, Tamborrada y Guerra Civil',
      location: 'Casco Histórico, Monte San Marcial y Hendaya',
      summary: 'Tras el paréntesis de la Primera Guerra Mundial (1915–1918), Irun rehabilita con fuerza su fiesta: nace la Tamborrada independiente, se fija el traje de Cantinera y el General se separa del cargo de Alcalde.',
      detail: 'De 1915 a 1918 no hubo desfile armado por respeto a Francia durante la Gran Guerra. Impulsada por la publicación quincenal «El Alarde» (con Francisco Garayalde entre sus promotores), la fiesta regresó en 1919 invitando al Ayuntamiento de Hendaya a la misa del monte. Ese 1919 desfiló por primera vez la Tamborrada separada de la Banda («la de la música») y el Ayuntamiento sufragó 17 trajes y botas de cantinera. En 1921 un incendio destruyó los uniformes de Caballería y Ayudantes, y desde 1924 el General dejó de coincidir con el Alcalde. En 1937 y 1938 no hubo desfile armado por la Guerra Civil, pero el pueblo subió en procesión a las 10:00 h al monte para no romper el Voto. En 1939 se celebró el «Alarde de la Paz» y en 1940 regresó al completo (Lapice perdió su puesto anterior al no poder reunir efectivos en 1939, reflejo del estricto respeto a las Ordenanzas).',
      facts: [
        { label: 'Hitos de 1919', value: 'Tamborrada propia · 17 trajes de cantinera · Hendaya' },
        { label: 'Cargo de General', value: 'Separado de la Alcaldía desde 1924' },
        { label: 'Voto inquebrantable', value: 'Mantenido en procesión en 1937 y 1938' }
      ]
    },
    {
      id: '1942',
      year: '1942–72',
      span: 'Mediados del siglo XX',
      title: 'La Alborada, Ordenanza de 1944 y Cañones de Lesaka',
      location: 'Barrios de Irun y Plaza San Juan',
      summary: 'Tres décadas decisivas que consolidan la música de madrugada, la estética histórica reconstruida y los símbolos más queridos de la Batería de Artillería.',
      detail: 'En la madrugada de 1942–1943 nació de manera espontánea la tradicional Alborada cuando los toques de trompeta de Julio Esteban Tife fueron acompañados por el redoble de Dionisio Zabala. En 1944 se redactó la primera Ordenanza formal y se reconstruyeron los uniformes históricos de los Ayudantes del General y la Escolta de Caballería perdidos en el incendio de 1921. En 1954 la Batería de Artillería estrenó los dos célebres cañones traídos de Lesaka y en 1959 su cantinera —que hasta 1958 desfilaba sentada en el armón— comenzó a recorrer el Alarde montada a caballo a la amazona. En 1972 Irun celebró el 450.º aniversario de la batalla con retransmisión de Televisión Española.',
      facts: [
        { label: 'La Alborada', value: 'Julio Esteban Tife y Dionisio Zabala (1942–43)' },
        { label: 'Estética y norma', value: 'Reconstrucción de uniformes y Ordenanza (1944)' },
        { label: 'Artillería', value: 'Cañones de Lesaka (1954) · Cantinera a caballo (1959)' }
      ]
    },
    {
      id: '1976',
      year: '1976',
      span: '30 de junio de 1976 · Transición',
      title: 'El Alarde de 1976: tensión, sentada y txapelas en la mano',
      location: 'Plaza de San Juan y Calle Santa Elena',
      summary: 'Uno de los 30 de junio más conflictivos y recordados del siglo XX: fuerte presencia policial, la «sentada» de San Juan, la detención de un soldado en Santa Elena y una marcha silenciosa con las txapelas en la mano.',
      detail: 'El primer Alarde tras la muerte de Franco, en plena Transición política, estuvo marcado por un despliegue constante de policía armada flanqueando todo el recorrido y por la célebre «sentada» en la Plaza de San Juan. Por la tarde, durante la concentración en la calle Santa Elena, un jeep de la Guardia Civil trató de abrirse paso entre los soldados formados y uno de ellos, al no percatarse, fue detenido acusado de obstruir el paso. La Batería de Artillería avisó al General, quien medió para lograr la libertad del soldado y el permiso para salir. A las 18:40 h —con cuarenta minutos de retraso— las compañías de infantería iniciaron el desfile en señal de protesta: desfilaron con las txapelas en la mano, en absoluto silencio (sin música) y con las armas bajadas, recibiendo el aplauso cerrado y el respaldo emocionado de todo el público de Irun.',
      facts: [
        { label: 'Incidente clave', value: '«Sentada» en San Juan y detención en Santa Elena' },
        { label: 'Salida de la tarde', value: '18:40 h (40 min de retraso tras mediar el General)' },
        { label: 'Gesto histórico', value: 'Txapelas en la mano, sin música y armas bajadas' }
      ]
    },
    {
      id: '1996-98',
      year: '1996–98',
      span: '1996 · 1997 · 1998',
      title: 'Conflicto de 1996, recorrido alternativo de 1997 y autoorganización',
      location: 'Dunboa · Irun · Junta de Mandos y Junta del Alarde',
      summary: 'En 1996 estalla el conflicto que dio lugar a dos desfiles en Irun; en 1997 el Alarde Tradicional desfiló por un recorrido alternativo desde Dunboa, y en 1998 nació su actual estructura autónoma.',
      detail: 'En junio de 1996 comenzó el conflicto en torno a la configuración del Alarde de Irun, abriendo un periodo de gran tensión social y judicial. El momento más insólito llegó el 30 de junio de 1997: tras el auto cautelar del TSJPV del 24 de junio y la dimisión de mandos y miembros de la Junta en la víspera de San Pedro, las compañías y unidades tradicionales decidieron no acudir a la concentración habitual de la Plaza Urdanibia y realizaron un multitudinario desfile por un recorrido alternativo que partió a las 08:15 h desde el barrio de Dunboa, encabezado por el General Javier Vergara y el Comandante Beñardo Urtizberea. A partir de 1998, el Alarde Tradicional se reorganizó de forma plenamente ciudadana y autónoma bajo la Junta de Mandos y la Junta del Alarde, se independizó la Banda de Música del Alarde, nació el Alardealdia para su autofinanciación y la asociación Pagoki recuperó la Rememoración de las Antorcheras cada 29 de junio.',
      facts: [
        { label: 'Inicio del conflicto', value: 'Junio de 1996 (origen de los dos desfiles en Irun)' },
        { label: '30 de junio de 1997', value: 'Recorrido alternativo multitudinario desde Dunboa (08:15 h)' },
        { label: 'Desde 1998', value: 'Junta de Mandos, Banda del Alarde, Alardealdia y Antorcheras' }
      ]
    },
    {
      id: '2022',
      year: '2022–Hoy',
      span: 'Siglo XXI · V Centenario',
      title: '500 años de tradición viva (1522–2026)',
      location: 'Toda la ciudad de Irun y Monte San Marcial',
      summary: 'Superada la pausa sanitaria de 2020 y 2021, el Alarde Tradicional conmemoró el V Centenario (1522–2022) y mantiene hoy más viva que nunca la promesa heredada de generación en generación.',
      detail: 'Tras dos años sin desfile armado por la pandemia de COVID-19 (2020 y 2021) en los que Irun siguió cumpliendo el Voto en el monte y engalanó sus balcones, el 500.º Aniversario de 2022 devolvió toda su fuerza a la ciudad. Hoy el Alarde Tradicional de San Marcial reúne cada 30 de junio a más de 7.000 participantes (6.825 soldados en el balance oficial de 2026) organizados en 22 unidades y 19 compañías con cantinera, regidos por la Ordenanza aprobada por la Junta de Mandos (revisión de noviembre de 2016) y equipados cada vez más con la escopeta histórica Remington homologada.',
      facts: [
        { label: 'V Centenario', value: '1522 – 2022 (500 años de Voto en Aldabe)' },
        { label: 'Participación actual', value: '6.825 soldados (2026) · 22 unidades · 19 cantineras' },
        { label: 'Marco vigente', value: 'Ordenanza de 2016 · Junta de Mandos y Junta del Alarde' }
      ]
    }
  ],

  /**
   * Generales del Alarde Tradicional de San Marcial de Irun (etapa contemporánea)
   */
  GENERALES_TRADICIONAL: [
    { period: '1982 – 1993', name: 'José Antonio Apalategui' },
    { period: '1994 – 1997', name: 'Javier Vergara' },
    { period: '1998 – 2001', name: 'Beñardo Urtizberea' },
    { period: '2002 – 2011', name: 'Satur Ibargoyen' },
    { period: '2012 – 2015', name: 'Iñaki Arruabarrena' },
    { period: '2016 – 2023', name: 'Paco Carrillo Etxeberria' },
    { period: '2024 – 2025', name: 'Asier Etxepare Iza' },
    { period: '2026 – Act.', name: 'Javier García Nieto' }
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
   * Composición completa del Alarde Tradicional de San Marcial en orden oficial de desfile
   */
  UNITS: [
    {
      order: '01',
      name: 'Escuadra de Hacheros',
      group: 'especial',
      groupLabel: 'Unidad de Participación Restringida',
      hasCantinera: false,
      strength: '1 Cabo + 55 hacheros (11 filas de 5) · Talla mín. 1,87 m · +21 años',
      revista: 'Unidad de cabecera · Sin revista de barrio',
      uniform: 'Mandil de cuero cortado simulando piel animal, polainas negras abotonadas sobre el pantalón blanco, gorro de piel, sin corbata y pañuelo blanco al cuello (encarnado en el Cabo). Portan hachas, picos o palas; el Cabo porta serrucho.',
      description: 'Zapadores que abren solemnemente el Alarde desde sus primeras menciones documentadas en 1804, evocando a quienes abrían paso y trincheras al ejército. Es la única compañía que desfila sin cantinera y escolta también la recogida de la Bandera junto a la Compañía Bidasoa.'
    },
    {
      order: '02',
      name: 'Tamborrada',
      group: 'especial',
      groupLabel: 'Unidad de Participación Restringida',
      hasCantinera: true,
      companyKey: 'Tamborrada',
      strength: '~115 integrantes · Tambor Mayor y 3 Ayudantes',
      revista: 'Ensayo oficial: 26 de junio · 22:00 h en Plaza Urdanibia',
      uniform: 'Boina roja, camisa blanca, chaqueta negra, pantalón blanco, faja y corbata rojas, pañuelo rojo (bolsillo por la mañana, cuello por la tarde) y alpargatas blancas con cintas negras. Portan txilibitos, redobles y parches.',
      description: 'Se independizó en 1919 al separarse de «la de la música» (cuando Banda y Tamborrada formaban una sola unidad). Interpreta la Diana de la Tamborrada, lidera en solitario la Arrancada y la Subida a la Iglesia, escolta el Tteiro y dialoga todo el día con la Banda.'
    },
    {
      order: '03',
      name: 'Banda de Música',
      group: 'especial',
      groupLabel: 'Unidad de Participación Restringida',
      hasCantinera: true,
      companyKey: 'Banda de Música',
      strength: '+180 músicos · Director, Subdirector y Cantinera',
      revista: 'Ensayo oficial: 26 de junio · 22:00 h en Plaza Urdanibia',
      uniform: 'Traje tradicional de infantería en blanco, rojo y negro con instrumentación completa de banda sinfónica de calle (flautas, oboes, clarinetes, saxos, trompas, trompetas, fliscornos, trombones, bombardinos, tubas y percusión).',
      description: 'Heredera de la banda civil irunesa documentada desde 1708 (la más antigua de España), integrada en el Alarde desde 1844/1849 y constituida en 1998 como Banda de Música del Alarde. Interpreta la Diana de Villarrobledo, el Himno de San Marcial, el Joló por la mañana, y el Rataplán, Descarga y Fagina por la tarde. Solo calla en la Arrancada y la Subida a la Iglesia.'
    },
    {
      order: '04',
      name: 'General y Estado Mayor',
      group: 'especial',
      groupLabel: 'Mando Supremo a Caballo',
      hasCantinera: false,
      strength: 'General + 4 Ayudantes + Cornetín de Órdenes',
      revista: 'Pasa revista a las 16 compañías/unidades el 29 de junio (16:00–20:45 h)',
      uniform: 'General: frac y pantalón negros, fajín encarnado con borlas doradas, bicornio negro, guantes blancos, botas de montar con espolines y bastón de mando. Los 4 Ayudantes visten trajes históricos propios (Estado Mayor azul/verde, Infantería rojo/amarillo, Caballería blanco/azul y Artillería azul/rojo); el Cornetín viste de infantería con escopeta al hombro.',
      description: 'Máxima autoridad del Alarde Tradicional. Hasta 1924 el cargo coincidía con el Alcalde de Irun; hoy es elegido por la Junta de Mandos para un mandato de 4 años. Asume el mando en la Plaza San Juan acompañado por los 4 Ayudantes de las cuatro armas y el Cornetín de Órdenes.'
    },
    {
      order: '05',
      name: 'Escolta de Caballería',
      group: 'especial',
      groupLabel: 'Unidad de Participación Restringida',
      hasCantinera: true,
      companyKey: 'Escolta de Caballería',
      strength: '21 jinetes (Capitán, Teniente, Sargento, 2 Alféreces, Cabo, Cantinera y 15 soldados)',
      revista: 'Acompaña al General y Estado Mayor',
      uniform: 'Guerrera blanca con bocamangas, cuello y cinco alamares y vivos azules, pantalón azul con doble franja blanca, guantes y cinturón blancos, boina roja, botas de montar negras y sable curvo. Su cantinera monta a la amazona con corpiño azul pastel, banda roja, botas negras y fusta.',
      description: 'Escolta montada que ocupa un lugar privilegiado inmediatamente detrás del General y sus cuatro Ayudantes. Sus uniformes originales ardieron en 1921 y se reconstruyeron en 1944. Paulina Saura fue su primera cantinera documentada en 1901.'
    },
    {
      order: '06',
      name: 'Comandante de Infantería',
      group: 'especial',
      groupLabel: 'Mando de Infantería a Caballo',
      hasCantinera: false,
      strength: 'Jefe directo de las 15 Compañías de Infantería',
      revista: 'Dirige la concentración matinal en Plaza Urdanibia (06:50 h)',
      uniform: 'Boina roja, chaqueta negra con dos galones de «panecillo» (uno de oro y otro de plata de 18 y 14 mm) en la bocamanga, camisa y guantes blancos, pantalón de montar blanco, botas negras con espuelas, faja y corbata rojas y sable recto de Infantería.',
      description: 'Nombrado por el General previa consulta a los Capitanes de Infantería (debiendo ser miembro activo de Infantería). Organiza la concentración en la Plaza Urdanibia, ordena la Arrancada hasta San Juan y sustituye al General en caso de ausencia.'
    },
    {
      order: '07',
      name: 'Compañía Behobia',
      group: 'infanteria',
      groupLabel: 'Infantería · 1.ª Compañía',
      hasCantinera: true,
      companyKey: 'Behobia',
      strength: 'Capitán, Teniente, Alférez, 2 Sargentos, 3 Cabos, Cantinera, Banda y Escopeteros',
      revista: '29 de junio · 16:25 h · C/ María Junkal Labandibar',
      uniform: 'Uniforme tradicional de infantería: txapela roja, camisa y pantalón blancos, chaqueta negra, corbata, faja y pañuelo rojos (bolsillo mañana / cuello tarde), alpargatas blancas con cintas negras y escopeta o fusil Remington.',
      description: 'Representa al histórico barrio fronterizo de Behobia, a orillas del río Bidasoa junto al puente internacional. Ostenta el honor de abrir la columna de las quince compañías de infantería tras el Comandante.'
    },
    {
      order: '08',
      name: 'Compañía Ventas',
      group: 'infanteria',
      groupLabel: 'Infantería · 2.ª Compañía',
      hasCantinera: true,
      companyKey: 'Ventas',
      strength: 'Capitán, Teniente, Alférez, 2 Sargentos, 3 Cabos, Cantinera, Banda y Escopeteros',
      revista: '29 de junio · 19:55 h · C/ Ezurriki (Landetxa)',
      uniform: 'Uniforme tradicional de infantería en blanco, rojo y negro con su banda de txilibitos, redobles y parches y banderín del barrio.',
      description: 'Compañía del barrio de Ventas de Irun (Landetxa), una de las formaciones de mayor solera y arraigo vecinal del municipio, segunda en el orden oficial de la Infantería.'
    },
    {
      order: '09',
      name: 'Compañía Meaka',
      group: 'infanteria',
      groupLabel: 'Infantería · 3.ª Compañía',
      hasCantinera: true,
      companyKey: 'Meaka',
      strength: 'Capitán, Teniente, Alférez, 2 Sargentos, 3 Cabos, Cantinera, Banda y Escopeteros',
      revista: '29 de junio · 17:45 h · Ibarrola (Meaka)',
      uniform: 'Uniforme tradicional de infantería en blanco, rojo y negro con banderín representativo del barrio rural de Meaka.',
      description: 'Lleva el nombre de uno de los barrios rurales más entrañables y antiguos de Irun, enclavado a las faldas de Peñas de Aya (Aiako Harria) y unido estrechamente al paso del Alardealdia.'
    },
    {
      order: '10',
      name: 'Compañía Bidasoa',
      group: 'infanteria',
      groupLabel: 'Infantería · 4.ª · Custodia de la Bandera',
      hasCantinera: true,
      companyKey: 'Bidasoa',
      strength: 'Incluye la figura única del Abanderado (grado de Teniente)',
      revista: '29 de junio · 16:50 h · Alunda',
      uniform: 'Uniforme tradicional de infantería; su Abanderado (con grado de Teniente) porta la Bandera de la Ciudad de Irun.',
      description: 'Ostenta por derecho histórico el privilegio de recoger y custodiar la Bandera de la Ciudad de Irun en el Ayuntamiento al son del Tteiro (escoltada por Tamborrada y Hacheros) y dirigir las descargas de honor en el acto del Voto del Monte San Marcial.'
    },
    {
      order: '11',
      name: 'Compañía San Miguel',
      group: 'infanteria',
      groupLabel: 'Infantería · 5.ª Compañía',
      hasCantinera: true,
      companyKey: 'San Miguel',
      strength: 'Una de las compañías más numerosas de la ciudad',
      revista: '29 de junio · 20:30 h · Plaza Alberto Anguera',
      uniform: 'Uniforme tradicional de infantería con numerosa banda propia de txilibitos, redobles y parches y filas de escopeteros.',
      description: 'Arraigada en el popular y populoso barrio irunés de San Miguel, es una de las compañías más numerosas y emblemáticas del Alarde Tradicional.'
    },
    {
      order: '12',
      name: 'Compañía Olaberria',
      group: 'infanteria',
      groupLabel: 'Infantería · 6.ª Compañía',
      hasCantinera: true,
      companyKey: 'Olaberria',
      strength: 'Capitán, Teniente, Alférez, 2 Sargentos, 3 Cabos, Cantinera, Banda y Escopeteros',
      revista: '29 de junio · 18:35 h · Estebenea (Olaberria)',
      uniform: 'Uniforme tradicional de infantería en blanco, rojo y negro con el banderín histórico del valle de Olaberria.',
      description: 'Representa al valle rural de Olaberria, tierra de caseríos y antiguas ferrerías que guarda un vínculo histórico y geográfico íntimo con las laderas del monte San Marcial.'
    },
    {
      order: '13',
      name: 'Compañía Ama Shantalen',
      group: 'infanteria',
      groupLabel: 'Infantería · 7.ª Compañía',
      hasCantinera: true,
      companyKey: 'Ama Shantalen',
      strength: 'Capitán, Teniente, Alférez, 2 Sargentos, 3 Cabos, Cantinera, Banda y Escopeteros',
      revista: '29 de junio · 16:05 h · Plaza Urdanibia',
      uniform: 'Uniforme tradicional de infantería y banderín vinculado a la ermita de Santa Elena.',
      description: 'Ligada a la histórica calle Santa Elena y a su ermita de raíces romanas, lugar exacto donde las fuerzas rompen filas al concluir el Alarde de la mañana y donde arranca el desfile de la tarde a las 18:30 h.'
    },
    {
      order: '14',
      name: 'Compañía Anaka',
      group: 'infanteria',
      groupLabel: 'Infantería · 8.ª Compañía',
      hasCantinera: true,
      companyKey: 'Anaka',
      strength: 'Capitán, Teniente, Alférez, 2 Sargentos, 3 Cabos, Cantinera, Banda y Escopeteros',
      revista: '29 de junio · 20:15 h · C/ Aiako Harriak',
      uniform: 'Uniforme tradicional de infantería en blanco, rojo y negro con su banda de txilibitos, redobles y parches.',
      description: 'Representa al barrio de Anaka, uno de los núcleos históricos tradicionales de Irun con intensa vida cultural y cofrade en torno al 30 de junio.'
    },
    {
      order: '15',
      name: 'Compañía Buenos Amigos',
      group: 'infanteria',
      groupLabel: 'Infantería · 9.ª Compañía',
      hasCantinera: true,
      companyKey: 'Buenos Amigos',
      strength: 'Capitán, Teniente, Alférez, 2 Sargentos, 3 Cabos, Cantinera, Banda y Escopeteros',
      revista: '29 de junio · 17:35 h · Puente de Artía',
      uniform: 'Uniforme tradicional de infantería en blanco, rojo y negro y banderín propio de la compañía.',
      description: 'Nacida del espíritu de cuadrilla y hermandad irundarra —sin circunscribirse únicamente a un barrio rural—, es una de las compañías con mayor carisma y compañerismo del desfile.'
    },
    {
      order: '16',
      name: 'Compañía Uranzu',
      group: 'infanteria',
      groupLabel: 'Infantería · 10.ª Compañía',
      hasCantinera: true,
      companyKey: 'Uranzu',
      strength: 'Capitán, Teniente, Alférez, 2 Sargentos, 3 Cabos, Cantinera, Banda y Escopeteros',
      revista: '29 de junio · 16:00 h · C/ Uranzu (abre la Revista de Armas)',
      uniform: 'Uniforme tradicional de infantería en blanco, rojo y negro con el emblema de Uranzu.',
      description: 'Toma el antiguo nombre histórico de la villa (Irun-Uranzu) y abre cada 29 de junio el recorrido de la Revista de Armas a las 16:00 h en la calle Uranzu.'
    },
    {
      order: '17',
      name: 'Compañía Santiago',
      group: 'infanteria',
      groupLabel: 'Infantería · 11.ª Compañía',
      hasCantinera: true,
      companyKey: 'Santiago',
      strength: 'Capitán, Teniente, Alférez, 2 Sargentos, 3 Cabos, Cantinera, Banda y Escopeteros',
      revista: '29 de junio · 18:50 h · C/ Prudencia Arbide',
      uniform: 'Uniforme tradicional de infantería en blanco, rojo y negro y banderín del barrio de Santiago.',
      description: 'Representa al popular barrio de Santiago, junto a la ribera del Bidasoa y el puente de Santiago, con un ambiente inconfundible en sus ensayos y despedidas.'
    },
    {
      order: '18',
      name: 'Compañía Lapice',
      group: 'infanteria',
      groupLabel: 'Infantería · 12.ª Compañía',
      hasCantinera: true,
      companyKey: 'Lapice',
      strength: 'Capitán, Teniente, Alférez, 2 Sargentos, 3 Cabos, Cantinera, Banda y Escopeteros',
      revista: '29 de junio · 19:25 h · Parque Alai Txoko',
      uniform: 'Uniforme tradicional de infantería en blanco, rojo y negro y banderín del barrio de Lapice.',
      description: 'Histórica compañía del barrio de Lapice. Su posición actual en la columna es testimonio del respeto estricto a las Ordenanzas: al no poder reunir efectivos en el «Alarde de la Paz» de 1939, perdió su puesto anterior y se reincorporó siguiendo el orden reglamentario.'
    },
    {
      order: '19',
      name: 'Compañía Real Unión',
      group: 'infanteria',
      groupLabel: 'Infantería · 13.ª Compañía',
      hasCantinera: true,
      companyKey: 'Real Unión',
      strength: 'Capitán, Teniente, Alférez, 2 Sargentos, 3 Cabos, Cantinera, Banda y Escopeteros',
      revista: '29 de junio · 20:45 h · Plaza del Ensanche (cierra la Revista de Armas)',
      uniform: 'Uniforme tradicional de infantería en blanco, rojo y negro con el banderín vinculado al histórico club irundarra.',
      description: 'Hija del centenario Real Unión Club de Irun y su afición txuribeltz. Cierra la tarde de la Revista de Armas del 29 de junio en la céntrica Plaza del Ensanche.'
    },
    {
      order: '20',
      name: 'Compañía Azken Portu',
      group: 'infanteria',
      groupLabel: 'Infantería · 14.ª Compañía',
      hasCantinera: true,
      companyKey: 'Azken Portu',
      strength: 'Capitán, Teniente, Alférez, 2 Sargentos, 3 Cabos, Cantinera, Banda y Escopeteros',
      revista: '29 de junio · 17:20 h · C/ Darío de Regoyos',
      uniform: 'Uniforme tradicional de infantería en blanco, rojo y negro y banderín del barrio de Azken Portu.',
      description: 'Compañía del barrio de Azken Portu (Artía), muy participativa y con gran cantera de músicos de txilibito y tambor.'
    },
    {
      order: '21',
      name: 'Compañía Belaskoenea',
      group: 'infanteria',
      groupLabel: 'Infantería · 15.ª Compañía',
      hasCantinera: true,
      companyKey: 'Belaskoenea',
      strength: 'Capitán, Teniente, Alférez, 2 Sargentos, 3 Cabos, Cantinera, Banda y Escopeteros',
      revista: '29 de junio · 19:40 h · Colegio Belaskoenea',
      uniform: 'Uniforme tradicional de infantería en blanco, rojo y negro con el emblema del barrio de Belaskoenea.',
      description: 'Cierra la formación de las quince compañías de infantería representando al populoso barrio de Belaskoenea, justo antes de la entrada de la Batería de Artillería.'
    },
    {
      order: '22',
      name: 'Batería de Artillería',
      group: 'especial',
      groupLabel: 'Unidad de Participación Restringida · Cierre',
      hasCantinera: true,
      companyKey: 'Batería de Artillería',
      strength: '28 – 31 artilleros y mandos · 2 obuses de 70 mm (Placencia de las Armas, 2001)',
      revista: '29 de junio · 19:00 h · Plaza de San Juan',
      uniform: 'Boina roja, guerrera de paño azul marino con botones dorados y dos bombitas en el cuello, pantalón blanco con franja azul, polaina negra, cinturón blanco y machete. Su cantinera monta a la amazona desde 1959 con corpiño azul marino, botas negras y fusta.',
      description: 'Cierra solemnemente el Alarde Tradicional disparando las salvas de cañón que acompañan las descargas en San Juan, en la trasera de la Iglesia del Juncal y en el Monte San Marcial. Su historia recorre cuatro juegos de piezas: el cañón de madera (1849–1958), los dos obuses de Lesaka (1954/59–1986), dos réplicas municipales (1987–1997) y los actuales dos obuses de 70 mm de la S. A. de Placencia de las Armas (desde 2001); hasta 1958 su cantinera desfilaba sentada en el armón.'
    }
  ],

  /**
   * Revista de Armas del 29 de junio (Día de San Pedro) — Horario oficial cronológico
   */
  REVISTA_DE_ARMAS: [
    { time: '16:00 h', company: 'Uranzu', place: 'C/ Uranzu' },
    { time: '16:05 h', company: 'Ama Shantalen', place: 'Plaza Urdanibia' },
    { time: '16:25 h', company: 'Behobia', place: 'C/ María Junkal Labandibar' },
    { time: '16:50 h', company: 'Bidasoa', place: 'Alunda' },
    { time: '17:20 h', company: 'Azken Portu', place: 'C/ Darío de Regoyos' },
    { time: '17:35 h', company: 'Buenos Amigos', place: 'Puente de Artía' },
    { time: '17:45 h', company: 'Meaka', place: 'Ibarrola' },
    { time: '18:35 h', company: 'Olaberria', place: 'Estebenea' },
    { time: '18:50 h', company: 'Santiago', place: 'C/ Prudencia Arbide' },
    { time: '19:00 h', company: 'Batería de Artillería', place: 'Plaza San Juan' },
    { time: '19:25 h', company: 'Lapice', place: 'Parque Alai Txoko' },
    { time: '19:40 h', company: 'Belaskoenea', place: 'Colegio Belaskoenea' },
    { time: '19:55 h', company: 'Ventas', place: 'C/ Ezurriki' },
    { time: '20:15 h', company: 'Anaka', place: 'C/ Aiako Harriak' },
    { time: '20:30 h', company: 'San Miguel', place: 'Plaza Alberto Anguera' },
    { time: '20:45 h', company: 'Real Unión', place: 'Plaza del Ensanche' }
  ],

  /**
   * Repertorio musical oficial del 30 de junio con grabaciones reales en MP3
   */
  MARCHES: [
    {
      id: 'alborada',
      title: 'La Alborada',
      period: 'manana',
      time: '04:00 h',
      place: 'Barrios de Irun',
      performers: 'Trompetas y tambor',
      origin: 'Nacida espontáneamente de madrugada en 1942–43 (Julio Esteban Tife y Dionisio Zabala)',
      audio: 'assets/audio/alborada.mp3',
      description: 'Rompe el silencio de la madrugada por los barrios anunciando que ya es 30 de junio. Nació de forma improvisada cuando los toques de trompeta de Julio Esteban Tife fueron acompañados por el redoble de Dionisio Zabala.'
    },
    {
      id: 'diana-villarrobledo',
      title: 'Diana de Villarrobledo',
      period: 'manana',
      time: '06:00 h',
      place: 'Plaza de San Juan Harria',
      performers: 'Banda de Música del Alarde',
      origin: 'Atribuida hacia 1844 a Cristóbal Oudrid (compases afines a «El sitio de Zaragoza»)',
      audio: 'assets/audio/diana-villarrobledo.mp3',
      description: 'El despertar solemne de Irun al alba. La Banda de Música interpreta la Diana de Villarrobledo en la Plaza de San Juan marcando el inicio musical oficial de la gran jornada.'
    },
    {
      id: 'diana-tamborrada',
      title: 'Diana de la Tamborrada',
      period: 'manana',
      time: '06:05 h',
      place: 'Plaza de San Juan Harria',
      performers: 'Tamborrada',
      origin: 'Toque tradicional propio de la Tamborrada de Irun (independiente desde 1919)',
      audio: 'assets/audio/diana-tamborrada.mp3',
      description: 'Nada más concluir la Banda de Música, la Tamborrada responde en la Plaza de San Juan con su propia Diana, haciendo retumbar los adoquines con el redoble vibrante de tambores, parches y txilibitos.'
    },
    {
      id: 'arrancada',
      title: 'La Arrancada',
      period: 'ambos',
      time: '07:40 h · 18:30 h',
      place: 'Urdanibia → Cuesta de San Marcial · Santa Elena → Larretxipi',
      performers: 'Tamborrada y Compañías (Banda en silencio)',
      origin: 'Toque de txilibitos, redobles y parches · En la Arrancada la Banda desfila sin tocar',
      audio: 'assets/audio/arrancada.mp3',
      description: 'Uno de los instantes más sobrecogedores del año: la subida a paso ligero de la Cuesta de San Marcial por la mañana (y desde Santa Elena hasta Larretxipi por la tarde). Es uno de los dos únicos momentos en que la Banda desfila en silencio.'
    },
    {
      id: 'tteiro',
      title: 'Tteiro',
      period: 'ambos',
      time: 'Mañana y Tarde',
      place: 'Ayuntamiento · Plaza de San Juan Harria',
      performers: 'Tamborrada y Compañía Bidasoa',
      origin: 'Toque ceremonial exclusivo de escolta a la Bandera de la Ciudad de Irun',
      audio: 'assets/audio/tteiro.mp3',
      description: 'Acompañada por la Tamborrada y una fila de Hacheros, la Compañía Bidasoa acude al Ayuntamiento al son del Tteiro para recoger la Bandera de Irun por la mañana y devolverla al finalizar la tarde.'
    },
    {
      id: 'himno-san-marcial',
      title: 'Himno de San Marcial',
      period: 'ambos',
      time: 'Todo el día',
      place: 'Plaza de San Juan · Recogida y devolución de Bandera',
      performers: 'Banda de Música del Alarde',
      origin: 'Base melódica histórica del Alarde · Armonizaciones de banda (Apolinar Gal Gainza / Ángel Briz Lazcoz)',
      audio: 'assets/audio/himno-san-marcial.mp3',
      description: 'El corazón sonoro de la fiesta interpretado con toda la fuerza instrumental de la Banda de Música del Alarde al incorporarse y devolverse la Bandera de Irun, y en el regreso final a casa de su cantinera.'
    },
    {
      id: 'marcha-san-marcial',
      title: 'Marcha de San Marcial',
      period: 'ambos',
      time: 'Todo el día',
      place: 'Todo el recorrido de Irun',
      performers: 'Las 15 Compañías (txilibitos, redobles y parches)',
      origin: 'Según Antonio Aranburu, la única marcha documentada en el Alarde hasta 1881',
      audio: 'assets/audio/marcha-san-marcial.mp3',
      description: 'La misma melodía inmortal que el Himno, pero interpretada a pie de calle por los txilibitos, redobles y parches de cada compañía desde que recogen a su cantinera hasta el final del 30 de junio (excepto en Arrancada y Subida a la Iglesia).'
    },
    {
      id: 'jolo',
      title: 'Joló',
      period: 'manana',
      time: 'Mañana',
      place: 'San Juan → Juncal → Fermín Calbetón → Urdanibia',
      performers: 'Banda de Música y Tamborrada',
      origin: 'Atribuida a Miguel o César Figuerido · Interpretada en el Alarde desde 1900',
      audio: 'assets/audio/jolo.mp3',
      description: 'Estalla inmediatamente tras la tercera descarga de la mañana en la Plaza San Juan y acompaña a la Banda y la Tamborrada durante todo el recorrido matinal (salvo en la Subida de la Iglesia).'
    },
    {
      id: 'subida-iglesia',
      title: 'Subida a la Iglesia',
      period: 'ambos',
      time: 'Mañana y Tarde',
      place: 'Iglesia del Juncal → Escuelas → Fermín Calbetón',
      performers: 'Tamborrada y Compañías (Banda en silencio)',
      origin: 'Toque tradicional de txilibitos y tambores para remontar la cuesta del Juncal',
      audio: 'assets/audio/subida-iglesia.mp3',
      description: 'Marcha enérgica y reconocible al instante que impulsa la salida desde la plazoleta de Santa María del Juncal hasta enlazar con Fermín Calbetón, tras lo cual los capitanes dan aviso para retomar la Marcha de San Marcial.'
    },
    {
      id: 'rataplan',
      title: 'Rataplán',
      period: 'tarde',
      time: 'Tarde',
      place: 'Larretxipi → Juncal → Paseo de Colón → Avda. Gipuzkoa → San Juan',
      performers: 'Banda de Música y Tamborrada',
      origin: 'Atribuida a Apolinar Gal Gainza (n. 1843), director de la Banda (1876–1883) y armonizador histórico',
      audio: 'assets/audio/rataplan.mp3',
      description: 'La gran marcha vespertina del Alarde. Con el pañuelo rojo ya anudado al cuello, el Rataplán envuelve la Parte Vieja, el Paseo de Colón, la Avenida de Gipuzkoa, Artaleku y la Calle Mayor en un clamor festivo.'
    },
    {
      id: 'descarga',
      title: 'Descarga',
      period: 'ambos',
      time: 'Mañana y Tarde',
      place: 'Plaza de San Juan Harria e Iglesia del Juncal',
      performers: 'Tamborrada y Banda (tras cada salva de Infantería y Artillería)',
      origin: 'Toque de respuesta inmediata tras las salvas de ordenanza hasta el corte del Cornetín',
      audio: 'assets/audio/descarga.mp3',
      description: 'Cada vez que la Infantería y los cañones de la Batería de Artillería efectúan una descarga de ordenanza en San Juan o el Juncal, la Tamborrada y la Banda responden al instante con esta marcha hasta que el Cornetín ordena el alto.'
    },
    {
      id: 'fagina',
      title: 'Fagina',
      period: 'tarde',
      time: 'Final de la tarde',
      place: 'Plaza de San Juan Harria → Barrios de origen',
      performers: 'Banda de Música y Tamborrada',
      origin: 'Compuesta por el músico irunés Apolinar Gal Gainza · Inspirada en el toque militar de retirada',
      audio: 'assets/audio/fagina.mp3',
      description: 'El cierre más emotivo del 30 de junio. Tras las tres últimas descargas, la devolución de la Bandera por Bidasoa y la orden de «Rompan Filas», cada compañía desfila ante el General escuchando la Fagina antes de regresar a su barrio.'
    }
  ],

  /**
   * Cronología histórica completa de Generales del Alarde de San Marcial de Irun (1880–2026)
   */
  GENERALES_HISTORICOS: [
    { years: '1880', name: 'Lino Rodríguez de Urreiztieta', note: 'Barón de Oña · Primer General de la etapa moderna; pasó revista en San Juan y presidió el aurresku vespertino con la cantinera de la música como Reina del baile (El Urumea 3 jul., El Bidasoa 4 jul. y El Liberal 16 jul. 1880).' },
    { years: '1881', name: 'Román Sainz de Vicuña', note: 'Primer Alarde autorizado como «Alarde de San Marcial» (8 compañías); la crónica de El Bidasoa (3 jul. 1881) cita al primer Teniente-Alcalde y General en Jefe como Tomás S. de Vicuña.' },
    { years: '1882–1887 y 1890–1893', name: 'Pedro Baraibar Sein', note: 'Jefe de Caballería en 1880 (El Liberal, 16 jul. 1880) y General durante una década de consolidación; pasó a la reserva en 1894 (La Voz de Guipúzcoa, 1890–1894).' },
    { years: '1886', name: 'Calixto Galarza', note: 'Desfiló como General en el Alarde de 1886.' },
    { years: '1888', name: 'Santiago Gal', note: 'General en 1888; en 1889–1894 mandó además la Batería de Artillería (El Guipuzcoano 1 jul. 1889; La Voz de Guipúzcoa 1892–1894).' },
    { years: '1888–1889', name: 'Juan Arana y Altuna', note: 'Coronel-Alcalde de Irun y héroe liberal de Behobia (1874); mandó el Alarde de 1889 a lomos de un caballo castaño oscuro (El Guipuzcoano y La Unión Liberal, 1 jul. 1889; Euskal-Erria, 21 may. 1901).' },
    { years: '1894–1895 y 1904–1906', name: 'José Indart Mutuverria', note: 'Diputado provincial · Ejerció como General en 1894 y 1895 —trasladando el desfile a la Plaza del Ensanche por el gentío récord— y de 1904 a 1906 (lesionado por coz de yegua la víspera de 1903) (La Voz de Guipúzcoa 1894–1895 y 1903–1906; El Pueblo Vasco 1904–1905).' },
    { years: '1895', name: 'Tadeo Camino Urbiquiain', note: 'Teniente Alcalde en 1880–1881; designado General en 1895, sufrió una caída del caballo que impidió ejercer el mando en la plaza (donde mandó José Indart según La Voz de Guipúzcoa, 1 jul. 1895).' },
    { years: '1896–1897 y 1899–1902', name: 'Manuel Pedrós San Juan', note: 'Capitán de la Cía. Calle en 1889, Jefe de línea en 1895 y General 6 ediciones; impulsó en 1897 la carretera a San Marcial y encabezó el grito «¡al monte!» en el diluvio de 1901 (El Guipuzcoano 1889; La Voz de Guipúzcoa 1895–1901; Euskal-Erria 1901).' },
    { years: '1903', name: 'Saturnino Lalanne Pérez', note: 'Primer Teniente-Alcalde · Asumió el mando como General nato el 30 de junio de 1903 al lesionarse José Indart la víspera por la coz de una yegua durante la revista (La Voz de Guipúzcoa, 30 jun. 1903).' },
    { years: '1907–1909', name: 'Juan Urtizberea Lecuona', note: 'Comandante desde 1881 y General en 1907–1909, años en que el desfile final se trasladó a la Plaza de Urdanibia (El Pueblo Vasco, 1 jul. 1907 y 1 jul. 1908).' },
    { years: '1910', name: 'Teófilo Lamsfús Insausti', note: 'General el año en que se levantó la torre campanario de la Ermita de San Marcial.' },
    { years: '1911–1952 (28 Alardes)', name: 'Eusebio Pedrós San Juan', note: 'Figura legendaria: debutó ya en 1899 como cabo de la Escolta de Caballería (El Correo de Guipúzcoa, 1 jul. 1899) y sumó 28 Alardes como General entre 1911 y 1952. Hoy una calle de Irun lleva su nombre.', highlight: true },
    { years: '1913 y 1947', name: 'Luis Rodríguez Rodríguez', note: 'Accedió al mando en 1913 con tan solo 27 años y volvió a ejercer como General en 1947.' },
    { years: '1920', name: 'Antonio Bengoetxea Iparraguirre', note: 'General del Alarde en 1920, tras el gran renacimiento de 1919.' },
    { years: '1925', name: 'Carlos Molinero Gamarra', note: 'Primer General tras la reforma municipal de 1924 que separó el cargo del de Alcalde.' },
    { years: '1932–1934', name: 'Jorge Segura Sagardia', note: '3 Alardes durante la Segunda República.' },
    { years: '1936', name: 'Nicolás Guerendiain', note: 'General del último Alarde antes de la Guerra Civil (1937–1938 sin desfile armado).' },
    { years: '1953–1961', name: 'Ricardo Rodríguez Martínez «Ricardito»', note: '9 Alardes · Antes fue Tambor Mayor (1945–1952 y 1969). Durante su mandato llegaron los cañones de Lesaka (1954) y la Cantinera de Artillería montó a caballo (1959).' },
    { years: '1962–1968', name: 'José Ramón Costa Amantegui', note: '7 Alardes · Bajo su mandato se aprobó la importante Ordenanza de 1964.' },
    { years: '1969–1981', name: 'Francisco Rodríguez Saura «Patxo»', note: '13 Alardes · Hijo de Paulina Saura (primera cantinera de Caballería en 1901). Medió decisivamente en el conflictivo Alarde de 1976 y presidió el 450.º aniversario (1972).', highlight: true },
    { years: '1982–1993', name: 'José Antonio Apalategui «Beltza»', note: '12 Alardes · Miembro histórico de la Junta del Alarde.' },
    { years: '1994–1997', name: 'Francisco Javier Vergara Iribarren', note: '4 Alardes · Mando supremo al estallar el conflicto en 1996 y en el histórico recorrido alternativo desde Dunboa el 30 de junio de 1997.', highlight: true },
    { years: '1998–2001', name: 'Beñardo Urtizberea Zabala', note: 'Comandante (1995–1997) y primer General de la nueva etapa de autogestión ciudadana (1998–2001).', highlight: true },
    { years: '2002–2011', name: 'Satur Ibargoyen Bea-Murgia', note: '10 Alardes · Década de consolidación institucional de la Junta de Mandos y la Junta del Alarde.' },
    { years: '2012–2015', name: 'Iñaki Arruabarrena Michelena', note: '4 Alardes · Impulsor de la modernización documental y organizativa.' },
    { years: '2016–2023', name: 'Paco Carrillo Etxeberria', note: '8 años de mandato · Aprobación de las Ordenanzas de 2016, pandemia 2020–2021 y V Centenario (1522–2022).', highlight: true },
    { years: '2024–2025', name: 'Asier Etxepare Iza', note: 'Recibió el bastón de mando en la Ermita de San Marcial y pilotó la adaptación de seguridad y armas de 2024.' },
    { years: '2026–Actualidad', name: 'Javier García Nieto', note: 'Elegido por la Junta de Mandos en marzo de 2026 para liderar el Alarde Tradicional de San Marcial.', highlight: true }
  ],

  /**
   * Cronología histórica completa de Comandantes de Infantería del Alarde de San Marcial de Irun (1881–2026)
   */
  COMANDANTES_HISTORICOS: [
    { years: '1881 y 1900–1906', name: 'Juan Urtizberea Lecuona', note: '8 Alardes · Comandante en el histórico 1881 (desfilando a pie y con alpargatas hasta 1903); después fue General (1907–1909).', highlight: true },
    { years: '1887', name: 'Leoncio Esteban', note: 'Comandante en el año del primer acta municipal de la Revista de Armas (17 de junio de 1887).' },
    { years: '1893 y 1895', name: 'Manuel Pedrós San Juan', note: 'Comandante y Jefe de línea en 1895 (La Voz de Guipúzcoa, 1 jul. 1895) antes de ejercer 6 Alardes como General (1896–1902).' },
    { years: '1896', name: 'Joaquín Susperregui', note: 'Jefe de Artillería en 1895 y Comandante General al mando de las tropas en 1896 (La Voz de Guipúzcoa, 1 jul. 1895 y 1 jul. 1896).' },
    { years: '1907–1909', name: 'Teófilo Lamsfús Insausti', note: '3 Alardes como Comandante antes de asumir el mando como General en 1910.' },
    { years: '1910–1946 (13 Alardes)', name: 'Luis Rodríguez Rodríguez', note: '13 Alardes en varias etapas (1910–14, 1923–24, 1933–34, 1936 y 1943–46); también fue General en 1913 (con 27 años) y 1947.', highlight: true },
    { years: '1919', name: 'Zacarías Goyenechea', note: 'Comandante en el gran renacimiento de 1919 tras el paréntesis de la Primera Guerra Mundial.' },
    { years: '1920', name: 'Máximo Michelena «Max-Mix»', note: 'Comandante de Infantería en el Alarde de 1920.' },
    { years: '1921 y 1923', name: 'Francisco Mirón', note: 'Comandante en los años posteriores al incendio del almacén municipal de 1921.' },
    { years: '1925–1935 (6 Alardes)', name: 'Mauricio Sanz Garayalde', note: '6 Alardes (1925–28, 1932 y 1935), etapa de consolidación de las compañías de entreguerras.' },
    { years: '1929–1942 (6 Alardes)', name: 'Antonio Arregui', note: '6 Alardes (1929–31 y 1940–42), enlazando la preguerra con el retorno íntegro de 1940.' },
    { years: '1939', name: 'Hipólito Echepare Marticorena', note: 'Comandante del singular «Alarde de la Paz» del 30 de junio de 1939.' },
    { years: '1947–1952', name: 'Carlos Molinero Gamarra', note: '6 Alardes como Comandante tras haber sido General en 1925.' },
    { years: '1953–1969 (17 Alardes)', name: 'Miguel Cortijo García', note: 'Récord histórico absoluto con 17 Alardes consecutivos al frente de la Infantería irunesa.', highlight: true },
    { years: '1970–1971', name: 'Ignacio García Rementería', note: 'Comandante en los dos Alardes previos al 450.º Aniversario.' },
    { years: '1972–1981 (10 Alardes)', name: 'José Antonio Apalategui «Beltza»', note: '10 Alardes como Comandante (incluyendo el 450.º aniversario de 1972 y el conflictivo 1976) antes de ser General 12 años (1982–1993).', highlight: true },
    { years: '1982–1984', name: 'Andrés Chapartegui Irastorza', note: '3 Alardes, incluyendo el debut de Belaskoenea en 1982.' },
    { years: '1985–1993 (9 Alardes)', name: 'Ramón Requejo', note: '9 Alardes consecutivos en la década de mayor crecimiento de las 15 compañías.' },
    { years: '1994', name: 'Ricardo Costa Varona', note: 'Comandante en el Alarde de 1994.' },
    { years: '1995–1997', name: 'Beñardo Urtizberea Zabala', note: 'Comandante en el decisivo 30 de junio de 1997 en Dunboa antes de convertirse en General (1998–2001).', highlight: true },
    { years: '1997 (Revista)', name: 'Carlos Molinero Múgica', note: 'Desempeñó el cargo de Comandante en la Revista de Armas de San Pedro de 1997.' },
    { years: '1998–2007 y 2011 (11 Alardes)', name: 'Javier Iriarte Ugarte «Bexerro»', note: '11 Alardes liderando la Infantería en la primera década de autogestión ciudadana.', highlight: true },
    { years: '2008–2010 y 2012–2015', name: 'Javier Mitxelena Arruabarrena', note: '7 Alardes al frente del batallón de Infantería.' },
    { years: '2015–2020', name: 'Asier Etxepare Iza', note: 'Comandante durante la etapa de la Ordenanza de 2016 antes de asumir el bastón de General (2024–2025).' },
    { years: '2021–2025', name: 'Rubén Fraile Imaz', note: 'Comandante del histórico V Centenario (1522–2022) y de los Alardes hasta 2025.' },
    { years: '2026–Actualidad', name: 'Javier Urroz Santesteban', note: 'Comandante de Infantería del Alarde Tradicional de San Marcial en el nuevo cuatrienio.', highlight: true }
  ],

  /**
   * Directores históricos de la Banda de Música del Alarde de San Marcial de Irun (1823–2026)
   */
  DIRECTORES_BANDA: [
    { years: '1823–1837', name: 'Agustín Cayetano de Echaide', note: 'Primer director documentado en Irun' },
    { years: '1838–1859', name: 'J. J. Olazabal, R. Lardizabal y P. Gal', note: 'Primeras integraciones en el Alarde (1844 y El Clamor Público 1849)' },
    { years: '1860–1864', name: 'Rufino Echaide', note: 'Precedió al paréntesis 1865–1875' },
    { years: '1876–1883', name: 'Apolinar Gal Gainza', note: 'Armonizador de las marchas, autor de Fagina y director elogiado en San Juan en 1881 (El Bidasoa, 3 jul. 1881)' },
    { years: '1884–1887', name: 'Manuel Figuerido', note: 'Saga musical ligada al origen de Joló' },
    { years: '1890–1900', name: 'Anastasio Pérez Urdalleta', note: 'Improvisó la banda del Alarde de 1894 en quince días (La Voz de Guipúzcoa, 1 jul. 1894); breve relevo de Luis de Tomás (1893)' },
    { years: '1901–1906', name: 'Regino Ariz', note: 'Dirigió la aplaudida banda civil «Paz y Labor» (El Pueblo Vasco, 30 jun. 1905), junto a José Larruquet (1888–89 y 1907–08)' },
    { years: '1909–1913', name: 'César Figuerido', note: 'Hijo de Manuel Figuerido · Dirigió la Banda Municipal en los actos de San Pedro de 1909 (El Pueblo Vasco, 30 jun. 1909)' },
    { years: '1914–1918', name: 'M. Gonzalo Soto-Pinto y José Franco Ribate', note: 'Soto-Pinto (1914) y Franco Ribate (1915–18, I Guerra Mundial)' },
    { years: '1919–1961', name: 'Teodoro Murua Uranga', note: '42 años de batuta · Leyenda musical de Irun (ya destacaba como clarinetista solista en las fiestas de 1907, El Pueblo Vasco 30 jun. 1907)' },
    { years: '1962–1971', name: 'José M.ª González Bastida', note: 'Tras Luis Emparan (1961) · Medalla de Oro · Fondo Eresbil A014' },
    { years: '1972–1975', name: 'Primitivo Azpiazu Barandiaran', note: 'Creación de Banda Ciudad de Irun (1973)' },
    { years: '1976–1990', name: 'Antonio Canoura Echebeste', note: '15 años al frente de la Banda' },
    { years: '1991–1996', name: 'J. A. Irastorza y R. Zugarramurdi', note: 'Irastorza (1991) y Zugarramurdi (1992–96)' },
    { years: '1997–2010', name: 'Juan José Iturrioz Niño', note: 'Fundación de la Banda de Música del Alarde (1998)' },
    { years: '2011–2013', name: 'Iñaki Gurruchaga Azpiazu', note: 'Consolidación de la plantilla de +180 músicos' },
    { years: '2014–2022', name: 'Miguel Sansiñena', note: 'Al frente hasta el V Centenario (2022)' },
    { years: '2023–Actualidad', name: 'Juan Luna Sojo', note: 'En la Banda desde los 15 años · Reelegido en 2026' }
  ],

  /**
   * Compañías desaparecidas del Alarde de San Marcial de Irun (1889–1957)
   * Relación ampliada con fechas verificadas, cantineras, mandos, efectivos y fuentes primarias de hemeroteca.
   */
  COMPANIAS_DESAPARECIDAS: [
    {
      id: 'desap-veteranos',
      years: '1889–1891 y 1895',
      era: 'tempranas',
      type: 'Agrupación histórica',
      name: 'Compañía Los Veteranos',
      desc: 'Una de las compañías más tempranas documentadas fuera de los barrios fundacionales de 1881. En el Alarde del 30 de junio de 1889 formó como una de las 7 compañías de infantería al mando del capitán D. Manuel Vicuña, y en 1895 los veteranos seguían encargándose de preparar la gran carroza-mausoleo alegórica.',
      details: [
        '<strong>Años documentados:</strong> 1889, 1890, 1891 y 1895.',
        '<strong>Mando verificado:</strong> Capitán <strong>D. Manuel Vicuña</strong> en 1889 (<em>El Guipuzcoano</em>, 1 jul. 1889).',
        '<strong>Función en 1895:</strong> <em>La Voz de Guipúzcoa</em> (30 jun. 1895) reseña cómo «los veteranos quitan el polvo a la gran carroza» en vísperas de San Marcial.'
      ],
      sources: '<em>El Guipuzcoano</em> (1 jul. 1889) · <em>La Libertad</em> (1 jul. 1889) · <em>La Voz de Guipúzcoa</em> (30 jun. 1895) · <a href="https://veteranosescoltadecaballeria.com/companias-desaparecidas-del-alarde-de-san-marcial-de-irun/" target="_blank" rel="noopener noreferrer">Archivo Veteranos</a>'
    },
    {
      id: 'desap-calle-pueblo',
      years: '1889–1901',
      era: 'tempranas',
      type: 'Compañía urbana primitiva',
      name: 'Compañía Calle / Pueblo',
      desc: 'Primitiva compañía del casco urbano de Irun antes del desdoblamiento moderno en San Miguel, Ama Shantalen, Uranzu, Santiago o Real Unión. En 1889 figuró como «Calle» bajo el mando de D. Manuel Pedrós —futuro General del Alarde— y en 1901 aparece como «Pueblo» entre las nueve compañías irunesas catalogadas por Serapio Múgica.',
      details: [
        '<strong>Años documentados en prensa:</strong> 1889 («Calle») y 1901 («Pueblo»).',
        '<strong>Mando verificado:</strong> Capitán <strong>D. Manuel Pedrós</strong> en 1889 (<em>El Guipuzcoano</em>, 1 jul. 1889), quien entre 1896 y 1902 sería General del Alarde.'
      ],
      sources: '<em>El Guipuzcoano</em> (1 jul. 1889) · Serapio Múgica en <em>Euskal-Erria</em> (21 may. 1901)'
    },
    {
      id: 'desap-pridenoa',
      years: '1889',
      era: 'tempranas',
      type: 'Compañía de barrio histórica',
      name: 'Compañía Pridenoa',
      desc: 'Singular compañía documentada entre las siete unidades de infantería que subieron al monte en el Alarde de 1889, encabezada por el capitán D. Francisco Aramburo. Constituye un testimonio valioso de las denominaciones locales de barrio de finales del siglo XIX.',
      details: [
        '<strong>Año documentado:</strong> 30 de junio de 1889.',
        '<strong>Mando verificado:</strong> Capitán <strong>D. Francisco Aramburo</strong>.'
      ],
      sources: '<em>El Guipuzcoano</em> (1 jul. 1889) · <em>La Libertad</em> (1 jul. 1889)'
    },
    {
      id: 'desap-la-cadena',
      years: '1893',
      era: 'tempranas',
      type: 'Compañía de barrio histórica',
      name: 'Compañía de La Cadena',
      desc: 'Compañía vecinal incorporada al Alarde en 1893 junto a la compañía de Behobia para ampliar el batallón de infantería irunés, según anunció la prensa guipuzcoana en la víspera de aquel San Marcial.',
      details: [
        '<strong>Año documentado:</strong> 1893 (incorporada el mismo año que Behobia).',
        '<strong>Contexto:</strong> formó en el Alarde de 37 °C bajo el General Pedro Baraibar.'
      ],
      sources: '<em>La Voz de Guipúzcoa</em> (30 jun. 1893)'
    },
    {
      id: 'desap-bandera',
      years: '1901',
      era: 'tempranas',
      type: 'Compañía histórica de infantería',
      name: 'Compañía Bandera',
      desc: 'Consignada expresamente por Serapio Múgica en su estudio etnográfico de 1901 como la quinta de las nueve compañías irunesas (entre Pueblo y Anaka), con una plantilla de 24 a 30 plazas, oficial, sargento, dos cabos y cantinera.',
      details: [
        '<strong>Año documentado:</strong> 1901.',
        '<strong>Orden de formación en 1901:</strong> Bidasoa, Ventas, Meacar o Minas, Pueblo, <strong>Bandera</strong>, Anaca, Lapitze, Olaberría y Behobia.'
      ],
      sources: 'Serapio Múgica en <em>Euskal-Erria</em> (21 may. 1901)'
    },
    {
      id: 'desap-cruz-roja',
      years: '1901–1905',
      era: 'tempranas',
      type: 'Unidad sanitaria y benéfica',
      name: 'Sección / Compañía Cruz Roja',
      desc: 'Estrenada en el histórico y diluviano Alarde del 30 de junio de 1901 —con su carro sanitario, mochilas blancas, camilleros y material de curas—, la prensa confirma que siguió formando parte oficial del ejército del Alarde todavía en 1905 junto a zapadores, 11 compañías de infantería, caballería y artillería.',
      details: [
        '<strong>Años documentados:</strong> debut en <strong>1901</strong> (<em>La Voz de Guipúzcoa</em> y <em>La Patria</em>, 1 jul. 1901), presente en 1902–1903 y confirmada aún en <strong>1905</strong> (<em>El Pueblo Vasco</em>, 30 jun. 1905).',
        '<strong>Despliegue original:</strong> en 1901 formó entre la Artillería y la Escolta de Caballería «con su carro correspondiente y la sección con sus mochilas blancas, sus camilleros y cuanto era objeto de sanidad».'
      ],
      sources: '<em>La Voz de Guipúzcoa</em> (1 jul. 1901) · <em>La Patria</em> (1 jul. 1901) · <em>El Pueblo Vasco</em> (30 jun. 1905) · <a href="https://veteranosescoltadecaballeria.com/companias-desaparecidas-del-alarde-de-san-marcial-de-irun/" target="_blank" rel="noopener noreferrer">Archivo Veteranos</a>'
    },
    {
      id: 'desap-irungo-atsegina',
      years: '1908–1936',
      era: 'tempranas',
      type: 'Sociedad recreativa y cultural',
      name: 'Compañía Irungo Atsegiña',
      desc: 'Una de las compañías desaparecidas más longevas y queridas del Alarde de Irun, ligada a la histórica Sociedad Benéfico Recreativa y Cultural Irungo Atsegiña (constituida formalmente el 26 de marzo de 1922 en la calle Mayor n.º 21 bajo la presidencia de Guillermo Divildos, con su célebre orfeón fundado por José Larruquert, trasladada en 1964 a la calle San Marcial n.º 9). Desfiló durante casi tres décadas hasta el 30 de junio de 1936, víspera de la Guerra Civil.',
      details: [
        '<strong>Años documentados:</strong> 1908–1936 (cerca de tres décadas de participación interrumpidas por la Guerra Civil).',
        '<strong>Cantineras documentadas:</strong> Alejandra Emparan Aramendi (1923), Naty Barreda Gómez (1935) y Encarnación Hernández Jiménez (1936).',
        '<strong>Huella viva hoy:</strong> aunque la compañía no volvió a salir tras 1936, su sede en la calle San Marcial sigue siendo punto entrañable del 30 de junio (donde Behobia despide a la Escuadra de Hacheros con un arco de herramientas).'
      ],
      sources: 'Archivo Veteranos (<a href="https://veteranosescoltadecaballeria.com/companias-desaparecidas-del-alarde-de-san-marcial-de-irun/" target="_blank" rel="noopener noreferrer">Compañías desaparecidas</a>) · <a href="https://cofradia-anaka.com/Cofradia/Historia/Irungo%20Atsegina/IrungoSAB.htm" target="_blank" rel="noopener noreferrer">Cofradía Anaka (Historia de Irungo Atsegiña)</a>'
    },
    {
      id: 'desap-sporting-club',
      years: '1909–1910 y 1913–1914',
      era: 'tempranas',
      type: 'Club deportivo',
      name: 'Compañía Sporting Club',
      desc: 'Impulsada por el histórico Irun Sporting Club —heredero del «Irun Football Club» de 1902 y constructor el 2 de enero de 1910 del primer campo reglamentario de fútbol de Gipuzkoa en Amute bajo planos del arquitecto Ángel Fernández de Casadevante y presidencia de Pedro Icardo—. Desfiló en cuatro ediciones previas a la I Guerra Mundial y dejó paso a la futura compañía del Real Unión cuando el Sporting y el Racing se reunificaron en 1915.',
      details: [
        '<strong>Años documentados:</strong> 1909, 1910, 1913 y 1914.',
        '<strong>Cantinera documentada:</strong> Luisa Moso (1914).',
        '<strong>Motivo de desaparición:</strong> en 1915 el Irun Sporting Club y el Racing Club de Irun se fusionaron para fundar el Real Unión Club, que crearía su propia compañía del Alarde en 1919.'
      ],
      sources: 'Archivo Veteranos (<a href="https://veteranosescoltadecaballeria.com/companias-desaparecidas-del-alarde-de-san-marcial-de-irun/" target="_blank" rel="noopener noreferrer">Compañías desaparecidas</a>) · <a href="https://cofradia-anaka.com/Cofradia/RealUnionClub/098FOOTBALL.htm" target="_blank" rel="noopener noreferrer">Cofradía Anaka (Historia del fútbol en Irun)</a>'
    },
    {
      id: 'desap-racing-club',
      years: '1909',
      era: 'tempranas',
      type: 'Club deportivo',
      name: 'Compañía Racing Club',
      desc: 'Hermana y rival deportiva de la compañía del Sporting Club, nacida tras la escisión futbolística de 1908 que dio origen al Racing Club de Irun (club donde militó Patricio Arabolaza, autor del primer gol de la historia de la selección española en Amberes 1920). Su salida en el Alarde de 1909 plasmó el extraordinario arraigo social del fútbol pionero irunés antes de la fusión de 1915 en el Real Unión Club.',
      details: [
        '<strong>Año documentado:</strong> 1909.',
        '<strong>Cantinera documentada:</strong> Paula Tokiazabal (o Tokizabal, 1909; fotografía conservada en el archivo J. M. Arina).'
      ],
      sources: 'Archivo Veteranos (<a href="https://veteranosescoltadecaballeria.com/companias-desaparecidas-compania-racing-club-del-alarde-de-irun-paula-tokizabal/" target="_blank" rel="noopener noreferrer">Ficha Racing Club 1909</a>) · <a href="https://cofradia-anaka.com/Cofradia/RealUnionClub/098FOOTBALL.htm" target="_blank" rel="noopener noreferrer">Cofradía Anaka</a>'
    },
    {
      id: 'desap-endarlaza',
      years: '1909–1910',
      era: 'tempranas',
      type: 'Paraje fronterizo (Bidasoa)',
      name: 'Compañía Endarlaza',
      desc: 'Representó durante dos ediciones al estratégico paraje fronterizo de Endarlaza —en el extremo oriental del barrio Bidasoa, junto al puente del río, la muga con Navarra y Francia y el histórico mojón de Txapitelako harria—. Sus vecinos y efectivos se integraron posteriormente en las compañías del entorno del Bidasoa.',
      details: [
        '<strong>Años documentados:</strong> 1909 y 1910 (no se conservan fotografías conocidas de la unidad).'
      ],
      sources: 'Archivo Veteranos (<a href="https://veteranosescoltadecaballeria.com/companias-desaparecidas-del-alarde-de-san-marcial-de-irun/" target="_blank" rel="noopener noreferrer">Compañías desaparecidas</a>) · <a href="https://cofradia-anaka.com/Cofradia/Calles/Endarlaza/End.htm" target="_blank" rel="noopener noreferrer">Cofradía Anaka (Paraje de Endarlaza)</a>'
    },
    {
      id: 'desap-estacion',
      years: '1921',
      era: 'veinte',
      type: 'Compañía ferroviaria pionera',
      name: 'Compañía Estación',
      desc: 'Primera compañía específicamente vinculada al entorno de la estación internacional ferroviaria de Irun, documentada en el Alarde de 1921. Constituyó el antecedente directo del vigoroso movimiento ferroviario en el Alarde que continuaría con Ferroviarios (1923), Fábrica de Vagones (1923–1924) y Depósito de Máquinas / RENFE (1949–1957).',
      details: [
        '<strong>Año documentado:</strong> 1921.',
        '<strong>Entorno:</strong> zona de la estación internacional del Norte, corazón del barrio popularmente conocido como «el barrio» (San Miguel).'
      ],
      sources: 'Archivo Veteranos (<a href="https://veteranosescoltadecaballeria.com/companias-desaparecidas-del-alarde-de-san-marcial-de-irun/" target="_blank" rel="noopener noreferrer">Compañías desaparecidas del Alarde de Irun</a>)'
    },
    {
      id: 'desap-calle-mayor',
      years: '1921 y 1930–1935',
      era: 'veinte',
      type: 'Compañía vecinal (Casco Histórico)',
      name: 'Compañía Calle Mayor',
      desc: 'Representó al corazón del casco antiguo irunés —la arteria histórica que une la Plaza de San Juan Harria con la Casa Consistorial y los palacios del centro urbano—. Documentada primero en 1921 y de manera continuada entre 1930 y 1935 hasta el estallido de la Guerra Civil.',
      details: [
        '<strong>Años documentados:</strong> 1921 y de 1930 a 1935.',
        '<strong>Cantineras documentadas:</strong> Juana Olanda Martínez (1930, archivo Rafa González), Encarnación Hernández (1933) y María Luisa Zaporta (1935).'
      ],
      sources: 'Archivo Veteranos (<a href="https://veteranosescoltadecaballeria.com/companias-desaparecidas-compania-calle-mayor-del-alarde-de-irun-juana-olanda-martinez/" target="_blank" rel="noopener noreferrer">Ficha Compañía Calle Mayor</a>)'
    },
    {
      id: 'desap-circulo-tradicionalista',
      years: '1921–1923 y 1925–1935',
      era: 'veinte',
      type: 'Círculo societario',
      name: 'Círculo Tradicionalista y Círculo Jaimista',
      desc: 'Una de las compañías societarias más estables del periodo de entreguerras en Irun. Aparece documentada bajo el nombre específico de Círculo Jaimista en 1922 y como Círculo Tradicionalista durante trece ediciones (1921–1923 y 1925–1935), desapareciendo con la ruptura de 1936.',
      details: [
        '<strong>Años documentados:</strong> 1921 a 1923 (Círculo Jaimista en 1922) y de 1925 a 1935.',
        '<strong>Cantineras documentadas:</strong> Margarita Vázquez (1929, archivo Rafa González), M.ª Juncal Estomba (1933) y María Luz Niño (1935).'
      ],
      sources: 'Archivo Veteranos (<a href="https://veteranosescoltadecaballeria.com/companias-desaparecidas-compania-circulo-tradicionalista-del-alarde-de-irun-margarita-vazquez/" target="_blank" rel="noopener noreferrer">Ficha Círculo Tradicionalista</a>)'
    },
    {
      id: 'desap-fabrica-vagones',
      years: '1923–1924',
      era: 'veinte',
      type: 'Compañía industrial (CAF · Anaka)',
      name: 'Compañía Fábrica de Vagones (CAF)',
      desc: 'Formada por los trabajadores de los primeros talleres iruneses de la Compañía Auxiliar de Ferrocarriles (CAF) en el barrio de Anaka —empresa matriz nacida en Beasain en 1905 y conocida popularmente por los mayores de Irun como «la fábrica de vagones», cuyas primeras naves en Irun se levantaron precisamente en los años veinte—. Desfiló en los Alardes de 1923 y 1924.',
      details: [
        '<strong>Años documentados:</strong> 1923 y 1924.',
        '<strong>Cantinera documentada:</strong> Emiliana Tejedor (1924).'
      ],
      sources: 'Archivo Veteranos (<a href="https://veteranosescoltadecaballeria.com/companias-desaparecidas-compania-fabrica-de-vagones-del-alarde-de-irun-emiliana-tejedor/" target="_blank" rel="noopener noreferrer">Ficha Fábrica de Vagones 1924</a>) · <a href="https://www.cofradia-anaka.com/Cofradia/Historia/CAF/CAF.htm" target="_blank" rel="noopener noreferrer">Cofradía Anaka (La Fábrica de Vagones — CAF)</a>'
    },
    {
      id: 'desap-ferroviarios',
      years: '1923',
      era: 'veinte',
      type: 'Compañía gremial ferroviaria',
      name: 'Compañía Ferroviarios',
      desc: 'Compañía gremial documentada en el Alarde de 1923, reflejo de la enorme comunidad de trabajadores del ferrocarril asentada en la frontera de Irun en los años veinte (la misma generación cuyos compañeros trasladados a Aravaca fundarían en 1928 el «Solar Irunés» y celebrarían su propio Alarde en Pozuelo de Alarcón).',
      details: [
        '<strong>Año documentado:</strong> 1923.'
      ],
      sources: 'Archivo Veteranos (<a href="https://veteranosescoltadecaballeria.com/companias-desaparecidas-del-alarde-de-san-marcial-de-irun/" target="_blank" rel="noopener noreferrer">Compañías desaparecidas del Alarde de Irun</a>)'
    },
    {
      id: 'desap-paseo-colon',
      years: '1923, 1925–1935 y 1954',
      era: 'veinte',
      type: 'Compañía vecinal (Ensanche)',
      name: 'Compañía Paseo de Colón',
      desc: 'Representó durante más de una década a la gran avenida del ensanche moderno irunés (abierta en 1865 tras la llegada del ferrocarril). Tras participar ininterrumpidamente entre 1923 y 1935 —antes de que el incendio de septiembre de 1936 arrasase 51 edificios del paseo—, protagonizó un sonado y fugaz regreso casi veinte años después, en 1954, formando aquel único año como 15.ª compañía de Infantería (8.ª del Pueblo) por detrás de RENFE.',
      details: [
        '<strong>Años documentados:</strong> 1923, de 1925 a 1935 y reaparición extraordinaria en 1954.',
        '<strong>Cantinera documentada:</strong> M.ª Antonia Amantegui Echezarreta (1954, archivo Rafa González).'
      ],
      sources: 'Archivo Veteranos (<a href="https://veteranosescoltadecaballeria.com/companias-desaparecidas-paseo-de-colon-del-alarde-de-irun-antonia-amantegui/" target="_blank" rel="noopener noreferrer">Ficha Paseo de Colón</a>) · <a href="https://xn--compaiasanmiguel-bub.com/el-ferrocarril-y-el-alarde-de-san-marcial" target="_blank" rel="noopener noreferrer">Crónica 1954 (Cía. San Miguel)</a>'
    },
    {
      id: 'desap-plaza-urdanibia',
      years: '1930',
      era: 'treinta',
      type: 'Compañía vecinal (Casco Viejo)',
      name: 'Compañía Plaza de Urdanibia',
      desc: 'Compañía vecinal documentada en el Alarde de 1930, nacida en torno a la histórica plaza ferial del casco antiguo («Mosku»), escenario tradicional de concentración de todas las tropas antes de la Arrancada.',
      details: [
        '<strong>Año documentado:</strong> 1930.'
      ],
      sources: 'Archivo Veteranos (<a href="https://veteranosescoltadecaballeria.com/companias-desaparecidas-del-alarde-de-san-marcial-de-irun/" target="_blank" rel="noopener noreferrer">Compañías desaparecidas del Alarde de Irun</a>)'
    },
    {
      id: 'desap-casino',
      years: '1931–1946',
      era: 'treinta',
      type: 'Sociedad cultural (Casino de Irun)',
      name: 'Compañía Casino (Casino Veteranos)',
      desc: 'Ligada al centenario Casino de Irun del Paseo de Colón —sociedad decana del Bidasoa surgida el 24 de enero de 1909 de la fusión del Casino de la Amistad (1871) y el Irun Club (1904), cuyo edificio fue uno de los pocos en salvarse del incendio de 1936—. Conocida también como «Casino Veteranos», fue una de las escasas compañías societarias de preguerra que logró sobrevivir y reaparecer en la posguerra hasta 1946.',
      details: [
        '<strong>Años documentados:</strong> 1931 a 1946.',
        '<strong>Mandos documentados:</strong> Capitán José / Juan Eceizabarrena y Banderín Fernando de León (1946).',
        '<strong>Cantineras documentadas:</strong> M.ª Luisa Arzac (1931) y M.ª Carmen Eceizabarrena (1946, archivo Rafa González).'
      ],
      sources: 'Archivo Veteranos (<a href="https://veteranosescoltadecaballeria.com/companias-desaparecidas-casino-veteranos-del-alarde-de-irun-capitan-jose-eceizabarrena/" target="_blank" rel="noopener noreferrer">Casino Veteranos</a> y <a href="https://veteranosescoltadecaballeria.com/alarde-de-san-marcial-de-irun-compania-casino/" target="_blank" rel="noopener noreferrer">Compañía Casino 1946</a>) · <a href="https://www.cofradia-anaka.com/Cofradia/Historia/Casinoirun/Casirun.htm" target="_blank" rel="noopener noreferrer">Cofradía Anaka (Historia del Casino de Irun)</a>'
    },
    {
      id: 'desap-batzoki',
      years: '1932–1933',
      era: 'treinta',
      type: 'Entidad societaria',
      name: 'Compañía Batzoki',
      desc: 'Compañía societaria irunesa documentada en los Alardes de 1932 y 1933, en los años de máxima efervescencia asociativa de la ciudad durante la Segunda República.',
      details: [
        '<strong>Años documentados:</strong> 1932 y 1933 (se conserva fotografía histórica de su cantinera de 1932, aún sin identificar).'
      ],
      sources: 'Archivo Veteranos (<a href="https://veteranosescoltadecaballeria.com/companias-desaparecidas-del-alarde-de-san-marcial-de-irun/" target="_blank" rel="noopener noreferrer">Compañías desaparecidas del Alarde de Irun</a>)'
    },
    {
      id: 'desap-eguzkiza',
      years: '1932–1933',
      era: 'treinta',
      type: 'Compañía vecinal / societaria',
      name: 'Compañía Eguzkiza',
      desc: 'Compañía local documentada en las ediciones de 1932 y 1933, parte de la nutrida hornada de agrupaciones de barrio y sociedad que enriquecieron el desfile irunés en los primeros años treinta antes de la Guerra Civil.',
      details: [
        '<strong>Años documentados:</strong> 1932 y 1933.'
      ],
      sources: 'Archivo Veteranos (<a href="https://veteranosescoltadecaballeria.com/companias-desaparecidas-del-alarde-de-san-marcial-de-irun/" target="_blank" rel="noopener noreferrer">Compañías desaparecidas del Alarde de Irun</a>)'
    },
    {
      id: 'desap-pena-irrintzi',
      years: '1932–1935',
      era: 'treinta',
      type: 'Peña recreativa',
      name: 'Compañía Peña Irrintzi',
      desc: 'Popular peña irunesa que formó compañía propia de forma ininterrumpida durante los cuatro Alardes previos a la Guerra Civil (1932, 1933, 1934 y 1935).',
      details: [
        '<strong>Años documentados:</strong> 1932 a 1935.',
        '<strong>Cantinera documentada:</strong> Joaquina Álvarez Arregui (1933; archivo J. M. Arina).'
      ],
      sources: 'Archivo Veteranos (<a href="https://veteranosescoltadecaballeria.com/companias-desaparecidas-compapnia-eguzkiza-del-alarde-de-irun-joaquina-alvarez-arregui/" target="_blank" rel="noopener noreferrer">Ficha Peña Irrintzi 1932–1935</a>)'
    },
    {
      id: 'desap-artaleku',
      years: '1933',
      era: 'treinta',
      type: 'Compañía vecinal',
      name: 'Compañía Artaleku',
      desc: 'Compañía vecinal documentada en 1933 en representación del céntrico barrio de Artaleku —entorno donde entre 1930 y 1932 se acababa de inaugurar el Convento de las Siervas de Jesús de la Caridad, junto al recorrido vespertino del Alarde—.',
      details: [
        '<strong>Año documentado:</strong> 1933.'
      ],
      sources: 'Archivo Veteranos (<a href="https://veteranosescoltadecaballeria.com/companias-desaparecidas-del-alarde-de-san-marcial-de-irun/" target="_blank" rel="noopener noreferrer">Compañías desaparecidas del Alarde de Irun</a>)'
    },
    {
      id: 'desap-el-roca',
      years: '1933',
      era: 'treinta',
      type: 'Club deportivo (C. D. Roca)',
      name: 'Compañía El Roca',
      desc: 'Compañía deportiva ligada al histórico Club Deportivo Roca de Irun —club de fútbol nacido entre 1926 y 1933 que se proclamó campeón de Gipuzkoa en 1934–35 y acabó convirtiéndose en el filial del Real Unión Club—. Desfiló documentadamente en el Alarde de 1933.',
      details: [
        '<strong>Año documentado:</strong> 1933.',
        '<strong>Cantinera documentada:</strong> Conchita Urbia (1933; fotografía conservada en el archivo J. M.ª Arina).'
      ],
      sources: 'Archivo Veteranos (<a href="https://veteranosescoltadecaballeria.com/companias-desaparecidas-del-alarde-de-san-marcial-de-irun/" target="_blank" rel="noopener noreferrer">Compañías desaparecidas</a>) · <a href="https://realunionclub.com/arranca-el-ano-del-centenario-de-la-fundacion-del-roca/" target="_blank" rel="noopener noreferrer">Historia del C. D. Roca (Real Unión Club)</a>'
    },
    {
      id: 'desap-renfe',
      years: '1949–1957',
      era: 'treinta',
      type: 'Compañía ferroviaria · San Miguel',
      name: 'Compañía Depósito de Máquinas / RENFE',
      desc: 'La última y más recordada compañía desaparecida de la historia del Alarde de Irun. Impulsada en el barrio de San Miguel por Saturnino Ibargoyen (jefe de taller del depósito y abuelo del futuro General Satur Ibargoyen), debutó el 30 de junio de 1949 como «Depósito de Máquinas» —rompiendo la superstición del número 13 al entrar como 14.ª compañía de Infantería y 7.ª del Pueblo— y desde 1950 adoptó el nombre de «Compañía de la RENFE». Reunió a maquinistas, fogoneros, guardaagujas, mozos y operarios de taller que se turnaban mañana y tarde según las salidas de los trenes, fabricaban artesanalmente los barrilitos en los talleres y marchaban junto a las vías para rendir una descarga de honor ante la casa del Jefe de Depósito. Como recordó su último teniente Alfonso Guevara, dejó de salir tras 1957 al consolidarse las compañías de barrio y dificultarse reunir el mínimo reglamentario de soldados.',
      details: [
        '<strong>Mandos documentados:</strong> Capitanes Saturnino Ibargoyen (1949–1953/54) y Luis González «Potaje» (1955–1957); Tenientes Pedro Susperregui, Mauricio Etxebeste y Alfonso Guevara.',
        '<strong>Efectivos oficiales (Archivo Municipal de Irun):</strong> 65 soldados (1950), <strong>75 (récord en 1951)</strong>, ~65 (1952), 55 (1953), 45 (1954), 60 (1955), 49 (1956) y 40 (1957).',
        '<strong>Las 9 cantineras (todas de familias ferroviarias):</strong> M.ª Juanita / M.ª Antonia Vergara Salaberria (1949), Carmen Gómez Artola (1950), Mercedes Alonso (1951), M.ª Rosario «Mary» Caballero Álvarez (1952), Ana M.ª Rodríguez García (1953), Julia «Julita» Sánchez Leiza (1954), Lucía Garballo / Carballo Bonilla (1955), M.ª Elena Larreta (1956) y Julia Domínguez Álvarez (1957).'
      ],
      sources: 'F. Sanz Rubio (29 jun. 1990) y Archivo Municipal de Irun en <a href="https://xn--compaiasanmiguel-bub.com/el-ferrocarril-y-el-alarde-de-san-marcial" target="_blank" rel="noopener noreferrer">Cía. San Miguel (El ferrocarril y el Alarde)</a> · Archivo Veteranos (<a href="https://veteranosescoltadecaballeria.com/companias-desaparecidas-deposito-de-maquinas-renfe-ibargoyen-y-susperregui/" target="_blank" rel="noopener noreferrer">Mandos de RENFE</a>)'
    }
  ],

  /**
   * Itinerarios oficiales del Alarde Tradicional (30 de junio: Mañana, Monte y Tarde)
   */
  ROUTES: {
    manana: {
      title: 'Alarde de la Mañana',
      badge: '06:50 h — 11:00 h',
      streets: 'Concentración en Plaza Urdanibia → Cuesta de San Marcial (Arrancada) → Plaza de San Juan Harria → Calle Iglesia → Escuelas → Plazoleta del Juncal → Escuelas → Fermín Calbetón → Plaza de Genaro Echeandía → Fueros → Calle Mayor → Plaza de San Juan Harria → San Marcial → Sargía → Larretxipi → Plaza Urdanibia → Calle Santa Elena (Rompan filas).',
      pathD: 'M 120 320 L 245 235 L 365 135 L 485 160 L 445 250 L 295 255 L 180 315 L 85 350',
      stops: [
        {
          id: 'urdanibia',
          time: '06:50 h',
          name: 'Plaza Urdanibia (Concentración)',
          music: 'Marcha de San Marcial',
          desc: 'Tras recoger a sus cantineras en cada barrio, las compañías llegan a Urdanibia y forman bajo las órdenes del Comandante de Infantería, que realiza la Llamada a Capitanes y Jefes de Unidad.',
          x: 120,
          y: 320
        },
        {
          id: 'arrancada-m',
          time: '07:40 h',
          name: 'Cuesta de San Marcial (La Arrancada)',
          music: 'Arrancada',
          desc: 'Al toque del Cornetín de Órdenes, las 22 unidades del Alarde Tradicional remontan la empinada cuesta entre redobles cerrados, txilibitos y aplausos incesantes hacia la Plaza San Juan.',
          x: 195,
          y: 268
        },
        {
          id: 'sanjuan-m',
          time: '08:15 h',
          name: 'Plaza de San Juan Harria',
          music: 'Tteiro · Himno · Descarga · Joló',
          desc: 'El General se hace cargo de las fuerzas, pasa revista y ordena incorporar la Bandera de Irun (Compañía Bidasoa). Suenan tres descargas de infantería y salvas de cañón antes de estallar el Joló.',
          x: 245,
          y: 235
        },
        {
          id: 'juncal-m',
          time: '09:00 h',
          name: 'Iglesia Parroquial de Santa María del Juncal',
          music: 'Descarga · Subida a la Iglesia',
          desc: 'Llegada por Iglesia y Escuelas. Nuevas descargas de ordenanza acompañadas por la Artillería desde la trasera del templo (y recogida del Pendón), antes de emprender la Subida a la Iglesia.',
          x: 365,
          y: 135
        },
        {
          id: 'mayor-m',
          time: '09:45 h',
          name: 'Fermín Calbetón, Fueros y Calle Mayor',
          music: 'Joló · Marcha de San Marcial',
          desc: 'El desfile recorre el corazón histórico de Irun por Genaro Echeandía, Fueros, Mayor y vuelve por San Juan, San Marcial, Sargía y Larretxipi entre el cariño a las 19 cantineras.',
          x: 465,
          y: 205
        },
        {
          id: 'santaelena',
          time: '10:30 h',
          name: 'Calle Santa Elena (Rompan Filas)',
          music: 'Rompan Filas',
          desc: 'Tras pasar de nuevo por la Plaza Urdanibia, las tropas rompen filas en la calle Santa Elena para ascender al monte San Marcial y cumplir el Voto de 1522.',
          x: 85,
          y: 350
        }
      ]
    },
    monte: {
      title: 'Monte San Marcial y Cumplimiento del Voto',
      badge: '11:35 h — 17:00 h',
      streets: 'Ascenso a la Peña de Aldabe (Monte San Marcial) → Formación en las campas → Desfile hasta la Ermita de San Marcial → Acto de Renovación del Voto y Ofrenda Floral (11:45 h) → Descargas de Bidasoa y Artillería → Romería popular y descenso.',
      pathD: 'M 95 330 Q 220 265 320 200 T 485 105',
      stops: [
        {
          id: 'subida-monte',
          time: '11:00 h',
          name: 'Ascenso a la Peña de Aldabe',
          music: 'Camino al Monte',
          desc: 'Cantineras, mandos, compañías y miles de iruneses ascienden al escenario histórico de la batalla de la madrugada del 30 de junio de 1522.',
          x: 135,
          y: 305
        },
        {
          id: 'campa',
          time: '11:35 h',
          name: 'Formación en las Campas del Monte',
          music: 'Marcha de San Marcial',
          desc: 'Las fuerzas vuelven a formar en las campas de San Marcial con representación de Hacheros, mandos, cantineras y la Compañía Bidasoa custodiando la Bandera de la Ciudad.',
          x: 320,
          y: 200
        },
        {
          id: 'ermita',
          time: '11:45 h – 12:00 h',
          name: 'Ermita de San Marcial (Renovación del Voto)',
          music: 'Descargas de Bidasoa y Artillería',
          desc: 'Comienza a las 11:45 h el acto de Renovación del Voto de 1522 y ofrenda floral con rezos, lecturas, descargas dirigidas por el capitán de Bidasoa y salvas de cañón de la Artillería.',
          x: 485,
          y: 105
        },
        {
          id: 'romeria',
          time: '13:00 h — 17:00 h',
          name: 'Romería y Llamada de Descenso',
          music: 'Trikitixas y Txoznas',
          desc: 'Comida popular en las campas entre familias y cuadrillas hasta que, una hora antes de reanudar el Alarde de la tarde, suena la llamada de Ordenanza para bajar a Santa Elena.',
          x: 390,
          y: 155
        }
      ]
    },
    tarde: {
      title: 'Alarde de la Tarde',
      badge: '18:30 h — 21:30 h',
      streets: 'Calle Santa Elena → Plaza Urdanibia → Contracalle → Travesía Larretxipi → Sargía → San Marcial → Calle Mayor → Fueros → Plaza Genaro Echeandía → Fermín Calbetón → Escuelas → Iglesia del Juncal → Escuelas → Fermín Calbetón → Genaro Echeandía → Paseo de Colón → Avenida de Gipuzkoa → Artaleku → Calle Mayor → Plaza de San Juan Harria (Entrega de Bandera y Fagina).',
      pathD: 'M 90 345 L 145 310 L 235 245 L 350 135 L 495 190 L 520 305 L 380 315 L 255 240',
      stops: [
        {
          id: 'santaelena-t',
          time: '18:30 h',
          name: 'Arrancada de la Tarde (Santa Elena)',
          music: 'Arrancada',
          desc: 'Con el pañuelo rojo anudado al cuello —seña inconfundible de la tarde— y previa llamada a Capitanes, se reanuda el Alarde por Urdanibia, Contracalle y Travesía Larretxipi.',
          x: 90,
          y: 345
        },
        {
          id: 'juncal-t',
          time: '19:15 h',
          name: 'Iglesia de Santa María del Juncal',
          music: 'Rataplán · Descarga · Subida a la Iglesia',
          desc: 'Tras remontar Sargía, San Marcial, Mayor, Fueros y Fermín Calbetón al son del Rataplán, resuenan de nuevo las tres descargas de infantería y artillería en el Juncal.',
          x: 350,
          y: 135
        },
        {
          id: 'colon',
          time: '19:50 h',
          name: 'Paseo de Colón y Avda. de Gipuzkoa',
          music: 'Rataplán · Marcha de San Marcial',
          desc: 'El Ensanche y la gran arteria de Irun se transforman en un corredor infinito de aplausos, blanco, rojo y negro vitoreando a cada compañía y cantinera.',
          x: 505,
          y: 250
        },
        {
          id: 'artaleku',
          time: '20:30 h',
          name: 'Artaleku y Calle Mayor',
          music: 'Rataplán',
          desc: 'El Alarde regresa al casco histórico en los compases finales del atardecer, bajo los balcones engalanados y el clamor de toda la ciudad.',
          x: 380,
          y: 315
        },
        {
          id: 'sanjuan-fin',
          time: '21:00 h',
          name: 'Plaza San Juan (Entrega de Bandera y Fagina)',
          music: 'Descarga · Tteiro · Himno · Fagina',
          desc: 'Últimas tres descargas, devolución solemne de la Bandera por la Compañía Bidasoa, orden de «Rompan Filas» y desfile final ante el General escuchando la Fagina rumbo a cada barrio.',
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
      text: 'Por segundo año consecutivo no se celebró el desfile armado debido a las restricciones sanitarias, manteniéndose los actos simbólicos y la renovación del Voto en San Marcial.'
    },
    2020: {
      title: 'Año 2020 — Alarde suspendido por la pandemia de COVID-19',
      text: 'La emergencia sanitaria obligó a suspender el Alarde del 30 de junio por primera vez desde 1938. Irun engalanó sus balcones de blanco, rojo y negro y renovó el Voto.'
    },
    1938: {
      title: 'Año 1938 — Guerra Civil Española',
      text: 'No se celebró el desfile de armas, pero el pueblo de Irun mantuvo el cumplimiento del Voto llevando en procesión a San Marcial hasta el monte para la misa de campaña de las 10:00 h.'
    },
    1937: {
      title: 'Año 1937 — Guerra Civil Española',
      text: 'Al igual que en 1938, se suspendió el desfile armado pero el 29 de junio hubo misa mayor y el 30 se subió en procesión a la Ermita de San Marcial.'
    },
    1918: {
      title: 'Años 1915–1918 — Primera Guerra Mundial',
      text: 'Por respeto al país vecino durante la Gran Guerra —pese a la neutralidad de España—, no hubo desfile armado hasta su gran recuperación en 1919.'
    },
    1917: {
      title: 'Años 1915–1918 — Primera Guerra Mundial',
      text: 'No se celebró el desfile de armas durante la Primera Guerra Mundial; la fiesta se rehabilitaría con enorme impulso popular en 1919.'
    },
    1916: {
      title: 'Años 1915–1918 — Primera Guerra Mundial',
      text: 'No se celebró el desfile de armas durante la Primera Guerra Mundial; la tradición regresó en 1919 invitando a representantes de Hendaya.'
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
   * ARCHIVO HISTÓRICO Y CONTEMPORÁNEO DE CANTINERAS DEL ALARDE TRADICIONAL DE IRUN
   * 247 registros reales verificados (2026–2015, 2003, 2001, pioneras 1901–1954 y 26 cantineras de compañías desaparecidas 1909–1957).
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

    // ==================== 2019 ====================
    { year: 2019, company: 'Tamborrada', name: 'Zoila Zaragüeta Aramburu', note: 'Último Alarde previo al paréntesis sanitario de 2020–2021.' },
    { year: 2019, company: 'Batería de Artillería', name: 'Míriam Amunarriz Larrañaga', note: 'Último Alarde previo al paréntesis sanitario de 2020–2021.' },

    // ==================== 2018 ====================
    { year: 2018, company: 'Tamborrada', name: 'Juncal Fernández de Casadevante Zabala' },
    { year: 2018, company: 'Banda de Música', name: 'Miren Sánchez García' },
    { year: 2018, company: 'Escolta de Caballería', name: 'Arantzazu Telleria Casado' },
    { year: 2018, company: 'Behobia', name: 'Ainara López Fernández' },
    { year: 2018, company: 'Ventas', name: 'Maitane San Sebastian Ansa' },
    { year: 2018, company: 'Meaka', name: 'Ana Orozco Urtizberea' },
    { year: 2018, company: 'Bidasoa', name: 'Elda Etxebeste Agudo' },
    { year: 2018, company: 'San Miguel', name: 'Maialen Del Rio Ugartemendia' },
    { year: 2018, company: 'Olaberria', name: 'Irati Formoso Herrero' },
    { year: 2018, company: 'Ama Shantalen', name: 'June Parra Aramburu' },
    { year: 2018, company: 'Anaka', name: 'Leire Villimar San Martín' },
    { year: 2018, company: 'Buenos Amigos', name: 'Amaia Bereciartua Rocha' },
    { year: 2018, company: 'Uranzu', name: 'Itsaso Aranburu Bernal' },
    { year: 2018, company: 'Santiago', name: 'Ana Echepare Cano' },
    { year: 2018, company: 'Lapice', name: 'Izaskun Salgado Uranga' },
    { year: 2018, company: 'Real Unión', name: 'Amaia Garcia Berasategui' },
    { year: 2018, company: 'Azken Portu', name: 'Julene Gorrón Jiménez' },
    { year: 2018, company: 'Belaskoenea', name: 'Uxue Oyarzun García' },
    { year: 2018, company: 'Batería de Artillería', name: 'Cecilia Charro Lasagabaster' },

    // ==================== 2017 ====================
    { year: 2017, company: 'Tamborrada', name: 'Elena Garayalde Aseguinolaza' },
    { year: 2017, company: 'Banda de Música', name: 'Amaia Aranburu Escamochero' },
    { year: 2017, company: 'Escolta de Caballería', name: 'Marina García Fernández' },
    { year: 2017, company: 'Behobia', name: 'Amaiur Ugarte Moso' },
    { year: 2017, company: 'Ventas', name: 'Maider Beltrán Erquicia' },
    { year: 2017, company: 'Meaka', name: 'Saioa Iriarte Etxegia' },
    { year: 2017, company: 'Bidasoa', name: 'Ane Rekarte Toledo' },
    { year: 2017, company: 'San Miguel', name: 'Cristina Ramajo Gutiérrez' },
    { year: 2017, company: 'Olaberria', name: 'June Sánchez Martínez de Iturrate' },
    { year: 2017, company: 'Ama Shantalen', name: 'Junkal Susperregui Gamboa' },
    { year: 2017, company: 'Anaka', name: 'Shandra Ordoñez García' },
    { year: 2017, company: 'Buenos Amigos', name: 'Juncal Calderón Vesga' },
    { year: 2017, company: 'Uranzu', name: 'Maitane Mindegia Urroz' },
    { year: 2017, company: 'Santiago', name: 'Sara Moreno Madrid' },
    { year: 2017, company: 'Lapice', name: 'Leire Legorburu Gallego' },
    { year: 2017, company: 'Real Unión', name: 'Elena Murga Martínez' },
    { year: 2017, company: 'Azken Portu', name: 'Casandra Gamindez Alonso' },
    { year: 2017, company: 'Belaskoenea', name: 'María Macarro Barroso' },
    { year: 2017, company: 'Batería de Artillería', name: 'Miriam Martínez Serrano' },

    // ==================== 2016 ====================
    { year: 2016, company: 'Tamborrada', name: 'Irene Berridi Quesada' },
    { year: 2016, company: 'Banda de Música', name: 'Ainhoa Izquierdo Iribarren' },
    { year: 2016, company: 'Escolta de Caballería', name: 'Junkal Torres Vitoria' },
    { year: 2016, company: 'Behobia', name: 'Andrea Iturria Imaz' },
    { year: 2016, company: 'Ventas', name: 'Eva Sanchez Cambra' },
    { year: 2016, company: 'Meaka', name: 'Miren Nagore Tejedor Davila' },
    { year: 2016, company: 'Bidasoa', name: 'Maria Victoria Oronoz Biurrarena' },
    { year: 2016, company: 'San Miguel', name: 'Laura Mayoral Miguel' },
    { year: 2016, company: 'Olaberria', name: 'Aitziber Martiarena Arocena' },
    { year: 2016, company: 'Ama Shantalen', name: 'Edurne Aramburu Iruretagoiena' },
    { year: 2016, company: 'Anaka', name: 'Maider Amundarain Atienza' },
    { year: 2016, company: 'Buenos Amigos', name: 'Sonia Villaverde Duque' },
    { year: 2016, company: 'Uranzu', name: 'Estibaliz González Ariztimuño' },
    { year: 2016, company: 'Santiago', name: 'Maialen Belzunce Martín' },
    { year: 2016, company: 'Lapice', name: 'Marta Martínez Macho' },
    { year: 2016, company: 'Real Unión', name: 'Iciar Gallastegui Beltran de Heredia' },
    { year: 2016, company: 'Azken Portu', name: 'Laura Guillén García' },
    { year: 2016, company: 'Belaskoenea', name: 'Alba Aguado Palacios' },
    { year: 2016, company: 'Batería de Artillería', name: 'Mónica Indias Alza' },

    // ==================== 2015 ====================
    { year: 2015, company: 'Tamborrada', name: 'Nerea Alegre Etxepare' },
    { year: 2015, company: 'Banda de Música', name: 'Kizkitza Gonzalez Munduate' },
    { year: 2015, company: 'Escolta de Caballería', name: 'Paula Amantegui Guezala' },
    { year: 2015, company: 'Behobia', name: 'Nekane Franco Urra' },
    { year: 2015, company: 'Ventas', name: 'Maialen Egiazabal Arruabarrena' },
    { year: 2015, company: 'Meaka', name: 'Oihana Elosegui Calvo' },
    { year: 2015, company: 'Bidasoa', name: 'Naroa Etxeberria Muñoa' },
    { year: 2015, company: 'San Miguel', name: 'Maider Garcia de Alba' },
    { year: 2015, company: 'Olaberria', name: 'Sheila González Hernández' },
    { year: 2015, company: 'Ama Shantalen', name: 'Judith Espinal Jaramillo' },
    { year: 2015, company: 'Anaka', name: 'Leire González Vila' },
    { year: 2015, company: 'Buenos Amigos', name: 'Loiola Zuazu Iñarra' },
    { year: 2015, company: 'Uranzu', name: 'Itziar Gamero Yenes' },
    { year: 2015, company: 'Santiago', name: 'Lorena Etxepare Tello' },
    { year: 2015, company: 'Lapice', name: 'Maria Chacon Alonso' },
    { year: 2015, company: 'Real Unión', name: 'Ainhoa Iglesias Garbizu' },
    { year: 2015, company: 'Azken Portu', name: 'Irati San Sebastián Vázquez' },
    { year: 2015, company: 'Belaskoenea', name: 'Noelia Matilla García' },
    { year: 2015, company: 'Batería de Artillería', name: 'Maria Errazquin Irigoyen' },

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
    { year: 1901, company: 'Escolta de Caballería', name: 'Paulina Saura', note: 'Primera cantinera documentada de la Escolta de Caballería; madre del posterior General Patxo Rodríguez.' },

    // ==================== CANTINERAS DE COMPAÑÍAS DESAPARECIDAS (1909–1957) ====================
    { year: 1957, company: 'Depósito de Máquinas / RENFE', name: 'Julia Domínguez Álvarez', vanished: true, companyAnchor: 'desap-renfe', note: 'Última cantinera de la Compañía de la RENFE (1949–1957), elegida entre las familias ferroviarias de San Miguel en la edición final de la compañía (40 soldados).' },
    { year: 1956, company: 'Depósito de Máquinas / RENFE', name: 'M.ª Elena Larreta', vanished: true, companyAnchor: 'desap-renfe', note: 'Cantinera de la Compañía de la RENFE (49 soldados según el Archivo Municipal de Irun), bajo la capitanía de Luis González «Potaje».' },
    { year: 1955, company: 'Depósito de Máquinas / RENFE', name: 'Lucía Carballo Bonilla', vanished: true, companyAnchor: 'desap-renfe', note: 'Cantinera de la Compañía de la RENFE (60 soldados en el Archivo Municipal); evocó en 1990 con enorme cariño aquella jornada ferroviaria de San Marcial.' },
    { year: 1954, company: 'Depósito de Máquinas / RENFE', name: 'Julia «Julita» Sánchez Leiza', vanished: true, companyAnchor: 'desap-renfe', note: 'Cantinera de la Compañía de la RENFE (45 soldados), el año en que también reapareció brevemente la Compañía Paseo de Colón.' },
    { year: 1954, company: 'Paseo de Colón', name: 'M.ª Antonia Amantegui Echezarreta', vanished: true, companyAnchor: 'desap-paseo-colon', note: 'Cantinera de la Compañía Paseo de Colón en su recordado regreso de 1954 como 15.ª compañía de Infantería (8.ª del Pueblo); fotografía conservada en el archivo Rafa González.' },
    { year: 1953, company: 'Depósito de Máquinas / RENFE', name: 'Ana M.ª Rodríguez García', vanished: true, companyAnchor: 'desap-renfe', note: 'Cantinera de la Compañía de la RENFE (55 soldados), en la etapa de capitanía del fundador Saturnino Ibargoyen.' },
    { year: 1952, company: 'Depósito de Máquinas / RENFE', name: 'M.ª Rosario «Mary» Caballero Álvarez', vanished: true, companyAnchor: 'desap-renfe', note: 'Cantinera de la Compañía de la RENFE (~65 soldados), elegida entre las familias ferroviarias del barrio de San Miguel.' },
    { year: 1951, company: 'Depósito de Máquinas / RENFE', name: 'Mercedes Alonso', vanished: true, companyAnchor: 'desap-renfe', note: 'Cantinera de la Compañía de la RENFE en el año récord de efectivos de la unidad (75 soldados según el Archivo Municipal de Irun).' },
    { year: 1950, company: 'Depósito de Máquinas / RENFE', name: 'Carmen Gómez Artola', vanished: true, companyAnchor: 'desap-renfe', note: 'Cantinera en el primer año en que la compañía del Depósito adoptó el nombre oficial de Compañía de la RENFE (65 soldados).' },
    { year: 1949, company: 'Depósito de Máquinas / RENFE', name: 'M.ª Juanita Vergara Salaberria', vanished: true, companyAnchor: 'desap-renfe', note: 'Primera cantinera de la Compañía Depósito de Máquinas (futura RENFE), en su debut como 14.ª compañía de Infantería bajo el capitán Saturnino Ibargoyen y el teniente Pedro Susperregui.' },
    { year: 1946, company: 'Casino (Casino Veteranos)', name: 'M.ª Carmen Eceizabarrena', vanished: true, companyAnchor: 'desap-casino', note: 'Cantinera de la histórica Compañía Casino (Casino Veteranos) en 1946, junto al capitán Juan/José Eceizabarrena y el banderín Fernando de León (archivo Rafa González).' },
    { year: 1936, company: 'Irungo Atsegiña', name: 'Encarnación Hernández Jiménez', vanished: true, companyAnchor: 'desap-irungo-atsegina', note: 'Última cantinera documentada de la Compañía Irungo Atsegiña (1908–1936), el 30 de junio de 1936, víspera de la Guerra Civil.' },
    { year: 1935, company: 'Irungo Atsegiña', name: 'Naty Barreda Gómez', vanished: true, companyAnchor: 'desap-irungo-atsegina', note: 'Cantinera de la Compañía Irungo Atsegiña en el Alarde de 1935.' },
    { year: 1935, company: 'Calle Mayor', name: 'María Luisa Zaporta', vanished: true, companyAnchor: 'desap-calle-mayor', note: 'Cantinera de la Compañía vecinal de la Calle Mayor en su última edición documentada antes de la Guerra Civil.' },
    { year: 1935, company: 'Círculo Tradicionalista', name: 'María Luz Niño', vanished: true, companyAnchor: 'desap-circulo-tradicionalista', note: 'Cantinera de la Compañía Círculo Tradicionalista en el último año documentado de la unidad (1921–1935).' },
    { year: 1933, company: 'Calle Mayor', name: 'Encarnación Hernández', vanished: true, companyAnchor: 'desap-calle-mayor', note: 'Cantinera de la Compañía Calle Mayor en el Alarde de 1933.' },
    { year: 1933, company: 'Círculo Tradicionalista', name: 'M.ª Juncal Estomba', vanished: true, companyAnchor: 'desap-circulo-tradicionalista', note: 'Cantinera de la Compañía Círculo Tradicionalista en el Alarde de 1933.' },
    { year: 1933, company: 'Peña Irrintzi', name: 'Joaquina Álvarez Arregui', vanished: true, companyAnchor: 'desap-pena-irrintzi', note: 'Cantinera de la Compañía Peña Irrintzi (1932–1935); fotografía conservada en el archivo J. M. Arina.' },
    { year: 1933, company: 'El Roca', name: 'Conchita Urbia', vanished: true, companyAnchor: 'desap-el-roca', note: 'Cantinera de la Compañía deportiva El Roca (vinculada al histórico C. D. Roca de Irun) en 1933; fotografía conservada en el archivo J. M.ª Arina.' },
    { year: 1931, company: 'Casino (Casino Veteranos)', name: 'M.ª Luisa Arzac', vanished: true, companyAnchor: 'desap-casino', note: 'Primera cantinera documentada de la Compañía Casino, ligada al histórico Casino de Irun del Paseo de Colón.' },
    { year: 1930, company: 'Calle Mayor', name: 'Juana Olanda Martínez', vanished: true, companyAnchor: 'desap-calle-mayor', note: 'Cantinera de la Compañía Calle Mayor en 1930; fotografía histórica conservada en el archivo Rafa González.' },
    { year: 1929, company: 'Círculo Tradicionalista', name: 'Margarita Vázquez', vanished: true, companyAnchor: 'desap-circulo-tradicionalista', note: 'Cantinera de la Compañía Círculo Tradicionalista en 1929; retrato conservado en el archivo Rafa González.' },
    { year: 1924, company: 'Fábrica de Vagones (CAF)', name: 'Emiliana Tejedor', vanished: true, companyAnchor: 'desap-fabrica-vagones', note: 'Cantinera de la Compañía Fábrica de Vagones (trabajadores de CAF en el barrio de Anaka, 1923–1924).' },
    { year: 1923, company: 'Irungo Atsegiña', name: 'Alejandra Emparan Aramendi', vanished: true, companyAnchor: 'desap-irungo-atsegina', note: 'Cantinera de la Compañía Irungo Atsegiña en 1923, un año después de la inauguración de la sede social en la calle Mayor n.º 21.' },
    { year: 1914, company: 'Sporting Club', name: 'Luisa Moso', vanished: true, companyAnchor: 'desap-sporting-club', note: 'Cantinera de la Compañía Sporting Club en su último Alarde antes de fusionarse el Sporting y el Racing en el Real Unión Club (1915).' },
    { year: 1909, company: 'Racing Club', name: 'Paula Tokiazabal', vanished: true, companyAnchor: 'desap-racing-club', note: 'Cantinera de la Compañía deportiva Racing Club de Irun en 1909; fotografía conservada en el archivo J. M. Arina.' }
  ]
};

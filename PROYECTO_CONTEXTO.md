# Contexto y Estado del Proyecto — Web del Alarde de San Marcial de Irun

Este documento sirve como guía de continuidad para retomar el desarrollo en una nueva conversación o entorno local sin perder ninguna decisión de diseño ni funcionalidad.

## 1. Visión General
Sitio web multipágina dedicado exclusivamente al **Alarde Tradicional de San Marcial de Irun (30 de junio)** —el Alarde histórico organizado por la Junta de Mandos y la Junta del Alarde—, desarrollado en **HTML5, CSS3 moderno y JavaScript Vanilla** (sin frameworks ni pasos de compilación).

- **Repositorio GitHub:** `https://github.com/gfmendiburu-git/web-alarde` (rama `main`)
- **Colores oficiales obligatorios:** **Blanco porcelana** (`#FFFFFF` / `#F5F4F0`), **Rojo San Marcial** (`#D90429` / `#A3001C`) y **Negro obsidiana** (`#09090B`).
- **Identidad visual:** logotipo vectorial propio sin marco (`assets/images/logo-white.svg` y `assets/images/logo-black.svg`, `500×760`, Cantinera con txapela carmesí aterciopelada y abanico calado).

---

## 2. Decisiones de Diseño Aprobadas (¡Respetar siempre!)
- **Arquitectura multipágina:** una página HTML independiente por apartado (nada de meterlo todo en una sola página).
- **Estética orgánica y escultórica (NO cajas cuadradas rígidas):** radios curvos amplios (`16px`–`34px` y cápsulas `999px`), cristal translúcido (`backdrop-filter: blur(...)`), sombras volumétricas suaves y shader WebGL GLSL fluido en negro y rojo (`js/webgl-bg.js`).
- **Tipografía aprobada:** **`Fraunces`** (variable con ejes orgánicos `SOFT=100`, `WONK=1`) para títulos y destacados + **`DM Sans`** para texto, etiquetas y navegación. **NO usar fuentes monoespaciadas ni geométricas demasiado rectas/cuadriculadas** (`Syne`, `Outfit`, `JetBrains Mono` descartadas).
- **Menús de navegación sin números:** en el dock flotante inferior y en el menú Índice Fullscreen **NO poner `00`, `01`, `02`…** delante de las secciones; usar un **punto circular / viñeta (`.nav-dot`)**.
- **Fotos rectangulares con esquinas redondeadas (`28px`):** respetar la proporción natural de cada foto (`4:3` en horizontales, `3:4` en retratos verticales). **NO recortar fotos en forma de arco**.
- **Transiciones fluidas:** CSS View Transitions API (`@view-transition { navigation: auto; }`), cursor magnético contextual en escritorio (`js/fx.js`) y menú Índice Fullscreen con vista previa fotográfica.

---

## 3. Estructura Actual del Proyecto (8 páginas)
Orden oficial de navegación en el dock flotante y menú Índice:

1. **`index.html` — Portada editorial radical en 5 actos:**
   - **Acto 1 (Póster monumental):** tipografía escultórica *Fraunces*, reproductor real de *La Arrancada* con mini ecualizador vivo en Canvas, cronómetro en directo con segundos hasta la Alborada y **baraja fotográfica 3D interactiva** (4 escenas que actualizan también la atmósfera del fondo).
   - **Acto 2 (Manifiesto en tres colores):** tres monolitos arquitectónicos expandibles (**Blanco · Rojo · Negro**) con fotografía y lectura histórica.
   - **Acto 3 (El 30 de junio, escena a escena):** película interactiva sobre fondo obsidiana con hora gigante de agua, raíl de progreso, reproducción directa de la marcha real MP3 de cada momento y libro mayor tipográfico (`1522`, `~8.000`, `22 / 19`, `12 MP3`).
   - **Acto 4 (Índice editorial vivo):** listado tipográfico en blanco porcelana de los 7 apartados conectado a un marco fotográfico fijo con cambio en directo.
   - **Acto 5 (Pasarela Cantineras 2026 + Buscador en vivo):** buscador instantáneo con resultados en directo sobre los 221 registros, pasarela escalonada de 6 Cantineras 2026 y cierre monumental con el logotipo propio.
2. **`historia.html` — Historia:** Dial temporal interactivo de **8 hitos** (`1522`, `1804`, `1881`, `1919`, `1942–72`, **`1976`**, **`1996–98`** incluyendo el conflicto de 1996, el recorrido alternativo de 1997 desde Dunboa a las 08:15 h y la autogestión de 1998, y `2022–Hoy`), bloque de pilares del Alarde Tradicional (Junta de Mandos, Junta del Alarde y Ordenanzas 2016, Alardealdia, Antorcheras de Pagoki), bloque sobre Santa María del Juncal / Bandera / Remington, cronología de los **Generales del Alarde Tradicional** (`1982–2026`) y Ermita del Monte Aldabe.
3. **`composicion.html` — Composición:** Explorador interactivo de las **22 unidades** en orden oficial (con efectivos, lugar de Revista de Armas y uniforme), los **4 Ayudantes del General**, claves de formación/Remington/Hacheros y simulador SVG animado de indumentaria **Mañana (pañuelo en el bolsillo) vs. Tarde (pañuelo al cuello)**.
4. **`musica.html` — La Música:** Estudio sonoro Web Audio API con `AnalyserNode` real (`decodeAudioData`) dibujando un **anillo radial pulsante** en Canvas 60fps conectado a las **12 marchas reales en MP3** (`assets/audio/`, sin pads ni selector de velocidad), con origen histórico documentado (Oudrid, Figuerido, Apolinar Rodríguez, Julio Esteban Tife & Dionisio Zabala, Antonio Aranburu, Ángel Briz Lazcoz) y diferenciación entre **Himno de San Marcial** (Banda) y **Marcha de San Marcial** (Compañías).
5. **`recorrido.html` — El Recorrido:** Mapa topográfico oscuro con curvas orgánicas, trazado animado (`stroke-dashoffset`), selector Mañana / Monte San Marcial (`11:45 h` Renovación del Voto) / Tarde, modo **«Reproducir recorrido» automático**, bloque de **Ensayos, Presentación de Cantineras y Antorcheras** y horario completo de las **16 Revistas de Armas** del 29 de junio (`16:00` a `20:45 h`).
6. **`fotografias.html` — Fotografías (colocada justo después de Recorrido):** Mosaico editorial asimétrico con filtros por categoría (*Desfile y Calles, Cantineras, Monte San Marcial, Música y Detalles*), guía de los encuadres eternos del 30 de junio, Lightbox a pantalla completa y subida de fotos.
7. **`cantineras.html` — Las Cantineras (Apartado Muy Especial):**
   - Buscador instantáneo (`Ctrl+K` / `/`) por nombre/apellidos (sin distinguir tildes), año y compañía (19 compañías con cantinera), sincronizado con parámetros de URL (`?q=&year=&company=`), con **221 registros reales verificados** (ediciones completas 2026–2022, 2018–2015, 2003, 2001, más 2019 y pioneras 1901–1954).
   - **Cada tarjeta tiene foto principal** y contador de fotos del álbum.
   - Al abrir cualquier cantinera, el modal muestra su **álbum fotográfico interactivo** (visor grande, flechas, miniaturas y botón `+ Añadir foto`) + ficha conmemorativa + filtro por año/compañía.
   - Bloque editorial sobre la figura de la Cantinera (requisitos, traje pieza a pieza, excepciones a la amazona de Caballería 1901 y Artillería 1959, y ofrenda de los 13 huevos en las Siervas de Jesús).
   - Incluye avisos automáticos para años sin Alarde (`2020–2021`, `1937–1938`, `1915–1918`, `1898`) y exportación a JSON.
8. **`sobre-mi.html` — Sobre mí:** Tarjeta de perfil personal y manifiesto del autor centrado en el Alarde Tradicional de San Marcial de Irun (pendiente de personalizar con el nombre real y texto del propietario).

---

## 4. Archivos Clave
- `css/styles.css` — Sistema de diseño completo incluyendo módulos editoriales (`.lore-section`, `.stat-ribbon`, `.generals-grid`, `.aides-grid`, `.revista-grid`).
- `js/data.js` — Datos verificados del Alarde Tradicional de Irun (`HOME_MOMENTS`, `GALLERY_PHOTOS`, `HISTORY_ERAS`, `GENERALES_TRADICIONAL`, `UNITS`, `REVISTA_DE_ARMAS`, `MARCHES`, `ROUTES`, `SUSPENDED_YEARS` y 221 registros reales de `CANTINERAS`).
- `js/webgl-bg.js` — Shader WebGL GLSL fluido en tiempo real.
- `js/fx.js` — Cursor magnético, 3D tilt, spotlight y menú fullscreen.
- `js/app.js` — Toda la lógica interactiva por página (`data-page`), reproductor MP3 con `AnalyserNode`, álbumes por cantinera y persistencia temporal en `localStorage`.
- `assets/images/` — 9 fotografías editoriales base + logotipos `logo-white.svg` y `logo-black.svg`.
- `assets/audio/` — 12 marchas reales en MP3 del Alarde de San Marcial de Irun.

---

## 5. Próximos Pasos Pendientes
1. **Integrar las fotografías reales del propietario:** el usuario tiene muchas fotos locales para incorporar tanto a la galería general (`fotografias.html`) como a los álbumes y fotos principales de cada Cantinera (`cantineras.html`). Conviene organizar las carpetas dentro de `assets/images/` (p. ej. `assets/images/galeria/` y `assets/images/cantineras/<año>/`) y enlazarlas de forma estática en `js/data.js` (o en un JSON separado).
2. **Ampliar años históricos de Cantineras** si el usuario aporta listados adicionales.
3. **Personalizar `sobre-mi.html`** con el nombre real, foto y bio del autor.
4. **Decidir almacenamiento definitivo** si se requiere base de datos externa (p. ej. Supabase) o mantenerlo 100 % estático en GitHub Pages / Netlify / Vercel.

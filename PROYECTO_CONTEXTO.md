# Contexto y Estado del Proyecto — Web del Alarde de San Marcial de Irun

Este documento sirve como guía de continuidad para retomar el desarrollo en una nueva conversación o entorno local sin perder ninguna decisión de diseño ni funcionalidad.

## 1. Visión General
Sitio web multipágina dedicado a las fiestas de Irun y el **Alarde de San Marcial (30 de junio)**, desarrollado en **HTML5, CSS3 moderno y JavaScript Vanilla** (sin frameworks ni pasos de compilación).

- **Repositorio GitHub:** `https://github.com/gfmendiburu-git/web-alarde` (rama `main`)
- **Colores oficiales obligatorios:** **Blanco porcelana** (`#FFFFFF` / `#F5F4F0`), **Rojo San Marcial** (`#D90429` / `#A3001C`) y **Negro obsidiana** (`#09090B`).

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

1. **`index.html` — Portada cinematográfica:**
   - Hero a pantalla completa con foto de descargas en San Juan + shader WebGL fluido + cuenta atrás al 30 de junio + barra de mando integrada (buscador directo de Cantineras, acceso a Fotografías y Música).
   - Escenario interactivo **«El 30 de junio, hora a hora»** (`04:00`, `07:40`, `08:15`, `12:00`, `21:00`).
   - Mosaico editorial asimétrico de los 7 apartados.
   - Adelanto visual de Cantineras 2026 con foto.
2. **`historia.html` — Historia:** Dial temporal interactivo (`1522` a `2022–Hoy`) + bloque de la Ermita del Monte Aldabe.
3. **`composicion.html` — Composición:** Explorador interactivo de las 22 unidades en orden oficial + simulador SVG animado de indumentaria **Mañana (pañuelo en el bolsillo) vs. Tarde (pañuelo al cuello)**.
4. **`musica.html` — La Música:** Estudio sonoro Web Audio API con `AnalyserNode` real dibujando un **anillo radial pulsante** en Canvas 60fps conectado a las **12 marchas reales en MP3** (`assets/audio/`) del 30 de junio (incluyendo Himno de San Marcial por la Banda y Marcha de San Marcial por las Compañías).
5. **`recorrido.html` — El Recorrido:** Mapa topográfico oscuro con curvas orgánicas, trazado animado (`stroke-dashoffset`), selector Mañana / Monte San Marcial / Tarde y modo **«Reproducir recorrido» automático**.
6. **`fotografias.html` — Fotografías (colocada justo después de Recorrido):** Mosaico editorial asimétrico con filtros por categoría (*Desfile y Calles, Cantineras, Monte San Marcial, Música y Detalles*), Lightbox a pantalla completa y subida de fotos.
7. **`cantineras.html` — Las Cantineras (Apartado Muy Especial):**
   - Buscador instantáneo (`Ctrl+K` / `/`) por nombre/apellidos (sin distinguir tildes), año y compañía (19 compañías con cantinera), sincronizado con parámetros de URL (`?q=&year=&company=`).
   - **Cada tarjeta tiene foto principal** y contador de fotos del álbum.
   - Al abrir cualquier cantinera, el modal muestra su **álbum fotográfico interactivo** (visor grande, flechas, miniaturas y botón `+ Añadir foto`) + ficha conmemorativa + filtro por año/compañía.
   - Incluye avisos automáticos para años sin Alarde (`2020–2021`, `1937–1938`, `1915–1918`, `1898`) y exportación a JSON.
8. **`sobre-mi.html` — Sobre mí:** Tarjeta de perfil personal y manifiesto del autor (pendiente de personalizar con el nombre real y texto del propietario).

---

## 4. Archivos Clave
- `css/styles.css` — Sistema de diseño completo.
- `js/data.js` — Datos base (`HOME_MOMENTS`, `GALLERY_PHOTOS`, `HISTORY_ERAS`, `UNITS`, `MARCHES`, `ROUTES`, `SUSPENDED_YEARS` y 145 registros reales de `CANTINERAS`).
- `js/webgl-bg.js` — Shader WebGL GLSL fluido en tiempo real.
- `js/fx.js` — Cursor magnético, 3D tilt, spotlight y menú fullscreen.
- `js/app.js` — Toda la lógica interactiva por página (`data-page`), álbumes por cantinera y persistencia temporal en `localStorage`.
- `assets/images/` — 9 fotografías editoriales base generadas para la web.

---

## 5. Próximos Pasos Pendientes
1. **Integrar las fotografías reales del propietario:** el usuario tiene muchas fotos locales para incorporar tanto a la galería general (`fotografias.html`) como a los álbumes y fotos principales de cada Cantinera (`cantineras.html`). Conviene organizar las carpetas dentro de `assets/images/` (p. ej. `assets/images/galeria/` y `assets/images/cantineras/<año>/`) y enlazarlas de forma estática en `js/data.js` (o en un JSON separado).
2. **Ampliar años históricos de Cantineras** si el usuario aporta listados adicionales.
3. **Personalizar `sobre-mi.html`** con el nombre real, foto y bio del autor.
4. **Decidir almacenamiento definitivo** si se requiere base de datos externa (p. ej. Supabase) o mantenerlo 100 % estático en GitHub Pages / Netlify / Vercel.

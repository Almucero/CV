# AGENTS.md — Instrucciones de mantenimiento del repositorio `Almucero/CV`

Este repositorio (`Almucero/CV`) es **público** y aloja el **CV web interactivo bilingüe (ES/EN)** de Álvaro Jiménez Muñoz, publicado en GitHub Pages desde `main` (`https://almucero.github.io/CV/`). Es una web estática pura (**HTML + CSS + JS vanilla**, sin *build step*), sincronizada en datos con su perfil de GitHub (`Almucero/Almucero`) y su LinkedIn (`https://www.linkedin.com/in/almucero/`).

Estas reglas son **obligatorias** para cualquier usuario o agente de IA en cualquier PC o IDE (Antigravity, Cursor, Windsurf, VS Code / GitHub Copilot, Claude Code, Codex, etc.).

---

## 1. Mapa del repositorio

| Ruta | Función | ¿Editable en actualizaciones normales? |
| :--- | :--- | :--- |
| `js/data.js` | **Fuente única de contenido** (`i18n.es` e `i18n.en`, idiomas, experiencias, proyectos, formación, stack, habilidades, intereses, certificaciones). | **SÍ** (manteniendo paridad exacta ES/EN). |
| `assets/certificates/` | PDFs públicos de credenciales verificadas (sin datos sensibles). | **SÍ** (añadir/actualizar PDFs y enlazarlos en `js/data.js`). |
| `assets/photo.jpg` / `photo-dark.jpg` | Retrato oficial (`900×900`, `1:1`): fondo claro (modo claro y PDF) y fondo oscuro azulado (modo oscuro), mismo sujeto y encuadre. | Solo si el propietario aporta una nueva foto. |
| `assets/favicon.svg` | Logotipo/favicon vectorial geométrico `AJ` (`viewBox="0 0 64 64"`, paleta azul/índigo sobre fondo oscuro). | **NO** (identidad visual congelada). |
| `assets/readme/` | SVGs animados (paleta y bordes `#borderGrad` de `Almucero/Almucero`) y galería compuesta `preview-responsive.png` del escaparate `README.md`. | **SÍ** (solo texto/cifras/enlaces si cambia el contenido). |
| `preview-desktop.png`, `preview-tablet.png`, `preview-mobile.png` | Capturas actualizadas del CV web (`preview-desktop.png` se usa también como `og:image`). | **SÍ** (regenerar solo cuando cambie el contenido visible). |
| `README.md` | Escaparate público visual sincronizado en estilo con `Almucero/Almucero` (sin notas internas ni listas de tareas). | **SÍ** (solo texto/enlaces/cifras si cambia el contenido). |
| `index.html` | Estructura DOM fija (barra móvil, sidebar con `CONTACTO` e `IDIOMAS`, `.nav-dock`, 6 secciones, drawer y toast). | Solo texto de filas de `CONTACTO` (si cambian email/teléfono/enlaces). |
| `css/styles.css` | Sistema visual completo (temas claro/oscuro, bordes animados, ondas, progreso SVG, fades, responsive y `@media print` A4). | **NO** (diseño congelado). |
| `js/app.js` | Lógica de renderizado, cambio ES/EN deslizante, onda circular claro/oscuro, *scroll-spy*, progreso SVG en borde del `nav`, filtros suaves y drawer. | **NO** (comportamiento congelado). |
| `config/mcp_config.example.json` | Plantilla pública sin credenciales para configurar `mcp-server-linkedin`. | Solo si cambia la versión/configuración del MCP. |
| `scripts/linkedin-*.ps1` | Utilidades locales para iniciar sesión y comprobar el estado del MCP de LinkedIn. | Solo mantenimiento técnico. |
| `private/` | Ignorado por `.gitignore`. Borradores sensibles, exports privados, PDFs no públicos. | Nunca subir al repo. |

---

## 2. Regla principal: Diseño, estructura y animaciones INMUTABLES (solo actualizar contenido)

Cuando cambie la información profesional o académica en el futuro (nuevas experiencias, actualización de LinkedIn, finalización del Máster FP en IA y Big Data, nuevos proyectos o certificaciones):

- **QUÉ SÍ CAMBIAR:** únicamente **textos, fechas, experiencias, proyectos, formación, etiquetas tecnológicas, certificaciones, idiomas y enlaces** (principalmente en `js/data.js`, manteniendo paridad estricta entre `i18n.es` e `i18n.en`, más `README.md` si procede).
- **QUÉ NO CAMBIAR NUNCA (salvo petición explícita del propietario):**
  1. **Layout *Split Editorial Rail* y barra lateral fija:**
     - `--sidebar-w: 328px`, `--sticky-top: 1.5rem`, retrato cuadrado (`aspect-ratio: 1 / 0.98`, **sin** *pill* de estado sobre ni bajo el nombre).
     - Nombre + subtítulo azul (`.identity__role`), **sin** subtítulo gris redundante (`.identity__edu`).
     - Sección `CONTACTO` con separador y título igual que `IDIOMAS`, tabla de 5 filas de una sola línea y botones compactos **Contactar** / **Copiar email** debajo.
     - Sección `IDIOMAS` con barras de nivel, selector deslizante **`ES` / `EN`**, botón de tema con onda circular y botón **`PDF`**.
  2. **Navegación superior fija (`.nav-dock`) y barra de scroll:**
     - Barra de scroll nativa de `html`/`body` **oculta**.
     - `.nav-shield` permanente (`0 ms` de transición, mismo `radial-gradient` fijo que `body`) para que nunca asome contenido por encima del `nav`.
     - `.nav-halo` con tramo opaco superior y degradado suave inferior sin corte horizontal ni lateral, y `.bottom-fade` sutil en el borde inferior de la columna de scroll derecha (se desvanece al llegar al final para mantener nítido el `footer`).
     - `.section-nav` compacta (`~55px`, mismo `border-radius` que tarjetas grandes), cápsula azul deslizante (`.section-nav__indicator`) en clic y *scroll*, y contorno SVG (`.nav-progress-svg` + `#nav-progress-mask`) que se rellena **horizontalmente a la vez por arriba y por abajo** con *fade* gradual en el frente hasta cerrarse al `100%`.
  3. **Las 6 secciones exactas y sus reglas:**
     - `01 · Perfil profesional`: solo `lead-text` y `body-text` (**sin** tarjetas métricas inferiores).
     - `02 · Experiencia profesional`: línea temporal, `Entregables` y `Ver detalle →` **siempre en línea nueva** bajo las etiquetas (`flex-direction: column`), más drawer deslizable.
     - `03 · Proyectos destacados`: **sin** barra de filtros; tarjetas en cuadrícula `2×N` con etiquetas justificadas de lado a lado (`flex: 1 1 auto`), sin filas huérfanas de 1 etiqueta.
     - `04 · Formación académica`: tarjetas cronológicas inversas con etiquetas técnicas.
     - `05 · Stack técnico y competencias`: **sin** contadores numéricos en los títulos; 6 tarjetas con etiquetas justificadas de lado a lado sin filas huérfanas; tarjeta inferior con `Habilidades blandas` y `Áreas de interés` en cuadrícula simétrica **`2×4`**, etiquetas cuadradas (`border-radius: 6px`).
     - `06 · Certificaciones verificadas`: filtros interactivos con deslizamiento suave (`animateFilterRender`), **sin** fecha arriba a la derecha: la fecha va **abajo a la izquierda junto a la etiqueta existente** en formato cuadrado (`.chip`), enlace `Ver credencial ↗` a la derecha.
  4. **Paleta y animaciones:**
     - Modo oscuro sincronizado con `Almucero/Almucero`: lienzo `#0D1117`, tarjetas `#11161D → #151C24 → #1A2533`, bordes animados rotativos `darkBorderFlow` azul/índigo sobrios (`#3B689E`, `#568FD1`, `#6372C7`, `#4175B5`, sin neón ni dorado), acentos esmeralda/ámbar solo puntuales.
     - Cambio claro ↔ oscuro mediante *View Transitions API* en onda circular (`560 ms`, sin transición de `background-color` en `body` para evitar destellos en `.nav-shield`).
  5. **Exportación PDF A4:** hoja `@media print` optimizada para salir en exactamente **2 páginas A4**.

---

## 3. Guía rápida para actualizar contenido sin romper el diseño

| Qué cambia | Archivo / clave | Comprobaciones al editar |
| :--- | :--- | :--- |
| Perfil, fechas, idiomas, experiencia | `js/data.js` (`languages`, `i18n.es`, `i18n.en`) | Mantener paridad exacta ES/EN; español para texto descriptivo y términos técnicos/nombres en inglés. |
| Proyectos | `js/data.js` (`projects`) | Ajustar las `tags` de cada tarjeta para evitar filas finales de 1 sola etiqueta estirada (ES y EN). |
| Stack, habilidades e intereses | `js/data.js` (`skills`, `softSkills`, `interests`) | Evitar filas huérfanas de 1 etiqueta en `skills`; mantener el mismo número de ítems en `softSkills` e `interests` (`2×4` o `2×N` par) con textos breves que no desborden en 2 columnas. |
| Certificaciones | `js/data.js` (`certs`) + `assets/certificates/` | Comprobar antes que ningún PDF público exponga dirección postal ni datos bancarios/sensibles. Usar `./assets/certificates/<nombre>.pdf` para PDFs locales. |
| Datos de contacto | `index.html` (`.contact-table`) y `js/data.js` (`email`, `phone`, `github`, `linkedin`) | Mantener los valores cortos para que cada fila de `.contact-table` quede en una única línea. |
| Resumen público | `README.md` | Mantener el comentario HTML invisible en la línea 1, estilo breve orientado a empresa y cifras/enlaces alineados con `js/data.js`. |

Tras cualquier actualización, verificar antes de subir:
1. Sin errores de consola ni de JavaScript, y `document.compatMode === "CSS1Compat"`.
2. Sin desbordamiento horizontal en escritorio (`1440px`), tablet (`834px`) y móvil (`390px`).
3. Etiquetas de `Proyectos` y `Stack` en filas equilibradas sin huérfanas (ES y EN) y `Certificaciones` en una sola línea en `.cert-card__meta`.
4. Impresión / exportación A4 en **2 páginas**.

---

## 4. Seguridad, privacidad y conexiones

1. **Seguridad y privacidad (crítico — repositorio público):**
   - Nunca subas ni escribas en archivos versionados cookies (`li_at`), tokens, archivos `.env`, datos de `~/.linkedin-mcp/`, rutas absolutas con secretos ni exportaciones privadas.
   - Cualquier borrador sensible o export privado debe ir dentro de `private/` (ignorado por `.gitignore`) o fuera del repo.

2. **Conexión con GitHub:**
   - Gestionada mediante `gh` CLI (autenticado en local como `Almucero`).
   - Usa `gh` para inspeccionar repos, READMEs, issues, PRs o perfil público.

3. **Conexión con LinkedIn (MCP):**
   - Servidor configurado globalmente en `~/.gemini/config/mcp_config.json`: `mcp-server-linkedin` (`stickerdaniel/linkedin-mcp-server`, versión fijada `4.33.0`, ejecutado vía `uvx`).
   - Plantilla versionada sin credenciales: `config/mcp_config.example.json`.
   - **Límite importante:** este MCP permite leer el perfil completo (`get_my_profile`), perfiles/empresas/posts/empleos/mensajes, guardar empleos, enviar mensajes y solicitudes de conexión, pero **NO permite editar campos del perfil de LinkedIn** (titular, acerca de, experiencia, educación, aptitudes, licencias).
   - Para cambios de perfil: redáctalos primero para revisarlos con el usuario; después se aplican manualmente en LinkedIn (o con asistencia en navegador bajo confirmación explícita).
   - Si una herramienta de LinkedIn falla por falta de sesión, indica al usuario ejecutar `scripts\linkedin-login.ps1` (o `--import-from-browser auto`) y comprobar con `scripts\linkedin-status.ps1`.

4. **Sincronización con el perfil de GitHub (`Almucero/Almucero`):**
   - Cuando se actualice información profesional o académica aquí (o desde LinkedIn) y deba reflejarse en el repositorio hermano `Almucero/Almucero`, **lee y respeta estrictamente su `AGENTS.md`**: su diseño, estructura, distribución, bordes animados (`#borderGrad`), proporciones y número de tarjetas son **inmutables**; solo debe actualizarse el texto, cifras, fechas o enlaces dentro de las tarjetas existentes (usando `scripts/build_stack.py` para el stack técnico).

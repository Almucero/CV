<!--
  INSTRUCCIONES PARA AGENTES Y MANTENIMIENTO (NO BORRAR):
  Lee AGENTS.md (y .github/copilot-instructions.md / CLAUDE.md) antes de editar este repositorio.
  Diseño, estructura de 6 secciones, estilos (css/styles.css), lógica/animaciones (js/app.js) y maquetación PDF A4 (2 páginas) están CONGELADOS.
  En futuras actualizaciones (experiencia, estudios, proyectos, certificaciones o LinkedIn), cambia únicamente el contenido/datos en js/data.js (ES y EN), assets/certificates/, las capturas preview-*.png y los SVGs/enlaces de assets/readme/ y este README.
  Repositorio público: nunca subas secretos, cookies, tokens, .env ni contenido de private/.
-->
<!-- Header wave (local animated SVG, exact same palette/border/radius as Almucero/Almucero) -->
<p align="center"><img width="100%" src="./assets/readme/header-cv.svg" alt="CV Web Interactivo — Álvaro Jiménez Muñoz · HTML · CSS · JS Vanilla · GitHub Pages" /></p>

<!-- Quick links rounded cards (full-width single clean row, zero whitespace inside <a>) -->
<p align="center"><a href="https://almucero.github.io/CV/"><img width="19.16%" src="./assets/readme/badge-live.svg" alt="Abrir CV en vivo" /></a>&nbsp;&nbsp;<a href="https://github.com/Almucero"><img width="19.16%" src="./assets/readme/badge-profile.svg" alt="Perfil de GitHub Almucero" /></a>&nbsp;&nbsp;<a href="https://www.linkedin.com/in/almucero/"><img width="19.16%" src="./assets/readme/badge-linkedin.svg" alt="LinkedIn almucero" /></a>&nbsp;&nbsp;<a href="./AGENTS.md"><img width="19.16%" src="./assets/readme/badge-rules.svg" alt="Normas AGENTS.md" /></a>&nbsp;&nbsp;<a href="./docs/integraciones.md"><img width="19.16%" src="./assets/readme/badge-docs.svg" alt="Guía de integraciones" /></a></p>

<br/>

<!-- 01 · Vista previa -->
<p align="center"><img width="100%" src="./assets/readme/sec-01-preview.svg" alt="01 · Vista previa" /></p>
<p align="center"><a href="https://almucero.github.io/CV/"><img width="100%" src="./preview-desktop.png" alt="Vista previa del CV web interactivo en escritorio (modo oscuro)" /></a><br/><a href="https://almucero.github.io/CV/"><img width="49.45%" src="./assets/readme/btn-open-cv.svg" alt="Abrir web publicada en almucero.github.io/CV" /></a>&nbsp;&nbsp;<a href="./js/data.js"><img width="49.45%" src="./assets/readme/btn-open-data.svg" alt="Ver fuente única de contenido en js/data.js" /></a></p>
<p align="center"><img width="100%" src="./assets/readme/preview-responsive.png" alt="Vistas adicionales del CV web: modo claro en escritorio, tablet (834px) y móvil (390px)" /></p>

<br/>

<!-- 02 · Qué es y qué contiene -->
<p align="center"><img width="100%" src="./assets/readme/sec-02-overview.svg" alt="02 · Qué es y qué contiene" /></p>
<p align="center"><img width="100%" src="./assets/readme/card-about-repo.svg" alt="Aplicación web estática que aloja el CV interactivo bilingüe (ES/EN) de Álvaro Jiménez Muñoz en GitHub Pages desde main. Secciones: Perfil, Experiencia, Proyectos, Formación, Stack y Certificados. Tecnología: HTML5, CSS3, JavaScript Vanilla, SVG y GitHub Pages." /></p>
<p align="center"><img width="100%" src="./assets/readme/card-features.svg" alt="Funcionalidades: bilingüe ES/EN deslizante, tema claro/oscuro con onda circular y doble retrato, exportación PDF/A4 en 2 páginas, navegación fija con progreso SVG, drawer/filtros suaves y despliegue directo en GitHub Pages." /></p>

<br/>

<!-- 03 · Estructura y arquitectura -->
<p align="center"><img width="100%" src="./assets/readme/sec-03-arch.svg" alt="03 · Estructura y arquitectura" /></p>
<p align="center"><img width="100%" src="./assets/readme/card-architecture.svg" alt="Mapa del repositorio Almucero/CV: index.html, css/styles.css, js/data.js, js/app.js, assets/, config/ y scripts/, AGENTS.md y docs/, y private/ ignorado por gitignore." /><br/><a href="./AGENTS.md"><img width="49.45%" src="./assets/readme/btn-view-agents.svg" alt="Leer normas de mantenimiento en AGENTS.md" /></a>&nbsp;&nbsp;<a href="./docs/integraciones.md"><img width="49.45%" src="./assets/readme/btn-view-docs.svg" alt="Guía de GitHub y LinkedIn MCP en docs/integraciones.md" /></a></p>

<br/>

<!-- 04 · Cómo ejecutarlo y actualizarlo -->
<p align="center"><img width="100%" src="./assets/readme/sec-04-usage.svg" alt="04 · Cómo ejecutarlo y actualizarlo" /></p>
<p align="center"><img width="100%" src="./assets/readme/card-run.svg" alt="Comandos para clonar, servir en local en localhost:8080, exportar a PDF/A4, actualizar js/data.js y comprobar el entorno con scripts/check-setup.ps1." /></p>

<details>
<summary>Ver comandos copiables (ejecución local y comprobación)</summary>

```bash
# Clonar y servir en local (sin build step ni dependencias)
git clone https://github.com/Almucero/CV.git && cd CV
python -m http.server 8080    # alternativa: npx serve .
```

```powershell
# Comprobar entorno local (Git, gh CLI y LinkedIn MCP en Windows)
.\scripts\check-setup.ps1
```

</details>

<br/>

<!-- 05 · Normas de mantenimiento y seguridad -->
<p align="center"><img width="100%" src="./assets/readme/sec-05-rules.svg" alt="05 · Normas de mantenimiento y seguridad" /></p>
<p align="center"><a href="./AGENTS.md"><img width="100%" src="./assets/readme/card-rules.svg" alt="Normas de mantenimiento y seguridad: diseño congelado, privacidad y secretos en repositorio público, verificación previa (consola, CSS1Compat, responsive y PDF A4 de 2 páginas) y reglas multi-IDE e integraciones." /></a></p>

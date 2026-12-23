# CLAUDE.md — `Almucero/CV`

Lee y cumple íntegramente [`AGENTS.md`](./AGENTS.md) antes de modificar cualquier archivo de este repositorio.

Reglas clave:
- **Solo contenido, diseño congelado:** este CV web (GitHub Pages: `https://almucero.github.io/CV/`) ya tiene cerrados su diseño, estructura de 6 secciones, barra lateral, `.nav-dock` con borde SVG horizontal difuminado, paleta claro/oscuro, animaciones (`View Transitions` en onda circular, indicadores deslizantes, `animateFilterRender` en certificaciones) y maquetación A4 de **2 páginas**. No modifiques `css/styles.css` ni `js/app.js` salvo petición explícita del propietario.
- **Dónde editar datos:** `js/data.js` (paridad estricta `i18n.es` / `i18n.en`), `assets/certificates/` (PDFs públicos verificados) y las tablas resumen de `README.md` (y `.contact-table` en `index.html` solo si cambian los datos de contacto).
- **Verificación tras editar datos:** evita filas de 1 etiqueta huérfana en `Proyectos` y `Stack`, conserva simetría `2×4` en `softSkills` / `interests`, `0` errores, sin desbordamiento horizontal y **2 páginas A4** en `@media print`.
- **Privacidad y LinkedIn MCP:** repositorio público (sin secretos, tokens, `.env` ni `private/`). El MCP `mcp-server-linkedin` es de solo lectura para campos del perfil.
- **Perfil hermano `Almucero/Almucero`:** al sincronizar datos allí, sigue su propio `AGENTS.md` (solo contenido, `scripts/build_stack.py` para el stack).

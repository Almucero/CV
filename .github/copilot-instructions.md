# GitHub Copilot & IDE Agent Instructions — `Almucero/CV`

Antes de realizar cualquier edición en este repositorio, **lee y cumple íntegramente [`AGENTS.md`](../AGENTS.md)**.

Resumen obligatorio:
- **Diseño, maquetación y animaciones congelados:** el *Split Editorial Rail*, la barra lateral (`CONTACTO` en tabla + botones debajo, `IDIOMAS`, `ES`/`EN` deslizante, tema con onda circular, `PDF`), el `.nav-dock` con `.nav-shield`/`.nav-halo`/borde SVG de progreso horizontal difuminado, la paleta oscura/clara, las 6 secciones exactas (sin métricas en `01`, sin filtros en `03`, sin contadores en `05`, fechas cuadradas abajo a la izquierda en `06`) y el PDF A4 de **2 páginas** **deben permanecer intactos**.
- **Actualizaciones futuras (experiencia, estudios, proyectos, certificaciones, LinkedIn):** edita **únicamente el contenido** en `js/data.js` (manteniendo paridad exacta entre `i18n.es` e `i18n.en`), añade PDFs públicos sin datos sensibles en `assets/certificates/`, actualiza `README.md` si procede y toca `index.html` solo si cambian datos de `CONTACTO`.
- **Equilibrio visual al editar `js/data.js`:** evita filas huérfanas de 1 sola etiqueta en `Proyectos` y `Stack`, y mantén el mismo número de ítems en `softSkills` e `interests` (`2×4` en ES y EN).
- **Seguridad (repo público):** nunca subas cookies (`li_at`), tokens, `.env`, datos de `~/.linkedin-mcp/` ni documentos privados (`private/`).
- **Sincronización con `Almucero/Almucero`:** respeta estrictamente el `AGENTS.md` del repositorio hermano (solo texto/cifras/fechas/enlaces y `scripts/build_stack.py`).

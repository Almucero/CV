# AGENTS.md — Instrucciones del repositorio CV

Este repositorio (`Almucero/CV`) es **público**. Reglas clave para agentes que trabajen aquí:

1. **Seguridad y privacidad (crítico)**
   - Nunca subas ni escribas en archivos versionados cookies (`li_at`), tokens, archivos `.env`, datos de `~/.linkedin-mcp/`, rutas absolutas con secretos ni exportaciones privadas.
   - Cualquier borrador sensible (teléfono, dirección, PDFs privados, exports de LinkedIn) debe ir dentro de `private/` (ignorado por `.gitignore`) o fuera del repo.

2. **Conexión con GitHub**
   - Gestionada mediante `gh` CLI (autenticado en local como `Almucero`).
   - Usa `gh` para inspeccionar repos, READMEs, issues, PRs o perfil público.

3. **Conexión con LinkedIn (MCP)**
   - Servidor configurado globalmente en `~/.gemini/config/mcp_config.json`: `mcp-server-linkedin` (`stickerdaniel/linkedin-mcp-server`, versión fijada `4.33.0`, ejecutado vía `uvx`).
   - Plantilla versionada sin credenciales: `config/mcp_config.example.json`.
   - **Límite importante:** este MCP permite leer tu perfil completo (`get_my_profile`), perfiles/empresas/posts/empleos/mensajes, guardar empleos, enviar mensajes y solicitudes de conexión, pero **NO permite editar campos del perfil de LinkedIn** (titular, acerca de, experiencia, educación, aptitudes).
   - Para cambios de perfil: redáctalos y versiónalos primero en `cv/` para revisarlos con el usuario; después se aplican manualmente en LinkedIn (o con asistencia en navegador bajo confirmación explícita).

4. **Verificación**
   - Si una herramienta de LinkedIn falla por falta de sesión, indica al usuario ejecutar `scripts\linkedin-login.ps1` (o `--import-from-browser auto`) y comprobar con `scripts\linkedin-status.ps1`.

5. **Sincronización con el perfil de GitHub (`Almucero/Almucero`)**
   - Cuando se actualice información profesional o académica aquí (o desde LinkedIn) y deba reflejarse en el repositorio hermano `Almucero/Almucero`, **lee y respeta estrictamente su `AGENTS.md`**: su diseño, estructura, distribución, bordes animados (`#borderGrad`), proporciones y número de tarjetas son **inmutables**; solo debe actualizarse el texto, cifras, fechas o enlaces dentro de las tarjetas existentes (usando `scripts/build_stack.py` para el stack técnico).

# CV — Integración con GitHub y LinkedIn

Repositorio central para gestionar el CV y mantener conectadas las herramientas de **GitHub** y **LinkedIn** desde Antigravity (y cualquier cliente MCP compatible).

> **Importante:** Este repositorio es **público**. Nunca subas cookies (`li_at`), tokens, `.env`, sesiones de navegador (`~/.linkedin-mcp/`), ni datos personales sensibles (esos van en `private/`, excluido en `.gitignore`).

---

## Qué permite (y qué no) cada conexión

| Servicio | Mecanismo | Ver / Leer | Modificar | Notas |
| --- | --- | --- | --- | --- |
| **GitHub** | `gh` CLI (autenticado como `Almucero`) | Repos, perfil, README, issues, PRs, Actions | Crear/editar repos, commits, PRs, issues | Plugin oficial de Antigravity opcional |
| **LinkedIn** | MCP [`stickerdaniel/linkedin-mcp-server`](https://github.com/stickerdaniel/linkedin-mcp-server) `v4.33.0` (vía `uvx`) | Tu perfil completo (`get_my_profile`), perfiles, empresas, posts, empleos, bandeja de entrada | Guardar empleos, enviar mensajes, responder conversaciones, enviar invitaciones | **No edita campos del perfil** (titular, acerca de, experiencia, estudios, etc.) |
| **Edición de perfil LinkedIn** | Manual / navegador asistido | — | Sí, bajo confirmación | La API oficial de LinkedIn no expone endpoints para editar el perfil |

### Por qué se usa `stickerdaniel/linkedin-mcp-server` y no la API oficial

La API oficial de LinkedIn (OAuth 2.0) para aplicaciones estándar solo ofrece:
- Lectura básica de identidad (`openid`, `profile`, `email`: nombre, foto, email).
- Publicación y borrado de posts (`w_member_social`).

No permite leer experiencia/educación/aptitudes ni modificar ningún campo del perfil. `stickerdaniel/linkedin-mcp-server` (Apache-2.0) funciona en local con tu propia sesión de navegador y sí permite leer tu perfil completo, consultar empleos y gestionar mensajes.

> [!WARNING]
> Al usar automatización con tu sesión de navegador en lugar de la API oficial, haz un uso moderado y personal (evita scraping masivo o acciones repetitivas), ya que LinkedIn puede restringir cuentas que infrinjan sus términos de servicio.

---

## Estructura del repositorio

```text
.
├── AGENTS.md                         # Contexto y reglas para agentes IA
├── README.md                         # Esta guía
├── .env.example                      # Variables opcionales del servidor LinkedIn MCP
├── .gitattributes
├── .gitignore                        # Bloquea sesiones, tokens, .env y private/
├── config/
│   └── mcp_config.example.json       # Plantilla segura del servidor MCP (sin secretos)
├── cv/
│   └── README.md                     # Carpeta preparada para fuentes y versiones del CV
└── scripts/
    ├── check-setup.ps1               # Comprueba git, gh, uvx, MCP config y sesión
    ├── linkedin-login.ps1            # Inicia sesión o importa sesión del navegador
    └── linkedin-status.ps1           # Comprueba si la sesión de LinkedIn sigue activa
```

---

## Puesta en marcha

### 1. GitHub

Comprueba que `gh` está instalado y autenticado:

```powershell
gh auth status
```

Si entras desde un equipo nuevo:

```powershell
gh auth login
```

### 2. LinkedIn MCP (`uvx` + versión fija `4.33.0`)

1. Instala `uv` (incluye `uvx`):

   ```powershell
   winget install --id=astral-sh.uv -e
   ```

2. Añade el bloque de [`config/mcp_config.example.json`](config/mcp_config.example.json) a tu configuración global de Antigravity (`~/.gemini/config/mcp_config.json`):

   ```json
   {
     "mcpServers": {
       "mcp-server-linkedin": {
         "command": "uvx",
         "args": ["mcp-server-linkedin==4.33.0", "--transport", "stdio"],
         "env": {
           "UV_HTTP_TIMEOUT": "300"
         }
       }
     }
   }
   ```

   *(En este equipo ya está enganchado en `~/.gemini/config/mcp_config.json`. Reinicia Antigravity si es la primera vez tras instalar `uv` para que recargue las herramientas MCP.)*

3. Inicia sesión en LinkedIn (la sesión se guarda en `~/.linkedin-mcp/`, **fuera del repo**):

   ```powershell
   # Opción A: abrir navegador para iniciar sesión manualmente (recomendado si usas 2FA/CAPTCHA)
   .\scripts\linkedin-login.ps1

   # Opción B: reutilizar la sesión de un navegador Chromium ya iniciado en local
   .\scripts\linkedin-login.ps1 -ImportFromBrowser
   ```

4. Comprueba que todo está listo:

   ```powershell
   .\scripts\check-setup.ps1
   ```

---

## Cómo actualizar la versión fijada

La versión está fijada en `4.33.0` (sin autoactualización) para controlar cuándo se descarga código nuevo. Para actualizarla:

1. Revisa las notas de la nueva versión en [releases de `stickerdaniel/linkedin-mcp-server`](https://github.com/stickerdaniel/linkedin-mcp-server/releases).
2. Cambia `4.33.0` por la nueva versión en:
   - `~/.gemini/config/mcp_config.json`
   - `config/mcp_config.example.json`
   - `scripts/linkedin-login.ps1`, `scripts/linkedin-status.ps1` y `scripts/check-setup.ps1` (o pásales `-Version <nueva>`).
3. Reinicia Antigravity para que reconecte el servidor MCP.

---

## Alternativa futura: API oficial de LinkedIn

Si en algún momento necesitas publicar posts de forma oficial (`w_member_social`) sin automatizar el navegador, puedes crear una app en el [LinkedIn Developer Portal](https://www.linkedin.com/developers/) y usar un servidor MCP basado en OAuth 2.0 (como `souravdasbiswas/linkedin-mcp-server` o `Dishant27/linkedin-mcp-server`).

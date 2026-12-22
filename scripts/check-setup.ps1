param(
    [string]$Version = "4.33.0"
)

$ErrorActionPreference = "Continue"

$machinePath = [System.Environment]::GetEnvironmentVariable("Path", "Machine")
$userPath = [System.Environment]::GetEnvironmentVariable("Path", "User")
$env:Path = "$machinePath;$userPath"

Write-Host "=== Verificacion del entorno CV (GitHub + LinkedIn MCP) ==="
Write-Host ""

# Git
$git = Get-Command git -ErrorAction SilentlyContinue
if ($git) {
    Write-Host "[OK] git: $(git --version)"
    $remote = git remote get-url origin 2>$null
    if ($remote) {
        Write-Host "[OK] origin: $remote"
    } else {
        Write-Host "[WARN] Sin remoto git 'origin' configurado."
    }
} else {
    Write-Host "[ERROR] git no encontrado."
}

# GitHub CLI
$gh = Get-Command gh -ErrorAction SilentlyContinue
if ($gh) {
    Write-Host "[OK] gh: $((gh --version | Select-Object -First 1))"
    gh auth status 2>&1 | ForEach-Object { Write-Host "     $_" }
} else {
    Write-Host "[ERROR] GitHub CLI (gh) no encontrado."
}

Write-Host ""

# uv / uvx
$uvx = Get-Command uvx -ErrorAction SilentlyContinue
if ($uvx) {
    Write-Host "[OK] uvx: $(uvx --version) ($($uvx.Source))"
} else {
    Write-Host "[ERROR] uvx no encontrado. Instala con: winget install --id=astral-sh.uv -e"
}

# Antigravity global MCP config
$mcpConfigPath = Join-Path $env:USERPROFILE ".gemini\config\mcp_config.json"
if (Test-Path $mcpConfigPath) {
    try {
        $cfg = Get-Content $mcpConfigPath -Raw | ConvertFrom-Json
        if ($cfg.mcpServers -and $cfg.mcpServers.'mcp-server-linkedin') {
            Write-Host "[OK] MCP global configurado en $mcpConfigPath (mcp-server-linkedin)."
        } else {
            Write-Host "[WARN] $mcpConfigPath existe, pero no define 'mcp-server-linkedin'."
        }
    } catch {
        Write-Host "[ERROR] No se pudo parsear ${mcpConfigPath}: $($_.Exception.Message)"
    }
} else {
    Write-Host "[WARN] No existe $mcpConfigPath"
}

# LinkedIn session check
Write-Host ""
$sessionDir = Join-Path $env:USERPROFILE ".linkedin-mcp"
if (Test-Path $sessionDir) {
    Write-Host "[OK] Directorio de sesion local encontrado: $sessionDir"
} else {
    Write-Host "[WARN] Aun no existe sesion local en $sessionDir. Ejecuta scripts\linkedin-login.ps1."
}

if ($uvx) {
    Write-Host ""
    Write-Host "Comprobando sesion con mcp-server-linkedin==$Version --status ..."
    $env:UV_HTTP_TIMEOUT = "300"
    & $uvx.Source "mcp-server-linkedin==$Version" --status 2>&1 | ForEach-Object { Write-Host "     $_" }
}

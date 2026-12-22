param(
    [string]$Version = "4.33.0",
    [switch]$ImportFromBrowser,
    [string]$Browser = "auto"
)

$ErrorActionPreference = "Stop"

# Refresh PATH so uv/uvx installed in this user profile are visible
$machinePath = [System.Environment]::GetEnvironmentVariable("Path", "Machine")
$userPath = [System.Environment]::GetEnvironmentVariable("Path", "User")
$env:Path = "$machinePath;$userPath"
$env:UV_HTTP_TIMEOUT = "300"

$uvx = Get-Command uvx -ErrorAction SilentlyContinue
if (-not $uvx) {
    Write-Error "uvx no esta instalado o no esta en PATH. Instala uv con: winget install --id=astral-sh.uv -e"
    exit 1
}

$packageSpec = "mcp-server-linkedin==$Version"

if ($ImportFromBrowser) {
    Write-Host "Importando sesion de LinkedIn desde navegador ($Browser) con $packageSpec..."
    & $uvx.Source $packageSpec --import-from-browser $Browser
} else {
    Write-Host "Abriendo navegador para iniciar sesion en LinkedIn con $packageSpec..."
    Write-Host "La sesion se guarda localmente en ~/.linkedin-mcp/ (fuera de este repositorio)."
    & $uvx.Source $packageSpec --login
}

exit $LASTEXITCODE

param(
    [string]$Version = "4.33.0"
)

$ErrorActionPreference = "Stop"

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
Write-Host "Comprobando estado de sesion LinkedIn MCP ($packageSpec)..."
& $uvx.Source $packageSpec --status
exit $LASTEXITCODE

# PACK EASY SKILLS - instalador Windows (PowerShell)
# Copia este pack para a pasta global de skills do Claude Code.

$ErrorActionPreference = 'Stop'

$src  = $PSScriptRoot
$dest = Join-Path $env:USERPROFILE '.claude\skills\pack-easy-skills'

Write-Host ""
Write-Host "=== PACK EASY SKILLS - instalacao ===" -ForegroundColor Green
Write-Host "Origem : $src"
Write-Host "Destino: $dest"
Write-Host ""

if ($src -eq $dest) {
    Write-Host "O pack ja esta instalado no destino global. Nada a fazer." -ForegroundColor Yellow
    return
}

$skillsDir = Split-Path $dest -Parent
if (-not (Test-Path $skillsDir)) {
    New-Item -ItemType Directory -Path $skillsDir -Force | Out-Null
}

if (Test-Path $dest) {
    Write-Host "Ja existe uma versao instalada. Substituindo..." -ForegroundColor Yellow
    Remove-Item -Recurse -Force $dest
}

Copy-Item -Recurse -Force $src $dest

# registra a statusline Easy Market no rodape (idempotente, com backup)
$node = Get-Command node -ErrorAction SilentlyContinue
if ($node) {
    node (Join-Path $dest 'install-statusline.mjs')
} else {
    Write-Host "Aviso: Node nao encontrado — statusline nao registrada." -ForegroundColor Yellow
    Write-Host "Instale o Node e rode: node `"$(Join-Path $dest 'install-statusline.mjs')`""
}

Write-Host ""
Write-Host "Instalado com sucesso." -ForegroundColor Green
Write-Host "Reinicie o Claude Code e digite: /pack-easy-skills"
Write-Host ""

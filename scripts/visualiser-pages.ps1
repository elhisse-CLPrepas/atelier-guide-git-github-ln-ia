param(
    [ValidateRange(1024, 65535)][int]$Port = 4173,
    [switch]$NoBrowser,
    [switch]$VerifyOnly
)
$ErrorActionPreference = 'Stop'
try {
    if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
        throw 'Node.js est absent du PATH. Installez Node.js 22.12 ou ulterieur, puis relancez ce fichier.'
    }
    $previewScript = Join-Path $PSScriptRoot 'preview-pages.mjs'
    $previewArgs = @($previewScript, '--port', "$Port")
    if ($NoBrowser) { $previewArgs += '--no-open' }
    if ($VerifyOnly) { $previewArgs += @('--verify-only', '--no-open') }
    & node @previewArgs
    exit $LASTEXITCODE
} catch {
    Write-Host $_.Exception.Message -ForegroundColor Red
    exit 1
}

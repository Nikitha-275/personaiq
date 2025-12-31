$ErrorActionPreference = "Stop"

# Change to the script's directory
Set-Location $PSScriptRoot

Write-Host "Starting PersonaIQ Server..." -ForegroundColor Green
Write-Host "Command: python -m backend.main" -ForegroundColor Gray
Write-Host "--------------------------------" -ForegroundColor Gray

try {
    python -m backend.main
}
catch {
    Write-Host "Server failed to start!" -ForegroundColor Red
    Write-Host $_
    Read-Host "Press Enter to exit"
}

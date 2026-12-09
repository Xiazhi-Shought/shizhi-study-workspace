$ErrorActionPreference = 'Stop'
$studyNode = (Get-Command node -ErrorAction SilentlyContinue).Source
if (-not $studyNode) { Write-Host 'Install Node.js 22+ and run npm install first.'; Read-Host 'Press Enter'; exit 1 }
if (-not (Test-Path -LiteralPath $studyNode)) { Write-Host 'Node.js not found. You can open index.html directly.'; Read-Host 'Press Enter'; exit 1 }
try { $studyResponse = Invoke-WebRequest -Uri 'http://127.0.0.1:4173' -UseBasicParsing -TimeoutSec 2; $studyRunning = $studyResponse.Content -match 'YOUR STUDY SPACE' } catch { $studyRunning = $false }
if (-not $studyRunning) { Start-Process -FilePath $studyNode -ArgumentList ('"' + (Join-Path $PSScriptRoot 'server.cjs') + '"') -WorkingDirectory $PSScriptRoot -WindowStyle Hidden; Start-Sleep -Seconds 1 }
Start-Process 'http://127.0.0.1:4173'

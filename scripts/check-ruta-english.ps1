$nodePath = "C:\Users\Alber\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"

if (-not (Test-Path $nodePath)) {
  Write-Error "Bundled Node runtime was not found at $nodePath"
  exit 1
}

$filesToCheck = @(
  "src\server.js",
  "public\app.js",
  "src\data\curriculum.js",
  "src\data\placement-quiz.js",
  "src\data\research.js",
  "src\services\placement-service.js",
  "src\services\progression-service.js"
)

foreach ($relativePath in $filesToCheck) {
  $fullPath = Join-Path $PSScriptRoot "..\$relativePath"

  if (-not (Test-Path $fullPath)) {
    Write-Error "Missing file: $fullPath"
    exit 1
  }

  & $nodePath --check $fullPath

  if ($LASTEXITCODE -ne 0) {
    exit $LASTEXITCODE
  }
}

Write-Host "Ruta English syntax check passed."

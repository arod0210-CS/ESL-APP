$nodePath = "C:\Users\Alber\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
$serverPath = Join-Path $PSScriptRoot "..\src\server.js"

if (-not (Test-Path $nodePath)) {
  Write-Error "Bundled Node runtime was not found at $nodePath"
  exit 1
}

if (-not (Test-Path $serverPath)) {
  Write-Error "Server entrypoint was not found at $serverPath"
  exit 1
}

& $nodePath $serverPath

$portable = Join-Path $env:LOCALAPPDATA "nodejs-portable\node-v22.18.0-win-x64"
if (Test-Path (Join-Path $portable "node.exe")) {
  $env:PATH = "$portable;" + $env:PATH
}

Set-Location $PSScriptRoot
if (-not (Test-Path "node_modules")) {
  npm install
}
npm run dev

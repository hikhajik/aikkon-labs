# Start NeuroStack AI dev server (Next.js on port 3000)
Set-Location $PSScriptRoot\..

if (-not (Test-Path node_modules)) {
    Write-Host "Installing dependencies..."
    npm install
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}

Write-Host "Starting dev server at http://localhost:3000 ..."
npm run dev

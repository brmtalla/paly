# Renders the App Store screenshots at 1290 x 2796 — "iPhone with Dynamic
# Island (large display)". App Store Connect scales that down for every
# smaller required size, so this is the only set that needs exporting.
#
#   powershell -ExecutionPolicy Bypass -File app-store-screenshots/v2-source/export.ps1

$ErrorActionPreference = 'Stop'

$Width = 1290
$Height = 2796

$shotNames = @(
  '01-texted-back-to-you',
  '02-answers-from-your-slides',
  '03-drop-in-a-deck',
  '04-in-daily-pieces',
  '05-before-the-exam-does',
  '06-know-what-to-study-today',
  '07-every-class-in-one-place'
)

$sourceDir = $PSScriptRoot
$outputDir = Join-Path (Split-Path -Parent $sourceDir) 'v2'
$htmlPath = Join-Path $sourceDir 'index.html'
New-Item -ItemType Directory -Force -Path $outputDir | Out-Null

$edge = (Get-Command msedge.exe -ErrorAction SilentlyContinue | Select-Object -ExpandProperty Source -First 1)
if (-not $edge) {
  $edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
}
if (-not (Test-Path -LiteralPath $edge)) {
  throw 'Microsoft Edge was not found. Install Edge or update export.ps1 with a browser path.'
}

Add-Type -AssemblyName System.Drawing

for ($i = 0; $i -lt $shotNames.Count; $i++) {
  $shotNumber = $i + 1
  $outPath = Join-Path $outputDir "$($shotNames[$i]).png"
  $url = ([Uri]$htmlPath).AbsoluteUri + "?shot=$shotNumber"

  & $edge `
    --headless=new `
    --disable-gpu `
    --disable-extensions `
    --hide-scrollbars `
    --no-first-run `
    --allow-file-access-from-files `
    --force-device-scale-factor=1 `
    --virtual-time-budget=4000 `
    --window-size=$Width,$Height `
    "--screenshot=$outPath" `
    $url | Out-Null

  if (-not (Test-Path -LiteralPath $outPath)) {
    throw "$($shotNames[$i]).png was not produced."
  }

  $image = [System.Drawing.Image]::FromFile($outPath)
  try {
    if ($image.Width -ne $Width -or $image.Height -ne $Height) {
      throw "$($shotNames[$i]).png exported at $($image.Width)x$($image.Height), expected ${Width}x${Height}."
    }
  } finally {
    $image.Dispose()
  }

  Write-Host "  $($shotNames[$i]).png"
}

Write-Host "Exported $($shotNames.Count) screenshots at ${Width}x${Height} to $outputDir"

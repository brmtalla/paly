# Renders the App Store product page header at 3840 x 1646 (21:9).
#
# Apple requires PNG with no alpha channel for this placement, so the
# script asserts both the dimensions and the colour type before it
# reports success.
#
#   powershell -ExecutionPolicy Bypass -File app-store-screenshots/header-source/export.ps1
#
# Pass -Guides to also write a copy with the art safe area outlined, for
# checking the composition. That copy is not an upload.

param([switch]$Guides)

$ErrorActionPreference = 'Stop'

$Width = 3840
$Height = 1646

$sourceDir = $PSScriptRoot
$outputDir = Join-Path (Split-Path -Parent $sourceDir) 'header'
$htmlPath = Join-Path $sourceDir 'index.html'
New-Item -ItemType Directory -Force -Path $outputDir | Out-Null

$edge = (Get-Command msedge.exe -ErrorAction SilentlyContinue | Select-Object -ExpandProperty Source -First 1)
if (-not $edge) {
  $edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
}
if (-not (Test-Path $edge)) {
  throw "Microsoft Edge not found at $edge"
}

Add-Type -AssemblyName System.Drawing

$targets = @(@{ Name = 'product-page-header'; Query = '' })
if ($Guides) {
  $targets += @{ Name = 'product-page-header-GUIDES'; Query = '?guides' }
}

foreach ($t in $targets) {
  $outPath = Join-Path $outputDir ($t.Name + '.png')
  if (Test-Path $outPath) { Remove-Item $outPath -Force }

  $url = ([Uri]$htmlPath).AbsoluteUri + $t.Query

  # No stderr redirect here: in Windows PowerShell 5.1 redirecting a native
  # command's stderr raises NativeCommandError and aborts under
  # $ErrorActionPreference = 'Stop', even when Edge exits 0.
  & $edge --headless=new --disable-gpu --disable-extensions --hide-scrollbars `
    --no-first-run --allow-file-access-from-files --force-device-scale-factor=1 `
    --virtual-time-budget=5000 `
    --window-size=$Width,$Height "--screenshot=$outPath" $url | Out-Null

  if (-not (Test-Path $outPath)) {
    throw "Edge did not produce $outPath"
  }

  $img = [System.Drawing.Image]::FromFile($outPath)
  $w = $img.Width; $h = $img.Height
  $img.Dispose()
  if ($w -ne $Width -or $h -ne $Height) {
    throw "$($t.Name): expected ${Width}x${Height}, got ${w}x${h}"
  }

  # IHDR colour type 2 is 8-bit RGB with no alpha, which is what Apple
  # accepts. Byte 25 of the file is the colour-type field.
  $bytes = [System.IO.File]::ReadAllBytes($outPath)
  $colourType = $bytes[25]
  if ($colourType -ne 2) {
    throw "$($t.Name): PNG colour type $colourType, expected 2 (RGB, no alpha)"
  }

  '{0,-30} {1}x{2}  RGB, no alpha' -f $t.Name, $w, $h
}

"`nWrote to $outputDir"

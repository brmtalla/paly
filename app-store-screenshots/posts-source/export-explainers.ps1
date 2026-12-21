# Renders the explainer carousels (explainers.html).
#
#   powershell -ExecutionPolicy Bypass -File app-store-screenshots/posts-source/export-explainers.ps1 [-Only d] [-Slides e1,f6]
#
# Each slide renders twice: feed (1080x1350, IG/FB) and tall (1080x1920, TikTok).
# Output: app-store-screenshots/posts/explainer-<set>-<n>-<size>.png

param([string]$Only = '', [string]$Slides = '')

$ErrorActionPreference = 'Stop'

$sets = [ordered]@{
  'd' = @{ Name = 'forgetting-curve'; Count = 8 }
  'e' = @{ Name = 'rereading'; Count = 8 }
  'f' = @{ Name = 'leitner-box'; Count = 8 }
  'g' = @{ Name = 'how-it-works'; Count = 8 }
  'h' = @{ Name = 'interleaving'; Count = 8 }
  'i' = @{ Name = 'generation'; Count = 8 }
  'j' = @{ Name = 'review-gap'; Count = 8 }
  'k' = @{ Name = 'habit-66-days'; Count = 8 }
  'l' = @{ Name = 'fresh-start'; Count = 8 }
  'm' = @{ Name = 'week-one'; Count = 8 }
}

$sourceDir = $PSScriptRoot
$outputDir = Join-Path (Split-Path -Parent $sourceDir) 'posts'
$htmlPath = Join-Path $sourceDir 'explainers.html'
New-Item -ItemType Directory -Force -Path $outputDir | Out-Null

$edge = (Get-Command msedge.exe -ErrorAction SilentlyContinue | Select-Object -ExpandProperty Source -First 1)
if (-not $edge) { $edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe' }
if (-not (Test-Path -LiteralPath $edge)) { throw 'Microsoft Edge was not found.' }

Add-Type -AssemblyName System.Drawing
$sizes = @{ feed = @(1080, 1350); tall = @(1080, 1920) }
$n = 0

foreach ($k in $sets.Keys) {
  if ($Only -and $k -ne $Only) { continue }
  $set = $sets[$k]
  for ($i = 1; $i -le $set.Count; $i++) {
    if ($Slides -and -not (($Slides -split ',') -contains "$k$i")) { continue }
    foreach ($size in 'feed', 'tall') {
      $w = $sizes[$size][0]; $h = $sizes[$size][1]
      $name = "explainer-$k-$($set.Name)-$i-$size"
      $outPath = Join-Path $outputDir "$name.png"
      if (Test-Path -LiteralPath $outPath) { Remove-Item -LiteralPath $outPath -Force }
      $url = ([Uri]$htmlPath).AbsoluteUri + "?post=$k$i&size=$size"
      & $edge --headless=new --disable-gpu --disable-extensions --hide-scrollbars `
        --no-first-run --allow-file-access-from-files --force-device-scale-factor=1 `
        --virtual-time-budget=5000 --window-size=$w,$h "--screenshot=$outPath" $url | Out-Null
      if (-not (Test-Path -LiteralPath $outPath)) { throw "$name.png was not produced." }
      $img = [System.Drawing.Image]::FromFile($outPath)
      $ow = $img.Width; $oh = $img.Height; $img.Dispose()
      if ($ow -ne $w -or $oh -ne $h) { throw "$name.png exported at ${ow}x${oh}, expected ${w}x${h}." }
      '{0,-46} {1}x{2}' -f $name, $ow, $oh
      $n++
    }
  }
}
"`n$n slides written to $outputDir"

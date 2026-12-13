# Renders the social profile art.
#
#   powershell -ExecutionPolicy Bypass -File app-store-screenshots/social-source/export.ps1
#
# -Guides also writes copies with the crop-safe regions outlined (the circle
# mask on the avatar, YouTube's centre box). Those copies are for checking
# composition, not for uploading.

param([switch]$Guides)

$ErrorActionPreference = 'Stop'

$assets = @(
  @{ Key = 'avatar';          W = 1024; H = 1024 },
  @{ Key = 'x-header';        W = 1500; H = 500  },
  @{ Key = 'linkedin-banner'; W = 1128; H = 191  },
  @{ Key = 'youtube-art';     W = 2560; H = 1440 }
)

$sourceDir = $PSScriptRoot
$outputDir = Join-Path (Split-Path -Parent $sourceDir) 'social'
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

foreach ($a in $assets) {
  $variants = @(@{ Suffix = ''; Query = '' })
  if ($Guides) { $variants += @{ Suffix = '-GUIDES'; Query = '&guides' } }

  foreach ($v in $variants) {
    $name = $a.Key + $v.Suffix
    $outPath = Join-Path $outputDir "$name.png"
    if (Test-Path -LiteralPath $outPath) { Remove-Item -LiteralPath $outPath -Force }

    $url = ([Uri]$htmlPath).AbsoluteUri + "?asset=$($a.Key)" + $v.Query

    # No stderr redirect: in Windows PowerShell 5.1 redirecting a native
    # command's stderr raises NativeCommandError and aborts under
    # $ErrorActionPreference = 'Stop', even when Edge exits 0.
    & $edge `
      --headless=new `
      --disable-gpu `
      --disable-extensions `
      --hide-scrollbars `
      --no-first-run `
      --allow-file-access-from-files `
      --force-device-scale-factor=1 `
      --virtual-time-budget=5000 `
      --window-size=$($a.W),$($a.H) `
      "--screenshot=$outPath" `
      $url | Out-Null

    if (-not (Test-Path -LiteralPath $outPath)) { throw "$name.png was not produced." }

    $img = [System.Drawing.Image]::FromFile($outPath)
    $w = $img.Width; $h = $img.Height
    $img.Dispose()
    if ($w -ne $a.W -or $h -ne $a.H) {
      throw "$name.png exported at ${w}x${h}, expected $($a.W)x$($a.H)."
    }

    '{0,-26} {1}x{2}' -f "$name.png", $w, $h
  }
}

"`nWrote to $outputDir"

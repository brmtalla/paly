# Renders the social post art.
#
#   powershell -ExecutionPolicy Bypass -File app-store-screenshots/posts-source/export.ps1
#
# Output goes to app-store-screenshots/posts/, named so the carousels sort
# into posting order.

$ErrorActionPreference = 'Stop'

# key = filename stem; the HTML decides the canvas from the post's size.
$posts = [ordered]@{
  'carousel-a-lecture-1' = @{ Key = 'a1'; W = 1080; H = 1350 }
  'carousel-a-lecture-2' = @{ Key = 'a2'; W = 1080; H = 1350 }
  'carousel-a-lecture-3' = @{ Key = 'a3'; W = 1080; H = 1350 }
  'carousel-a-lecture-4' = @{ Key = 'a4'; W = 1080; H = 1350 }
  'carousel-a-lecture-5' = @{ Key = 'a5'; W = 1080; H = 1350 }
  'carousel-b-deadline-1' = @{ Key = 'b1'; W = 1080; H = 1350 }
  'carousel-b-deadline-2' = @{ Key = 'b2'; W = 1080; H = 1350 }
  'carousel-b-deadline-3' = @{ Key = 'b3'; W = 1080; H = 1350 }
  'carousel-b-deadline-4' = @{ Key = 'b4'; W = 1080; H = 1350 }
  'carousel-b-deadline-5' = @{ Key = 'b5'; W = 1080; H = 1350 }
  'carousel-c-habits-1'  = @{ Key = 'c1'; W = 1080; H = 1350 }
  'carousel-c-habits-2'  = @{ Key = 'c2'; W = 1080; H = 1350 }
  'carousel-c-habits-3'  = @{ Key = 'c3'; W = 1080; H = 1350 }
  'carousel-c-habits-4'  = @{ Key = 'c4'; W = 1080; H = 1350 }
  'carousel-c-habits-5'  = @{ Key = 'c5'; W = 1080; H = 1350 }
  'quote-tuesday'        = @{ Key = 'q1'; W = 1080; H = 1350 }
  'quote-night-before'   = @{ Key = 'q2'; W = 1080; H = 1350 }
  'quote-notes-text-me'  = @{ Key = 'q3'; W = 1080; H = 1350 }
  'vertical-notes-text-me' = @{ Key = 'v1'; W = 1080; H = 1920 }
  'vertical-47-slides'     = @{ Key = 'v2'; W = 1080; H = 1920 }
  'vertical-no-deadline'   = @{ Key = 'v3'; W = 1080; H = 1920 }
}

$sourceDir = $PSScriptRoot
$outputDir = Join-Path (Split-Path -Parent $sourceDir) 'posts'
$htmlPath = Join-Path $sourceDir 'index.html'
New-Item -ItemType Directory -Force -Path $outputDir | Out-Null

$edge = (Get-Command msedge.exe -ErrorAction SilentlyContinue | Select-Object -ExpandProperty Source -First 1)
if (-not $edge) { $edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe' }
if (-not (Test-Path -LiteralPath $edge)) {
  throw 'Microsoft Edge was not found. Install Edge or update export.ps1 with a browser path.'
}

Add-Type -AssemblyName System.Drawing

foreach ($name in $posts.Keys) {
  $p = $posts[$name]
  $outPath = Join-Path $outputDir "$name.png"
  if (Test-Path -LiteralPath $outPath) { Remove-Item -LiteralPath $outPath -Force }

  $url = ([Uri]$htmlPath).AbsoluteUri + "?post=$($p.Key)"

  # No stderr redirect: in Windows PowerShell 5.1 that raises
  # NativeCommandError and aborts under $ErrorActionPreference = 'Stop',
  # even when Edge exits 0.
  & $edge --headless=new --disable-gpu --disable-extensions --hide-scrollbars `
    --no-first-run --allow-file-access-from-files --force-device-scale-factor=1 `
    --virtual-time-budget=5000 --window-size=$($p.W),$($p.H) `
    "--screenshot=$outPath" $url | Out-Null

  if (-not (Test-Path -LiteralPath $outPath)) { throw "$name.png was not produced." }

  $img = [System.Drawing.Image]::FromFile($outPath)
  $w = $img.Width; $h = $img.Height
  $img.Dispose()
  if ($w -ne $p.W -or $h -ne $p.H) {
    throw "$name.png exported at ${w}x${h}, expected $($p.W)x$($p.H)."
  }
  '{0,-26} {1}x{2}' -f $name, $w, $h
}

"`n$($posts.Count) posts written to $outputDir"

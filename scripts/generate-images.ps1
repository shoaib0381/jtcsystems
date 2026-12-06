<#
  JTC Systems - brand image generator (Windows PowerShell 5.1+, System.Drawing).
  Writes into src/static/:
    og-image.png          1200x630  Open Graph / Twitter card
    logo.png              512x512   Organization logo (transparent corners)
    apple-touch-icon.png  180x180   iOS home-screen icon (opaque)
  Usage:  powershell -ExecutionPolicy Bypass -File scripts/generate-images.ps1
#>
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$outDir = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..\src\static'))
if (-not (Test-Path $outDir)) { New-Item -ItemType Directory -Force -Path $outDir | Out-Null }

function New-Color([string]$hex, [int]$alpha = 255) {
  $c = [System.Drawing.ColorTranslator]::FromHtml($hex)
  return [System.Drawing.Color]::FromArgb($alpha, $c.R, $c.G, $c.B)
}

function New-RoundedRectPath([single]$x, [single]$y, [single]$w, [single]$h, [single]$r) {
  $p = New-Object System.Drawing.Drawing2D.GraphicsPath
  $d = $r * 2
  $p.AddArc($x, $y, $d, $d, 180, 90)
  $p.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
  $p.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
  $p.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
  $p.CloseFigure()
  return $p
}

function Set-Quality($g) {
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
}

# Draws the brand mark (same geometry as favicon.svg, 64-unit grid) at (x, y) with edge length $size.
function Draw-Mark($g, [single]$x, [single]$y, [single]$size, [bool]$roundedBackground = $true) {
  $s = $size / 64.0
  $bg = New-Object System.Drawing.SolidBrush (New-Color '#1d4ed8')
  if ($roundedBackground) {
    $path = New-RoundedRectPath $x $y $size $size (14 * $s)
    $g.FillPath($bg, $path)
    $path.Dispose()
  } else {
    $g.FillRectangle($bg, $x, $y, $size, $size)
  }
  $bg.Dispose()

  $pen = New-Object System.Drawing.Pen ((New-Color '#ffffff' 115), [single](2.5 * $s))
  $pen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
  $pen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
  $cx = $x + 32 * $s; $cy = $y + 32 * $s
  foreach ($pt in @(@(18, 18), @(46, 18), @(18, 46), @(46, 46))) {
    $g.DrawLine($pen, $cx, $cy, [single]($x + $pt[0] * $s), [single]($y + $pt[1] * $s))
  }
  $g.DrawLine($pen, [single]($x + 18 * $s), $cy, [single]($x + 46 * $s), $cy)
  $g.DrawLine($pen, $cx, [single]($y + 18 * $s), $cx, [single]($y + 46 * $s))
  $pen.Dispose()

  $white = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::White)
  foreach ($pt in @(@(18, 18), @(32, 18), @(46, 18), @(18, 32), @(46, 32), @(18, 46), @(32, 46), @(46, 46))) {
    $r = 4.5 * $s
    $g.FillEllipse($white, [single]($x + $pt[0] * $s - $r), [single]($y + $pt[1] * $s - $r), [single](2 * $r), [single](2 * $r))
  }
  $r = 7 * $s
  $g.FillEllipse($white, [single]($cx - $r), [single]($cy - $r), [single](2 * $r), [single](2 * $r))
  $white.Dispose()
}

function Save-Png($bmp, [string]$name) {
  $file = Join-Path $outDir $name
  $bmp.Save($file, [System.Drawing.Imaging.ImageFormat]::Png)
  Write-Output "wrote $file"
}

# ---------------------------------------------------------------- og-image.png
$bmp = New-Object System.Drawing.Bitmap 1200, 630
$g = [System.Drawing.Graphics]::FromImage($bmp)
Set-Quality $g
$g.Clear((New-Color '#0b1020'))

$accent = New-Object System.Drawing.SolidBrush (New-Color '#1d4ed8')
$g.FillRectangle($accent, 0, 0, 16, 630)
$accent.Dispose()

# Subtle agent-grid texture on the right side.
$dot = New-Object System.Drawing.SolidBrush (New-Color '#1d4ed8' 70)
for ($gx = 920; $gx -le 1160; $gx += 40) {
  for ($gy = 60; $gy -le 460; $gy += 40) { $g.FillEllipse($dot, $gx - 3, $gy - 3, 6, 6) }
}
$dot.Dispose()

Draw-Mark $g 88 78 120

$fmt = New-Object System.Drawing.StringFormat ([System.Drawing.StringFormat]::GenericTypographic)
$fmt.FormatFlags = $fmt.FormatFlags -bor [System.Drawing.StringFormatFlags]::NoWrap

$titleFont = New-Object System.Drawing.Font ('Segoe UI', 84, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$subFont = New-Object System.Drawing.Font ('Segoe UI Semibold', 44, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$footFont = New-Object System.Drawing.Font ('Segoe UI', 26, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)

$whiteBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::White)
$subBrush = New-Object System.Drawing.SolidBrush (New-Color '#c7d2fe')
$footBrush = New-Object System.Drawing.SolidBrush (New-Color '#9fb0d0')

$g.DrawString('JTC Systems', $titleFont, $whiteBrush, 84, 236, $fmt)
$g.DrawString('Predictive Intelligence & Multi-Agent', $subFont, $subBrush, 88, 352, $fmt)
$g.DrawString('Behavioral Simulation Platform', $subFont, $subBrush, 88, 408, $fmt)

$rule = New-Object System.Drawing.Pen ((New-Color '#26324a'), 2)
$g.DrawLine($rule, 88, 512, 1112, 512)
$rule.Dispose()
$g.DrawString(('Synthetic populations ' + [char]0x00B7 + ' Counterfactual testing ' + [char]0x00B7 + ' Decision intelligence'), $footFont, $footBrush, 88, 536, $fmt)

$titleFont.Dispose(); $subFont.Dispose(); $footFont.Dispose()
$whiteBrush.Dispose(); $subBrush.Dispose(); $footBrush.Dispose(); $fmt.Dispose()
$g.Dispose()
Save-Png $bmp 'og-image.png'
$bmp.Dispose()

# ---------------------------------------------------------------- logo.png
$bmp = New-Object System.Drawing.Bitmap 512, 512, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($bmp)
Set-Quality $g
$g.Clear([System.Drawing.Color]::Transparent)
Draw-Mark $g 0 0 512
$g.Dispose()
Save-Png $bmp 'logo.png'
$bmp.Dispose()

# ---------------------------------------------------------------- apple-touch-icon.png
$bmp = New-Object System.Drawing.Bitmap 180, 180, ([System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
$g = [System.Drawing.Graphics]::FromImage($bmp)
Set-Quality $g
Draw-Mark $g 0 0 180 $false
$g.Dispose()
Save-Png $bmp 'apple-touch-icon.png'
$bmp.Dispose()

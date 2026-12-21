$ErrorActionPreference = "Stop"

$ffmpeg = "C:\Users\GowthamGadde\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg.Essentials_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.0.2-essentials_build\bin\ffmpeg.exe"
$ffprobe = "C:\Users\GowthamGadde\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg.Essentials_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.0.2-essentials_build\bin\ffprobe.exe"

$root = Split-Path -Parent $PSScriptRoot
$srcRoot = Join-Path $root "videos"
$outFull = Join-Path $root "public\media\full"
$outLoop = Join-Path $root "public\media\loops"
$outPoster = Join-Path $root "public\media\posters"

New-Item -ItemType Directory -Force -Path $outFull, $outLoop, $outPoster | Out-Null

$map = @(
  @{ Src = "Main Showreel 2026.mp4"; Slug = "main-showreel-2026" },
  @{ Src = "2D Explainer's\Character click 01.mp4"; Slug = "character-click-01" },
  @{ Src = "2D Explainer's\Star Animation.mp4"; Slug = "star-animation" },
  @{ Src = "2D Explainer's\The Blueprint of life Final.mp4"; Slug = "blueprint-of-life" },
  @{ Src = "2D Explainer's\The Creative Edge of tomorrow 001.mp4"; Slug = "creative-edge-of-tomorrow" },
  @{ Src = "AI\Coke Add.mp4"; Slug = "coke-ad" },
  @{ Src = "For Loop Showup\Cruel Intern.mp4"; Slug = "cruel-intern" },
  @{ Src = "For Loop Showup\For Loop Showup.mp4"; Slug = "for-loop-showup" },
  @{ Src = "Podcast Edits\A16z Trailer 01.mp4"; Slug = "a16z-trailer" },
  @{ Src = "Podcast Edits\Video 1.mp4"; Slug = "podcast-video-1" },
  @{ Src = "Podcast Edits\Video 2.mp4"; Slug = "podcast-video-2" },
  @{ Src = "Reels\2&20 Reels.mp4"; Slug = "220-reels" },
  @{ Src = "Reels\Final Reels 3.1.mp4"; Slug = "final-reels-3-1" },
  @{ Src = "Reels\Greylock Final 1.mp4"; Slug = "greylock" },
  @{ Src = "Reels\Higgsfileld 01.mp4"; Slug = "higgsfield" },
  @{ Src = "Reels\Insight Partners Draft 1.mp4"; Slug = "insight-partners" },
  @{ Src = "Reels\The Koerner Podcast FInal 02.mp4"; Slug = "koerner-podcast" },
  @{ Src = "SAAS Animations\BB Out 2.mp4"; Slug = "bb-out-2" },
  @{ Src = "SAAS Animations\Branding Beez Motion Graphics 004.mp4"; Slug = "branding-beez" },
  @{ Src = "SAAS Animations\GO KACHERI LOGO 01.mp4"; Slug = "go-kacheri-logo" },
  @{ Src = "SAAS Animations\Hook Part.mp4"; Slug = "hook-part" },
  @{ Src = "Documentry\1.mp4"; Slug = "documentary-01" },
  @{ Src = "Documentry\2.mp4"; Slug = "documentary-02" }
)

foreach ($item in $map) {
  $input = Join-Path $srcRoot $item.Src
  $slug = $item.Slug
  if (-not (Test-Path $input)) {
    Write-Host "MISSING $input"
    continue
  }

  $probe = & $ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "$input"
  $durationRaw = & $ffprobe -v error -show_entries format=duration -of csv=p=0 "$input"
  $parts = ($probe | Select-Object -First 1).ToString().Split(",")
  $width = [int]$parts[0]
  $height = [int]$parts[1]
  $duration = [double]$durationRaw
  if ($duration -le 0) { $duration = 8 }
  $vertical = $height -gt $width

  $fullScale = if ($vertical) { "scale=-2:1920" } else { "scale=1920:-2" }
  $loopScale = if ($vertical) { "scale=-2:1280" } else { "scale=1280:-2" }

  $fullOut = Join-Path $outFull "$slug.mp4"
  $loopOut = Join-Path $outLoop "$slug.mp4"
  $posterOut = Join-Path $outPoster "$slug.webp"

  Write-Host "ENCODE $slug ($width x $height, $([math]::Round($duration,1))s)"

  & $ffmpeg -y -i "$input" -vf $fullScale -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$fullOut"

  $loopStart = [math]::Min(2.0, [math]::Max(0, $duration * 0.15))
  $loopDur = [math]::Min(8.0, [math]::Max(1.5, $duration - $loopStart))
  & $ffmpeg -y -ss $loopStart -t $loopDur -i "$input" -vf $loopScale -an -c:v libx264 -preset medium -crf 22 -pix_fmt yuv420p -movflags +faststart "$loopOut"

  $posterAt = [math]::Min(1.2, [math]::Max(0.2, $duration * 0.2))
  & $ffmpeg -y -ss $posterAt -i "$input" -frames:v 1 -vf $loopScale -c:v libwebp -quality 90 "$posterOut"
}

Write-Host "DONE"
Get-ChildItem $outFull, $outLoop, $outPoster | Select-Object Directory, Name, @{N='MB';E={[math]::Round($_.Length/1MB,2)}}

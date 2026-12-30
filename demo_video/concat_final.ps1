$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Manifest = Get-Content (Join-Path $Root "manifest.json") -Raw -Encoding UTF8 | ConvertFrom-Json
$OutMp4 = [System.IO.Path]::GetFullPath((Join-Path $Root $Manifest.output_video))
$OutSrt = [System.IO.Path]::GetFullPath((Join-Path $Root $Manifest.output_srt))
$Ambient = Join-Path $Root "ambient_bed.wav"

function Fmt-Srt([double]$t) {
  $ms = [int][Math]::Round($t * 1000)
  $h = [Math]::Floor($ms / 3600000); $ms = $ms % 3600000
  $m = [Math]::Floor($ms / 60000);   $ms = $ms % 60000
  $s = [Math]::Floor($ms / 1000);    $ms = $ms % 1000
  return ("{0:00}:{1:00}:{2:00},{3:000}" -f $h, $m, $s, $ms)
}

$ConcatLines = @()
$SrtLines = @()
$t = 0.0
$idx = 1

foreach ($sc in $Manifest.scenes) {
  $segPath = Join-Path $Root "scenes\$sc\out.mp4"
  if (-not (Test-Path $segPath)) { throw "Missing rendered scene: $segPath (run build_scene.ps1 -Scene $sc first)" }
  $dur = [double](ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 $segPath)
  $ConcatLines += "file 'scenes/$sc/out.mp4'"

  $subFile = Join-Path $Root "scenes\$sc\subtitle.txt"
  if (Test-Path $subFile) {
    $subText = (Get-Content $subFile -Raw -Encoding UTF8).Trim()
    if ($subText) {
      $SrtLines += "$idx`n$(Fmt-Srt ($t + 0.40)) --> $(Fmt-Srt ($t + $dur - 0.35))`n$subText`n"
      $idx++
    }
  }
  $t += $dur
}

$ConcatTxt = Join-Path $Root "concat.txt"
[System.IO.File]::WriteAllLines($ConcatTxt, $ConcatLines, (New-Object System.Text.UTF8Encoding($false)))
[System.IO.File]::WriteAllText($OutSrt, ($SrtLines -join "`n"), (New-Object System.Text.UTF8Encoding($false)))

$Joined = Join-Path $Root "joined_raw.mp4"
Push-Location $Root
try {
  # Fast lossless video+audio stitch (-c copy, ~1-2 seconds!)
  ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i concat.txt -c copy -movflags +faststart $Joined
  $TotalDur = [double](ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 $Joined)
  $TotalStr = $TotalDur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture)
  $FadeOut = [Math]::Max(0, $TotalDur - 2.2).ToString('F3',[Globalization.CultureInfo]::InvariantCulture)

  if (Test-Path $Ambient) {
    $fc = "[1:a]atrim=0:${TotalStr},volume=0.07,aresample=48000,afade=t=in:st=0:d=1.2,afade=t=out:st=${FadeOut}:d=2.2[m];" +
          "[0:a][m]amix=inputs=2:duration=first:dropout_transition=0,loudnorm=I=-14:TP=-1.5:LRA=11[aout]"
    ffmpeg -hide_banner -loglevel error -y -i $Joined -stream_loop -1 -i $Ambient -i $OutSrt `
      -filter_complex $fc -map 0:v -map "[aout]" -map 2:s `
      -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 `
      -c:s:0 mov_text -metadata:s:s:0 language=vie -movflags +faststart $OutMp4
  } else {
    ffmpeg -hide_banner -loglevel error -y -i $Joined -i $OutSrt `
      -map 0:v -map 0:a -map 1:s -c:v copy -c:a copy `
      -c:s:0 mov_text -metadata:s:s:0 language=vie -movflags +faststart $OutMp4
  }
  Remove-Item $Joined -ErrorAction SilentlyContinue
} finally {
  Pop-Location
}

Write-Host ("[FINAL OK] {0} | {1:F2}s | {2:F2} MB" -f $OutMp4, $TotalDur, ((Get-Item $OutMp4).Length / 1MB))

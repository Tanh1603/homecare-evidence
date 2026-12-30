param(
  [Parameter(Mandatory = $true)]
  [string]$Scene,
  [double]$StartSec = 0,
  [double]$EndSec = 0,
  [double]$Speed = 1.0,
  [double]$TargetMax = 0
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Dir = Join-Path $Root "scenes\$Scene"
if (-not (Test-Path $Dir)) { throw "Scene directory not found: $Dir" }

$Voice = Get-ChildItem $Dir -Filter "voice.*" | Select-Object -First 1
if (-not $Voice) { throw "Missing voice.* in $Dir" }

$VoDur = [double](ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 $Voice.FullName)
$Out = Join-Path $Dir "out.mp4"

$Slide = Join-Path $Dir "slide.png"
$Bg = Join-Path $Dir "phone_bg.png"
$RawVid = Get-ChildItem -Path "$Dir\*" -Include "raw.mp4","raw.webm" | Select-Object -First 1
$Overlay = Join-Path $Dir "overlay.png"

if ((Test-Path $Slide) -and (-not $RawVid)) {
  $Dur = $VoDur + 1.4
  $FadeOut = [Math]::Max(0.5, $Dur - 0.45)
  $fc = "[0:v]fps=30,format=yuv420p,fade=t=in:st=0:d=0.45,fade=t=out:st=$($FadeOut.ToString('F3',[Globalization.CultureInfo]::InvariantCulture)):d=0.45[v];" +
        "[1:a]aresample=48000,adelay=400|400,apad=whole_dur=$($Dur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture)),atrim=0:$($Dur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture))[a]"
  ffmpeg -hide_banner -loglevel error -y -loop 1 -t $Dur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture) -i $Slide -i $Voice.FullName `
    -filter_complex $fc -map "[v]" -map "[a]" `
    -c:v libx264 -preset medium -crf 20 -r 30 -pix_fmt yuv420p `
    -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart $Out
}
elseif ((Test-Path $Bg) -and $RawVid) {
  $RawDur = [double](ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 $RawVid.FullName)
  $ClipDur = if ($EndSec -gt $StartSec) { $EndSec - $StartSec } else { [Math]::Max(1.0, $RawDur - $StartSec) }
  $Dur = [Math]::Max($ClipDur, $VoDur + 1.3)
  $PadEnd = [Math]::Max(0.0, $Dur - $ClipDur)
  $tpad = if ($PadEnd -gt 0.05) { ",tpad=stop_mode=clone:stop_duration=$($PadEnd.ToString('F3',[Globalization.CultureInfo]::InvariantCulture))" } else { "" }
  $FadeOut = [Math]::Max(0.5, $Dur - 0.45)
  $fc = "[1:v]fps=30$tpad,trim=0:$($Dur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture)),setpts=PTS-STARTPTS," +
        "scale=-2:960,pad=iw+16:ih+16:8:8:color=#10b981@0.48[ph];" +
        "[0:v][ph]overlay=1220:52:shortest=1,format=yuv420p,fade=t=in:st=0:d=0.45,fade=t=out:st=$($FadeOut.ToString('F3',[Globalization.CultureInfo]::InvariantCulture)):d=0.45[v];" +
        "[2:a]aresample=48000,adelay=450|450,apad=whole_dur=$($Dur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture)),atrim=0:$($Dur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture))[a]"
  $inArgs = @("-loop", "1", "-t", $Dur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture), "-i", $Bg)
  if ($StartSec -gt 0) { $inArgs += @("-ss", $StartSec.ToString('F2',[Globalization.CultureInfo]::InvariantCulture)) }
  if ($EndSec -gt $StartSec) { $inArgs += @("-t", $ClipDur.ToString('F2',[Globalization.CultureInfo]::InvariantCulture)) }
  $inArgs += @("-i", $RawVid.FullName, "-i", $Voice.FullName)
  & ffmpeg -hide_banner -loglevel error -y @inArgs `
    -filter_complex $fc -map "[v]" -map "[a]" `
    -c:v libx264 -preset medium -crf 20 -r 30 -pix_fmt yuv420p `
    -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart $Out
}
elseif ($RawVid) {
  $RawDur = [double](ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 $RawVid.FullName)
  $ClipDur = if ($EndSec -gt $StartSec) { $EndSec - $StartSec } else { [Math]::Max(1.0, $RawDur - $StartSec) }
  $EffSpeed = $Speed
  if ($TargetMax -gt 0 -and ($ClipDur / $EffSpeed) -gt $TargetMax) { $EffSpeed = $ClipDur / $TargetMax }
  $Scaled = $ClipDur / $EffSpeed
  $Dur = [Math]::Max($Scaled, $VoDur + 1.3)
  $PadEnd = [Math]::Max(0.0, $Dur - $Scaled)
  $tpad = if ($PadEnd -gt 0.05) { ",tpad=stop_mode=clone:stop_duration=$($PadEnd.ToString('F3',[Globalization.CultureInfo]::InvariantCulture))" } else { "" }
  $pts = (1.0 / $EffSpeed).ToString('F5',[Globalization.CultureInfo]::InvariantCulture)
  $FadeOut = [Math]::Max(0.5, $Dur - 0.45)

  $inArgs = @()
  if ($StartSec -gt 0) { $inArgs += @("-ss", $StartSec.ToString('F2',[Globalization.CultureInfo]::InvariantCulture)) }
  if ($EndSec -gt $StartSec) { $inArgs += @("-t", $ClipDur.ToString('F2',[Globalization.CultureInfo]::InvariantCulture)) }
  $inArgs += @("-i", $RawVid.FullName)

  if (Test-Path $Overlay) {
    $inArgs += @("-i", $Overlay, "-i", $Voice.FullName)
    $fc = "[0:v]setpts=$pts*PTS,fps=30$tpad,trim=0:$($Dur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture)),setpts=PTS-STARTPTS," +
          "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=#061812[base];" +
          "[base][1:v]overlay=0:0:enable='between(t,0.2,10.5)',format=yuv420p,fade=t=in:st=0:d=0.45,fade=t=out:st=$($FadeOut.ToString('F3',[Globalization.CultureInfo]::InvariantCulture)):d=0.45[v];" +
          "[2:a]aresample=48000,adelay=450|450,apad=whole_dur=$($Dur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture)),atrim=0:$($Dur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture))[a]"
  } else {
    $inArgs += @("-i", $Voice.FullName)
    $fc = "[0:v]setpts=$pts*PTS,fps=30$tpad,trim=0:$($Dur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture)),setpts=PTS-STARTPTS," +
          "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=#061812,format=yuv420p," +
          "fade=t=in:st=0:d=0.45,fade=t=out:st=$($FadeOut.ToString('F3',[Globalization.CultureInfo]::InvariantCulture)):d=0.45[v];" +
          "[1:a]aresample=48000,adelay=450|450,apad=whole_dur=$($Dur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture)),atrim=0:$($Dur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture))[a]"
  }
  & ffmpeg -hide_banner -loglevel error -y @inArgs `
    -filter_complex $fc -map "[v]" -map "[a]" `
    -c:v libx264 -preset medium -crf 20 -r 30 -pix_fmt yuv420p `
    -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart $Out
} else {
  throw "No slide.png or raw.(mp4|webm) found in $Dir"
}

$OutDur = [double](ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 $Out)
Write-Host ("[SCENE OK] {0} -> {1:F2}s ({2:F2} MB)" -f $Scene, $OutDur, ((Get-Item $Out).Length / 1MB))

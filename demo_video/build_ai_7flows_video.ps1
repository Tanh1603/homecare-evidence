$ErrorActionPreference = "Stop"
$DvRoot = "c:\Projects\homecare\docs\QA\thesis-figures\demo_video"
$FlowRoot = Join-Path $DvRoot "ai_7flows"
$ScenesDir = Join-Path $FlowRoot "scenes"
$VideoOutDir = "c:\Projects\homecare\docs\QA\thesis-figures\video"
New-Item -ItemType Directory -Force -Path $VideoOutDir | Out-Null

$SceneList = @(
  @{ id = "00_intro";                     export = $null;                                    targetMax = 0 },
  @{ id = "flow01_clarify_recommend";     export = "ai-flow01-clarify-recommend.mp4";        targetMax = 38 },
  @{ id = "flow02_vision_parts";          export = "ai-flow02-vision-parts.mp4";             targetMax = 40 },
  @{ id = "flow03_personal_lookup";       export = "ai-flow03-personal-lookup.mp4";          targetMax = 34 },
  @{ id = "flow04_safety_escalation";     export = "ai-flow04-safety-escalation.mp4";        targetMax = 26 },
  @{ id = "flow05_security_oos";          export = "ai-flow05-security-oos.mp4";             targetMax = 32 },
  @{ id = "flow06_context_switch_no_slot";export = "ai-flow06-context-switch-no-slot.mp4";   targetMax = 32 },
  @{ id = "flow07_cancel_stream";         export = "ai-flow07-cancel-stream.mp4";            targetMax = 32 },
  @{ id = "flow07b_ci_evidence";          export = $null;                                    targetMax = 0 },
  @{ id = "08_outro";                     export = $null;                                    targetMax = 0 }
)

function Format-SrtTime([double]$sec) {
  $ts = [TimeSpan]::FromSeconds([Math]::Max(0, $sec))
  return "{0:00}:{1:00}:{2:00},{3:000}" -f [int]$ts.TotalHours, $ts.Minutes, $ts.Seconds, $ts.Milliseconds
}

$concatLines = @()
$srtLines = @()
$srtIdx = 1
$cursor = 0.0

foreach ($item in $SceneList) {
  $id = $item.id
  $dir = Join-Path $ScenesDir $id
  $voice = Join-Path $dir "voice.wav"
  $out = Join-Path $dir "out.mp4"
  $slide = Join-Path $dir "slide.png"
  $raw = Join-Path $dir "raw.webm"
  $overlay = Join-Path $dir "overlay.png"
  $scriptText = (Get-Content -Raw (Join-Path $dir "script.txt") -Encoding UTF8).Trim()

  $voDur = [double](ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 $voice)

  if ((Test-Path $slide) -and (-not (Test-Path $raw))) {
    $dur = $voDur + 1.4
    $fadeOut = [Math]::Max(0.5, $dur - 0.45)
    $fc = "[0:v]fps=30,format=yuv420p,fade=t=in:st=0:d=0.45,fade=t=out:st=$($fadeOut.ToString('F3',[Globalization.CultureInfo]::InvariantCulture)):d=0.45[v];" +
          "[1:a]aresample=48000,adelay=400|400,apad=whole_dur=$($dur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture)),atrim=0:$($dur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture))[a]"
    & ffmpeg -hide_banner -loglevel error -y -loop 1 -t $dur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture) -i $slide -i $voice `
      -filter_complex $fc -map "[v]" -map "[a]" `
      -c:v libx264 -preset medium -crf 20 -r 30 -pix_fmt yuv420p `
      -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart $out
  } elseif (Test-Path $raw) {
    $rawDur = [double](ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 $raw)
    $effSpeed = 1.0
    $targetMax = [double]$item.targetMax
    if ($targetMax -gt 0 -and $rawDur -gt $targetMax) {
      $effSpeed = [Math]::Min(2.4, $rawDur / $targetMax)
    }
    $scaled = $rawDur / $effSpeed
    $dur = [Math]::Max($scaled, $voDur + 1.3)
    $padEnd = [Math]::Max(0.0, $dur - $scaled)
    $tpad = if ($padEnd -gt 0.05) { ",tpad=stop_mode=clone:stop_duration=$($padEnd.ToString('F3',[Globalization.CultureInfo]::InvariantCulture))" } else { "" }
    $pts = (1.0 / $effSpeed).ToString('F5',[Globalization.CultureInfo]::InvariantCulture)
    $fadeOut = [Math]::Max(0.5, $dur - 0.45)

    if (Test-Path $overlay) {
      $fc = "[0:v]setpts=$pts*PTS,fps=30,scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=#061410$tpad,trim=0:$($dur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture)),setpts=PTS-STARTPTS[base];" +
            "[base][1:v]overlay=0:0:shortest=1,format=yuv420p,fade=t=in:st=0:d=0.4,fade=t=out:st=$($fadeOut.ToString('F3',[Globalization.CultureInfo]::InvariantCulture)):d=0.4[v];" +
            "[2:a]aresample=48000,adelay=400|400,apad=whole_dur=$($dur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture)),atrim=0:$($dur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture))[a]"
      & ffmpeg -hide_banner -loglevel error -y -i $raw -loop 1 -t $dur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture) -i $overlay -i $voice `
        -filter_complex $fc -map "[v]" -map "[a]" `
        -c:v libx264 -preset medium -crf 20 -r 30 -pix_fmt yuv420p `
        -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart $out
    } else {
      $fc = "[0:v]setpts=$pts*PTS,fps=30,scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=#061410$tpad,trim=0:$($dur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture)),setpts=PTS-STARTPTS,format=yuv420p,fade=t=in:st=0:d=0.4,fade=t=out:st=$($fadeOut.ToString('F3',[Globalization.CultureInfo]::InvariantCulture)):d=0.4[v];" +
            "[1:a]aresample=48000,adelay=400|400,apad=whole_dur=$($dur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture)),atrim=0:$($dur.ToString('F3',[Globalization.CultureInfo]::InvariantCulture))[a]"
      & ffmpeg -hide_banner -loglevel error -y -i $raw -i $voice `
        -filter_complex $fc -map "[v]" -map "[a]" `
        -c:v libx264 -preset medium -crf 20 -r 30 -pix_fmt yuv420p `
        -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart $out
    }
  } else {
    throw "Missing raw.webm or slide.png in $dir"
  }

  $actualDur = [double](ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 $out)
  Write-Output ("Built {0}: {1:F2}s" -f $id, $actualDur)

  if ($item.export) {
    $expPath = Join-Path $VideoOutDir $item.export
    Copy-Item -Path $out -Destination $expPath -Force
  }

  $escapedOut = $out.Replace("\", "/")
  $concatLines += "file '$escapedOut'"

  # Split narration into clean subtitle sentences across the clip duration
  $sentences = @($scriptText -split '(?<=[\.\!\?])\s+' | Where-Object { $_.Trim().Length -gt 0 })
  $totalChars = ($sentences | ForEach-Object { $_.Length } | Measure-Object -Sum).Sum
  $segStart = $cursor + 0.35
  $speakWindow = [Math]::Max(1.0, $voDur)
  foreach ($s in $sentences) {
    $share = if ($totalChars -gt 0) { ($s.Length / $totalChars) * $speakWindow } else { $speakWindow }
    $segEnd = [Math]::Min($cursor + $actualDur - 0.15, $segStart + $share)
    $srtLines += "$srtIdx"
    $srtLines += "$(Format-SrtTime $segStart) --> $(Format-SrtTime $segEnd)"
    $srtLines += $s.Trim()
    $srtLines += ""
    $srtIdx++
    $segStart = $segEnd
  }
  $cursor += $actualDur
}

$concatFile = Join-Path $FlowRoot "concat.txt"
Set-Content -Path $concatFile -Value ($concatLines -join "`n") -Encoding ASCII

$finalMp4 = Join-Path $VideoOutDir "HomeCare-AI-7Flows-Demo-16x9.mp4"
$finalSrt = Join-Path $VideoOutDir "HomeCare-AI-7Flows-Demo-16x9.vi.srt"
Set-Content -Path $finalSrt -Value ($srtLines -join "`r`n") -Encoding UTF8

& ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i $concatFile `
  -c copy -movflags +faststart $finalMp4

$totalDur = [double](ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 $finalMp4)
Write-Output ("FINAL VIDEO: {0} ({1:F2}s, {2:F2} MB)" -f $finalMp4, $totalDur, ((Get-Item $finalMp4).Length / 1MB))

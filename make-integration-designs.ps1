Add-Type -AssemblyName System.Drawing

$OutDir = Join-Path $PSScriptRoot "design-mockups"
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

$Palette = @{
  Ink = "#071827"
  Ink2 = "#0b2239"
  Ink3 = "#123a55"
  Cyan = "#1bb7c8"
  Ocean = "#126d9b"
  Gold = "#bd8c37"
  Jade = "#24866f"
  Coral = "#ce6847"
  Violet = "#6e6bb7"
  Panel = "#10283b"
  Panel2 = "#16354b"
  Line = "#2b5b72"
  Text = "#f6fbff"
  Muted = "#9bb7c5"
  Paper = "#f4f8fa"
}

function C($hex) {
  $h = $hex.TrimStart("#")
  return [System.Drawing.Color]::FromArgb(
    [Convert]::ToInt32($h.Substring(0,2),16),
    [Convert]::ToInt32($h.Substring(2,2),16),
    [Convert]::ToInt32($h.Substring(4,2),16)
  )
}

function B($hex) { return New-Object System.Drawing.SolidBrush (C $hex) }
function P($hex, $width = 1) { return New-Object System.Drawing.Pen (C $hex), $width }

function Font($size, $style = "Regular") {
  return New-Object System.Drawing.Font "Microsoft YaHei", $size, ([System.Drawing.FontStyle]::$style)
}

function Round-Rect($G, $X, $Y, $W, $H, $Fill, $Stroke = $null, $R = 8) {
  $R = [Math]::Min($R, [Math]::Floor([Math]::Min($W, $H) / 2))
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $d = $R * 2
  $path.AddArc($X, $Y, $d, $d, 180, 90)
  $path.AddArc($X + $W - $d, $Y, $d, $d, 270, 90)
  $path.AddArc($X + $W - $d, $Y + $H - $d, $d, $d, 0, 90)
  $path.AddArc($X, $Y + $H - $d, $d, $d, 90, 90)
  $path.CloseFigure()
  if ($Fill) {
    $brush = B $Fill
    $G.FillPath($brush, $path)
    $brush.Dispose()
  }
  if ($Stroke) {
    $pen = P $Stroke 1
    $G.DrawPath($pen, $path)
    $pen.Dispose()
  }
  $path.Dispose()
}

function Text($G, $Value, $X, $Y, $W, $H, $Size, $Color, $Style = "Regular", $Align = "Near") {
  $brush = B $Color
  $font = Font $Size $Style
  $fmt = New-Object System.Drawing.StringFormat
  $fmt.Alignment = [System.Drawing.StringAlignment]::$Align
  $fmt.LineAlignment = [System.Drawing.StringAlignment]::Near
  $fmt.Trimming = [System.Drawing.StringTrimming]::EllipsisCharacter
  $rect = New-Object System.Drawing.RectangleF ([float]$X), ([float]$Y), ([float]$W), ([float]$H)
  $G.DrawString([string]$Value, $font, $brush, $rect, $fmt)
  $fmt.Dispose()
  $font.Dispose()
  $brush.Dispose()
}

function Line($G, $X1, $Y1, $X2, $Y2, $Color, $Width = 1) {
  $pen = P $Color $Width
  $G.DrawLine($pen, $X1, $Y1, $X2, $Y2)
  $pen.Dispose()
}

function Header($G, $Current, $ButtonText) {
  $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush (
    (New-Object System.Drawing.Rectangle 0, 0, 1600, 76),
    (C "#0b2239"),
    (C "#18759b"),
    [System.Drawing.Drawing2D.LinearGradientMode]::Horizontal
  )
  $G.FillRectangle($brush, 0, 0, 1600, 76)
  $brush.Dispose()
  Round-Rect $G 44 18 42 42 "#d1a246" "#f1d58a" 8
  Text $G "ITG" 44 29 42 18 13 "#ffffff" "Bold" "Center"
  Text $G "国贸数智化虚拟办公室" 102 16 310 24 18 "#ffffff" "Bold"
  Text $G "Digital Operations Office" 104 44 220 18 12 "#cfe0e8"
  Round-Rect $G 1048 18 238 36 "#276f92" "#5aa7c5" 8
  Text $G "当前空间：$Current" 1064 29 206 16 12 "#ffffff" "Regular" "Center"
  Round-Rect $G 1298 18 188 36 "#276f92" "#5aa7c5" 8
  Text $G "链通产业 · 共创价值" 1314 29 156 16 12 "#ffffff" "Regular" "Center"
  if ($ButtonText) {
    Round-Rect $G 1498 18 88 36 "#276f92" "#5aa7c5" 8
    Text $G $ButtonText 1508 29 68 16 12 "#ffffff" "Bold" "Center"
  }
}

function GridBackground($G) {
  $G.Clear((C "#061827"))
  for ($x = 0; $x -lt 1600; $x += 40) { Line $G $x 76 $x 1000 "#12334a" 1 }
  for ($y = 76; $y -lt 1000; $y += 40) { Line $G 0 $y 1600 $y "#102f45" 1 }
  $glow = New-Object System.Drawing.Drawing2D.GraphicsPath
  $glow.AddEllipse(1010, 98, 500, 500)
  $p = P "#1bb7c8" 1
  $G.DrawPath($p, $glow)
  $p.Dispose()
  $glow.Dispose()
}

function Pill($G, $TextValue, $X, $Y, $W, $Fill, $Color = "#ffffff") {
  Round-Rect $G $X $Y $W 34 $Fill "#3d6d83" 8
  Text $G $TextValue ($X + 12) ($Y + 9) ($W - 24) 16 12 $Color "Bold" "Center"
}

function Card($G, $X, $Y, $W, $H, $Title, $Sub, $Accent) {
  Round-Rect $G $X $Y $W $H "#112c40" "#2b5b72" 8
  $brush = B $Accent
  $G.FillRectangle($brush, $X, $Y, 4, $H)
  $brush.Dispose()
  Text $G $Title ($X + 18) ($Y + 16) ($W - 36) 26 19 "#ffffff" "Bold"
  Text $G $Sub ($X + 18) ($Y + 48) ($W - 36) 34 12 "#93aebd"
}

function CommonRoomHead($G, $Title, $Sub, $Accent) {
  Round-Rect $G 34 104 1532 148 "#071d2d" "#244f67" 8
  $brush = B $Accent
  $G.FillRectangle($brush, 34, 104, 4, 148)
  $brush.Dispose()
  Pill $G "风管组 · 28F" 58 130 112 "#154a62"
  Text $G $Title 58 168 360 54 40 "#ffffff" "Bold"
  Text $G $Sub 60 222 620 22 14 "#9bb7c5"
  $tabs = @("楼层总览", "大厅看板", "度支处", "荣誉室", "昭文馆", "翰林院")
  $x = 900
  foreach ($tab in $tabs) {
    $active = $tab -eq $Title
    $w = if ($tab.Length -gt 3) { 96 } else { 78 }
    $tabFill = if ($active) { "#7cd8e9" } else { "#10283b" }
    $tabText = if ($active) { "#071827" } else { "#dceaf1" }
    Round-Rect $G $x 184 $w 36 $tabFill "#2b5b72" 8
    Text $G $tab ($x + 8) 194 ($w - 16) 16 12 $tabText "Bold" "Center"
    $x += $w + 8
  }
  Round-Rect $G 1472 184 84 36 "#d9ad52" "#e8c77a" 8
  Text $G "返回楼层" 1480 194 68 16 12 "#2a1d09" "Bold" "Center"
}

function DrawDashboard() {
  $bmp = New-Object System.Drawing.Bitmap 1600, 1000
  $G = [System.Drawing.Graphics]::FromImage($bmp)
  $G.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $G.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit
  GridBackground $G
  Header $G "风管组 28F" "返回楼层"
  CommonRoomHead $G "大厅看板" "供应链运管部数字化项目跟踪表 · 嵌入式统一运营视图" "#1bb7c8"

  Round-Rect $G 34 276 194 668 "#f4f8fb" "#cfe0e8" 8
  Text $G "目录" 58 300 70 24 20 "#0b2239" "Bold"
  $toc = @("数智化办公室", "智信行情", "外部部系统优化", "应收账款效率", "流程自动化")
  $y = 342
  $i = 1
  foreach ($item in $toc) {
    $tocFill = if ($i -eq 2) { "#dff7fb" } else { "#ffffff" }
    Round-Rect $G 58 $y 146 48 $tocFill "#d8e6ed" 8
    Text $G ("0" + $i) 70 ($y + 15) 28 16 11 "#126d9b" "Bold"
    Text $G $item 102 ($y + 14) 88 16 12 "#0b2239" "Bold"
    $y += 58
    $i++
  }

  Round-Rect $G 252 276 1314 668 "#f4f8fb" "#cfe0e8" 8
  Text $G "风管组项目看板" 282 304 260 34 26 "#0b2239" "Bold"
  Pill $G "只读模式" 512 304 110 "#5c48e8"
  Round-Rect $G 960 296 124 40 "#0b2239" $null 8
  Text $G "编辑模式" 980 308 84 16 13 "#ffffff" "Bold" "Center"
  Round-Rect $G 1098 296 86 40 "#24866f" $null 8
  Text $G "完成" 1122 308 38 16 13 "#ffffff" "Bold" "Center"
  Round-Rect $G 1198 296 86 40 "#ce6847" $null 8
  Text $G "取消" 1222 308 38 16 13 "#ffffff" "Bold" "Center"
  Round-Rect $G 1298 296 126 40 "#163955" $null 8
  Text $G "修改密码" 1322 308 78 16 13 "#ffffff" "Bold" "Center"
  Round-Rect $G 282 358 900 42 "#ffffff" "#d8e6ed" 8
  Text $G "搜索项目名称、负责人或贴纸内容" 304 371 260 16 13 "#748795"
  Round-Rect $G 1200 358 88 42 "#334fe8" $null 8
  Text $G "搜索" 1224 371 40 16 13 "#ffffff" "Bold" "Center"
  Round-Rect $G 1302 358 118 42 "#7a74d8" $null 8
  Text $G "新建项目" 1324 371 74 16 13 "#ffffff" "Bold" "Center"

  $stats = @(@("42", "在办项目", "#1bb7c8"), @("91%", "节点准时率", "#24866f"), @("5", "高优先级风险", "#ce6847"), @("23", "本月交付", "#bd8c37"))
  $x = 282
  foreach ($s in $stats) {
    Round-Rect $G $x 424 270 84 "#ffffff" "#d8e6ed" 8
    $brush = B $s[2]
    $G.FillRectangle($brush, $x, 424, 4, 84)
    $brush.Dispose()
    Text $G $s[0] ($x + 22) 442 90 30 26 "#0b2239" "Bold"
    Text $G $s[1] ($x + 22) 478 120 18 13 "#6c7c86"
    $x += 292
  }

  Text $G "在建项目" 282 540 130 28 23 "#0b2239" "Bold"
  $cards = @(
    @("三部门推进分析业务质量项目", "负责人：吴昕、黄宝藩 · 2026/05/01 - 2026/07/31", "进行中", "P0", "#dbeafe"),
    @("智信行情", "负责人：康子农 · 2026/06/01 - 2026/06/30", "进行中", "P4", "#dbeafe"),
    @("外部部系统优化", "负责人：林泓韬 · 2026/06/08 - 2026/07/15", "未开始", "P2", "#f8fafc")
  )
  $y = 582
  foreach ($c in $cards) {
    Round-Rect $G 282 $y 1248 104 "#ffffff" "#d8e6ed" 8
    Text $G $c[0] 306 ($y + 18) 480 24 20 "#0b2239" "Bold"
    Text $G $c[1] 306 ($y + 52) 520 20 13 "#6c7c86"
    Round-Rect $G 1154 ($y + 22) 98 34 "#5c48e8" $null 8
    Text $G $c[2] 1174 ($y + 31) 58 14 12 "#ffffff" "Bold" "Center"
    Round-Rect $G 1266 ($y + 22) 52 34 "#ef4444" $null 8
    Text $G $c[3] 1278 ($y + 31) 28 14 12 "#ffffff" "Bold" "Center"
    Round-Rect $G 1338 ($y + 22) 104 34 "#eef3f8" "#d8e6ed" 8
    Text $G "添加贴纸" 1354 ($y + 31) 70 14 12 "#126d9b" "Bold" "Center"
    $y += 122
  }
  Text $G "设计重点：保留原项目看板的编辑、完成、取消、改密和任务管理，但去掉部门首页与返回首页；外层统一为虚拟办公室导航。" 282 910 900 22 13 "#58707e"
  $G.Dispose()
  $path = Join-Path $OutDir "dashboard-integrated-design.png"
  $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
}

function DrawHonor() {
  $bmp = New-Object System.Drawing.Bitmap 1600, 1000
  $G = [System.Drawing.Graphics]::FromImage($bmp)
  $G.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $G.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit
  GridBackground $G
  Header $G "风管组 28F" "返回楼层"
  CommonRoomHead $G "荣誉室" "数字化比赛荣誉室 · 展陈墙与成果档案统一入口" "#bd8c37"

  Round-Rect $G 34 276 260 668 "#10283b" "#2b5b72" 8
  Text $G "荣誉概览" 58 304 120 24 21 "#ffffff" "Bold"
  $statY = 350
  foreach ($s in @(@("12", "奖项总数"), @("4", "一等奖"), @("5", "优秀案例"), @("2026", "最新年度"))) {
    Round-Rect $G 58 $statY 212 66 "#18364b" "#2b5b72" 8
    Text $G $s[0] 78 ($statY + 14) 70 26 24 "#ffffff" "Bold"
    Text $G $s[1] 150 ($statY + 24) 82 18 13 "#9bb7c5"
    $statY += 82
  }
  Text $G "获奖年份" 58 694 90 20 15 "#ffffff" "Bold"
  Round-Rect $G 58 724 212 40 "#f4f8fb" "#d8e6ed" 8
  Text $G "全部年份" 78 736 80 16 13 "#0b2239" "Bold"
  Round-Rect $G 58 786 98 38 "#0d3b36" $null 8
  Text $G "编辑模式" 74 797 62 14 12 "#ffffff" "Bold" "Center"
  Round-Rect $G 166 786 88 38 "#bd8c37" $null 8
  Text $G "新增奖项" 180 797 60 14 12 "#ffffff" "Bold" "Center"

  Round-Rect $G 318 276 820 668 "#f7f4ec" "#d7c6a5" 8
  Text $G "数字化荣誉展厅" 350 304 220 30 26 "#17202a" "Bold"
  Text $G "按年份、奖项等级和关键成果快速检索；支持上传原图、编辑和导出。" 352 340 520 20 13 "#64707d"
  Round-Rect $G 352 380 474 322 "#efe7d4" "#a86f22" 8
  Round-Rect $G 380 412 418 230 "#ffffff" "#d8ded8" 8
  $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush (
    (New-Object System.Drawing.Rectangle 380, 412, 418, 230),
    (C "#0d3b36"),
    (C "#bd8c37"),
    [System.Drawing.Drawing2D.LinearGradientMode]::ForwardDiagonal
  )
  $G.FillRectangle($brush, 380, 412, 418, 230)
  $brush.Dispose()
  Text $G "集团级优秀项目" 414 476 350 38 30 "#ffffff" "Bold" "Center"
  Text $G "Digital Operations Award" 438 526 300 20 14 "#f5ead4" "Regular" "Center"
  Round-Rect $G 688 600 74 34 "#fff7dc" "#d8b35e" 999
  Text $G "一等奖" 704 609 42 14 12 "#7c4514" "Bold" "Center"
  Text $G "数智运营项目获得年度组织效率提升奖" 382 654 370 22 16 "#17202a" "Bold"
  Text $G "供应链运管部 · 2026" 382 680 220 18 12 "#64707d"

  $x = 858
  $y = 386
  for ($i = 1; $i -le 4; $i++) {
    Round-Rect $G $x $y 230 128 "#ffffff" "#d8ded8" 8
    Text $G ("0" + $i) ($x + 18) ($y + 18) 42 22 18 "#a86f22" "Bold"
    Text $G @("最佳协同团队", "创新实践案例", "制度建设成果", "青年先锋岗")[$i - 1] ($x + 66) ($y + 22) 130 20 15 "#17202a" "Bold"
    Text $G "点击查看原图与详情" ($x + 66) ($y + 52) 120 18 12 "#64707d"
    $y += 146
  }

  Round-Rect $G 1162 276 404 668 "#10283b" "#2b5b72" 8
  Text $G "成果详情" 1192 306 120 28 23 "#ffffff" "Bold"
  Round-Rect $G 1192 354 344 196 "#18364b" "#2b5b72" 8
  Text $G "集团级优秀项目" 1218 382 230 26 22 "#ffffff" "Bold"
  Text $G "参赛项目" 1218 426 70 18 13 "#9bb7c5"
  Text $G "数智运营能力提升专项" 1300 426 180 18 13 "#f6fbff" "Bold"
  Text $G "负责人" 1218 462 70 18 13 "#9bb7c5"
  Text $G "康子农、林泓韬" 1300 462 180 18 13 "#f6fbff" "Bold"
  Text $G "日期" 1218 498 70 18 13 "#9bb7c5"
  Text $G "2026-06-16" 1300 498 150 18 13 "#f6fbff" "Bold"
  Text $G "操作" 1192 586 70 20 16 "#ffffff" "Bold"
  Round-Rect $G 1192 622 92 38 "#f4f8fb" "#d8e6ed" 8
  Text $G "查看原图" 1206 633 64 14 12 "#0b2239" "Bold" "Center"
  Round-Rect $G 1294 622 72 38 "#bd8c37" $null 8
  Text $G "编辑" 1312 633 36 14 12 "#ffffff" "Bold" "Center"
  Round-Rect $G 1376 622 72 38 "#8d2f3f" $null 8
  Text $G "删除" 1394 633 36 14 12 "#ffffff" "Bold" "Center"
  Text $G "设计重点：保留荣誉室原有展陈、原图查看、编辑和导出能力；视觉上用深蓝外壳承接虚拟办公室，内部用金色和展厅材质强化荣誉感。" 1192 704 330 72 13 "#9bb7c5"

  $G.Dispose()
  $path = Join-Path $OutDir "honor-integrated-design.png"
  $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
}

DrawDashboard
DrawHonor
Write-Host "Integration design mockups saved to $OutDir"





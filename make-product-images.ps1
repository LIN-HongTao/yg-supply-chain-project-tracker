$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$OutDir = Join-Path $Root "product-images"
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

$W = 1440
$H = 960

$Palette = @{
  Ink = "#0b2239"
  Ink2 = "#163955"
  Ocean = "#126d9b"
  Cyan = "#1bb7c8"
  Gold = "#bd8c37"
  Jade = "#24866f"
  Coral = "#ce6847"
  Violet = "#6e6bb7"
  Paper = "#f5f7f8"
  Panel = "#ffffff"
  Soft = "#eef3f5"
  Line = "#d8e1e5"
  Muted = "#6c7c86"
}

function C($Hex) {
  [System.Drawing.ColorTranslator]::FromHtml($Hex)
}

function B($Hex) {
  New-Object System.Drawing.SolidBrush (C $Hex)
}

function P($Hex, $Width = 1) {
  New-Object System.Drawing.Pen (C $Hex), $Width
}

function Font($Size, $Style = "Regular") {
  try {
    $fontStyle = [System.Enum]::Parse([System.Drawing.FontStyle], $Style)
  } catch {
    $fontStyle = [System.Drawing.FontStyle]::Regular
  }
  New-Object System.Drawing.Font -ArgumentList @("Microsoft YaHei", [single]$Size, $fontStyle, [System.Drawing.GraphicsUnit]::Pixel)
}

function Path-Round($X, $Y, $Width, $Height, $Radius) {
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $d = $Radius * 2
  $path.AddArc($X, $Y, $d, $d, 180, 90)
  $path.AddArc($X + $Width - $d, $Y, $d, $d, 270, 90)
  $path.AddArc($X + $Width - $d, $Y + $Height - $d, $d, $d, 0, 90)
  $path.AddArc($X, $Y + $Height - $d, $d, $d, 90, 90)
  $path.CloseFigure()
  $path
}

function Round-Rect($G, $X, $Y, $Width, $Height, $Fill, $Stroke = $null, $Radius = 8, $StrokeWidth = 1) {
  $path = Path-Round $X $Y $Width $Height $Radius
  $brush = B $Fill
  $G.FillPath($brush, $path)
  $brush.Dispose()
  if ($Stroke) {
    $pen = P $Stroke $StrokeWidth
    $G.DrawPath($pen, $path)
    $pen.Dispose()
  }
  $path.Dispose()
}

function Text($G, $Value, $X, $Y, $Width, $Height, $Size, $Color, $Style = "Regular", $Align = "Near") {
  $font = Font $Size $Style
  $brush = B $Color
  $format = New-Object System.Drawing.StringFormat
  try {
    $format.Alignment = [System.Enum]::Parse([System.Drawing.StringAlignment], $Align)
  } catch {
    $format.Alignment = [System.Drawing.StringAlignment]::Near
  }
  $format.LineAlignment = [System.Drawing.StringAlignment]::Near
  $format.Trimming = [System.Drawing.StringTrimming]::EllipsisCharacter
  $rect = New-Object System.Drawing.RectangleF ([single]$X), ([single]$Y), ([single]$Width), ([single]$Height)
  $G.DrawString($Value, $font, $brush, $rect, $format)
  $format.Dispose()
  $brush.Dispose()
  $font.Dispose()
}

function Line($G, $X1, $Y1, $X2, $Y2, $Color, $Width = 1) {
  $pen = P $Color $Width
  $G.DrawLine($pen, $X1, $Y1, $X2, $Y2)
  $pen.Dispose()
}

function Header($G, $Space) {
  $rect = New-Object System.Drawing.Rectangle 0, 0, $W, 74
  $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush $rect, (C $Palette.Ink), (C $Palette.Ocean), 0
  $G.FillRectangle($brush, $rect)
  $brush.Dispose()
  Round-Rect $G 34 16 42 42 $Palette.Gold "#e5c67a" 8
  Text $G "ITG" 34 25 42 20 15 "#ffffff" "Bold" "Center"
  Text $G "国贸数智化虚拟办公室" 90 14 320 28 19 "#ffffff" "Bold"
  Text $G "Digital Operations Office" 90 43 320 20 12 "#bfd7df"
  Round-Rect $G 1030 18 170 38 "#274c66" "#48728b" 8
  Text $G $Space 1048 28 134 20 13 "#ffffff"
  Round-Rect $G 1214 18 186 38 "#24475f" "#48728b" 8
  Text $G "链通产业 · 共创价值" 1232 28 150 20 13 "#ffffff"
}

function Base($Name, $Draw) {
  $bmp = New-Object System.Drawing.Bitmap $W, $H
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit
  $g.Clear((C $Palette.Paper))
  & $Draw $g
  $path = Join-Path $OutDir $Name
  $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose()
  $bmp.Dispose()
}

function Pill($G, $TextValue, $X, $Y, $Width, $Fill = "#e5f4f7", $Color = "#126d9b") {
  Round-Rect $G $X $Y $Width 30 $Fill "#c8e5ec" 15
  Text $G $TextValue ($X + 14) ($Y + 7) ($Width - 28) 16 13 $Color "Bold"
}

function Metric($G, $X, $Y, $Value, $Label) {
  Round-Rect $G $X $Y 165 92 $Palette.Panel $Palette.Line 8
  Text $G $Value ($X + 16) ($Y + 16) 130 34 30 $Palette.Ink "Bold"
  Text $G $Label ($X + 16) ($Y + 58) 130 20 13 $Palette.Muted
}

function Kpi($G, $X, $Y, $Value, $Label, $Color) {
  Round-Rect $G $X $Y 310 98 $Palette.Panel $Palette.Line 8
  $brush = B $Color
  $G.FillRectangle($brush, $X, $Y, 5, 98)
  $brush.Dispose()
  Text $G $Value ($X + 22) ($Y + 18) 240 34 30 $Palette.Ink "Bold"
  Text $G $Label ($X + 22) ($Y + 60) 250 22 14 $Palette.Muted
}

function Draw-Iso-Room($G, $X, $Y, $Width, $Height, $Label, $Accent, $Door = $true) {
  $depth = 34
  $top = @(
    (New-Object System.Drawing.Point ($X), ($Y + $depth)),
    (New-Object System.Drawing.Point ($X + $depth), ($Y)),
    (New-Object System.Drawing.Point ($X + $Width + $depth), ($Y)),
    (New-Object System.Drawing.Point ($X + $Width), ($Y + $depth))
  )
  $side = @(
    (New-Object System.Drawing.Point ($X + $Width), ($Y + $depth)),
    (New-Object System.Drawing.Point ($X + $Width + $depth), ($Y)),
    (New-Object System.Drawing.Point ($X + $Width + $depth), ($Y + $Height)),
    (New-Object System.Drawing.Point ($X + $Width), ($Y + $Height + $depth))
  )
  $topBrush = B "#f7fcff"; $sideBrush = B "#e5f3fd"; $frontBrush = B "#ffffff"
  $G.FillPolygon($topBrush, $top)
  $G.FillPolygon($sideBrush, $side)
  $G.FillRectangle($frontBrush, $X, ($Y + $depth), $Width, $Height)
  $topBrush.Dispose(); $sideBrush.Dispose(); $frontBrush.Dispose()
  $pen = P "#b8d7ec" 1
  $G.DrawPolygon($pen, $top)
  $G.DrawPolygon($pen, $side)
  $G.DrawRectangle($pen, $X, ($Y + $depth), $Width, $Height)
  $pen.Dispose()
  $accentBrush = B $Accent
  $G.FillRectangle($accentBrush, $X, ($Y + $depth), 6, $Height)
  if ($Door) { $G.FillRectangle($accentBrush, ($X + 24), ($Y + $depth + $Height - 48), 24, 48) }
  $accentBrush.Dispose()
  Round-Rect $G ($X + [int]($Width / 2) - 44) ($Y - 14) 88 28 "#ffffff" "#b8d7ec" 4
  Text $G $Label ($X + [int]($Width / 2) - 40) ($Y - 7) 80 14 12 $Palette.Ink "Bold" "Center"
}

function Draw-Slab($G, $X, $Y, $Width, $Height) {
  $points = @(
    (New-Object System.Drawing.Point ($X), ($Y + 140)),
    (New-Object System.Drawing.Point ($X + 210), ($Y)),
    (New-Object System.Drawing.Point ($X + $Width), ($Y + 112)),
    (New-Object System.Drawing.Point ($X + $Width - 220), ($Y + $Height))
  )
  $brush = B "#f8fcff"
  $G.FillPolygon($brush, $points)
  $brush.Dispose()
  $pen = P "#ffffff" 3
  $G.DrawPolygon($pen, $points)
  $pen.Dispose()
  for ($i = 0; $i -lt 8; $i++) {
    Line $G ($X + 70 + $i * 92) ($Y + 126 + $i * 10) ($X + 236 + $i * 92) ($Y + $Height - 38 + $i * 10) "#d7ebf7" 1
  }
  for ($i = 0; $i -lt 5; $i++) {
    Line $G ($X + 126 + $i * 122) ($Y + 90 - $i * 12) ($X + $Width - 252 + $i * 8) ($Y + 190 + $i * 64) "#d7ebf7" 1
  }
}

function Draw-Home($G) {
  Header $G "总部数智中枢"
  Pill $G "ITG Digital Office" 44 124 160
  Text $G "数智化虚拟办公室" 44 176 560 72 58 $Palette.Ink "Bold"
  Text $G "选择组别进入对应楼层，在同一套空间里查看项目、预算、荣誉、文档、团队、门户与 AI 问数。" 46 270 560 64 18 "#4d5e68"
  Round-Rect $G 46 372 146 42 $Palette.Gold $null 8
  Text $G "进入实例楼层" 66 384 106 18 15 "#2a1d09" "Bold" "Center"
  Round-Rect $G 208 372 112 42 $Palette.Ocean $null 8
  Text $G "大厅看板" 232 384 64 18 15 "#ffffff" "Bold" "Center"

  Round-Rect $G 620 118 774 520 "#d9efff" "#bfdbed" 8
  Draw-Slab $G 700 318 560 260
  Draw-Iso-Room $G 746 344 176 110 "大厅看板" $Palette.Ocean
  Draw-Iso-Room $G 966 298 140 84 "度支处" $Palette.Jade
  Draw-Iso-Room $G 1032 210 140 86 "荣誉室" $Palette.Gold
  Draw-Iso-Room $G 1154 292 140 86 "昭文馆" $Palette.Violet
  Draw-Iso-Room $G 1138 420 150 84 "传送门" $Palette.Cyan
  $person = B $Palette.Ink2
  $G.FillEllipse($person, 822, 510, 18, 18)
  $G.FillRectangle($person, 827, 526, 9, 48)
  $person.Dispose()

  Text $G "选择组别" 44 670 150 28 24 $Palette.Ink "Bold"
  Text $G "保留实例楼层，同时支持六个组别切换。" 44 708 300 24 15 $Palette.Muted
  $groups = @(
    @("28F", "风管组", "风险预警、流程穿透、履约协同", $Palette.Cyan),
    @("27F", "物管组", "资产巡检、物业服务、空间运营", $Palette.Jade),
    @("26F", "贸管组", "贸易执行、客户协同、供应链节点", $Palette.Ocean),
    @("25F", "期现组", "期现联动、价格风险、套保复盘", $Palette.Coral),
    @("24F", "信管组", "数据治理、系统台账、智能运营", $Palette.Violet),
    @("23F", "保险组", "保单管理、理赔追踪、风险兜底", $Palette.Gold)
  )
  $x = 360
  foreach ($item in $groups) {
    Round-Rect $G $x 670 156 118 "#ffffff" $Palette.Line 8
    $brush = B $item[2]
    $G.FillRectangle($brush, $x, 670, 156, 4)
    $brush.Dispose()
    Text $G $item[0] ($x + 14) 692 60 16 12 $item[2] "Bold"
    Text $G $item[1] ($x + 14) 720 90 24 19 $Palette.Ink "Bold"
    Text $G "进入楼层" ($x + 14) 758 90 18 12 $Palette.Muted
    $x += 170
  }
}

function Draw-Floor($G) {
  Header $G "风管组 28F"
  Pill $G "28F · 风管组" 44 108 132
  Text $G "进入风管组的运营楼层" 44 150 520 54 42 $Palette.Ink "Bold"
  Text $G "楼层采用轻量等距沙盘，把七个业务场景整合在同一个运营空间里。" 46 208 650 34 17 $Palette.Muted
  $nav = @("风管组 28F", "物管组 27F", "贸管组 26F", "期现组 25F", "信管组 24F", "保险组 23F")
  Round-Rect $G 44 286 220 570 $Palette.Panel $Palette.Line 8
  $y = 306
  foreach ($n in $nav) {
    $fill = if ($n.StartsWith("风管")) { $Palette.Ink2 } else { $Palette.Soft }
    $color = if ($n.StartsWith("风管")) { "#ffffff" } else { $Palette.Ink }
    Round-Rect $G 62 $y 184 44 $fill $null 8
    Text $G $n 78 ($y + 12) 150 18 14 $color "Bold"
    $y += 54
  }
  Round-Rect $G 286 286 788 570 "#d9efff" "#bfdbed" 8
  Round-Rect $G 306 306 88 28 "#8bc5ec" "#ffffff" 6
  Text $G "AI 生成风格参考" 318 313 70 13 10 "#ffffff"
  Draw-Slab $G 342 426 640 310
  Draw-Iso-Room $G 410 342 148 86 "翰林院" $Palette.Coral
  Draw-Iso-Room $G 612 308 148 86 "荣誉室" $Palette.Gold
  Draw-Iso-Room $G 814 342 148 86 "昭文馆" $Palette.Violet
  Draw-Iso-Room $G 386 520 212 118 "大厅看板" $Palette.Ocean
  Draw-Iso-Room $G 628 486 148 86 "度支处" $Palette.Jade
  Draw-Iso-Room $G 858 516 148 86 "传送门" $Palette.Cyan
  Draw-Iso-Room $G 652 642 148 86 "智多星" $Palette.Ink
  $person = B $Palette.Ink2
  $G.FillEllipse($person, 458, 646, 18, 18)
  $G.FillRectangle($person, 463, 662, 9, 48)
  $person.Dispose()
  Round-Rect $G 318 780 220 58 "#14334d" "#ffffff" 8
  Text $G "风管组 · 28F" 334 792 110 18 15 "#ffffff" "Bold"
  Text $G "统一运营楼层入口" 334 816 130 16 11 "#c6d8df"

  Round-Rect $G 1096 286 298 570 $Palette.Panel $Palette.Line 8
  Text $G "楼层动态" 1124 314 120 28 24 $Palette.Ink "Bold"
  $stats = @(@("42", "在办项目"), @("91%", "节点准时率"), @("136.8万", "累计降本"), @("8", "待处理预警"))
  $y = 366
  foreach ($s in $stats) {
    Round-Rect $G 1124 $y 220 62 $Palette.Soft $null 8
    Text $G $s[0] 1142 ($y + 12) 100 24 24 $Palette.Ink "Bold"
    Text $G $s[1] 1240 ($y + 18) 90 18 13 $Palette.Muted
    $y += 78
  }
  Text $G "今日更新" 1124 704 100 24 20 $Palette.Ink "Bold"
  Text $G "新增风险跟进、同步预算使用率、归档会议纪要、更新问数模板。" 1124 744 220 64 14 $Palette.Muted
}

function Draw-Kpis($G, $Items) {
  $x = 44
  foreach ($i in $Items) {
    Kpi $G $x 174 $i[0] $i[1] $i[2]
    $x += 326
  }
}

function Room-Head($G, $Title, $Desc) {
  Header $G "风管组 28F"
  Pill $G "风管组 · 28F" 44 104 132
  Text $G $Title 44 142 360 44 42 $Palette.Ink "Bold"
  Text $G $Desc 46 200 680 30 17 $Palette.Muted
}

function Draw-Dashboard($G) {
  Room-Head $G "大厅看板" "项目跟踪表与跨组协同状态"
  Draw-Kpis $G @(
    @("42", "风管组在办项目", $Palette.Ocean),
    @("91%", "节点准时率", $Palette.Jade),
    @("5", "高优先级风险", $Palette.Coral),
    @("23", "本月已交付", $Palette.Gold)
  )
  Round-Rect $G 44 302 940 592 $Palette.Panel $Palette.Line 8
  Text $G "项目跟踪表" 74 328 160 28 24 $Palette.Ink "Bold"
  $cols = @("线索池 8", "进行中 17", "风险预警 5", "已交付 23")
  $cards = @(
    @("跨部门流程梳理", "供应商资料补全"),
    @("重点项目节点跟踪", "合规整改闭环"),
    @("合同审批超期提醒", "预算占用接近阈值"),
    @("月度项目复盘报告", "运营指标口径统一")
  )
  $x = 72
  for ($i = 0; $i -lt 4; $i++) {
    Round-Rect $G $x 380 204 470 "#f7fafb" $Palette.Line 8
    Text $G $cols[$i] ($x + 14) 398 160 22 16 $Palette.Ink "Bold"
    $y = 438
    foreach ($card in $cards[$i]) {
      Round-Rect $G ($x + 14) $y 176 104 $Palette.Panel $Palette.Line 8
      Text $G $card ($x + 28) ($y + 18) 138 34 15 $Palette.Ink "Bold"
      Round-Rect $G ($x + 28) ($y + 66) 62 24 $Palette.Soft $null 12
      Text $G "项目" ($x + 42) ($y + 71) 34 13 11 $Palette.Muted
      $y += 126
    }
    $x += 224
  }
  Round-Rect $G 1010 302 384 592 $Palette.Panel $Palette.Line 8
  Text $G "推进健康度" 1040 328 160 28 24 $Palette.Ink "Bold"
  $bars = @(@("关键节点", 88, $Palette.Ocean), @("责任确认", 94, $Palette.Jade), @("资料完备", 76, $Palette.Gold), @("风险闭环", 63, $Palette.Coral))
  $y = 390
  foreach ($bar in $bars) {
    Text $G $bar[0] 1040 $y 120 20 14 $Palette.Muted "Bold"
    Text $G ($bar[1].ToString() + "%") 1280 $y 70 20 14 $Palette.Muted "Bold"
    Round-Rect $G 1040 ($y + 30) 300 12 "#e8eef1" $null 6
    Round-Rect $G 1040 ($y + 30) ([int](300 * $bar[1] / 100)) 12 $bar[2] $null 6
    $y += 86
  }
  Round-Rect $G 1040 748 300 78 $Palette.Soft $Palette.Line 8
  Text $G "设计意图：大厅看板像楼层公共大屏，第一眼看项目状态、风险和交付。" 1058 766 260 44 13 $Palette.Muted
}

function Draw-Budget($G) {
  Room-Head $G "度支处" "预算使用、降本效果与资源效率"
  Draw-Kpis $G @(
    @("62%", "年度预算使用率", $Palette.Jade),
    @("136.8万", "累计降本效果", $Palette.Gold),
    @("18", "降本措施", $Palette.Ocean),
    @("4", "预算预警", $Palette.Coral)
  )
  Round-Rect $G 44 302 826 520 $Palette.Panel $Palette.Line 8
  Text $G "预算使用情况" 74 330 180 28 24 $Palette.Ink "Bold"
  $light = B "#e7eef1"; $G.FillEllipse($light, 108, 405, 260, 260); $light.Dispose()
  $pie = B $Palette.Jade; $G.FillPie($pie, 108, 405, 260, 260, -90, 223); $pie.Dispose()
  $white = B "#ffffff"; $G.FillEllipse($white, 158, 455, 160, 160); $white.Dispose()
  Text $G "62%" 194 494 88 42 36 $Palette.Ink "Bold" "Center"
  Text $G "已使用" 206 542 64 18 13 $Palette.Muted "Regular" "Center"
  $bars = @(@("数字化工具", 72, $Palette.Ocean), @("专项咨询", 54, $Palette.Gold), @("培训认证", 39, $Palette.Jade), @("运维保障", 68, $Palette.Violet))
  $y = 420
  foreach ($bar in $bars) {
    Text $G $bar[0] 430 $y 140 20 15 $Palette.Muted "Bold"
    Text $G ($bar[1].ToString() + "%") 740 $y 60 20 15 $Palette.Muted "Bold"
    Round-Rect $G 430 ($y + 32) 340 14 "#e8eef1" $null 7
    Round-Rect $G 430 ($y + 32) ([int](340 * $bar[1] / 100)) 14 $bar[2] $null 7
    $y += 86
  }
  Round-Rect $G 900 302 494 520 $Palette.Panel $Palette.Line 8
  Text $G "降本台账" 930 330 160 28 24 $Palette.Ink "Bold"
  $items = @("流程自动化替代人工汇总 +42.6万", "供应商服务包整合 +31.4万", "重复报表口径合并 +18.9万", "会议与差旅规则优化 +12.7万")
  $y = 394
  foreach ($it in $items) {
    Round-Rect $G 930 $y 410 62 $Palette.Soft $null 8
    Text $G $it 950 ($y + 18) 360 24 15 $Palette.Ink "Bold"
    $y += 82
  }
}

function Draw-Honor($G) {
  Room-Head $G "荣誉室" "部门获奖、标杆案例与荣誉档案"
  Round-Rect $G 44 278 930 620 $Palette.Panel $Palette.Line 8
  Text $G "荣誉墙" 74 306 120 28 24 $Palette.Ink "Bold"
  $honors = @("集团级优秀项目", "最佳协同团队", "创新实践案例", "制度建设成果", "青年先锋岗", "风险管理标杆")
  $x0 = 74; $y0 = 360; $index = 1
  foreach ($h in $honors) {
    $x = $x0 + ((($index - 1) % 3) * 286)
    $y = $y0 + ([math]::Floor(($index - 1) / 3) * 250)
    Round-Rect $G $x $y 250 210 "#fffdf8" "#ead8ad" 8
    $medal = B $Palette.Gold; $G.FillEllipse($medal, $x + 22, $y + 22, 64, 64); $medal.Dispose()
    Text $G ($index.ToString("00")) ($x + 22) ($y + 42) 64 24 20 "#3b2a0a" "Bold" "Center"
    Text $G $h ($x + 22) ($y + 112) 190 28 19 $Palette.Ink "Bold"
    Text $G "数智运营与组织效率提升成果沉淀。" ($x + 22) ($y + 150) 198 38 14 $Palette.Muted
    $index++
  }
  Round-Rect $G 1000 278 394 620 $Palette.Panel $Palette.Line 8
  Text $G "展陈说明" 1030 306 140 28 24 $Palette.Ink "Bold"
  Text $G "荣誉室用展陈墙、时间线、标杆案例呈现，之前做好的荣誉室项目可作为内嵌页面迁入。" 1030 358 310 80 16 $Palette.Muted
  $events = @("2026：AI 问数示范场景上线", "2025：项目看板形成标准模板", "2024：重点流程降本复盘")
  $y = 480
  foreach ($e in $events) {
    Round-Rect $G 1030 $y 300 54 $Palette.Soft $null 8
    Text $G $e 1048 ($y + 16) 260 18 14 $Palette.Muted
    $y += 76
  }
}

function Draw-Docs($G) {
  Room-Head $G "昭文馆" "报告、会议纪要、制度与复盘材料"
  Round-Rect $G 44 282 290 594 $Palette.Panel $Palette.Line 8
  Text $G "文书书架" 72 310 130 28 24 $Palette.Ink "Bold"
  $shelves = @("工作报告 86", "会议纪要 124", "制度汇编 38", "复盘材料 57")
  $y = 370; $idx = 1
  foreach ($s in $shelves) {
    $fill = if ($idx -eq 1) { "#ffffff" } else { $Palette.Soft }
    $stroke = if ($idx -eq 1) { $Palette.Gold } else { $null }
    Round-Rect $G 72 $y 220 58 $fill $stroke 8
    Text $G ("0" + $idx) 90 ($y + 16) 34 20 14 $Palette.Ink "Bold"
    Text $G $s 136 ($y + 16) 130 20 15 $Palette.Ink
    $y += 76; $idx++
  }
  Round-Rect $G 360 282 1034 594 $Palette.Panel $Palette.Line 8
  Text $G "昭文馆档案库" 390 310 200 28 24 $Palette.Ink "Bold"
  Round-Rect $G 390 360 620 42 "#ffffff" $Palette.Line 8
  Text $G "重点项目 / 会议纪要" 410 372 300 18 14 $Palette.Muted
  Round-Rect $G 1030 360 88 42 $Palette.Ocean $null 8
  Text $G "检索" 1058 372 34 18 14 "#ffffff" "Bold" "Center"
  $headers = @("文档名称", "类型", "日期", "状态")
  $xs = @(390, 780, 980, 1170)
  for ($i = 0; $i -lt 4; $i++) { Text $G $headers[$i] $xs[$i] 438 140 22 14 $Palette.Muted "Bold" }
  $rows = @(
    @("2026 年运管月度工作报告", "工作报告", "2026-06-10", "已发布"),
    @("重点项目推进会纪要", "会议纪要", "2026-06-08", "待确认"),
    @("预算复核口径说明", "制度材料", "2026-05-29", "已归档"),
    @("AI 问数试点复盘", "复盘材料", "2026-05-16", "已归档"),
    @("风险预警处置清单", "工作报告", "2026-05-11", "已发布")
  )
  $y = 486
  foreach ($r in $rows) {
    Line $G 390 ($y - 14) 1330 ($y - 14) $Palette.Line 1
    for ($i = 0; $i -lt 4; $i++) { Text $G $r[$i] $xs[$i] $y 240 22 15 $Palette.Ink }
    $y += 70
  }
}

function Draw-Academy($G) {
  Room-Head $G "翰林院" "团队成员画像、专长与项目经历"
  Round-Rect $G 44 278 1350 630 $Palette.Panel $Palette.Line 8
  Text $G "风管组翰林院" 74 306 220 28 24 $Palette.Ink "Bold"
  $people = @(
    @("林澄", "项目统筹", $Palette.Ocean), @("陈知", "预算分析", $Palette.Jade),
    @("许安", "数据治理", $Palette.Violet), @("周远", "风险合规", $Palette.Coral),
    @("黄序", "文档管理", $Palette.Gold), @("苏简", "AI 场景", $Palette.Cyan),
    @("叶衡", "门户运营", $Palette.Ink), @("吴嘉", "荣誉文化", "#9b6c2f")
  )
  $idx = 0
  foreach ($p in $people) {
    $x = 74 + (($idx % 4) * 320)
    $y = 368 + ([math]::Floor($idx / 4) * 250)
    Round-Rect $G $x $y 286 210 "#ffffff" $Palette.Line 8
    $brush = B $p[2]
    $G.FillRectangle($brush, $x, $y, 286, 5)
    $G.FillEllipse($brush, $x + 24, $y + 24, 76, 76)
    $brush.Dispose()
    Text $G $p[0].Substring(0,1) ($x + 24) ($y + 42) 76 30 28 "#ffffff" "Bold" "Center"
    Text $G ($p[0] + " · " + $p[1]) ($x + 120) ($y + 30) 130 26 18 $Palette.Ink "Bold"
    Text $G "专长：跨部门协同、项目复盘、指标解释与知识沉淀。" ($x + 24) ($y + 118) 220 48 14 $Palette.Muted
    Round-Rect $G ($x + 24) ($y + 172) 70 24 $Palette.Soft $null 12
    Text $G "项目经历" ($x + 36) ($y + 177) 48 13 11 $Palette.Muted
    $idx++
  }
}

function Draw-Portal($G) {
  Room-Head $G "传送门" "常用门户、运管网址与业务入口"
  Round-Rect $G 44 278 930 620 $Palette.Panel $Palette.Line 8
  Text $G "运管传送门" 74 306 180 28 24 $Palette.Ink "Bold"
  $links = @(
    @("集团 OA", "审批、通知、待办事项统一入口", $Palette.Ocean),
    @("项目管理系统", "项目节点、任务、风险闭环", $Palette.Jade),
    @("预算管理平台", "预算申请、执行、复核", $Palette.Gold),
    @("数据中台", "指标口径、数据资产、报表目录", $Palette.Violet),
    @("合规风控平台", "风险预警、整改跟踪、制度查询", $Palette.Coral),
    @("知识库", "报告模板、会议纪要、案例复盘", $Palette.Cyan)
  )
  $idx = 0
  foreach ($l in $links) {
    $x = 74 + (($idx % 3) * 286)
    $y = 370 + ([math]::Floor($idx / 3) * 230)
    Round-Rect $G $x $y 250 176 "#ffffff" $Palette.Line 8
    $brush = B $l[2]; $G.FillRectangle($brush, $x, $y, 5, 176); $brush.Dispose()
    Text $G $l[0] ($x + 24) ($y + 24) 160 26 18 $Palette.Ink "Bold"
    Text $G $l[1] ($x + 24) ($y + 62) 180 44 14 $Palette.Muted
    Round-Rect $G ($x + 24) ($y + 124) 78 34 $Palette.Ocean $null 8
    Text $G "打开" ($x + 48) ($y + 132) 30 15 13 "#ffffff" "Bold" "Center"
    $idx++
  }
  Round-Rect $G 1000 278 394 620 $Palette.Panel $Palette.Line 8
  Text $G "访问热度" 1030 306 140 28 24 $Palette.Ink "Bold"
  $idx = 0
  for ($r = 0; $r -lt 5; $r++) {
    for ($c = 0; $c -lt 7; $c++) {
      $intensity = 40 + (($idx * 17) % 145)
      $color = [System.Drawing.Color]::FromArgb(255, [Math]::Max(34, 225 - $intensity), [Math]::Min(145, 90 + $intensity / 3), [Math]::Max(80, 120 - $intensity / 5))
      $brush = New-Object System.Drawing.SolidBrush $color
      $G.FillRectangle($brush, 1030 + $c * 42, 380 + $r * 42, 28, 28)
      $brush.Dispose()
      $idx++
    }
  }
  Text $G "传送门不是普通链接列表，而是带访问热度、权限提示和业务分类的门户入口。" 1030 650 290 60 15 $Palette.Muted
}

function Draw-AI($G) {
  Room-Head $G "智多星" "AI 问数、数据解释与行动建议"
  Round-Rect $G 44 278 920 620 $Palette.Panel $Palette.Line 8
  Text $G "智多星 AI 问数" 74 306 210 28 24 $Palette.Ink "Bold"
  Round-Rect $G 520 370 350 70 $Palette.Ink2 $null 8
  Text $G "本月预算使用率为什么上升？有没有异常项目？" 540 390 300 32 15 "#ffffff"
  Round-Rect $G 86 470 640 108 "#edf6f7" "#cde9ee" 8
  Text $G "本月预算使用率为 62%，较上月上升 8 个百分点，主要由数字化工具续费和专项咨询付款驱动。系统识别 4 个接近阈值项目，建议优先复核。" 108 492 584 64 15 $Palette.Ink
  Round-Rect $G 86 620 760 170 $Palette.Panel $Palette.Line 8
  Text $G "预算走势解释" 112 646 160 24 19 $Palette.Ink "Bold"
  $bars = @(54, 68, 84, 74, 96, 112, 104, 126)
  for ($i = 0; $i -lt 8; $i++) {
    Round-Rect $G (130 + $i * 76) (760 - $bars[$i]) 38 $bars[$i] $Palette.Cyan $null 6
  }
  Line $G 112 762 780 762 $Palette.Line 1
  Round-Rect $G 86 818 660 46 "#ffffff" $Palette.Line 8
  Text $G "输入问题，例如：哪些项目可能延期？" 106 832 340 18 14 $Palette.Muted
  Round-Rect $G 760 818 88 46 $Palette.Gold $null 8
  Text $G "提问" 788 832 32 18 14 "#2a1d09" "Bold" "Center"
  Round-Rect $G 990 278 404 620 $Palette.Panel $Palette.Line 8
  Text $G "推荐问法" 1020 306 140 28 24 $Palette.Ink "Bold"
  $qs = @("本周有哪些项目风险需要我处理？", "哪个组别降本效果最好？", "帮我生成月度会议纪要摘要。", "预算接近阈值的项目排序。")
  $y = 370
  foreach ($q in $qs) {
    Round-Rect $G 1020 $y 310 54 $Palette.Soft $null 8
    Text $G $q 1040 ($y + 16) 260 18 14 $Palette.Ink
    $y += 72
  }
  Text $G "后续可接入真实数据表、知识库和权限体系，让 AI 只回答当前用户可见范围内的数据。" 1020 706 300 72 15 $Palette.Muted
}

function Draw-DarkOffice($G, $Title, $Desc, $Accent, $Mode) {
  Header $G "风管组 28F"
  $bg = B "#061827"
  $G.FillRectangle($bg, 0, 74, $W, ($H - 74))
  $bg.Dispose()
  for ($i = 0; $i -lt 42; $i++) { Line $G ($i * 36) 74 ($i * 36) $H "#0b2a3e" 1 }
  for ($i = 0; $i -lt 26; $i++) { Line $G 0 (92 + $i * 36) $W (92 + $i * 36) "#0b2a3e" 1 }
  Pill $G "风管组 · 28F" 44 104 132 "#0e3448" "#dff8ff"
  Text $G $Title 44 146 420 50 42 "#f6fbff" "Bold"
  Text $G $Desc 46 206 620 34 17 "#93aebd"

  $ribbon = @(@("实时在线", "数据同步 09:00"), @("风管组", "当前楼层"), @($Mode, "功能场景"))
  $x = 44
  foreach ($item in $ribbon) {
    Round-Rect $G $x 266 270 62 "#102a3d" "#21485e" 8
    Text $G $item[0] ($x + 18) 280 130 22 17 "#ffffff" "Bold"
    Text $G $item[1] ($x + 18) 306 160 16 12 "#86a4b4"
    $x += 290
  }

  $kpis = @(@("42", "在办项目"), @("91%", "节点准时率"), @("136.8万", "累计降本"), @("8", "待处理预警"))
  $x = 44
  foreach ($k in $kpis) {
    Round-Rect $G $x 360 310 96 "#102a3d" "#21485e" 8
    $accentBrush = B $Accent
    $G.FillRectangle($accentBrush, $x, 360, 5, 96)
    $accentBrush.Dispose()
    Text $G $k[0] ($x + 22) 382 160 34 30 "#ffffff" "Bold"
    Text $G $k[1] ($x + 22) 424 160 20 13 "#93aebd"
    $x += 332
  }

  Round-Rect $G 44 492 870 348 "#0b2239" "#21485e" 8
  Text $G "核心工作区" 74 520 160 28 24 "#f6fbff" "Bold"
  if ($Mode -eq "TRACK") {
    $cols = @("线索池", "进行中", "风险预警", "已交付")
    $cx = 74
    foreach ($c in $cols) {
      Round-Rect $G $cx 574 190 220 "#102a3d" "#21485e" 8
      Text $G $c ($cx + 16) 592 100 20 15 "#f6fbff" "Bold"
      Round-Rect $G ($cx + 16) 632 154 54 "#18364a" "#21485e" 8
      Round-Rect $G ($cx + 16) 706 154 54 "#18364a" "#21485e" 8
      $cx += 204
    }
  } elseif ($Mode -eq "AI") {
    Round-Rect $G 92 584 520 64 "#18364a" "#21485e" 8
    Text $G "本月预算使用率为什么上升？" 116 606 300 18 15 "#dff8ff"
    Round-Rect $G 160 682 620 88 "#0e3448" "#1bb7c8" 8
    Text $G "预算使用率较上月上升 8 个百分点，主要由工具续费和专项咨询付款驱动。" 184 706 540 34 15 "#dff8ff"
  } else {
    for ($i = 0; $i -lt 8; $i++) {
      $barH = 58 + (($i * 23) % 130)
      Round-Rect $G (98 + $i * 88) (790 - $barH) 42 $barH $Accent $null 6
    }
    Line $G 82 794 820 794 "#21485e" 1
  }

  Round-Rect $G 946 492 448 348 "#0b2239" "#21485e" 8
  Text $G "智能建议" 976 520 140 28 24 "#f6fbff" "Bold"
  $y = 580
  foreach ($t in @("优先处理高风险事项", "同步预算和项目口径", "归档关键会议纪要", "生成本周行动摘要")) {
    Round-Rect $G 976 $y 340 50 "#102a3d" "#21485e" 8
    Text $G $t 996 ($y + 16) 260 18 14 "#dceaf1"
    $y += 66
  }
}

function Draw-Blueprint-Node($G, $X, $Y, $Width, $Height, $Title, $Sub, $Code, $Accent) {
  Round-Rect $G $X $Y $Width $Height "#0b2239" "#21485e" 8
  $brush = B $Accent
  $G.FillRectangle($brush, $X, $Y, 5, $Height)
  $G.FillRectangle($brush, ($X + $Width - 46), ($Y + $Height - 16), 34, 3)
  $brush.Dispose()
  Text $G $Code ($X + 16) ($Y + 14) 80 16 12 $Accent "Bold"
  Text $G $Title ($X + 16) ($Y + 38) 130 26 20 "#ffffff" "Bold"
  Text $G $Sub ($X + 16) ($Y + 72) ($Width - 36) 34 12 "#91aebe"
}

function Draw-Blueprint-Plane($G, $X, $Y, $Width, $Height) {
  $points = @(
    (New-Object System.Drawing.Point ($X + 50), ($Y + 54)),
    (New-Object System.Drawing.Point ($X + [int]($Width * 0.72)), ($Y + 12)),
    (New-Object System.Drawing.Point ($X + $Width - 24), ($Y + 102)),
    (New-Object System.Drawing.Point ($X + $Width - 86), ($Y + $Height - 42)),
    (New-Object System.Drawing.Point ($X + 170), ($Y + $Height - 12)),
    (New-Object System.Drawing.Point ($X + 18), ($Y + [int]($Height * 0.68)))
  )
  $brush = B "#102a3d"
  $G.FillPolygon($brush, $points)
  $brush.Dispose()
  $pen = P "#2e6077" 2
  $G.DrawPolygon($pen, $points)
  $pen.Dispose()
  for ($i = 0; $i -lt 10; $i++) {
    Line $G ($X + 80 + $i * 72) ($Y + 80) ($X + 20 + $i * 72) ($Y + $Height - 52) "#163b51" 1
  }
  for ($i = 0; $i -lt 6; $i++) {
    Line $G ($X + 88) ($Y + 92 + $i * 58) ($X + $Width - 104) ($Y + 48 + $i * 58) "#163b51" 1
  }
}

function Draw-Home($G) {
  Header $G "总部数智中枢"
  Pill $G "ITG Digital Office" 44 124 160
  Text $G "数智化虚拟办公室" 44 176 560 72 58 $Palette.Ink "Bold"
  Text $G "按组别进入对应运营楼层，集中查看项目、预算、荣誉、文档、团队和常用系统入口。" 46 270 520 64 18 "#4d5e68"
  Round-Rect $G 46 372 146 42 $Palette.Gold $null 8
  Text $G "进入实例楼层" 66 384 106 18 15 "#2a1d09" "Bold" "Center"
  Round-Rect $G 580 128 760 620 "#ffffff" $Palette.Line 8
  Text $G "选择运营楼层" 620 166 180 30 26 $Palette.Ink "Bold"
  Text $G "点击后进入对应小组空间。" 620 206 280 24 15 $Palette.Muted
  Pill $G "6 个小组" 1210 162 90
  $groups = @(
    @("28F", "风管组", "风险预警、流程穿透、履约协同", $Palette.Cyan),
    @("27F", "物管组", "资产巡检、物业服务、空间运营", $Palette.Jade),
    @("26F", "贸管组", "贸易执行、客户协同、供应链节点", $Palette.Ocean),
    @("25F", "期现组", "期现联动、价格风险、套保复盘", $Palette.Coral),
    @("24F", "信管组", "数据治理、系统台账、智能运营", $Palette.Violet),
    @("23F", "保险组", "保单管理、理赔追踪、风险兜底", $Palette.Gold)
  )
  $y = 260
  $index = 1
  foreach ($item in $groups) {
    Round-Rect $G 620 $y 650 74 "#f9fcfd" $Palette.Line 8
    $brush = B $item[3]
    $G.FillRectangle($brush, 620, $y, 5, 74)
    $brush.Dispose()
    Text $G ("0" + $index) 646 ($y + 24) 42 24 20 $item[3] "Bold" "Center"
    Round-Rect $G 708 ($y + 14) 70 46 $Palette.Ink2 $null 6
    Text $G $item[0] 708 ($y + 27) 70 18 15 "#ffffff" "Bold" "Center"
    Text $G $item[1] 804 ($y + 14) 88 24 20 $Palette.Ink "Bold"
    Text $G $item[2] 894 ($y + 19) 230 18 12 $Palette.Muted
    Round-Rect $G 1186 ($y + 22) 52 30 "#e5f4f7" "#c8e5ec" 6
    Text $G "进入" 1194 ($y + 30) 36 14 12 $Palette.Ocean "Bold" "Center"
    $y += 84
    $index++
  }
}

function Draw-Floor($G) {
  Header $G "风管组 28F"
  Pill $G "28F · 风管组" 44 108 132
  Text $G "进入风管组的运营楼层" 44 150 520 54 42 $Palette.Ink "Bold"
  Text $G "楼层采用玻璃蓝图导航，把七个业务场景整合在同一个运营空间里。" 46 208 650 34 17 $Palette.Muted
  $nav = @("风管组 28F", "物管组 27F", "贸管组 26F", "期现组 25F", "信管组 24F", "保险组 23F")
  Round-Rect $G 44 286 220 570 $Palette.Panel $Palette.Line 8
  $y = 306
  foreach ($n in $nav) {
    $fill = if ($n.StartsWith("风管")) { $Palette.Ink2 } else { $Palette.Soft }
    $color = if ($n.StartsWith("风管")) { "#ffffff" } else { $Palette.Ink }
    Round-Rect $G 62 $y 184 44 $fill $null 8
    Text $G $n 78 ($y + 12) 150 18 14 $color "Bold"
    $y += 54
  }
  Round-Rect $G 286 286 788 570 "#061827" "#21485e" 8
  Text $G "空间蓝图 · 28F" 312 310 130 18 12 "#dff8ff"
  Draw-Blueprint-Plane $G 330 360 690 330
  $halo = P "#1bb7c8" 2
  $G.DrawEllipse($halo, 610, 438, 230, 230)
  $halo.Dispose()
  Draw-Blueprint-Node $G 364 374 190 124 "大厅看板" "项目跟踪表" "TRACK" $Palette.Ocean
  Draw-Blueprint-Node $G 574 374 190 124 "度支处" "预算与降本" "COST" $Palette.Jade
  Draw-Blueprint-Node $G 784 374 190 124 "荣誉室" "成果与标杆" "HONOR" $Palette.Gold
  Draw-Blueprint-Node $G 468 548 190 124 "昭文馆" "报告与纪要" "DOC" $Palette.Violet
  Draw-Blueprint-Node $G 678 548 190 124 "翰林院" "团队画像" "TEAM" $Palette.Coral
  Round-Rect $G 318 780 220 58 "#14334d" "#2e6077" 8
  Text $G "风管组 · 28F" 334 792 110 18 15 "#ffffff" "Bold"
  Text $G "统一运营空间导航" 334 816 140 16 11 "#c6d8df"

  Round-Rect $G 1096 286 298 570 $Palette.Panel $Palette.Line 8
  Text $G "传送门" 1124 314 120 24 20 $Palette.Ink "Bold"
  Text $G "常用系统入口" 1264 320 90 16 11 $Palette.Muted
  $platforms = @("智信行情","运管智库","数来宝","ERP NEXT","运管平台","采集平台")
  $colors = @($Palette.Cyan,$Palette.Violet,$Palette.Jade,$Palette.Gold,$Palette.Coral,$Palette.Ocean)
  $y = 354
  for ($i=0; $i -lt $platforms.Count; $i++) {
    Round-Rect $G 1124 $y 220 42 $colors[$i] $null 8
    Text $G $platforms[$i] 1142 ($y + 12) 120 18 14 "#ffffff" "Bold"
    $y += 50
  }
  Text $G "平台日活" 1124 682 120 28 24 $Palette.Ink "Bold"
  Text $G "查看平台使用率" 1268 688 90 16 11 $Palette.Muted
  Round-Rect $G 1124 722 132 36 $Palette.Soft $null 8
  Text $G "智信行情" 1142 732 86 16 13 $Palette.Ink "Bold"
  $gaugeBrush = B $Palette.Cyan
  $G.FillEllipse($gaugeBrush, 1264, 704, 96, 96)
  $gaugeBrush.Dispose()
  Text $G "86%" 1286 730 52 24 24 "#ffffff" "Bold" "Center"
  Text $G "智信行情" 1272 762 80 14 11 "#ffffff" "Regular" "Center"
  Round-Rect $G 1124 790 106 48 "#f5fafc" $Palette.Line 8
  Text $G "1,286" 1140 798 70 20 17 $Palette.Ink "Bold"
  Text $G "日活数" 1140 822 62 14 11 $Palette.Muted
  Round-Rect $G 1242 790 106 48 "#f5fafc" $Palette.Line 8
  Text $G "1,495" 1258 798 70 20 17 $Palette.Ink "Bold"
  Text $G "总用户数" 1258 822 62 14 11 $Palette.Muted
}

Base "01-home.png" { param($G) Draw-Home $G }
Base "02-floor-air.png" { param($G) Draw-Floor $G }
Base "03-dashboard.png" { param($G) Draw-DarkOffice $G "大厅看板" "项目跟踪表与跨组协同状态" $Palette.Ocean "TRACK" }
Base "04-budget.png" { param($G) Draw-DarkOffice $G "度支处" "预算使用、降本效果与资源效率" $Palette.Jade "COST" }
Base "05-honor.png" { param($G) Draw-DarkOffice $G "荣誉室" "部门获奖、标杆案例与荣誉档案" $Palette.Gold "HONOR" }
Base "06-docs.png" { param($G) Draw-DarkOffice $G "昭文馆" "报告、会议纪要、制度与复盘材料" $Palette.Violet "DOC" }
Base "07-academy.png" { param($G) Draw-DarkOffice $G "翰林院" "团队成员画像、专长与项目经历" $Palette.Coral "TEAM" }
Base "08-portal.png" { param($G) Draw-DarkOffice $G "传送门" "常用门户、运管网址与业务入口" $Palette.Cyan "LINK" }
Base "09-ai.png" { param($G) Draw-DarkOffice $G "智多星" "AI 问数、数据解释与行动建议" $Palette.Ink "AI" }

$sheetW = 1800
$sheetH = 1440
$sheet = New-Object System.Drawing.Bitmap $sheetW, $sheetH
$sg = [System.Drawing.Graphics]::FromImage($sheet)
$sg.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$sg.Clear((C $Palette.Paper))
Text $sg "国贸数智化虚拟办公室 · 页面总览" 40 28 760 46 34 $Palette.Ink "Bold"
Text $sg "首界面、楼层总览与 7 个办公室独立视觉稿" 42 78 600 28 18 $Palette.Muted
$files = Get-ChildItem $OutDir -Filter "*.png" | Where-Object { $_.Name -ne "00-contact-sheet.png" } | Sort-Object Name
$thumbW = 540
$thumbH = 360
$idx = 0
foreach ($file in $files) {
  $img = [System.Drawing.Image]::FromFile($file.FullName)
  $x = 40 + (($idx % 3) * 585)
  $y = 130 + ([math]::Floor($idx / 3) * 410)
  Round-Rect $sg $x $y $thumbW ($thumbH + 34) "#ffffff" $Palette.Line 8
  $dest = New-Object System.Drawing.Rectangle ($x + 10), ($y + 10), ($thumbW - 20), ($thumbH - 20)
  $sg.DrawImage($img, $dest)
  Text $sg $file.BaseName ($x + 14) ($y + $thumbH + 6) 300 22 16 $Palette.Ink "Bold"
  $img.Dispose()
  $idx++
}
$sheetPath = Join-Path $OutDir "00-contact-sheet.png"
$sheet.Save($sheetPath, [System.Drawing.Imaging.ImageFormat]::Png)
$sg.Dispose()
$sheet.Dispose()

Write-Host "Product images saved to $OutDir"


















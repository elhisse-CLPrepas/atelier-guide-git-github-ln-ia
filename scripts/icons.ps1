Add-Type -AssemblyName System.Drawing
$iconRoot = Join-Path $PSScriptRoot '../public/icons'
$fontStyle = [System.Drawing.FontStyle]::Bold
foreach ($size in @(192, 512)) {
    $bitmap = New-Object System.Drawing.Bitmap($size, $size)
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $graphics.Clear([System.Drawing.ColorTranslator]::FromHtml('#102c32'))
    $gold = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml('#d3b574'))
    $pen = New-Object System.Drawing.Pen([System.Drawing.ColorTranslator]::FromHtml('#d3b574'), ($size / 80))
    $graphics.DrawRectangle($pen, ($size * .2), ($size * .2), ($size * .6), ($size * .6))
    $font = New-Object System.Drawing.Font('Segoe UI', ($size * .18), $fontStyle, ([System.Drawing.GraphicsUnit]::Pixel))
    $format = New-Object System.Drawing.StringFormat
    $format.Alignment = [System.Drawing.StringAlignment]::Center
    $format.LineAlignment = [System.Drawing.StringAlignment]::Center
    $rectangle = New-Object System.Drawing.RectangleF(0, 0, $size, $size)
    $graphics.DrawString('LN-IA', $font, $gold, $rectangle, $format)
    $bitmap.Save((Join-Path $iconRoot "icon-$size.png"), [System.Drawing.Imaging.ImageFormat]::Png)
    if ($size -eq 512) { $bitmap.Save((Join-Path $iconRoot 'maskable-512.png'), [System.Drawing.Imaging.ImageFormat]::Png) }
    $format.Dispose(); $font.Dispose(); $pen.Dispose(); $gold.Dispose(); $graphics.Dispose(); $bitmap.Dispose()
}

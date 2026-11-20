$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$root = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../data/sample-import/image-extraction'))
$rows = Get-Content -LiteralPath (Join-Path $root 'image-manifest.json') -Raw -Encoding utf8 | ConvertFrom-Json
$output = Join-Path $root 'contact-sheets'
[IO.Directory]::CreateDirectory($output) | Out-Null
$checks = @()
foreach ($group in ($rows | Where-Object status -eq 'downloaded' | Group-Object store_id)) {
  $items = @($group.Group)
  for ($offset = 0; $offset -lt $items.Count; $offset += 25) {
    $bitmap = [Drawing.Bitmap]::new(1000, 1200)
    $graphics = [Drawing.Graphics]::FromImage($bitmap)
    $graphics.Clear([Drawing.Color]::White)
    $font = [Drawing.Font]::new('Arial', 10)
    $heading = [Drawing.Font]::new('Arial', 14)
    $graphics.DrawString(($group.Name + ' - downloaded candidates (not product-match approval)'), $heading, [Drawing.Brushes]::Black, 12, 8)
    for ($i = 0; $i -lt 25 -and ($offset + $i) -lt $items.Count; $i++) {
      $row = $items[$offset + $i]
      $x = ($i % 5) * 200
      $y = [Math]::Floor($i / 5) * 230 + 40
      $file = Join-Path $root $row.local_file
      try {
        $image = [Drawing.Image]::FromFile($file)
        try {
          $checks += [PSCustomObject]@{product_id=$row.product_id; width=$image.Width; height=$image.Height; decoded=$true}
          $scale = [Math]::Min(184.0 / $image.Width, 177.0 / $image.Height)
          $w = [int]($image.Width * $scale); $h = [int]($image.Height * $scale)
          $graphics.DrawImage($image, [int]($x + (200 - $w) / 2), [int]$y, $w, $h)
        } finally { $image.Dispose() }
      } catch {
        $checks += [PSCustomObject]@{product_id=$row.product_id; width=0; height=0; decoded=$false}
        $graphics.DrawString('Preview unavailable', $font, [Drawing.Brushes]::Red, [single]($x+8), [single]($y+70))
      }
      $graphics.DrawString($row.product_id, $font, [Drawing.Brushes]::Black, [single]($x+8), [single]($y+182))
      $name = [string]$row.product
      if ($name.Length -gt 27) { $name = $name.Substring(0,27) + '...' }
      $graphics.DrawString($name, $font, [Drawing.Brushes]::Black, [single]($x+8), [single]($y+199))
    }
    $page = [int]([Math]::Floor($offset / 25) + 1)
    $bitmap.Save((Join-Path $output ($group.Name + '-' + $page + '.jpg')), [Drawing.Imaging.ImageFormat]::Jpeg)
    $heading.Dispose(); $font.Dispose(); $graphics.Dispose(); $bitmap.Dispose()
  }
}
$checks | ConvertTo-Json | Set-Content -LiteralPath (Join-Path $root 'image-dimensions.json') -Encoding utf8
Write-Output ('Decoded ' + @($checks | Where-Object decoded).Count + ' of ' + $checks.Count + ' downloaded product images.')

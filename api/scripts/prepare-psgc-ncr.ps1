param(
  [string]$Source = "$PSScriptRoot/../data/reference/sources/PSGC-3Q-2026-Publication-Datafile.xlsx",
  [string]$Output = "$PSScriptRoot/../data/reference/psgc-2026q3-ncr.json"
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$archive = [IO.Compression.ZipFile]::OpenRead((Resolve-Path $Source))
function Read-WorkbookXml([string]$entryName) {
  $reader = [IO.StreamReader]::new($archive.GetEntry($entryName).Open())
  try { return [xml]$reader.ReadToEnd() } finally { $reader.Dispose() }
}
try {
  $workbook = Read-WorkbookXml 'xl/workbook.xml'
  $relationships = Read-WorkbookXml 'xl/_rels/workbook.xml.rels'
  $tab = $workbook.workbook.sheets.sheet | Where-Object name -eq 'PSGC'
  if (-not $tab) { throw 'PSGC sheet missing.' }
  $relationshipId = $tab.GetAttribute('id', 'http://schemas.openxmlformats.org/officeDocument/2006/relationships')
  $target = ($relationships.Relationships.Relationship | Where-Object Id -eq $relationshipId).Target
  $shared = Read-WorkbookXml 'xl/sharedStrings.xml'
  $strings = @($shared.sst.si | ForEach-Object { $_.InnerText })
  $sheet = Read-WorkbookXml ('xl/' + $target)
  $rows = [Collections.Generic.List[object]]::new()
  $cities = @{}
  $cityCode = $null
  $seen = [Collections.Generic.HashSet[string]]::new()
  foreach ($row in $sheet.worksheet.sheetData.row) {
    $cells = @{}
    foreach ($cell in $row.c) {
      $column = $cell.r -replace '\d', ''
      $cells[$column] = if ($cell.t -eq 's') { $strings[[int]$cell.v] } else { [string]$cell.v }
    }
    if ($row.r -eq '1' -and ($cells.B -ne '10-digit PSGC' -or $cells.E -ne 'Geographic Level')) { throw 'Unexpected PSGC columns.' }
    $code = $cells.B
    if ($code -notlike '13*') { continue }
    if ($code -notmatch '^\d{10}$') { throw 'Invalid PSGC code.' }
    # Pob. identifies a poblacion and is not an inactive/deleted status.
    if ($cells.L -and $cells.L -ne 'Pob.') { throw "Review NCR status before importing: $code" }
    if ($cells.E -in @('City', 'Mun')) {
      $cityCode = $code
      $cities[$code] = $cells.C.Trim()
    } elseif ($cells.E -eq 'Bgy') {
      if (-not $cityCode -or -not $seen.Add($code)) { throw 'Missing city or duplicate barangay code.' }
      if ($code.Substring(0,5) -ne $cityCode.Substring(0,5)) { throw 'Barangay/city hierarchy mismatch.' }
      # Manila sub-municipalities retain City of Manila as their parent.
      $rows.Add([ordered]@{
        province = 'National Capital Region (NCR)'
        province_code = '1300000000' # Compatibility region bucket, not a province.
        city_municipality = $cities[$cityCode]; city_code = $cityCode
        barangay = $cells.C.Trim(); barangay_code = $code
      })
    }
  }
  if ($cities.Count -ne 17 -or $rows.Count -ne 1715) { throw 'Unexpected counts for the frozen NCR 3Q 2026 dataset.' }
  $hash = (Get-FileHash -LiteralPath $Source -Algorithm SHA256).Hash.ToLowerInvariant()
  $dataset = [ordered]@{
    kind = 'locations'; version = 'psgc-2026q3-ncr'; owner = 'CANVAS'; frozenOn = '2026-11-19'
    sources = @([ordered]@{
      title = 'PSA PSGC 3Q 2026 Publication Datafile - NCR subset'
      reference = 'https://psa.gov.ph/system/files/scd/PSGC-3Q-2026-Publication-Datafile.xlsx'
      retrievedOn = '2026-11-19'; sha256 = $hash
    })
    rows = @($rows.ToArray() | Sort-Object city_code, barangay_code)
  }
  [IO.File]::WriteAllText([IO.Path]::GetFullPath($Output), ($dataset | ConvertTo-Json -Depth 8), [Text.UTF8Encoding]::new($false))
  [pscustomobject]@{version=$dataset.version; cities=$cities.Count; barangays=$rows.Count; sourceSha256=$hash} | ConvertTo-Json -Compress
} finally { $archive.Dispose() }

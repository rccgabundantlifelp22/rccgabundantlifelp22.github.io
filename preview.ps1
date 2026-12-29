$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
function List($d) { Get-ChildItem $d -File | Sort-Object Name | ForEach-Object { "$d/" + [uri]::EscapeDataString($_.Name) } }
$h = ConvertTo-Json -InputObject @(List 'highlights')
$s = ConvertTo-Json -InputObject @(List 'sunday')
$y = ConvertTo-Json -InputObject ([IO.File]::ReadAllText((Join-Path $PSScriptRoot 'hymn.txt')))
"window.HIGHLIGHTS=$h;`nwindow.SUNDAY=$s;`nwindow.HYMN=$y;" | Set-Content -Encoding UTF8 preview-data.js
Start-Process (Join-Path $PSScriptRoot 'index.html')

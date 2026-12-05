# SharkPark - Masaustu (Tauri) uygulamasinin baglanacagi sunucuyu ayarlar.
# scripts\8_masaustu_baslat.bat (yerel) ve scripts\9_bulut_test_baslat.bat (bulut) cagirir.
# Uygulama ayari %APPDATA%\com.sharkpark.operator\server.json dosyasinda tutulur (uygulamadaki
# Giris > Sunucu ayarlari ekraniyla ayni dosya). Yalnizca apiUrl ve visionUrl degisir; otopark kodu
# ve donanim ayarlari korunur. Degisiklik uygulama bir sonraki acilisinda gecerli olur.
param(
    [Parameter(Mandatory = $true)][string]$Api,
    [Parameter(Mandatory = $true)][string]$Vision
)
$ErrorActionPreference = 'Stop'
$dir = Join-Path $env:APPDATA 'com.sharkpark.operator'
$file = Join-Path $dir 'server.json'
$cfg = [ordered]@{}
if (Test-Path $file) {
    try {
        $current = Get-Content -Raw -Encoding UTF8 $file | ConvertFrom-Json
        foreach ($p in $current.PSObject.Properties) { $cfg[$p.Name] = $p.Value }
    } catch {
        Write-Host "UYARI: Mevcut masaustu sunucu ayari okunamadi; yeniden yaziliyor."
    }
}
$cfg['apiUrl'] = $Api.TrimEnd('/')
$cfg['visionUrl'] = $Vision.TrimEnd('/')
New-Item -ItemType Directory -Force -Path $dir | Out-Null
$json = $cfg | ConvertTo-Json -Depth 5
[System.IO.File]::WriteAllText($file, $json, (New-Object System.Text.UTF8Encoding $false))
Write-Host "Masaustu uygulamasi bu sunucuya baglanacak: $($cfg['apiUrl'])"

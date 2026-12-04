# SharkPark - Bulut API kontrolü (scripts\9_bulut_test_baslat.bat çağırır)
#   1) Render'daki API uyuyorsa uyandırır (ücretsiz planda ilk istek ~1 dk sürebilir)
#   2) Buluttaki API'nin yereldeki kodla aynı özelliklere sahip olup olmadığını denetler:
#      yereldeki denetleyicilerde tanımlı tüm uç noktalar buluttaki Swagger listesinde olmalı.
# Çıkış kodu: 0 = aynı sürüm, 2 = bulut eski (eksik uç nokta var), 1 = bulut API'ye ulaşılamadı
param(
    [Parameter(Mandatory = $true)][string]$Api,
    [int]$WaitSeconds = 150
)
$ErrorActionPreference = 'Stop'
$Api = $Api.TrimEnd('/')
$root = Split-Path -Parent $PSScriptRoot

Write-Host "Bulut API uyandiriliyor: $Api"
$deadline = (Get-Date).AddSeconds($WaitSeconds)
$ready = $false
while ((Get-Date) -lt $deadline) {
    try {
        $r = Invoke-WebRequest -Uri "$Api/api/parking/summary" -UseBasicParsing -TimeoutSec 30
        if ($r.StatusCode -eq 200) { $ready = $true; break }
    } catch { }
    Start-Sleep -Seconds 3
}
if (-not $ready) {
    Write-Host "HATA: Bulut API $WaitSeconds saniyede yanit vermedi. Render panelinde servisin durumuna bakin." -ForegroundColor Red
    exit 1
}
Write-Host "Bulut API hazir."

# Yereldeki denetleyicilerden uç nokta listesi (yöntem + yol). Ayrıştırma basit tutuldu:
# [Route("...")] sınıf öneki + [HttpGet/Post/Put/Delete("...")] eylem yolu.
$local = New-Object System.Collections.Generic.HashSet[string]
Get-ChildItem -Path (Join-Path $root 'backend\src\OtoparkSistemi.Api\Controllers') -Filter *.cs | ForEach-Object {
    $text = Get-Content -Raw -Encoding UTF8 $_.FullName
    $parts = [regex]::Split($text, '\r?\n(?=\[ApiController\]|\[Route)')
    foreach ($part in $parts) {
        $cls = [regex]::Match($part, '\[Route\("([^"]+)"\)\]\s*(\[[^\r\n]*\]\s*)*public class (\w+)')
        if (-not $cls.Success) { continue }
        $base = $cls.Groups[1].Value.Replace('[controller]', $cls.Groups[3].Value.Replace('Controller', '').ToLower()).Trim('/')
        foreach ($m in [regex]::Matches($part, '\[Http(Get|Post|Put|Delete)(?:\("([^"]*)"\))?\]')) {
            $path = '/' + $base
            if ($m.Groups[2].Value) { $path += '/' + $m.Groups[2].Value }
            $path = [regex]::Replace($path, '\{(\w+)(:[^}]*)?\}', '{$1}')
            [void]$local.Add($m.Groups[1].Value.ToUpper() + ' ' + $path)
        }
    }
}

try {
    $swagger = Invoke-RestMethod -Uri "$Api/swagger/v1/swagger.json" -TimeoutSec 60
} catch {
    Write-Host "UYARI: Buluttaki Swagger listesi okunamadi; surum karsilastirmasi atlandi." -ForegroundColor Yellow
    exit 0
}
$cloud = New-Object System.Collections.Generic.HashSet[string]
foreach ($p in $swagger.paths.PSObject.Properties) {
    foreach ($verb in $p.Value.PSObject.Properties) {
        [void]$cloud.Add($verb.Name.ToUpper() + ' ' + [regex]::Replace($p.Name, '\{(\w+)(:[^}]*)?\}', '{$1}'))
    }
}

$missing = @($local | Where-Object { -not $cloud.Contains($_) } | Sort-Object)
if ($missing.Count -eq 0) {
    Write-Host "Bulut API yereldeki kodla ayni ozelliklere sahip ($($local.Count) uc nokta)." -ForegroundColor Green
    exit 0
}
Write-Host ""
Write-Host "UYARI: Buluttaki API yereldeki koddan ESKI. Bulutta olmayan $($missing.Count) uc nokta:" -ForegroundColor Yellow
$missing | ForEach-Object { Write-Host "   $_" -ForegroundColor Yellow }
Write-Host "Bu ozellikler bulutta calismaz. Render'da 'main' dalinin son halini yayimlayin: docs\BULUT.md" -ForegroundColor Yellow
exit 2

param([Parameter(Mandatory = $true)][string]$Api)

$ErrorActionPreference = 'Stop'
$Api = $Api.TrimEnd('/')
$root = Split-Path -Parent $PSScriptRoot
$vision = Join-Path $root 'vision-service'
$python = Join-Path $vision '.venv\Scripts\python.exe'

function Get-CameraHealth {
    try {
        Invoke-RestMethod 'http://127.0.0.1:8000/health' -TimeoutSec 2
    } catch {
        $null
    }
}

$lock = New-Object System.Threading.Mutex($false, 'Local\OtoparkBulutKamera8000')
$ownsLock = $false
try {
    try {
        $ownsLock = $lock.WaitOne([TimeSpan]::FromSeconds(45))
    } catch [System.Threading.AbandonedMutexException] {
        $ownsLock = $true
    }
    if (-not $ownsLock) { throw 'Kamera servisi baslatma islemi zaman asimina ugradi.' }

    $health = Get-CameraHealth
    if (-not $health) {
        if (-not (Test-Path -LiteralPath $python)) {
            throw 'Kamera servisi kurulu degil. Once scripts\1_kurulum.bat dosyasini calistirin.'
        }
        $key = $env:VISION_API_KEY
        $config = Join-Path $root 'backend\src\OtoparkSistemi.Api\appsettings.Neon.json'
        if (-not $key -and (Test-Path -LiteralPath $config)) {
            $key = (Get-Content -LiteralPath $config -Raw -Encoding UTF8 | ConvertFrom-Json).Vision.ApiKey
        }
        if (-not $key) {
            Write-Warning 'Bulut kamera anahtari bulunamadi. Plaka okumalarinin buluta kaydi icin VISION_API_KEY ayarlayin.'
        }

        $start = New-Object System.Diagnostics.ProcessStartInfo
        $start.FileName = $python
        $start.Arguments = '-m uvicorn app.main:app --host 127.0.0.1 --port 8000'
        $start.WorkingDirectory = $vision
        $start.UseShellExecute = $false
        $start.CreateNoWindow = $true
        $start.EnvironmentVariables['BACKEND_URL'] = $Api
        if ($key) { $start.EnvironmentVariables['VISION_API_KEY'] = $key }
        $process = [System.Diagnostics.Process]::Start($start)
        for ($attempt = 0; $attempt -lt 30 -and -not $process.HasExited; $attempt++) {
            $health = Get-CameraHealth
            if ($health) { break }
            Start-Sleep -Milliseconds 750
        }
        if (-not $health) { throw 'Kamera servisi 8000 portunda acilamadi. Portu ve kamera kurulumunu kontrol edin.' }
    }

    if ($health.details.backendUrl -ne $Api) {
        throw '8000 portundaki kamera servisi baska bir API kullanmakta. O servisi kapatip tekrar deneyin.'
    }
    Write-Host 'Yerel kamera servisi hazir (8000).'
} catch {
    Write-Host "Kamera uyarisi: $($_.Exception.Message)" -ForegroundColor Yellow
    exit 1
} finally {
    if ($ownsLock) { $lock.ReleaseMutex() }
    $lock.Dispose()
}

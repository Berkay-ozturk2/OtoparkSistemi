# API Sözleşmesi (Tüm modüllerin uyacağı tek kaynak)

Bu belge görüntü işleme servisi, ana backend ve web arayüzü arasındaki sözleşmedir.
Bir uç nokta değişecekse önce bu belge güncellenir.

## 1. Portlar ve adresler (yerel geliştirme)

| Servis | Teknoloji | Adres |
|---|---|---|
| Ana API (backend) | ASP.NET Core 10 | http://localhost:5080 |
| SignalR hub | ASP.NET Core SignalR | http://localhost:5080/hubs/parking |
| Görüntü işleme servisi | FastAPI + Uvicorn | http://localhost:8000 |
| Web arayüzü | React + Vite | http://localhost:5173 |
| Veritabanı | PostgreSQL 17 (veya geliştirmede SQLite) | localhost:5432 |

- Tüm JSON alan adları **camelCase**'dir. Tarihler ISO-8601 UTC (`2026-11-25T08:30:00Z`).
- Para birimi TL, `decimal` (JSON'da sayı, ör. `45.5`).
- Hata yanıtı: HTTP 4xx/5xx + `{ "message": "Türkçe açıklama" }`.
- Plaka normal biçimi: **boşluksuz, büyük harf** (`34ABC123`). Görüntülerken `34 ABC 123` biçimine çevrilir.

## 2. Kimlik doğrulama ve roller

JWT Bearer. Roller: `Driver` (Sürücü), `Operator` (Otopark Görevlisi), `Admin` (Yönetici).

| Yöntem | Yol | Rol | Gövde → Yanıt |
|---|---|---|---|
| POST | /api/auth/login | herkes | `{email, password}` → `{token, user:{id, fullName, email, phone, role}}` |
| POST | /api/auth/register | herkes | `{fullName, email, phone, password, kvkkAccepted:true, marketingConsent:bool}` → login yanıtı ile aynı (rol `Driver`) |
| GET | /api/auth/me | giriş yapmış | → `user` |

Hesap her istekte denetlenir: pasifleştirilen, silinen veya rolü değişen kullanıcının token'ı süresi dolmadan geçersiz olur
(`401`) ve görevli/yönetici SignalR bağlantısı kesilir. Kullanıcı yeniden giriş yapar.

Parola güvenliği:

- Parolalar veritabanında yalnızca bcrypt özeti olarak saklanır (`Users.PasswordHash`, iş faktörü 11, parolaya özel tuz).
- Yeni parola en az **8 karakter** olmalıdır (kayıt ve yöneticinin hesap açması). Kısa parola → 400.
- **IP başına sınır:** `login` ve `register` istemci IP'si başına dakikada 10 istek (`RateLimiting:Login`; geliştirme ortamında 60, `appsettings.Development.json`). Aşılınca 429 ve `Retry-After` başlığı.
- **Hesap başına sınır:** aynı e-postaya 15 dakikada 5 başarısız denemeden sonra hesap pencere bitene kadar kilitlenir; doğru parola da 429 döner (`RateLimiting:LoginAccount`; geliştirme ortamında 1 dakikada 10 deneme). Başarılı giriş sayacı sıfırlar. Kilit kayıtlı olmayan e-postalara da aynı şekilde uygulanır.
- Kayıtlı olmayan e-postada da bcrypt çalıştırılır; yanıt süresinden e-postanın kayıtlı olup olmadığı anlaşılmaz.
- Yalnızca Cloudflare üzerinden genel trafik alan Render Free web servisinde `ForwardedHeaders__RenderFreePublicIngress=true` ayarlanır. API, Cloudflare'ın `CF-Connecting-IP` başlığını kullanır. Özel ağ üzerinden trafik almaya başlamadan önce bu seçenek kaldırılır.
- Diğer ters vekillerde `ForwardedHeaders__Enabled=true` ve `ForwardedHeaders__KnownProxies__0` gibi sıralı ayarlarla bilinen vekil IP'leri belirtilir.

Hazır (seed) kullanıcılar:

| E-posta | Parola | Rol |
|---|---|---|
| admin@otopark.local | Admin123! | Admin |
| operator@otopark.local | Operator123! | Operator |
| surucu@otopark.local | Surucu123! | Driver (araçları: 06ABC123) |

## 3. Görüntü servisi → Backend (makineler arası)

Başlık: `X-Api-Key: <Vision:ApiKey>` (varsayılan `dev-vision-key`). JWT gerekmez.

### POST /api/vision/plate-events
Giriş/çıkış kamerası bir plaka okuduğunda gönderilir (aynı plaka için ajan tarafında tekrar önleme yapılır).
```json
{
  "cameraId": "giris-1",
  "gate": "Entry",            // "Entry" | "Exit"
  "plate": "34ABC123",        // normalize edilmiş; okunamadıysa ham metin
  "confidence": 0.87,         // 0..1 (tespit × OCR güveni)
  "formatValid": true,        // TR plaka biçimine uyuyor mu
  "timestamp": "2026-11-25T08:30:00Z",
  "imageBase64": "..."        // isteğe bağlı, plaka kırpıntısı JPEG (KVKK: yalnızca plaka bölgesi)
}
```
Yanıt:
```json
{
  "eventId": 15,
  "decision": "Allowed",      // "Allowed" | "Denied" | "PendingReview"
  "message": "Hoş geldiniz. Önerilen bölge: A",
  "sessionId": 42,
  "suggestedZone": "A",
  "fee": 0
}
```
İş kuralları:
- `confidence < settings.confidenceThreshold` **veya** `formatValid=false` → `PendingReview` (operatör onay kuyruğuna düşer, UC-07).
- Giriş: plakanın açık oturumu varsa `Denied` ("Araç zaten içeride"). Otopark doluysa ve plakaya ait aktif rezervasyon yoksa `Denied`. Rezervasyon varsa `Allowed`, rezervasyon `CheckedIn` olur. Aksi hâlde yeni `ParkingSession` açılır, en çok boş yeri olan bölge önerilir ve oturuma yazılır.
- Çıkış: açık oturum yoksa `PendingReview`. Ücret 0 ise veya ödenmişse (ödeme sonrası `gracePeriodMinutes` içinde çıkış) `Allowed`, oturum kapanır. Aksi hâlde `Denied` + "Ödeme gerekli: 45,00 TL".
- Her olay `GateEvent` olarak kaydedilir ve SignalR `GateEvent` yayınlanır.

### POST /api/vision/occupancy
Doluluk kamerası değişen (veya periyodik tüm) cep durumlarını gönderir.
```json
{
  "cameraId": "doluluk-1",
  "timestamp": "2026-11-25T08:30:00Z",
  "slots": [ { "code": "A01", "occupied": true, "confidence": 0.93 } ]
}
```
Yanıt: `204 No Content`. Backend `SlotsUpdated` ve `SummaryUpdated` yayınlar. Bilinmeyen cep kodları yok sayılır.

### POST /api/vision/heartbeat
`{ "agents": [ { "id": "giris-1", "type": "Gate", "status": "Running", "fps": 4.2, "lastError": null } ] }` → 204.
Backend son durumu bellekte tutar; `GET /api/operator/agents` ile operatöre sunar.

## 4. Herkese açık uç noktalar (giriş gerekmez)

| Yöntem | Yol | Yanıt |
|---|---|---|
| GET | /api/parking/summary | `{total, occupied, free, reserved, occupancyRate}` (occupancyRate 0..1) |
| GET | /api/parking/zones | `[{id, code, name, floor, totalSlots, freeSlots}]` |
| GET | /api/parking/slots | `[{id, code, zoneCode, isOccupied, isReserved, updatedAt, mapX, mapY, mapW, mapH}]` (kroki koordinatları 0..1000 × 0..600 tuval) |
| GET | /api/parking/recommendation | `{zoneCode, zoneName, freeSlots, slotCode}` (en çok boş yeri olan bölge, içinden ilk boş cep) |
| GET | /api/parking/locate/{plate} | `{plate, zoneCode, zoneName, floor, entryTime, durationMinutes, currentFee, isPaid, slotCode, isSubscriber}`; `slotCode` yalnızca cep biliniyorsa dolu. 404 "Araç içeride bulunamadı" (UC-06). IP başına istek sınırı (varsayılan 10 istek/60 sn, geliştirmede 60, `RateLimiting:PlateLookup`); aşılırsa 429 + `Retry-After` |
| GET | /api/parking/tariffs | aktif tarife listesi (aşağıdaki Tariff nesnesi) |
| GET | /api/parking/fee-rules | `{freeMinutes, gracePeriodMinutes, dailyMaxFee}` (yönetici ayarlarından; ana sayfadaki ücretsiz süre metni) |
| GET | /api/payments/quote/{plate} | `{sessionId, plate, entryTime, durationMinutes, amount, isPaid, isSubscriber}`; 404 (UC-03, girişsiz ödeme). `locate` ile **ortak** IP başına istek sınırı (`RateLimiting:PlateLookup`); aşılırsa 429 + `Retry-After` |
| POST | /api/payments/pay | aşağıya bakın — girişsiz de çalışır |
| POST | /api/privacy/requests | `{fullName, email, plate, type:"Delete"|"Objection"|"Info", message}` → 201 (KVKK ilgili kişi talebi); `plate` isteğe bağlı, yazılırsa TR biçiminde olmalı (400) |

### Ödeme (UC-03, UC-04) — POST /api/payments/pay
```json
{ "sessionId": 42, "reservationId": null,
  "card": { "holderName": "Ad Soyad", "number": "5528790000000008", "expireMonth": "12", "expireYear": "2030", "cvc": "123" } }
```
Yanıt: `{paymentId, status:"Success"|"Failed", amount, message, transactionId}`.
- Kart bilgisi **hiçbir zaman veritabanına yazılmaz ve loglanmaz** (yalnızca son 4 hane).
- Varsayılan sağlayıcı `Mock` (iyzico sandbox davranışını taklit eder): `5528790000000008` ve `4766620000000001` başarılı, `4111111111111129` "Yetersiz bakiye" ile başarısız, diğerleri Luhn kontrolü geçerse başarılı.
- `sessionId`, `reservationId` ve `subscriptionId` alanlarından yalnızca biri gönderilir. `subscriptionId`: onaylanmış, ödenmemiş abonelik.
- `Payment:Provider = Iyzico` yapılandırması için arayüz (`IPaymentProvider`) hazırdır.

## 5. Sürücü (rol: Driver)

| Yöntem | Yol | Açıklama |
|---|---|---|
| GET | /api/vehicles/my | `[{id, plate, nickname, isVerified}]` (`isVerified`: görevli ruhsatı görüp sahipliği doğruladı) |
| POST | /api/vehicles | `{plate, nickname}` |
| DELETE | /api/vehicles/{id} | |
| GET | /api/reservations/my | `[Reservation]` |
| POST | /api/reservations/quote | `{zoneCode, startTime, endTime}` → `{amount, available:bool, message}` |
| POST | /api/reservations | `{plate, zoneCode, startTime, endTime}` → `Reservation` (Status `PendingPayment`). Yer `paymentDueAt` anına kadar (5 dk) tutulur; ödenmezse serbest kalır. Hesapta süresi dolmamış ödenmemiş rezervasyon varsa 409 |
| DELETE | /api/reservations/{id} | iptal (`Cancelled`). Ödenmişse ve başlangıç saati gelmediyse ön ödemenin tamamı iade edilir (`refundedAt` dolar, ödeme `Refunded` olur ve gelirden çıkar); başladıktan sonra iade yoktur |
| GET | /api/sessions/my | doğrulanmış araçların oturum geçmişi `[Session]`; doğrulanmamış plakada yalnızca açık oturum (`isDisabledPermit` hep `false`) |

`Reservation`: `{id, plate, zoneCode, zoneName, startTime, endTime, amount, status, createdAt}`;
status: `PendingPayment | Confirmed | CheckedIn | Completed | Cancelled | Expired`.
Rezervasyon ön ödemesi `/api/payments/pay` ile `reservationId` verilerek yapılır → `Confirmed`.
Rezervasyon sırasında bölgede çakışan rezervasyon sayısı bölge kapasitesini aşamaz.
Ön ödenen tutar çıkışta oturum ücretinden düşülür.
Rezervasyonla giren aracın cebi oturuma yazılır; araç çıkana kadar krokide boş görünmez.
Araç yalnızca girdiği otoparktan çıkabilir: başka otoparkta manuel çıkış `Denied`, kamera okuması `PendingReview` olur.

**Abonelik:** başvuru (`Pending`) → yönetici onayı (`Active`, `awaitingPayment: true`) → sürücünün ödemesi (`paidAt`).
Ödenen abonelik `startDate`–`endDate` arasında kendi otoparkında geçerlidir (`isCurrent`) ve park ücreti alınmaz; park
sırasında biterse yalnızca sonraki süre ücretlenir. Ödeme başlangıç gününden sonraysa süre ödeme gününden başlar.
Abonelik ödemeleri gelir raporuna girer. Ödenmemiş aboneliği sürücü geri çekebilir. Süresi dolmamış ödenmiş aboneliği yönetici iptal
edince (`PUT /api/admin/subscriptions/{id}`, `status: "Cancelled"`) ücretin tamamı iade edilir: `refundedAt` dolar, ödeme `Refunded` olur ve
gelirden çıkar. İadesi yapılmadan iptal edilmiş eski kayıtta aynı istek yalnızca iadeyi yapar. Süresi dolmuş abonelik iptal edilemez.

## 6. Operatör (rol: Operator veya Admin)

| Yöntem | Yol | Açıklama |
|---|---|---|
| GET | /api/operator/review-queue | `[{id, gateEventId, cameraId, gate, plateRead, confidence, imageBase64, createdAt}]` (UC-07) |
| POST | /api/operator/review-queue/{id}/resolve | `{correctedPlate, approve:bool}` → gate-event yanıtı ile aynı yapı (`decision`, `message`, …); girişte plaka TR biçiminde değilse 400, kayıt beklemede kalır. Onaylanan geçişe izin çıkmazsa (`Denied`, ör. ödenmemiş ücret) kayıt da beklemede kalır; ödeme alınınca yeniden onaylanır |
| GET | /api/operator/sessions/active | `[Session]` |
| GET | /api/operator/gate-events?limit=50 | `[GateEvent]` (yeniden eskiye) |
| POST | /api/operator/manual-entry | `{plate}` → gate-event yanıtı; plaka TR biçiminde değilse 400 |
| POST | /api/operator/manual-exit | `{plate}` → gate-event yanıtı |
| POST | /api/operator/sessions/{id}/cash-payment | gişe nakit ödemesi → `{paymentId, status, amount, message}` |
| GET | /api/operator/vehicles/{plate} | plakayı hesabına ekleyenler `[{id, plate, ownerName, ownerEmail, verifiedAt, verifiedBy}]` |
| POST / DELETE | /api/operator/vehicles/{id}/verify | araç sahipliğini doğrula (ruhsat görüldü) / doğrulamayı kaldır |
| POST | /api/operator/slots/{code}/override | `{occupied:bool}` el ile cep durumu düzeltme |
| GET | /api/operator/agents | görüntü ajanlarının son heartbeat durumu |

`Session`: `{id, plate, zoneCode, entryTime, exitTime, durationMinutes, fee, paidAmount, isPaid, status:"Active"|"Completed"}`
`GateEvent`: `{id, cameraId, gate, plate, confidence, decision, message, isManual, createdAt}`

## 7. Yönetici (rol: Admin)

| Yöntem | Yol | Açıklama |
|---|---|---|
| GET/POST | /api/admin/tariffs | `Tariff`: `{id, name, minMinutes, maxMinutes, price, isActive}` — süre dilimi tarifesi (UC-12). Aktif dilimler çakışamaz (409); alt sınır hariç, üst sınır dâhildir (0-60 ile 60-120 çakışmaz) |
| PUT/DELETE | /api/admin/tariffs/{id} | |
| GET/PUT | /api/admin/settings | `{confidenceThreshold, abandonedThresholdHours, gracePeriodMinutes, freeMinutes, dailyMaxFee, reservationHourlyPrice, dataRetentionDays}` |
| GET | /api/admin/users | `[{id, fullName, email, phone, role, isActive, createdAt}]` (UC-13) |
| POST | /api/admin/users | `{fullName, email, phone, password, role}` |
| PUT | /api/admin/users/{id} | `{fullName, phone, role, isActive}` |
| DELETE | /api/admin/users/{id} | kullanıcının aboneliklerinde plaka, ad, telefon ve hesap bağlantısı da silinir, açık başvurusu iptal edilir; süresi devam eden ödenmiş abonelik varsa 409 |
| GET | /api/admin/abandoned | azami süreyi aşan açık oturumlar: `[Session + overdueHours]` (UC-09) |
| GET | /api/admin/reports/occupancy?from=&to= | UC-10 — aşağıda |
| GET | /api/admin/reports/revenue?from=&to=&groupBy=day\|week\|month | UC-11 — aşağıda |
| GET | /api/admin/audit-logs?limit=100 | `[{id, userEmail, action, details, ipAddress, createdAt}]` |
| GET | /api/admin/privacy-requests | KVKK talepleri |
| PUT | /api/admin/privacy-requests/{id} | `{status:"Open"|"Resolved"|"Rejected", note, plate?}`; yanıtta `erasedRecords`. `plate`: plakasız silme talebinde başvurandan öğrenilen plaka(lar), virgülle ayrılır (bkz. §15.1) |
| POST | /api/admin/demo-data | son 30 güne ait örnek oturum/ödeme üretir (rapor demosu için); önceki demo verisinin yerine geçer, geçiş olayı olan gerçek oturumlara dokunmaz |

Ücret hesabı: `freeMinutes` (vars. 15 dk) altı ücretsiz; aksi hâlde süreyi kapsayan aktif tarife dilimi uygulanır;
24 saati aşan sürelerde her tam gün için `dailyMaxFee` + kalan süre dilimi. Sonuç `dailyMaxFee × gün` tavanını geçmez.

Varsayılan tarife (seed): 0–60 dk 30 TL, 60–120 dk 45 TL, 120–240 dk 60 TL, 240–480 dk 80 TL, 480–1440 dk 100 TL.

Doluluk raporu yanıtı:
```json
{ "from": "...", "to": "...", "totalEntries": 120, "averageDurationMinutes": 96.5,
  "hourly": [ { "hour": 8, "entries": 14, "averageOccupancyRate": 0.62 } ],
  "daily":  [ { "date": "2026-11-20", "entries": 25, "averageDurationMinutes": 88.0, "peakHour": 9 } ] }
```
Gelir raporu yanıtı:
```json
{ "from": "...", "to": "...", "total": 4520.0, "count": 96, "averagePerSession": 47.1,
  "series":   [ { "period": "2026-11-20", "amount": 640.0, "count": 14 } ],
  "byMethod": [ { "method": "Card", "amount": 3000.0 }, { "method": "Cash", "amount": 1520.0 } ] }
```

## 8. SignalR — /hubs/parking

Anonim bağlantıya izin verilir (yalnızca toplu doluluk verisi yayınlanır; plaka içeren olaylar `operators` grubuna gider).
Operatör/Yönetici, bağlantı kurarken `?access_token=<JWT>` ile bağlanırsa otomatik olarak `operators` grubuna eklenir.

| Olay | Alıcı | Veri |
|---|---|---|
| `SlotsUpdated` | herkes | `[Slot]` (yalnızca değişen cepler) |
| `SummaryUpdated` | herkes | `Summary` |
| `GateEvent` | operators | `GateEvent` + `suggestedZone` (bariyer durumu: Allowed → "AÇIK") |
| `ReviewQueueChanged` | operators | `{ pendingCount }` |
| `AgentsUpdated` | operators | heartbeat listesi |

## 9. Görüntü işleme servisi uç noktaları (http://localhost:8000)

Servis giriş istemez; bu yüzden yalnızca çalıştığı bilgisayardan erişilir (`LOCAL_ONLY=true`). Başka cihazdan veya yabancı bir
web sitesinden gelen istek `403 {message}` alır.

| Yöntem | Yol | Açıklama |
|---|---|---|
| GET | /health | `{status:"ok", models:{plateDetector:bool, vehicleDetector:bool, ocr:"easyocr"|"yolo-char"|"none"}}` |
| GET | /agents | `[{id, type:"Gate"|"Occupancy", gate, source, enabled, status, fps, lastPlate, lastError}]` |
| POST | /agents/{id}/start , /agents/{id}/stop | ajanı başlat/durdur |
| GET | /agents/{id}/snapshot | son işlenmiş kare (JPEG, yalnızca bellekte, kaydedilmez) |
| POST | /recognize?gate=Entry&forward=false | multipart `file` (resim) → `{plates:[{plate, rawText, confidence, formatValid, bbox:[x1,y1,x2,y2]}], backendResponse, elapsedMs, annotatedImageBase64}` ; `forward=true` ise en iyi sonuç backend'e plaka olayı olarak gönderilir |
| POST | /agents/{id}/assign?lot=&layout= | kamerayı başka otoparka (giriş/çıkış) ya da krokiye/kata (doluluk) bağlar → AgentInfo (`layout` alanı dahil) |
| POST | /occupancy/analyze?layout=&detector=yolo|color&forward=false | multipart `file` → `{slots:[{code, occupied, confidence}], vehicles:int, layout, lotCode, detector, annotatedImageBase64, elapsedMs}` ; `forward=true` ise sonuç yerleşimin otoparkına (`lotCode`) gönderilir |
| GET | /occupancy/sample?layout=&ratio=0.5&seed= | seçilen kroki için sentetik üstten görünüş JPEG (`X-Occupied-Count` başlığı) |
| GET | /config/layouts?lot= | `[{id, lotCode, floor, name, slotCount, imageWidth, imageHeight}]` — doluluk kamerası görüş alanları (bkz. §13) |
| GET | /config/slots?layout= | doluluk kamerası cep poligonları (vars. GAZI) |

CORS: http://localhost:5173 izinli.

## 10. Kroki / cep düzeni (seed)

3 bölge, 28 cep (pilot alan 20–30 araç):
- **A** "A Bölgesi – Giriş Yanı", kat 0, A01–A10
- **B** "B Bölgesi – Orta", kat 0, B01–B10
- **C** "C Bölgesi – Arka", kat 0, C01–C08

Kroki koordinatları (1000×600 tuval): A sırası y=60, B sırası y=260, C sırası y=460; cep genişliği 80, yüksekliği 120,
x = 60 + (i-1)×88. Görüntü servisi `config/slots.json` dosyasındaki cep kodları bu kodlarla aynıdır.

---

## 11. Çoklu otopark ve engelli park yerleri (v2)

Bu bölüm önceki bölümleri **genişletir**. Çelişki olursa bu bölüm geçerlidir. Geriye dönük uyum:
`lot` parametresi verilmeyen her istek **varsayılan otoparka** (`GAZI`) uygulanır; mevcut ekranlar ve görüntü servisi bozulmaz.

### 11.1 Kavramlar
- **Otopark (ParkingLot):** `{id, code, name, address, description, mapWidth, mapHeight, floors:[{floor, name}], decor:[MapDecor], isActive}`.
  Bir otoparkın birden çok bölgesi (Zone) vardır; bölge bir kata aittir. Bölge ve cep kodları **otopark içinde** benzersizdir.
- **Cep türü (SlotType):** `"Standard" | "Disabled"`. Engelli cepler krokide mavi + ♿ simgesiyle gösterilir.
- **Engelli izni (DisabledPermit):** `{id, plate, holderName, userId, userEmail, documentNo, status:"Pending"|"Approved"|"Rejected"|"Revoked", validUntil, note, createdAt, reviewedAt, reviewedBy}`.
  Yalnızca `Approved` ve süresi dolmamış (`validUntil` boş ya da gelecekte) izin geçerlidir. Plaka normalize edilerek eşleşir.
- **İhlal (Violation):** `{id, lotCode, lotName, slotCode, zoneCode, floor, detectedAt, resolvedAt, status:"Open"|"Resolved"|"FalseAlarm", note, resolvedBy}`.
- **MapDecor** (krokide çizilecek süsler): `{type:"road"|"entry"|"exit"|"building"|"elevator"|"label"|"green", x, y, w, h, text}` (aynı tuval koordinatları).

### 11.2 Engelli yeri kuralları ("normal araçlar park edemez")
1. **Kapasite ayrımı:** Bir otoparkta normal araçlar için boş yer = boş **Standard** cepler. Engelli izinli araçlar için boş yer = boş Standard + boş Disabled cepler.
2. **Giriş:** İzinsiz araç, yalnızca Disabled cepler boşsa `Denied` alır: "Otopark dolu. Kalan yerler engelli araçlara ayrılmıştır."
   İzinli araçta öneri, boş Disabled cebi olan bölgedir (`suggestedSlot` engelli cep kodu). Yanıta `isDisabledPermit: true` eklenir.
3. **Yönlendirme / öneri:** `/recommendation` normal sürücüye asla engelli cep önermez. `?disabled=true` ile izinli sürücüye engelli cep önerilir.
4. **Rezervasyon:** Varsayılan rezervasyon Standard kapasiteden düşer. `slotType:"Disabled"` istenirse plakanın geçerli engelli izni olmalı; yoksa `403` "Engelli park yeri rezervasyonu için onaylı engelli izni gerekir".
5. **İhlal tespiti (kamera):** Doluluk güncellemesinde bir Disabled cep **boştan doluya** geçtiğinde backend kontrol eder:
   otoparktaki dolu Disabled cep sayısı > o otoparkta içeride olan (aktif oturumlu) geçerli izinli araç sayısı ise o cep için `Open` ihlal açılır,
   SignalR `ViolationDetected` (operators) yayınlanır ve AuditLog yazılır. Cep boşalınca açık ihlali otomatik `Resolved` (not: "Araç ayrıldı") olur.
   Operatör el ile `Resolved` veya `FalseAlarm` (izinli araç ama oturum eşleşmedi) yapabilir. Aynı cepte aynı anda tek açık ihlal olur.
6. Oturum (Session) açılırken plakanın izin durumu `isDisabledPermit` olarak oturuma yazılır.

### 11.3 Yeni / değişen uç noktalar

Herkese açık:
| Yöntem | Yol | Yanıt |
|---|---|---|
| GET | /api/parking/lots | `[{id, code, name, address, description, floors, totalSlots, freeSlots, disabledTotal, disabledFree, occupancyRate, evTotal, evFree, evRequired}]` (`freeSlots` = normal araçlar için boş = boş Standard; `evTotal/evFree/evRequired` §16.6) |
| GET | /api/parking/lots/{code}/layout | `{lot:{...ParkingLot}, zones:[{id, code, name, floor}], slots:[Slot]}` — krokiyi çizmek için tek çağrı |
| GET | /api/parking/summary?lot= | `{lotCode, total, occupied, free, reserved, occupancyRate, disabledTotal, disabledOccupied, disabledFree, evTotal, evFree}` |
| GET | /api/parking/zones?lot= | `[{id, code, name, floor, totalSlots, freeSlots, disabledTotal, disabledFree, evTotal, evFree}]` |
| GET | /api/parking/slots?lot= | `[Slot]` |
| GET | /api/parking/recommendation?lot=&disabled=false | `{lotCode, zoneCode, zoneName, floor, freeSlots, slotCode, slotType}` |
| GET | /api/parking/locate/{plate} | önceki alanlara ek `lotCode, lotName` (otopark parametresi gerekmez; aktif oturum hangi otoparktaysa) |

`Slot` (genişletilmiş): `{id, code, lotCode, zoneCode, floor, type:"Standard"|"Disabled", isOccupied, isReserved, hasViolation, isActive, updatedAt, mapX, mapY, mapW, mapH, hasCharger}` (`hasCharger`: elektrikli araç şarj ünitesi, §16.6).

Sürücü:
| Yöntem | Yol | Açıklama |
|---|---|---|
| GET | /api/permits/my | sürücünün başvuruları + doğrulanmış aracına gişede verilmiş izinler `[DisabledPermit]`. Başka hesabın izni dönmez |
| POST | /api/permits | `{plate, holderName, documentNo}` → `DisabledPermit` (status `Pending`). Plaka sürücünün araçlarından biri olmalı. Aynı plaka için bekleyen/onaylı başvuru varsa 409. |
| POST | /api/reservations/quote | gövdeye `lotCode` (zorunlu değil, vars. GAZI) ve `slotType` eklenir |
| POST | /api/reservations | `{plate, lotCode, zoneCode, slotType, startTime, endTime}` |
`Reservation` ve `Session` nesnelerine `lotCode, lotName` eklenir; Reservation'a `slotType`, Session'a `isDisabledPermit`.
`GET /api/vehicles/my` öğelerine `disabledPermitStatus` (`null|"Pending"|"Approved"|...`) eklenir; yalnızca `/api/permits/my` ile görülebilen izinlerden hesaplanır.

Operatör (Operator veya Admin):
| Yöntem | Yol | Açıklama |
|---|---|---|
| GET | /api/operator/violations?lot=&status=Open | `[Violation]` |
| POST | /api/operator/violations/{id}/resolve | `{status:"Resolved"|"FalseAlarm", note}` |
| POST | /api/operator/slots/{code}/override?lot= | önceki gibi (lot eklendi) |
| POST | /api/operator/manual-entry, manual-exit | gövdeye isteğe bağlı `lotCode` |
| GET | /api/operator/sessions/active?lot= | lot verilmezse tümü |
| GET | /api/operator/gate-events?lot=&limit= | |
| GET | /api/operator/review-queue?lot= | öğelere `lotCode` eklenir |
| GET | /api/permits/check/{plate} | `{plate, valid:bool, permit}` — gişede hızlı kontrol |

Yönetici (Admin):
| Yöntem | Yol | Açıklama |
|---|---|---|
| GET | /api/admin/permits?status= | tüm engelli izin başvuruları |
| POST | /api/admin/permits | `{plate, holderName, documentNo, validUntil}` → doğrudan `Approved` izin (gişede belge görülerek) |
| PUT | /api/admin/permits/{id} | `{status, validUntil, note}` (onay/ret/iptal) |
| PUT | /api/admin/slots/{id} | `{type, isActive, hasCharger?}` — krokide cebe tıklayıp engelli/normal yapma, şarj ünitesi ekleme/kaldırma, cebi kullanım dışı bırakma |
| GET | /api/admin/lots | otopark listesi (pasifler dâhil) |
| PUT | /api/admin/lots/{code} | `{name, address, description, isActive}` |
| POST | /api/admin/lots/{code}/ev-chargers/complete | şarj yerlerini yönetmelikteki en az sayıya tamamlar (mevcutlar korunur, kat sınırı aşılmaz) → `LotSummary` (§16.6) |
| GET | /api/admin/reports/occupancy, revenue | isteğe bağlı `lot` parametresi (verilmezse tüm otoparklar) |
| GET | /api/admin/abandoned?lot= | |

### 11.4 Görüntü servisi → backend
`plate-events`, `occupancy` gövdelerine **`lotCode`** alanı eklenir (yoksa `GAZI`). Heartbeat ajan öğelerine `lotCode` eklenir.
Bir kamera tek otoparka bağlıdır (`cameras.yaml` içinde `lotCode`).

### 11.5 SignalR
- `SlotsUpdated`: Slot listesi (her öğede `lotCode`). İstemci seçili otoparka göre süzer.
- `SummaryUpdated`: Summary (içinde `lotCode`).
- `GateEvent`: ek `lotCode`, `isDisabledPermit`.
- `ViolationDetected` (operators): Violation. `ViolationResolved` (operators): `{id, lotCode, slotCode, status}`.
- `PermitsChanged` (operators): `{pendingCount}`.

### 11.6 Seed otoparklar (kroki tuvali her otoparkta ayrı)
| Kod | Ad | Kat/Bölge | Cep | Engelli | Tuval |
|---|---|---|---|---|---|
| `GAZI` | Gazi Teknoloji Fakültesi Otoparkı (pilot) | Kat 0: A(10) B(10) C(8) — **eski kodlar korunur** (A01…C08) | 28 | A01, A02 (girişe en yakın) | 1000×600 |
| `MERKEZ` | Merkez Katlı Otopark | B1 (Kat -1), ZM (Zemin), K1 (Kat 1); her katta 2 sıra × 16 = 32 cep, kodlar `B1-01`…`ZM-32`…`K1-32` | 96 | her katta asansöre en yakın 3 cep | 1400×700 (her kat aynı tuval, katlar sekmeyle) |
| `AVM` | Çarşı AVM Açık Otopark | Kat 0: A…F, her bölge 2 sıra × 12 = 24 cep (`A-01`…`F-24`) | 144 | AVM girişine en yakın 10 cep (A ve B bölgelerinin binaya bakan uçları) | 1600×1000 |
| `HASTANE` | Şehir Hastanesi Otoparkı | Kat 0: P (Poliklinik, 20), A (Acil, 12), Z (Ziyaretçi, 28) | 60 | 10 cep: P'nin ilk 6'sı, A'nın ilk 4'ü (hastane binası yanında) | 1200×800 |

Her otoparkta `decor`: sıralar arasında yollar (`road`), giriş (`entry`) ve çıkış (`exit`) işaretleri, bina/AVM/hastane bloğu (`building`), katlı otoparkta asansör (`elevator`), bölge etiketleri (`label`).
Cepler yollara bakacak şekilde dizilir (sıra çiftleri arasında yol). Engelli cepler normal cepten **%40 daha geniş** çizilir (gerçek engelli yerleri gibi), dolayısıyla sıradaki sonraki ceplerin x'i buna göre kayar.

---

## 12. Otopark konumları ve yol tarifi (v3)

### 12.1 Veri
`ParkingLot`'a `latitude`, `longitude` (WGS84, `double?`) eklenir. Şu nesnelerde döner:
- `GET /api/parking/lots` öğeleri (LotSummary)
- `GET /api/parking/lots/{code}/layout` → `lot`
- `GET /api/admin/lots`

`PUT /api/admin/lots/{code}` gövdesi `latitude`, `longitude` alabilir. İkisi birlikte verilmelidir; aralık enlem -90..90, boylam -180..180, aksi hâlde 400.

Varsayılan konumlar (seed, yaklaşık; yönetici panelinden düzeltilebilir):

| Kod | Konum | Enlem, Boylam |
|---|---|---|
| GAZI | Gazi Üni. Teknoloji Fakültesi, Emniyet Mah., Yenimahalle | 39.93830, 32.82230 |
| MERKEZ | Kızılay Meydanı yanı, Çankaya | 39.92080, 32.85410 |
| AVM | Eskişehir Yolu üzeri (Çarşı AVM — kurgusal) | 39.91050, 32.78400 |
| HASTANE | Ankara Bilkent Şehir Hastanesi, Çankaya | 39.90098, 32.75704 |

**Şema geçişi:** veri silinmez. Başlangıçta `ParkingLots.Latitude/Longitude` sütunları yoksa `ALTER TABLE ... ADD COLUMN` ile eklenir (`SchemaGuard.AddMissingColumnsAsync`). Ardından konumu boş otoparklara varsayılan konum yazılır; elle girilmiş konuma dokunulmaz.

### 12.2 Yol tarifi (yalnızca arayüz)
- Sayfa: `/yol-tarifi?lot=KOD` (herkese açık).
  - Başlangıç: tarayıcı konumu (Geolocation), haritaya tıklama ya da hazır nokta (Kızılay, AŞTİ, Ulus).
  - Giriş yapmış sürücünün aktif rezervasyonları (`PendingPayment | Confirmed | CheckedIn`) listelenir ve ilki otomatik hedef seçilir.
- Harita: Leaflet + OpenStreetMap karoları (atıf gösterilir).
- Rota: OSRM `GET {OSRM}/route/v1/driving/{lng},{lat};{lng},{lat}?overview=full&geometries=geojson&steps=true`.
  - Varsayılan sunucu herkese açık demo sunucusu `https://router.project-osrm.org`. `VITE_OSRM_URL` ile değiştirilebilir.
  - Adımlar arayüzde Türkçeye çevrilir.
  - Servise ulaşılamazsa kuş uçuşu mesafe ve Google Haritalar bağlantısı (`https://www.google.com/maps/dir/?api=1&origin=..&destination=..&travelmode=driving`) gösterilir.
- Konum verisi yalnızca tarayıcıda kullanılır, sunucuya gönderilmez ve saklanmaz (KVKK).
- Akıllı öneri (Konu 1, §16): otoparklar mesafe, **varıştaki tahmini** boş yer ve ücrete göre sıralanır (`GET /api/parking/lots/{code}/forecast?minutes=<varış dk>`). Rota hesaplanınca anonim bir yönlendirme kaydı gönderilir (`POST /api/mobility/guidance`; yalnızca otopark kodları, tahminler ve 100 m'ye yuvarlanmış iki mesafe).

## 13. Doluluk kamerası krokileri (v3)

- Her otopark, çok katlıysa her kat, ayrı bir cep yerleşimidir (kamera görüş alanı):
  - `GAZI`: `config/slots.json`
  - `MERKEZ-B1`, `MERKEZ-Z`, `MERKEZ-K1`, `AVM` ve `HASTANE`: `config/slots/*.json`
- Yerleşimdeki cep kodları backend cep kodlarıyla birebir aynıdır. Doluluk sonucu, yerleşimin `lotCode` değeriyle `POST /api/vision/occupancy` uç noktasına gider.
- GAZI dışındaki yerleşimler `tools/kroki_to_slots.py` ile backend krokisinden üstten görünüş olarak üretilir.
- `layout` verilmeyip yalnızca `lot` verilirse o otoparkın en alt kattaki yerleşimi kullanılır. İkisi de verilmezse GAZI kullanılır.
- Yerleşim ile `lot` farklı otoparklara aitse istek 400 ile reddedilir.
- Sentetik örnek görüntü (`/occupancy/sample`) yalnızca test içindir. Bu görüntüde araçlar renkli bloklardır, bu yüzden analizde `detector=color` kullanılır. Gerçek fotoğraflarda YOLO kullanılır.
- Kamera ataması (`/agents/{id}/assign`) çalışma anı ayarıdır. Servis yeniden başlayınca `cameras.yaml` ayarına döner.

## 14. Otopark krokisi 2D + 3D ve cep ataması (aşama 3)

Arayüz krokiyi varsayılan olarak 3D (three.js) gösterir; WebGL yoksa, cihaz düşük donanımlıysa ya da 3D ilk saniyelerde
20 FPS'in altında kalırsa 2D SVG krokiye geçer. Kullanıcının seçimi `localStorage["akillipark_map_mode"]` içinde saklanır.

`ParkingSession.SlotId` (nullable) eklendi; eski veritabanında `SchemaGuard` sütunu veri silmeden ekler.

| Yöntem | Yol | Rol | Açıklama |
|---|---|---|---|
| GET | `/api/operator/slots/{id}/detail` | Operator, Admin | `SlotDetailDto`: durum + atanmış aracın `plate`, `entryTime`, `isDisabledPermit` (yoksa null) |
| POST | `/api/operator/slots/{id}/assign` | Operator, Admin | `{ plate }` — otoparktaki aktif oturumu cebe atar; önceki cebi boşaltır |
| DELETE | `/api/operator/slots/{id}/assign` | Operator, Admin | Cepteki atamayı kaldırır, cebi boş işaretler |

Kurallar:
- **Normal araç engelli cebe atanamaz** → `422 { message: "Normal araç engelli park yerine atanamaz. …" }`.
  İzin: girişteki `IsDisabledPermit` ya da şu an geçerli engelli izni. Arayüz de atamayı engeller ve aynı uyarıyı gösterir.
- Aktif oturum yok → 404; cep kullanım dışı ya da başka araç kayıtlı → 409.
- Plaka kişisel veri olduğundan herkese açık `SlotDto` değişmedi; plaka ve giriş saati yalnızca bu uçlardan döner.

## 15. Mahremiyet: anonimleştirme ve diferansiyel mahremiyetli açık veri (Konu 3)

Ayrıntı ve gerekçeler: [MAHREMIYET.md](MAHREMIYET.md).

### 15.1 Anonimleştirme (veritabanı)
- Saklama süresi (`dataRetentionDays`) sonunda plaka, `Privacy:Mode`'a göre değiştirilir:
  `Hmac` (varsayılan) → `"HMAC:" + 24 onaltılık hane` (gizli anahtarlı HMAC-SHA256), `Delete` → `"ANON:" + 24 onaltılık hane` (rastgele).
- KVKK silme talebi (`PUT /api/admin/privacy-requests/{id}` → `Resolved`, tür `Delete`) her zaman `ANON:` kullanır.
  Oturum, geçiş, onay kaydı, rezervasyon, abonelik ve engelli izni kapsanır; abonelik ve izinde ad, telefon, belge numarası,
  not ve hesap bağlantısı da silinir. Yanıttaki `erasedRecords` silinen kayıt sayısıdır.
- Araç içerideyse, açık rezervasyon, bekleyen onay kaydı, süresi devam eden ödenmiş abonelik ya da geçerli engelli izni
  varsa hiçbir kayda dokunulmadan 409 döner; talep açık kalır.
- Plakasız silme talebi, başvurunun e-postasıyla açılmış sürücü hesabını, hesaba bağlı kayıtları ve hesabın doğrulanmış
  araçlarının kayıtlarını siler. Hesap yoksa ve `plate` de yazılmadıysa 409 döner. Sahipliği doğrulanmamış plakanın park
  kaydı varsa 409 döner; yönetici teyit ettiği plakaları `plate` ile yazar.
- Eski kurallarla sonuçlanmış silme talepleri açılışta ve saatte bir tamamlanır (`erasedRecords` boş olanlar).
- Eski `"HASH:"` değerleri (anahtarsız SHA-256) açılışta `ANON:` belirtecine çevrilir; yeni kayıtta üretilmez.
- İstemciler `:` içeren plaka değerini "anonim" olarak göstermelidir (`PlateHelper.IsAnonymized`).
- Denetim kaydı ayrıntılarında plaka maskelidir: `34 *** 23`.
- Anahtar: ortam değişkeni `Privacy__PlateHmacKey` veya `dotnet user-secrets` (≥ 32 bayt; `base64:` ön eki desteklenir). Depoda yoktur.
- `ParkingSession.DailyEntryRank` (int, yeni sütun; eski veritabanına `SchemaGuard` veri silmeden ekler): plakanın o günkü kaçıncı girişi olduğu.

### 15.2 Herkese açık uç nokta

| Yöntem | Yol | Yanıt |
|---|---|---|
| GET | /api/open/entries/hourly?lot=&from=&to= | Yayımlanmış gürültülü saatlik giriş sayıları. `from`/`to` = `yyyy-MM-dd` (Türkiye günü, varsayılan son 30 gün, en çok 366 gün); `lot` verilmezse tüm otoparklar. Hatalı tarih → 400. |

```json
{ "protectedUnit": "Araç-gün (bir plakanın bir gündeki tüm girişleri)",
  "mechanism": "Ayrık Laplace (CKS20, kesin örnekleme)",
  "note": "...", "from": "2026-11-01", "to": "2026-11-30",
  "items": [ { "lotCode": "GAZI", "date": "2026-11-24",
               "counts":      [0,2,1,0,0,0,2,5,12,9,4,3,5,4,3,2,6,10,11,7,3,1,0,0],
               "noisyCounts": [-1,2,1,0,-3,0,2,5,12,9,4,3,5,4,3,2,6,10,11,7,3,1,0,-2],
               "total": 90, "noisyTotal": 84, "epsilon": 1.0, "contributionBound": 2,
               "noiseScale": 2.0, "expectedAbsoluteErrorPerHour": 1.92,
               "publishedAt": "2026-11-25T00:15:00Z" } ] }
```
- `counts[h]`: saat `h` (00..23, Türkiye saati) için 0'ın altı kırpılmış değer (gösterim). `noisyCounts[h]`: yansız gürültülü değer (negatif olabilir; analizde bu kullanılmalı).
- Plaka, oturum veya kişi düzeyinde alan yoktur. Değerler gün bitince bir kez üretilip saklanır; aynı sorgu hep aynı sonucu döner.
- Yalnızca tamamlanmış günler yayımlanır (gün bitiminden `DifferentialPrivacy:PublishDelayMinutes`, vars. 15 dk sonra).
- Anlık doluluk (`/api/parking/*`) bu yayının kapsamında değildir ve gürültüsüzdür.

### 15.3 Yönetici (rol: Admin)

| Yöntem | Yol | Açıklama |
|---|---|---|
| GET | /api/admin/privacy/status | `{anonymizationMode, hmacKeyConfigured, hmacKeyEphemeral, legacyHashRecords, hmacRecords, tokenRecords, dpEnabled, dpEpsilon, dpContributionBound, dpNoiseScale, dpExpectedAbsoluteErrorPerHour, dpPublishedDays, dpLastPublishedDate, dpProtectedUnit, dpMechanism}` |
| POST | /api/admin/privacy/legacy-migration | `{tokenizedPlates, maskedAuditLogs, message}` — eski `HASH:` değerlerini rastgele belirteçle değiştirir, denetim kayıtlarındaki plakaları maskeler (tekrar çalıştırılabilir) |
| POST | /api/admin/privacy/dp-releases/publish | `{publishedDays, dates, message}` — bekleyen günleri yayımlar; yayımlanmış gün yeniden üretilmez |

### 15.4 Yapılandırma

| Anahtar | Açıklama | Varsayılan |
|---|---|---|
| `Privacy:PlateHmacKey` | HMAC anahtarı (≥ 32 bayt). **appsettings'e yazmayın.** Boşsa açılışta geçici anahtar | — |
| `Privacy:Mode` | `Hmac` veya `Delete` | `Hmac` |
| `DifferentialPrivacy:Enabled` | Yeni yayın üretilsin mi | `true` |
| `DifferentialPrivacy:Epsilon` | Günlük yayın bütçesi ε (0 < ε ≤ 10, en çok 6 ondalık) | `1.0` |
| `DifferentialPrivacy:ContributionBound` | Katkı sınırı k (günde en çok k giriş) | `2` |
| `DifferentialPrivacy:BackfillDays` | İlk çalıştırmada geriye dönük yayın günü | `30` |
| `DifferentialPrivacy:PublishDelayMinutes` | Gün bitiminden sonra bekleme | `15` |

## 16. Akıllı ulaşım: doluluk tahmini, yönlendirme ve tahmini etki (Konu 1)

Ayrıntı, yöntem ve kaynaklar: [AKILLI_ULASIM.md](AKILLI_ULASIM.md). Bu bölümdeki uç noktaların hepsi **herkese açıktır** (giriş gerekmez)
ve hiçbiri plaka, kullanıcı ya da konum döndürmez veya saklamaz.

### 16.1 Doluluk tahmini

| Yöntem | Yol | Yanıt |
|---|---|---|
| GET | /api/parking/lots/{code}/forecast?minutes=30 | `ForecastDto` — `minutes` 0..180 (dışı kırpılır). Bilinmeyen otopark → 404 |
| GET | /api/parking/forecast?minutes=30 | `ForecastDto[]` — tüm etkin otoparklar, aynı ufuk |
| GET | /api/mobility/lots/{code}/outlook | `LotOutlookDto` — son 24 saat + 15/30/45/60 dk tahmin + son 28 günün tipik gün profili |

```json
{ "lotCode": "GAZI", "lotName": "Gazi Üniversitesi Teknoloji Fakültesi", "minutes": 30,
  "targetTime": "2026-12-03T09:30:00Z", "capacity": 28, "currentOccupied": 20, "currentFree": 6,
  "predictedFree": 3, "predictedFreeLow": 1, "predictedFreeHigh": 5, "predictedOccupancyRate": 0.82,
  "method": "model", "serviceAvailable": true, "isSampleData": true, "isSyntheticModel": true,
  "extrapolated": false, "modelVersion": "hgb-1", "dataSource": "sentetik (otomatik başlangıç modeli)",
  "estimatedFee1h": 40.0, "note": "..." }
```
- `method`: `model` (gradient boosting) · `gecen-hafta` / `son-deger` (servis açık ama model yok: temel yöntem) ·
  `anlik` (tahmin servisi kapalı ya da devre kesici açık → `predictedFree = currentFree`, `serviceAvailable = false`).
  **Servis kapalıyken de 200 döner**; arayüz ve yol tarifi anlık değerle çalışmayı sürdürür.
- `predictedFree`, normal araçlar için boş yerdir: tahmini doluluktaki değişim anlık boş sayısından düşülür,
  `[0, normal cep sayısı]` aralığına sınırlanır (engelli ve rezerve cepler anlık hâliyle korunur).
- `predictedFreeLow/High`: %80 tahmin aralığı (kalibrasyon hatalarının 0,8 yüzdeliği). `extrapolated`: 60 dk'nın ötesi.
- `isSampleData`: geçmiş, demo verisinden üretilmiş örnek gözlemlere dayanır (**örnek veri**; GAZI/MERKEZ/AVM/HASTANE'nin gerçek geçmişi yoktur).
- `isSyntheticModel`: model sentetik veriyle eğitilmiştir (gerçek doğruluk değildir).

`LotOutlookDto`: `{ lotCode, lotName, capacity, generatedAt, history: [{time, occupancyRate, occupied, free}],
forecast: [{minutes, time, occupancyRate, lowerRate, upperRate, predictedFree}], typicalProfile: [{hour, weekday, weekend}],
method, serviceAvailable, isSampleData, isSyntheticModel, dataSource }` — `typicalProfile` oranları Türkiye saatine göre, veri yoksa `null`.

### 16.2 Model bilgisi, yönlendirme ve etki

| Yöntem | Yol | Yanıt |
|---|---|---|
| GET | /api/mobility/model | Tahmin servisinin `/model` yanıtı (aşağıda) ya da servis kapalıysa `{available:false, state:"servis-kapali", message}` |
| POST | /api/mobility/guidance | `GuidanceRequest` → `{recorded, redirected}`. Hız sınırı `RateLimiting:Guidance` (vars. 30/dk/IP) → 429 |
| GET | /api/mobility/impact?days=30 | `ImpactSummaryDto` — `days` 1..365 |

`GuidanceRequest` (yol tarifi ekranı gönderir):
```json
{ "chosenLotCode": "MERKEZ", "nearestLotCode": "GAZI", "nearestPredictedFree": 0, "chosenPredictedFree": 12,
  "chosenDistanceMeters": 2400, "nearestDistanceMeters": 900, "etaMinutes": 15, "method": "model" }
```
- Bilinmeyen otopark kodu ya da boş `chosenLotCode` → 400. Saklanan: 15 dakikaya yuvarlanmış zaman, iki otopark kodu, iki tahmin,
  100 m'ye yuvarlanmış **ek yol** (`chosen − nearest`, en çok 50 km), varış süresi, yöntem. Mesafelerin kendisi ve konum saklanmaz.
- `redirected = true`: seçilen ≠ en yakın **ve** en yakının varıştaki tahmini ≤ `FullThresholdFree` (vars. 0) **ve** seçilenin > eşik.

`ImpactSummaryDto`:
```json
{ "days": 30, "from": "...", "to": "...", "guidedTrips": 120, "redirectedTrips": 41, "detourKm": 9.8,
  "avoidedSearchKm": 30.75, "netKm": 20.95, "co2Kg": 2.242, "fuelLiters": 0.971, "searchMinutesAvoided": 123,
  "hasSampleData": true, "hasRealData": false,
  "assumptions": { "avoidedSearchMinutes": 3, "cruisingSpeedKmh": 15, "avoidedSearchKmPerTrip": 0.75,
                   "emissionGramsPerKm": 107, "co2KgPerLiter": 2.31, "fullThresholdFree": 0, "sources": ["..."] },
  "daily": [ { "date": "2026-12-03", "guidedTrips": 5, "redirectedTrips": 2, "netKm": 1.3, "co2Kg": 0.139 } ],
  "byLot": [ { "lotCode": "MERKEZ", "lotName": "...", "redirectedTo": 12, "redirectedFrom": 3 } ],
  "note": "Tahmini değerdir, ölçülmüş emisyon azalması değildir. ..." }
```
- Hesap: `önlenen km = yönlendirme × dk/60 × km/sa`, `net km = önlenen − ek yol`, `CO2 kg = net km × g/km / 1000`,
  `yakıt L = CO2 / kg/L`. Net değer negatif olabilir ve gizlenmez. `daily` her gün için (boş günler 0) döner.
- Değerler **tahminidir**; arayüz "tahmini" etiketini ve varsayımları göstermek zorundadır. `hasSampleData` ise "örnek veri" uyarısı gösterilir.

### 16.3 Açık veri

| Yöntem | Yol | Yanıt |
|---|---|---|
| GET | /api/open/occupancy | `{generatedAt, note, lots: [{lotCode, name, capacity, occupied, free, occupancyRate, latitude, longitude, evTotal, evFree}]}` — anlık **toplu** sayılar |

Geçmiş istatistikler yalnızca diferansiyel mahremiyetle (§15.2, `/api/open/entries/hourly`) yayımlanır.

### 16.4 Tahmin servisi (forecast-service, http://localhost:8100)

Backend ile makineler arası, durumsuz (geçmişi backend gönderir). Kimlik doğrulama yok; yalnızca yerel ağda açılmalıdır.

| Yöntem | Yol | Açıklama |
|---|---|---|
| GET | /health | `{status, modelLoaded, modelState, dataSource, modelVersion}` — `modelState`: `hazir`, `egitiliyor`, `yok`, `hata` |
| GET | /model | `{available, state, version, trainedAt, dataSource, isSynthetic, lots, rows, trainUntil, testFrom, testTo, horizons, features, intervals, intervalQuantile, split, sklearnVersion, metrics: {"15"|"30"|"60": {trainRows, testRows, maeModel, maeLastValue, maeLastWeek, maeModelVehicles, maeLastValueVehicles, maeLastWeekVehicles, intervalCoverage, beatsBothBaselines}}}` |
| POST | /forecast | İstek ve yanıt aşağıda. Geçersiz gövde ya da kullanılabilir gözlem yok → 422 |

```json
// istek
{ "lotCode": "GAZI", "capacity": 28, "now": "2026-12-03T09:00:00Z", "utcOffsetMinutes": 180,
  "minutes": [15, 30, 60], "history": [ { "time": "2026-11-25T09:00:00Z", "occupied": 17 } ] }
// yanıt
{ "lotCode": "GAZI", "method": "model", "modelVersion": "hgb-1", "dataSource": "...", "isSyntheticModel": true,
  "generatedAt": "...", "predictions": [ { "minutes": 30, "time": "...", "occupancyRate": 0.82, "occupied": 23,
  "lowerRate": 0.74, "upperRate": 0.9, "extrapolated": false } ] }
```
- `minutes`: 1..24 öğe, her biri 0..1440. `history`: 1..5000 gözlem (UTC). Model 15 dk ızgarasında çalışır; ara dakikalar
  doğrusal ara değerlenir, 60 dk ötesi `extrapolated: true`.
- Model dosyası yoksa servis açılışta sentetik veriyle birkaç saniyede başlangıç modeli eğitir (`FORECAST_AUTO_TRAIN`); bu sırada temel yöntem kullanılır.

### 16.5 Doluluk gözlemleri ve yapılandırma

- `OccupancyObservations` tablosu (yeni; eski veritabanına `SchemaGuard` veri silmeden ekler): otopark başına 15 dakikada bir
  `{lotId, observedAt (UTC), capacity, occupied, free, reserved, isSample, source}`. `source`: `sistem` (canlı) · `ornek` (demo verisinden üretilen).
  Arka plan işi `OccupancyRecorderWorker`; `ObservationRetentionDays` sonra silinir.
- `GuidanceEvents` tablosu (yeni): §16.2'deki anonim yönlendirme kayıtları. Demo verisi `isSample = true` kayıtlar üretir.

| Anahtar | Açıklama | Varsayılan |
|---|---|---|
| `Forecast:Enabled` | Tahmin servisi kullanılsın mı | `true` |
| `Forecast:BaseUrl` | Tahmin servisi adresi | `http://localhost:8100` |
| `Forecast:TimeoutSeconds` | İstek zaman aşımı | `3` |
| `Forecast:RetryAfterSeconds` | Hata sonrası devre kesici süresi (bu sürede `anlik`) | `30` |
| `Forecast:HistoryDays` | Servise gönderilen geçmiş (gün; "geçen hafta" için ≥ 8) | `8` |
| `Forecast:UtcOffsetMinutes` | Yerel saat farkı | `180` |
| `Mobility:ObservationIntervalMinutes` | Gözlem aralığı | `15` |
| `Mobility:ObservationRetentionDays` | Gözlem saklama süresi | `180` |
| `Mobility:Impact:*` | `AvoidedSearchMinutes` 3 · `CruisingSpeedKmh` 15 · `EmissionGramsPerKm` 107 · `Co2KgPerLiter` 2.31 · `FullThresholdFree` 0 | |
| `RateLimiting:Guidance` | `PermitLimit` / `WindowSeconds` | `30` / `60` |

### 16.6 Elektrikli araç şarj yerleri

- Her cepte `hasCharger` (bool) alanı vardır; cep türünden (`Standard` / `Disabled`) bağımsızdır. Şarjlı cep normal
  kapasitenin parçasıdır: `total`, `free` ve doluluk oranına dâhildir, ayrıca `evTotal` / `evFree` ile gösterilir.
- **Sayı yönetmeliğe göredir:** park yeri sayısının **en az %10'u, yukarı yuvarlanır, en az 1**
  (`evRequired = ⌈kapasite / 10⌉`). Dayanak: Otopark Yönetmeliği md. 6(5) — bölge/genel otopark ve AVM otoparklarında
  en az %10; md. 5(1)(j) — 20 ve üzeri otopark gereken yapılarda en az %5, 1'den az olamaz. %10 kuralı ikisini de karşılar.
  Hazır otoparklarda: GAZI (28) **3** `C06–C08`; HASTANE (60) **6** `Z09–Z14`; MERKEZ (96) **10** `ZM-11–ZM-16`,
  `B1-15–16`, `K1-15–16`; AVM (144) **15** `F-17–F-24`, `F-06–F-12`. Bilinmeyen otoparkta girişe en yakın standart
  cepler (önce zemin kat) seçilir. (Önceki sürümdeki 3 / 5 / 7 kuralı MERKEZ ve AVM'de %10'un altında kalıyordu.)
- **Kapalı otopark kat sınırı** (Bina Yangın Yönetmeliği, RG 27.11.2026, yürürlük 01.01.2028): dışarıya doğrudan
  giriş-çıkışı olan katta (zemin, `floor = 0`) kat kapasitesinin en çok %20'si, diğer katlarda en çok %10'u şarj yeri
  olabilir (aşağı yuvarlanır); bir kat payını karşılayamazsa toplam oran korunarak diğer katlar kullanılır. MERKEZ
  kapalı sayılır (zemin ≤ 6, B1 ≤ 3, K1 ≤ 3); bilinmeyen otopark birden fazla katlıysa kapalı sayılır. Araçların asansörle
  taşındığı otoparklarda şarj sistemi kurulamaz (projede böyle otopark yoktur). `PUT /api/admin/slots/{id}` ile sınırı
  aşan ekleme **400** ve gerekçe mesajı döner.
- **Atama ve yükseltme:** yeni veritabanında seed sırasında. Var olan veritabanında `Settings.EvPolicyVersion`
  (`SchemaGuard` ile eklenir, eski satır 0) `EvCharging.PolicyVersion` değerinden küçükse açılışta her otopark bir kez
  en az sayıya **tamamlanır** (mevcut şarj yerleri korunur; 3 / 5 / 7 ile atanmış veritabanında HASTANE +1, MERKEZ +5,
  AVM +8). Sonrasında yönetici değiştirir; eksik kalırsa yönetici panelinde uyarı ve "Yönetmeliğe göre tamamla" düğmesi
  (`POST /api/admin/lots/{code}/ev-chargers/complete`) görünür.
- Bu oranlar yönetmelikte **yeni yapılacak** otoparklar içindir; projedeki otoparklar tasarım gereği yeni otopark gibi ele alınmıştır.
- Öneri (`/recommendation`, giriş `suggestedSlot`) ve otomatik rezervasyon ataması şarjlı cepleri **en sona** bırakır;
  diğer cepler doluysa şarjlı cep de verilir. Plakadan aracın elektrikli olup olmadığı bilinmez; sürücü şarjlı cebi rezervasyonda kendisi seçebilir.
- `evFree`: şarjlı, kullanımdaki, krokiye göre boş (dolu değil, ayrılmamış) cep sayısı. `/api/open/occupancy` öğelerinde de `evTotal`, `evFree` vardır.

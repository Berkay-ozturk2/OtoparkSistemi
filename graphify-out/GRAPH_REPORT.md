# Graph Report - OtoparkSistemi  (2026-12-27)

## Corpus Check
- 571 files · ~311,940 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 50 file(s) not represented in the graph (top: (none) 18, .bat 17, .example 4)

## Summary
- 5607 nodes · 16093 edges · 225 communities (179 shown, 46 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 1229 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5d982fc6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- PaymentService.PayAsync
- format.ts
- GateService.ProcessAsync
- App.jsx
- AktifAraclar.jsx
- test_layouts.py
- json
- ParkingService
- VeriMahremiyeti.jsx
- MobilityImpactService
- CancellationToken
- ref_vitest
- LoginThrottle
- lotScoring.ts
- SubscriptionService
- PlateTracker
- db
- domain.ts
- totalPaid
- quick_login/mod.rs
- get
- PlateBadge
- test_agents.py
- numpy
- Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)
- OtoparkSistemi.Api.Services
- file.rs
- compilerOptions
- Layout.jsx
- PlateReader
- ParkingMap3D.jsx
- bridge.ts
- API contract (single source of truth)
- test_shared_camera.py
- BaseCameraAgent
- format.ts
- ParkingService
- client.ts
- with
- Fact
- convert-polycars.mjs
- egit_tahmin.py
- ParkingLot
- ColorVehicleDetector
- CanliIzleme.jsx
- dp_deney.py
- GateEvent
- OtoparkSistemi çalışma kuralları
- with
- simulator.py
- ParkingSession
- MockPaymentProvider
- CanliOperasyon.jsx
- ortak.py
- Tariff
- Payment
- PlateBadge
- introScene.js
- AuditService.LogAsync
- OtoparkSistemi.Api.csproj
- plaka_okuyucu.py
- contract.ts
- veri_topla.py
- CancellationToken
- Acik ve koyu tema eksiksiz destegi
- User
- Navbar.jsx
- cameras
- SharedTestSettings
- pandas
- dependencies
- logic.rs
- karakter_okuma
- cameras
- qs
- plateCamera.js
- pdfDocument.js
- ParkingLot
- AuthController.Login
- SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi
- Demo / Simulasyon Test Rehberi
- vite-env.d.ts
- postgres
- model.py
- forecast-service/app/main.py
- operator.rs
- HubConnectionRegistry
- PrivacyRequest
- HeroStage.jsx
- SystemSettings
- Database schema (EF Core Entities.cs, EnsureCreated)
- GateService (entry/exit decision)
- AdminCreatePermitRequest
- http
- server.rs
- receipt.js
- useLot
- eslint.config.js
- InlineData
- PlateReview
- Reservation
- Subscription
- Layout.jsx
- Dtos.cs
- EmailQueue
- hubQuerySync.js
- heroScene.js
- DpReleaseTests
- Orange Rounded-Square Parking 'P' Badge
- graphify knowledge graph (graphify-out/)
- bridge.js
- Favicon (Parking P Logo)
- DifferentialPrivacyOptions
- AuditService
- .NET 8 downgrade procedure
- RealtimeNotifier
- ReservationExpiryWorker (per minute)
- TokenService (JWT)
- utils (plate.js, format.js, csv.js, sound.js, chartSetup.js)
- Seed giris hesaplari (Yonetici, Operator, Surucu)
- AjanOfisi.jsx
- train
- Violation
- Editor
- kamera_bul.py
- fixtures.ts
- degerlendir.py
- Enums.cs
- Zone
- TestDb.Dispose
- forecast-service/app/schemas.py
- User
- ParkingView.jsx
- hardware/mod.rs
- useCameraTest.js
- access_guard.py
- devDependencies
- Bulutu güncelleme (Render hesabının sahibi yapar)
- AppDbContext.OnModelCreating
- tauri.conf.json
- vite.config.js
- ErrorAlert
- AccessControlTests
- BarrierPanel.jsx
- Helpers.cs
- degerlendir.py
- .prettierrc.json
- receipt.rs
- scripts
- desktop/package.json
- CardHelper
- theme.js
- NasilCalisir.jsx
- forecast-service/app/schemas.py
- OccupancySnapshot
- PlateAnonymizer
- DisabledPermit
- credentials.rs
- PrivacyMaintenance.MigrateLegacyAsync
- useToast
- AdminController.UpdateSettings
- DemoDataService.GenerateAsync
- routing.ts
- AuthRefreshTests
- compilerOptions
- Project agents / module distribution
- main.jsx
- Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme
- kroki_to_slots.py
- MockPaymentProviderTests.Charge
- desktop/AGENTS.md
- CityMap.jsx
- auth.ts
- Tauri masaüstü kabuğu
- Program.cs
- OtoparkSistemi.Api.Dtos
- sys
- bolme.py
- StillImageCapture
- MobilityTests
- QuickLoginBridge
- tr_plate.py
- SettingsTests
- Skeleton.jsx
- otopark-sistemi-desktop
- JwtKeyProviderTests
- baseline_predict
- generate
- LoginSecurityTests
- Passwords
- sound.js
- AppException.Unauthorized
- JwtOptions
- menuPosition.test.js
- tariffHistory.js
- desktopAdapter.js
- DevQuickLogin.jsx
- CorsOriginsTests
- DiscreteLaplaceSampler
- Settings
- vision-service/app/schemas.py
- DpRelease
- List
- AKILLI_ULASIM.md
- GuidanceEvent
- forecast
- vision
- backend
- environment
- Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)
- frontend
- services
- healthcheck

## God Nodes (most connected - your core abstractions)
1. `AppDbContext` - 111 edges
2. `react` - 103 edges
3. `ErrorAlert()` - 79 edges
4. `PlateBadge()` - 70 edges
5. `OtoparkSistemi.Api.Services` - 70 edges
6. `ParkingLot` - 60 edges
7. `useToast()` - 60 edges
8. `useLot()` - 60 edges
9. `PageHeader()` - 59 edges
10. `formatDateTime()` - 58 edges

## Surprising Connections (you probably didn't know these)
- `1. API servisi (`sharkpark-api-test`) her zaman `main`'den yayımlansın` --references--> `SchemaGuard`  [INFERRED]
  docs/BULUT.md → backend/src/OtoparkSistemi.Api/Data/SchemaGuard.cs
- `Sözleşme sınırları ve masaüstü davranışı` --references--> `GateEvent`  [INFERRED]
  docs/desktop-api-notes.md → backend/src/OtoparkSistemi.Api/Domain/Entities.cs
- `dp_deney.py — Konu 3: ε – hata deneyi` --references--> `DpReleaseService`  [INFERRED]
  analytics/README.md → backend/src/OtoparkSistemi.Api/Services/Privacy/DpReleaseService.cs
- `2. Tehdit modeli` --references--> `mask()`  [INFERRED]
  docs/MAHREMIYET.md → vision-service/app/pipeline/tr_plate.py
- `Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme` --references--> `AuditService`  [INFERRED]
  docs/MAHREMIYET.md → backend/src/OtoparkSistemi.Api/Services/AuditService.cs

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Frontend UI modernizasyon kural seti** — claude_data_realtime_3d_protection, claude_motion_single_source, claude_light_dark_theme_support, claude_small_components_modular_css [EXTRACTED 1.00]
- **Camera agents reporting to backend vision API** — vision_service_readme_agentmanager, vision_service_readme_gateagent, vision_service_readme_occupancyagent, vision_service_readme_backend_vision_api, vision_service_readme_cameras_yaml [EXTRACTED 1.00]
- **Disabled parking enforcement** — docs_api_sozlesmesi_disabled_permit, docs_api_sozlesmesi_violation, docs_api_sozlesmesi_slot_type, backend_readme_capacity_separation, backend_readme_permitservice [INFERRED 0.85]
- **Plaka tanima giris-cikis akisi (kamera -> ajan -> backend -> onay/odeme)** — docs_demo_test_rehberi_lpr_chain, readme_gateagent, docs_demo_test_rehberi_pending_review, readme_iyzico_sandbox, readme_backend [INFERRED 0.85]
- **Doluluk -> SignalR -> kroki akisi** — docs_demo_test_rehberi_occupancy_chain, readme_cameras_yaml_slots_json, frontend_readme_signalr_events, frontend_readme_parkingmap, frontend_readme_lotcontext [INFERRED 0.85]
- **Payment stack (Mock/iyzico)** — backend_readme_paymentservice, backend_readme_ipaymentprovider, backend_readme_mockpaymentprovider, docs_api_sozlesmesi_payments_pay [INFERRED 0.85]
- **Plate-based entry/exit flow** — docs_ajanlar_gateagent, docs_api_sozlesmesi_plate_events, backend_readme_gateservice, backend_readme_feecalculator, docs_api_sozlesmesi_pending_review_rule [INFERRED 0.85]
- **Plate model train, evaluate, export, deploy lifecycle** — training_readme_egit_plaka_tespit, training_readme_egit_karakter_okuyucu, training_readme_degerlendir, training_readme_onnx_aktar, vision_service_readme_models [INFERRED 0.85]

## Communities (225 total, 46 thin omitted)

### Community 0 - "PaymentService.PayAsync"
Cohesion: 0.11
Nodes (11): PaymentsController, AbandonedSessionDto, LocateDto, PaymentQuoteDto, PaymentResultDto, SessionDto, TimeHelper, ChargeInfo (+3 more)

### Community 1 - "format.ts"
Cohesion: 0.10
Nodes (21): 2. Animasyonlar: tek kaynak `src/utils/motion.js`, AnimatedNumber(), LiveLotCard(), OccupancyRing(), panel, ICONS, ToastContext, crossFade (+13 more)

### Community 2 - "GateService.ProcessAsync"
Cohesion: 0.14
Nodes (13): GateDecision, Allowed, Denied, PendingReview, GateType, Entry, Exit, GateDecisionResponse (+5 more)

### Community 3 - "App.jsx"
Cohesion: 0.08
Nodes (56): createUser(), deleteUser(), getUsers(), updateUser(), App(), CanliOperasyon, DesktopHome(), Kullanicilar (+48 more)

### Community 4 - "AktifAraclar.jsx"
Cohesion: 0.06
Nodes (53): CONNECTION_RESTORED_EVENT, getToken(), cashPayment(), getGateEvents(), getVehicleOwners(), manualEntry(), manualExit(), overrideSlot() (+45 more)

### Community 5 - "test_layouts.py"
Cohesion: 0.07
Nodes (17): config_layouts(), _layout_or_error(), LayoutEntry, LayoutNotFound, LayoutRegistry, _lot_from_id(), ascii_text(), draw_car_top() (+9 more)

### Community 6 - "json"
Cohesion: 0.07
Nodes (15): compute_slot_ratios(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotLayout, SlotObservation (+7 more)

### Community 7 - "ParkingService"
Cohesion: 0.06
Nodes (16): ViolationStatus, FalseAlarm, Open, Resolved, GateEventBroadcastDto, RecommendationDto, ResolveViolationRequest, SlotDto (+8 more)

### Community 8 - "VeriMahremiyeti.jsx"
Cohesion: 0.07
Nodes (55): getOpenHourlyEntries(), getPrivacyStatus(), migrateLegacyPlates(), publishDpReleases(), DolulukRaporu, GelirRaporu, VeriMahremiyeti, DateRangeBar() (+47 more)

### Community 9 - "MobilityImpactService"
Cohesion: 0.05
Nodes (40): ImpactAssumptionsDto, ImpactDailyDto, ImpactLotDto, ImpactSummaryDto, ImpactTotals, MobilityImpactService, A, Now (+32 more)

### Community 10 - "CancellationToken"
Cohesion: 0.04
Nodes (27): AdminController, Now, OperatorController, PermitsController, PermitStatus, Approved, Pending, Rejected (+19 more)

### Community 11 - "ref_vitest"
Cohesion: 0.09
Nodes (23): HISTORY_PREVIEW, ToastItem(), ToastProvider(), initPlatform(), registerDesktopAdapter(), setWebNotifier(), receipt, withToast() (+15 more)

### Community 12 - "LoginThrottle"
Cohesion: 0.12
Nodes (11): LoginThrottle, Entry, Failures, WindowStart, MaxFailures, Window, LoginThrottleOptions, MaxFailures (+3 more)

### Community 13 - "lotScoring.ts"
Cohesion: 0.05
Nodes (67): API_URL, getAllForecasts(), getForecastModel(), getLotForecast(), getLotOutlook(), getMobilityImpact(), postGuidance(), AkilliUlasim (+59 more)

### Community 14 - "SubscriptionService"
Cohesion: 0.08
Nodes (17): AdminSubscriptionsController, SubscriptionsController, SubscriptionPlan, Monthly, Yearly, CreateSubscriptionRequest, SubscriptionDto, SubscriptionPlanDto (+9 more)

### Community 15 - "PlateTracker"
Cohesion: 0.07
Nodes (19): _banner(), _draw_tracks(), GateAgent, _shift(), _confidence(), PlateTracker, VoteResult, PlateResult (+11 more)

### Community 16 - "db"
Cohesion: 0.18
Nodes (11): container_name, environment, image, ports, restart, volumes, POSTGRES_DB, POSTGRES_PASSWORD (+3 more)

### Community 17 - "domain.ts"
Cohesion: 0.02
Nodes (90): AbandonedSessionDto, AdminUserDto, AgentHeartbeat, AgentStatusDto, AssignSlotRequest, AuditLogDto, CardDto, CreatePrivacyRequest (+82 more)

### Community 19 - "quick_login/mod.rs"
Cohesion: 0.13
Nodes (31): active_api_url(), delete_secret(), entry(), error_message(), error_messages_prefer_the_server_text(), forget_account(), hex(), index_account() (+23 more)

### Community 20 - "get"
Cohesion: 0.06
Nodes (24): _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_slots(), health(), http_error_handler(), list_agents() (+16 more)

### Community 21 - "PlateBadge"
Cohesion: 0.05
Nodes (64): paySubscription(), applySubscription(), getMySubscriptions(), getSubscriptionPlans(), getSubscriptionReport(), getSubscriptions(), updateSubscription(), withdrawSubscription() (+56 more)

### Community 22 - "test_agents.py"
Cohesion: 0.05
Nodes (16): parse_source(), parse_named_source(), OccupancyAgent, BackendClient, build_plate_event(), _error_message(), utc_now_iso(), ModelRegistry (+8 more)

### Community 23 - "numpy"
Cohesion: 0.11
Nodes (24): annotate_plates(), format_display(), DisplayTests, assign_cars(), _barrier_cabinet(), build_schedule(), car_sprite(), draw_barrier() (+16 more)

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.07
Nodes (33): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+25 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.11
Nodes (6): SchemaInfo, OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "file.rs"
Cohesion: 0.09
Nodes (20): ExportKind, Csv, Pdf, FORBIDDEN, MAX_EXPORT_BYTES, MAX_STEM_CHARS, payload_must_match_its_kind(), scratch() (+12 more)

### Community 27 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, checkJs, isolatedModules, jsx, lib, module, moduleDetection (+14 more)

### Community 28 - "Layout.jsx"
Cohesion: 0.11
Nodes (15): SERVER_STATUS_EVENT, Layout(), BottomNav(), showsBottomNav(), DRIVER_BOTTOM_LINKS, ServerStatusBanner(), useCameraLotSync(), hub (+7 more)

### Community 29 - "PlateReader"
Cohesion: 0.06
Nodes (10): auto_device(), limit_cpu_threads(), nvidia_gpu_present(), PlateReader, to_plate_result(), PlateModelSmokeTest, FakeBoxes, FakeModel (+2 more)

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.13
Nodes (30): three@^0.186.0, carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), MODEL_WEIGHTS, PAINT_TOTAL, PAINTS (+22 more)

### Community 31 - "bridge.ts"
Cohesion: 0.06
Nodes (38): SunucuAyarlari, HealthBadge(), SERVER_PRESETS, SunucuAyarlari(), AlertSoundType, AppTarget, DesktopAdapterModule, ExportKind (+30 more)

### Community 32 - "API contract (single source of truth)"
Cohesion: 0.12
Nodes (17): GateAgent (Entry/Exit plate recognition, multi-frame voting), OccupancyAgent (single wide-angle camera slot occupancy), API contract (single source of truth), JWT auth and roles (Driver, Operator, Admin), Driver endpoints (vehicles, reservations, sessions), 3D (three.js) / 2D SVG parking map with FPS fallback, Occupancy camera layouts per lot/floor (v3), Operator endpoints (review queue, manual entry/exit, cash payment) (+9 more)

### Community 33 - "test_shared_camera.py"
Cohesion: 0.06
Nodes (14): is_image_file(), _is_windows(), open_webcam(), _preview_base64(), _probe_result(), probe_webcams(), SharedWebcam, SharedWebcamReader (+6 more)

### Community 34 - "BaseCameraAgent"
Cohesion: 0.05
Nodes (12): BaseCameraAgent, is_camera_source(), is_file_source(), mask_source(), NamedCamera, resolve_index(), AgentManager, load_camera_config() (+4 more)

### Community 35 - "format.ts"
Cohesion: 0.06
Nodes (58): createTariff(), deleteTariff(), getSettings(), updatePrivacyRequest(), updateSettings(), updateTariff(), KvkkTalepleri, Tarifeler (+50 more)

### Community 36 - "ParkingService"
Cohesion: 0.06
Nodes (20): PrivacyController, AuditService, ParkingService, UtcNow, ConcurrencyTests, SharedTestSettingsTests, ManualTimeProvider, TestDb (+12 more)

### Community 37 - "client.ts"
Cohesion: 0.11
Nodes (15): ApiError, ConnectionRestoredDetail, emitServerStatus(), ErrorBody, extractMessage(), HttpMethod, lastOnline, MethodOptions (+7 more)

### Community 38 - "with"
Cohesion: 0.05
Nodes (43): env, runs-on, steps, strategy, concurrency, group, needs, permissions (+35 more)

### Community 39 - "Fact"
Cohesion: 0.10
Nodes (10): CardDto, CreateReservationRequest, PayRequest, EmailTests, EvChargingTests, GateServiceTests, GoodCard, LotLocationTests (+2 more)

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.06
Nodes (25): child, env, frontend, DEFAULT_PATTERNS, devSecretsFromEnvFile(), main(), scanForSecrets(), TEXT_EXTENSIONS (+17 more)

### Community 41 - "egit_tahmin.py"
Cohesion: 0.25
Nodes (6): birmingham(), main(), rapor_md(), _seri_ekle(), toplanan(), veritabani()

### Community 42 - "ParkingLot"
Cohesion: 0.11
Nodes (17): ParkingLots, ParkingLot, Address, Code, CreatedAt, DecorJson, Description, FloorsJson (+9 more)

### Community 43 - "ColorVehicleDetector"
Cohesion: 0.06
Nodes (10): ColorVehicleDetector, VehicleDetection, VehicleDetector, decode_yolov8_output(), letterbox(), nms(), YoloModel, FakeVehicles (+2 more)

### Community 44 - "CanliIzleme.jsx"
Cohesion: 0.07
Nodes (54): resolveReview(), CanliIzleme, CanliKamera, evKey(), GateRow(), isToday(), RecentGateEvents(), BarrierIndicator() (+46 more)

### Community 45 - "dp_deney.py"
Cohesion: 0.07
Nodes (26): beklenen_mae(), ciz(), csv_oturumlari(), db_oturumlari(), deney(), donem_hatasi(), gecen_hafta_tahmini(), GurultuKaynagi (+18 more)

### Community 46 - "GateEvent"
Cohesion: 0.08
Nodes (23): GateEvents, GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee (+15 more)

### Community 47 - "OtoparkSistemi çalışma kuralları"
Cohesion: 0.40
Nodes (4): Doğrulama, graphify, Mimari, OtoparkSistemi çalışma kuralları

### Community 48 - "with"
Cohesion: 0.07
Nodes (37): runs-on, steps, run, name, runs-on, steps, defaults, name (+29 more)

### Community 49 - "simulator.py"
Cohesion: 0.08
Nodes (10): is_valid(), ValidityTests, FullDemoScenario, garble(), Http, LotState, now_iso(), parse_args() (+2 more)

### Community 50 - "ParkingSession"
Cohesion: 0.08
Nodes (23): ParkingSessions, ParkingSession, DailyEntryRank, EntryTime, ExitTime, Fee, Id, IsDisabledPermit (+15 more)

### Community 51 - "MockPaymentProvider"
Cohesion: 0.35
Nodes (5): IPaymentProvider, Name, MockPaymentProvider, Name, PaymentProviderResult

### Community 52 - "CanliOperasyon.jsx"
Cohesion: 0.07
Nodes (65): generateDemoData(), getAbandoned(), getAdminLots(), getAuditLogs(), getOccupancyReport(), getPermits(), getPrivacyRequests(), getRevenueReport() (+57 more)

### Community 53 - "ortak.py"
Cohesion: 0.16
Nodes (13): main(), make_single_class(), main(), write_classes(), _has_test(), main(), copy_to_vision(), find_split_dir() (+5 more)

### Community 54 - "Tariff"
Cohesion: 0.15
Nodes (10): Tariffs, Tariff, Id, IsActive, MaxMinutes, MinMinutes, Name, Price (+2 more)

### Community 55 - "Payment"
Cohesion: 0.09
Nodes (22): Payments, Payment, Amount, CardLast4, CreatedAt, CreatedBy, Id, Message (+14 more)

### Community 56 - "PlateBadge"
Cohesion: 0.08
Nodes (57): createPermit(), updatePermit(), addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits() (+49 more)

### Community 57 - "introScene.js"
Cohesion: 0.15
Nodes (24): loadFleet(), clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL (+16 more)

### Community 58 - "AuditService.LogAsync"
Cohesion: 0.21
Nodes (6): SlotDetailDto, AppException, StatusCode, SlotAssignmentService, UtcNow, SlotAssignmentTests

### Community 59 - "OtoparkSistemi.Api.csproj"
Cohesion: 0.11
Nodes (17): net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), BCrypt.Net-Next (4.0.3), Microsoft.AspNetCore.Authentication.JwtBearer (10.0.0), Microsoft.EntityFrameworkCore (10.0.0), Microsoft.EntityFrameworkCore.Design (10.0.0) (+9 more)

### Community 60 - "plaka_okuyucu.py"
Cohesion: 0.05
Nodes (24): _arac_pencereleri(), _cakisanlari_ele(), _duzenleme_mesafesi(), _eksik_suphesi(), goruntu_iyilestir(), _harfe(), _hizala(), _iou() (+16 more)

### Community 61 - "contract.ts"
Cohesion: 0.15
Nodes (12): components, $defs, operations, paths, webhooks, Assert, Check, DeepLoose (+4 more)

### Community 62 - "veri_topla.py"
Cohesion: 0.21
Nodes (9): _al(), donustur(), Kayit, _liste_bul(), main(), oku(), _sayi(), tur() (+1 more)

### Community 63 - "CancellationToken"
Cohesion: 0.04
Nodes (29): DataRetentionWorker, EmailWorker, OccupancyRecorderWorker, ReservationExpiryWorker, ReservationsController, AdminPrivacyController, OpenDataController, AppDbContext (+21 more)

### Community 64 - "Acik ve koyu tema eksiksiz destegi"
Cohesion: 0.13
Nodes (11): Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css), src/components/loader/CarLoader.css, frontend index.html uygulama kabugu (+3 more)

### Community 65 - "User"
Cohesion: 0.24
Nodes (3): RefreshableLoginResponse, TokenService, RefreshSessionRow

### Community 66 - "Navbar.jsx"
Cohesion: 0.16
Nodes (19): BrandLogo(), CountBadge(), buildMenu(), groupBadgeTotal(), userInitials(), DrawerLink(), MobileDrawer(), panel (+11 more)

### Community 67 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+8 more)

### Community 68 - "SharedTestSettings"
Cohesion: 0.14
Nodes (4): SharedTestSettings, ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyFilter

### Community 69 - "pandas"
Cohesion: 0.13
Nodes (13): build_training_frame(), features_for_now(), is_holiday(), regularize(), time_features(), test_basit_yontem_gecen_hafta_eksikse_son_deger(), test_duzensiz_gozlem_izgaraya_oturur(), test_egitim_satirlari_sizinti_icermez() (+5 more)

### Community 70 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, chart.js@^4.4.9, gsap@^3.13.0, @gsap/react@^2.1.2, jspdf@^4.2.1, jspdf-autotable@^5.0.9, lucide-react@^1.84.0, @microsoft/signalr@^8.0.7 (+15 more)

### Community 71 - "logic.rs"
Cohesion: 0.13
Nodes (23): classify_status(), decode_index(), emails_are_normalized_like_the_server(), encode_index(), fallback_message(), index_add_remove_and_limits(), index_round_trips_and_drops_invalid_lines(), is_staff_role() (+15 more)

### Community 72 - "karakter_okuma"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 73 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 74 - "qs"
Cohesion: 0.16
Nodes (26): request(), VISION_URL, agentSnapshotUrl(), agentStreamUrl(), assignAgent(), getOccupancyLayouts(), getSlotConfig(), getVisionAgents() (+18 more)

### Community 75 - "plateCamera.js"
Cohesion: 0.23
Nodes (17): WebcamPicker(), entry, exit, occ, camerasForLot(), camerasToBind(), isExit(), isIriunSource() (+9 more)

### Community 76 - "pdfDocument.js"
Cohesion: 0.23
Nodes (11): pageCount(), spec, text(), buildPdf(), cell(), COLOR, formatStamp(), registerFonts() (+3 more)

### Community 77 - "ParkingLot"
Cohesion: 0.10
Nodes (18): ParkingSlots, DbSeeder, ParkingSlot, Code, Confidence, HasCharger, Id, IsActive (+10 more)

### Community 78 - "AuthController.Login"
Cohesion: 0.15
Nodes (6): AuthController, RefreshSessionRequest, SessionLoginRequest, LoginResponse, RegisterRequest, UserDto

### Community 79 - "SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi"
Cohesion: 0.18
Nodes (14): Training agent (Roboflow, YOLOv8, ONNX, B1), Sayfa -> use-case eslemesi (UC-01..UC-17), Vite proxy (/api, /hubs, /vision), SharkPark Web Arayuzu (frontend README), docs/AJANLAR.md (modul/ekip dagilimi), docs/API_SOZLESMESI.md (tek dogru kaynak), backend (ASP.NET Core 10, EF Core, SignalR, JWT), Veritabani: SQLite varsayilan / PostgreSQL 17 (+6 more)

### Community 80 - "Demo / Simulasyon Test Rehberi"
Cohesion: 0.16
Nodes (15): DbSeeder.cs (GAZI cep kodlari A01-C08), Demo kameralari (6_demo_baslat.bat, cameras.demo.yaml, CAMERAS_FILE), tools/demo_uret.py demo icerik uretici, Engelli cep ihlali tespiti (A02, 06 ENG 061), Uctan uca demo senaryosu (simulator.py --scenario full-demo, 26 kontrol), Demo / Simulasyon Test Rehberi, Kamera Testi plaka tanima testi (fotograf yukleme), Plakayla giris-cikis LPR zinciri (POST /api/vision/plate-events) (+7 more)

### Community 82 - "postgres"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 83 - "model.py"
Cohesion: 0.13
Nodes (8): baseline_last(), baseline_last_week(), _frames(), _mae(), _new_regressor(), train(), series(), trained()

### Community 84 - "forecast-service/app/main.py"
Cohesion: 0.12
Nodes (9): _as_utc(), _auto_train(), health(), lifespan(), load_model(), model_info(), ModelHolder, ForecastModel (+1 more)

### Community 85 - "operator.rs"
Cohesion: 0.06
Nodes (17): main(), Action, Kiosk, Live, ManualGate, Open, PlateSearch, build_tray() (+9 more)

### Community 86 - "HubConnectionRegistry"
Cohesion: 0.15
Nodes (3): HubConnectionRegistry, ParkingHub, OtoparkSistemi.Api.Hubs

### Community 87 - "PrivacyRequest"
Cohesion: 0.10
Nodes (20): PrivacyRequests, PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note (+12 more)

### Community 88 - "HeroStage.jsx"
Cohesion: 0.39
Nodes (6): prefersReducedMotion(), query(), hasScrollableAncestor(), initSmoothScroll(), maxScroll(), wheelPixels()

### Community 89 - "SystemSettings"
Cohesion: 0.14
Nodes (14): Settings, SystemSettings, AbandonedThresholdHours, ConfidenceThreshold, DailyMaxFee, DataRetentionDays, EvPolicyVersion, FreeMinutes (+6 more)

### Community 90 - "Database schema (EF Core Entities.cs, EnsureCreated)"
Cohesion: 0.17
Nodes (11): AppDbContext (UTC converters), DbSeeder + LotLayouts.Row (map generation), LotHelpers (LotDefaults.DefaultLotCode = GAZI), SchemaGuard (old schema detection), Seed lots (GAZI, MERKEZ, AVM, HASTANE), Database schema (EF Core Entities.cs, EnsureCreated), Tables (Users, Vehicles, Zones, ParkingSlots, ParkingSessions, Reservations, Payments, GateEvents, ...), Lot locations latitude/longitude (v3) (+3 more)

### Community 91 - "GateService (entry/exit decision)"
Cohesion: 0.20
Nodes (10): GateService (entry/exit decision), ParkingHub (SignalR /hubs/parking, operators group), ParkingService (occupancy/recommendation/locate), PermitService (+ PermitRules), Disabled-slot violation detection, DisabledPermit, MapDecor (road, entry, exit, building, elevator, label), Multi-lot and disabled parking (v2, section 11) (+2 more)

### Community 93 - "http"
Cohesion: 0.18
Nodes (10): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, launchUrl, profiles (+2 more)

### Community 94 - "server.rs"
Cohesion: 0.14
Nodes (12): check_server_health(), health_requires_the_service_response_instead_of_any_http_success(), mock_service(), read(), read_health(), server_url(), server_urls_accept_lan_and_reject_credentials_and_non_http(), ServerConfig (+4 more)

### Community 95 - "receipt.js"
Cohesion: 0.40
Nodes (7): buildExitReceipt(), buildPaymentReceipt(), cleanReceiptLine(), duration(), receipt(), receiptMoney(), stamp()

### Community 96 - "useLot"
Cohesion: 0.09
Nodes (29): getFeeRules(), HomeHero(), RecommendationActions(), LIVE_STATUS, CarLoader(), SPOKES, Wheel(), Loading() (+21 more)

### Community 97 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): reactPlugins, reactRules, @eslint/js@^9.39.5, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.5.8, globals@^17.15.0, typescript-eslint@^8.74.0, @eslint/js (+4 more)

### Community 99 - "PlateReview"
Cohesion: 0.11
Nodes (19): PlateReviews, PlateReview, CameraId, Confidence, CorrectedPlate, CreatedAt, Gate, GateEvent (+11 more)

### Community 100 - "Reservation"
Cohesion: 0.10
Nodes (20): Reservations, Reservation, Amount, CreatedAt, EndTime, Id, PaidAt, Plate (+12 more)

### Community 101 - "Subscription"
Cohesion: 0.10
Nodes (20): Subscriptions, Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId (+12 more)

### Community 102 - "Layout.jsx"
Cohesion: 0.14
Nodes (15): adminGroups, DesktopNavigation(), MenuLink(), operatorTools, primaryOperatorLinks, ADMIN_LINKS, ADMIN_MANAGE_LINKS, ADMIN_REPORT_LINKS (+7 more)

### Community 103 - "Dtos.cs"
Cohesion: 0.05
Nodes (27): ReportsController, VisionController, AgentHeartbeat, AgentStatusDto, AssignSlotRequest, CreatePrivacyRequest, CreateUserRequest, CreateVehicleRequest (+19 more)

### Community 104 - "EmailQueue"
Cohesion: 0.10
Nodes (16): EmailNotifier, EmailMessage, EmailOptions, ApiKey, Enabled, FromAddress, FromName, EmailQueue (+8 more)

### Community 105 - "hubQuerySync.js"
Cohesion: 0.21
Nodes (17): APPLIERS, applyGateEvent(), applyPermitsChanged(), applyReviewQueueChanged(), applySlotsUpdated(), applySummaryUpdated(), applyViolationDetected(), applyViolationResolved() (+9 more)

### Community 106 - "heroScene.js"
Cohesion: 0.21
Nodes (13): bodyBox(), CAR_POS, CAR_YAW, contactShadow(), createHeroScene(), applyLights(), loadCar(), loadGarage() (+5 more)

### Community 107 - "DpReleaseTests"
Cohesion: 0.34
Nodes (4): IDiscreteNoise, DpReleaseTests, ConstantNoise, ZeroNoise

### Community 108 - "Orange Rounded-Square Parking 'P' Badge"
Cohesion: 0.40
Nodes (5): Wordmark for Dark Chrome Surfaces (navbar/showcase), Orange Brand Accent Color, Orange Rounded-Square Parking 'P' Badge, White Wordmark Lettering on Transparent Background, Brand Wordmark Image (light-on-dark)

### Community 110 - "bridge.js"
Cohesion: 0.07
Nodes (34): APP_TARGET, browserDownload(), canCheckServerHealth(), canControlGate(), canPrintReceipt(), canQuickLogin(), checkServerHealth(), desktopModules (+26 more)

### Community 111 - "Favicon (Parking P Logo)"
Cohesion: 0.67
Nodes (4): Brand Red Rounded Square (#e0091f), C2PA Content Credentials Manifest (Claude-provided), Favicon (Parking P Logo), White Stroked 'P' Parking Glyph

### Community 112 - "DifferentialPrivacyOptions"
Cohesion: 0.14
Nodes (12): DifferentialPrivacyOptions, BackfillDays, ContributionBound, Enabled, Epsilon, PublishDelayMinutes, PlateAnonymizationMode, Delete (+4 more)

### Community 123 - "AjanOfisi.jsx"
Cohesion: 0.14
Nodes (27): AjanOfisi, AgentScreen(), AjanOfisi(), bubbleText(), buildPersonas(), ChatLog(), CHIEF, ChiefPanel() (+19 more)

### Community 124 - "train"
Cohesion: 0.20
Nodes (3): client(), _history(), test_forecast()

### Community 125 - "Violation"
Cohesion: 0.17
Nodes (12): Violations, Violation, DetectedAt, Id, Lot, LotId, Note, ResolvedAt (+4 more)

### Community 126 - "Editor"
Cohesion: 0.26
Nodes (3): Editor, load_frame(), main()

### Community 127 - "kamera_bul.py"
Cohesion: 0.15
Nodes (11): _dshow_device_names(), call(), release(), ensure_iriun_running(), find_iriun_exe(), iriun_running(), list_video_devices(), backends() (+3 more)

### Community 128 - "fixtures.ts"
Cohesion: 0.31
Nodes (6): ACCOUNTS, collectErrors(), login(), Role, @playwright/test@^1.65.2, @playwright/test

### Community 129 - "degerlendir.py"
Cohesion: 0.31
Nodes (8): browserDownload(), saveFile(), toBytes(), bridge, doc, collectChartImages(), downloadPdf(), pdfFileName()

### Community 130 - "Enums.cs"
Cohesion: 0.11
Nodes (18): PaymentMethod, Card, Cash, ReservationStatus, Cancelled, CheckedIn, Completed, Confirmed (+10 more)

### Community 131 - "Zone"
Cohesion: 0.19
Nodes (11): Zones, LotLayouts, Zone, Code, Floor, Id, Lot, LotId (+3 more)

### Community 132 - "TestDb.Dispose"
Cohesion: 0.22
Nodes (8): 1. UI işinde veri, canlı akış ve 3D mantığı değişmez, 3. Açık ve koyu tema eksiksiz desteklenir, 4. Küçük bileşenler ve modüler CSS, 5. Özellik bazlı modüller (`src/features/`), 6. Platform köprüsü, 7. Testler, Frontend kuralları, Tailwind CSS v4 (`src/theme/tailwind.css`)

### Community 134 - "User"
Cohesion: 0.11
Nodes (18): Users, User, CreatedAt, Email, FullName, Id, IsActive, KvkkAccepted (+10 more)

### Community 135 - "ParkingView.jsx"
Cohesion: 0.11
Nodes (35): assignSlot(), checkPermit(), getSlotDetail(), unassignSlot(), BoltIcon(), EV_LABEL, EV_SHORT, evClass (+27 more)

### Community 136 - "hardware/mod.rs"
Cohesion: 0.10
Nodes (19): BarrierController, GateStatus, MockClosed, MockOpen, Unknown, MockBarrierController, tcp_skeleton_never_reports_a_physical_open(), TcpRelayBarrierController (+11 more)

### Community 137 - "useCameraTest.js"
Cohesion: 0.16
Nodes (15): analyzeOccupancy(), getOccupancySample(), FilePicker(), LayoutOptions(), OccupancyResult(), OccupancyTestCard(), AGENT_POLL_MS, DEFAULT_AGENT_LOT (+7 more)

### Community 138 - "access_guard.py"
Cohesion: 0.12
Nodes (5): AccessGuard, _hostname(), _is_loopback(), AccessGuardTests, call()

### Community 140 - "devDependencies"
Cohesion: 0.08
Nodes (34): description, devDependencies, eslint@^9.39.5, jsdom@^31.0.1, openapi-typescript@^7.13.0, prettier@^3.10.1, tailwindcss@^4.3.5, @testing-library/dom@^10.4.2 (+26 more)

### Community 141 - "Bulutu güncelleme (Render hesabının sahibi yapar)"
Cohesion: 0.25
Nodes (7): 1. API servisi (`sharkpark-api-test`) her zaman `main`'den yayımlansın, 2. Ortam değişkenleri, 3. Tahmin servisi (`sharkpark-forecast`), 4. Doğrulama, Bulutu güncelleme (Render hesabının sahibi yapar), Güvenlik notu, Yerel ve bulut çalıştırma

### Community 142 - "AppDbContext.OnModelCreating"
Cohesion: 0.06
Nodes (29): AuditLogs, OccupancyObservations, Vehicles, AuditLog, Action, CreatedAt, Details, Id (+21 more)

### Community 143 - "tauri.conf.json"
Cohesion: 0.10
Nodes (19): app, windows, build, beforeBuildCommand, beforeDevCommand, devUrl, frontendDist, bundle (+11 more)

### Community 144 - "vite.config.js"
Cohesion: 0.22
Nodes (7): @tailwindcss/vite@^4.3.5, vite@^6.3.5, @vitejs/plugin-react@^4.5.0, CHUNK_BY_PACKAGE, @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 145 - "ErrorAlert"
Cohesion: 0.13
Nodes (21): api, createPrivacyRequest(), DenetimKayitlari, ErrorAlert(), PageHeader(), CameraTestPage(), AgentTable(), ToggleButton() (+13 more)

### Community 146 - "AccessControlTests"
Cohesion: 0.24
Nodes (4): SessionsController, VehiclesController, AccessControlTests, OwnerId

### Community 147 - "BarrierPanel.jsx"
Cohesion: 0.17
Nodes (9): BarrierPanel(), isOpenStatus(), DesktopPlatformAdapter, canControlGate(), gateId(), getGateStatus(), openGate(), loadBridge() (+1 more)

### Community 149 - "degerlendir.py"
Cohesion: 0.21
Nodes (9): char_accuracy(), main(), print_summary(), read_label_csv(), run_char_test(), run_detection_test(), run_end_to_end(), summarize() (+1 more)

### Community 150 - ".prettierrc.json"
Cohesion: 0.20
Nodes (9): arrowParens, bracketSpacing, endOfLine, jsxSingleQuote, printWidth, semi, singleQuote, tabWidth (+1 more)

### Community 151 - "receipt.rs"
Cohesion: 0.23
Nodes (9): EscPosReceiptPrinter, mock_validates_input_and_escpos_returns_bytes_without_printing(), MockReceiptPrinter, PrintResult, Mock, Prepared, receipt(), ReceiptPayload (+1 more)

### Community 152 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, build:desktop, check:dist-secrets, dev, format, format:check, gen:api-types (+7 more)

### Community 153 - "desktop/package.json"
Cohesion: 0.14
Nodes (16): devDependencies, @tauri-apps/cli@^2.0.0, typescript@5.9, vitest@^3.2.7, engines, node, typescript, vitest (+8 more)

### Community 155 - "theme.js"
Cohesion: 0.18
Nodes (13): canUseWebGL(), HeroStage(), saveData(), sceneColors(), applyTheme(), cssToken(), currentTheme(), DEFAULT_THEME (+5 more)

### Community 156 - "NasilCalisir.jsx"
Cohesion: 0.18
Nodes (8): ErrorBoundary, ErrorFallback(), VARIANTS, NasilCalisir(), Tanitim3D, Tanitim(), isLowEndDevice(), webglAvailable()

### Community 158 - "forecast-service/app/schemas.py"
Cohesion: 0.19
Nodes (7): forecast(), ForecastRequest, ForecastResponse, HealthResponse, _Model, Observation, Prediction

### Community 159 - "OccupancySnapshot"
Cohesion: 0.06
Nodes (35): OccupancySnapshot, Disabled, EvFree, EvTotal, Free, FreeForPermitHolders, Lot, OccupancyRate (+27 more)

### Community 160 - "PlateAnonymizer"
Cohesion: 0.16
Nodes (4): PlateAnonymizer, KeyIsEphemeral, Mode, PlateAnonymizerTests

### Community 161 - "DisabledPermit"
Cohesion: 0.14
Nodes (14): DisabledPermits, DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate (+6 more)

### Community 162 - "credentials.rs"
Cohesion: 0.22
Nodes (6): KEYRING_LOCK, secure_clear_token(), secure_get_token(), secure_set_token(), STORE_ERROR, with_entry()

### Community 163 - "PrivacyMaintenance.MigrateLegacyAsync"
Cohesion: 0.25
Nodes (4): LegacyMigrationResult, Total, PrivacyMaintenance, PrivacyRetentionTests

### Community 164 - "useToast"
Cohesion: 0.30
Nodes (12): completeEvChargers(), updateLot(), updateSlot(), Otoparklar, EvCompliance(), EvChip(), useToast(), Kurallar (+4 more)

### Community 165 - "AdminController.UpdateSettings"
Cohesion: 0.24
Nodes (3): FeeRulesDto, SettingsDto, UpdateSettingsRequest

### Community 167 - "routing.ts"
Cohesion: 0.18
Nodes (13): capitalize(), CurrentPosition, DEMO_STARTS, DemoStart, LatLng, MODIFIER_TR, OSRM_URL, OsrmManeuver (+5 more)

### Community 169 - "compilerOptions"
Cohesion: 0.20
Nodes (9): compilerOptions, allowJs, checkJs, module, moduleResolution, noEmit, skipLibCheck, target (+1 more)

### Community 170 - "Project agents / module distribution"
Cohesion: 0.11
Nodes (17): AgentStatusStore, Backend xUnit tests (SQLite in-memory), DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService (+9 more)

### Community 171 - "main.jsx"
Cohesion: 0.11
Nodes (14): bootstrap@^5.3.6, bootstrap-icons@^1.13.1, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, react-dom@^19.1.0, LotProvider(), renderApp(), splash (+6 more)

### Community 172 - "Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme"
Cohesion: 0.12
Nodes (17): 2. Tehdit modeli, 3.1 Açık, 3.3 Anahtar yönetimi, 3.4 KVKK notu, 3. Adım 1 — Mevcut açığın kapatılması, 4.1 Tanım, 4.3 Uç noktalar, 4.4 Masaüstü uygulaması (+9 more)

### Community 173 - "kroki_to_slots.py"
Cohesion: 0.29
Nodes (6): build_layouts(), fetch_json(), floor_tag(), main(), parse_args(), write_layout()

### Community 174 - "MockPaymentProviderTests.Charge"
Cohesion: 0.36
Nodes (3): CardInfo, PaymentChargeRequest, MockPaymentProviderTests

### Community 176 - "CityMap.jsx"
Cohesion: 0.24
Nodes (10): leaflet@^1.9.4, react-leaflet@^5.0.0, ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon (+2 more)

### Community 177 - "auth.ts"
Cohesion: 0.22
Nodes (10): getMe(), login(), register(), RegisterInput, setUnauthorizedHandler(), AuthProvider(), renderGiris(), LoginResponse (+2 more)

### Community 179 - "Tauri masaüstü kabuğu"
Cohesion: 0.11
Nodes (14): Masaüstü operatör olayları, Donanım köprüsü, Dosya kaydetme, Geliştirme ve paketleme, Kurulum paketlerinin dağıtımı, Oturum ve kayıtlı hızlı giriş, Sunucu adresleri, Tauri masaüstü kabuğu (+6 more)

### Community 183 - "OtoparkSistemi.Api.Dtos"
Cohesion: 0.21
Nodes (7): FixedWindowLimitOptions, PermitLimit, WindowSeconds, RateLimitPolicies, OtoparkSistemi.Api.Middleware, OtoparkSistemi.Api.Dtos, OtoparkSistemi.Api.Controllers

### Community 184 - "sys"
Cohesion: 0.47
Nodes (4): download_roboflow(), extract_zip(), main(), summarize()

### Community 185 - "bolme.py"
Cohesion: 0.18
Nodes (6): collect(), label_for(), main(), split_items(), main(), verify()

### Community 187 - "MobilityTests"
Cohesion: 0.09
Nodes (11): GuidanceRequest, GuidanceResultDto, BrevoEmailSender, RetryDelay, FakeHttp, Bodies, Last, MobilityTests (+3 more)

### Community 189 - "tr_plate.py"
Cohesion: 0.08
Nodes (13): candidates(), _convert(), correct(), iter_all_city_codes(), levenshtein(), mask(), normalize(), PlateCorrection (+5 more)

### Community 191 - "Skeleton.jsx"
Cohesion: 0.54
Nodes (6): Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText(), Status()

### Community 199 - "sound.js"
Cohesion: 0.43
Nodes (6): playAlertSound(), playAlertSound(), isSoundOn(), playAlert(), SOUND_KEY, TONES

### Community 201 - "JwtOptions"
Cohesion: 0.40
Nodes (5): JwtOptions, Audience, ExpiresMinutes, Issuer, Key

### Community 204 - "desktopAdapter.js"
Cohesion: 0.19
Nodes (8): SERVER_CONFIG_EVENT, createDesktopAdapter(), persist(), defaults, reportFailure(), base, loadBridge(), sound

### Community 214 - "Settings"
Cohesion: 0.24
Nodes (4): get_settings(), _read_env_file(), Settings, _to_bool()

### Community 215 - "vision-service/app/schemas.py"
Cohesion: 0.18
Nodes (13): AgentInfo, CamelModel, ErrorResponse, HealthResponse, LayoutSummary, ModelsHealth, OccupancyAnalyzeResponse, OccupancyPayload (+5 more)

### Community 218 - "DpRelease"
Cohesion: 0.13
Nodes (15): DpReleases, DpRelease, ContributionBound, CreatedAt, DayStartUtc, Epsilon, Id, LocalDate (+7 more)

### Community 219 - "List"
Cohesion: 0.04
Nodes (27): MobilityController, ParkingController, AuditLogDto, FloorDto, ForecastDto, LayoutZoneDto, LotLayoutDto, LotOutlookDto (+19 more)

### Community 222 - "AKILLI_ULASIM.md"
Cohesion: 0.17
Nodes (9): analytics/, dp_deney.py — Konu 3: ε – hata deneyi, egit_tahmin.py — Konu 1: doluluk tahmin modeli, veri_topla.py — Konu 1: açık veri doluluk toplayıcı, Ayarlar (`.env`, örnek: `.env.example`), forecast-service — Doluluk tahmin servisi (Konu 1), Gerçek veriyle model, Kod (+1 more)

### Community 223 - "GuidanceEvent"
Cohesion: 0.15
Nodes (13): GuidanceEvents, GuidanceEvent, ChosenLotCode, ChosenPredictedFree, CreatedAt, DetourMeters, EtaMinutes, Id (+5 more)

### Community 230 - "forecast"
Cohesion: 0.20
Nodes (10): FORECAST_AUTO_TRAIN, FORECAST_MODEL_DIR, FORECAST_UTC_OFFSET_MINUTES, build, container_name, environment, ports, profiles (+2 more)

### Community 233 - "vision"
Cohesion: 0.20
Nodes (10): BACKEND_URL, LOCAL_ONLY, VISION_API_KEY, vision, build, container_name, depends_on, environment (+2 more)

### Community 238 - "backend"
Cohesion: 0.25
Nodes (8): build, container_name, depends_on, ports, profiles, condition, db, backend

### Community 240 - "environment"
Cohesion: 0.25
Nodes (8): environment, ConnectionStrings__PostgreSQL, Cors__Origins__0, Database__Provider, Forecast__BaseUrl, Jwt__Key, Privacy__PlateHmacKey, Urls

### Community 241 - "Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)"
Cohesion: 0.24
Nodes (9): src/api/*.js cagrilari, ParkingMap3D / introScene / carFleet 3D sahne, useParkingHub / useParkingLive hooks, api/client.js fetch sarmalayici (JWT, 401 -> cikis), AuthContext / ProtectedRoute (rol bazli), LotContext (secili otopark, akillipark_lot), Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16), ParkingMap SVG kroki (cok otopark/kat, zoom) (+1 more)

### Community 242 - "frontend"
Cohesion: 0.33
Nodes (6): build, container_name, depends_on, ports, profiles, frontend

### Community 244 - "services"
Cohesion: 0.40
Nodes (4): services, volumes, otopark-forecast-models, otopark-pgdata

### Community 245 - "healthcheck"
Cohesion: 0.40
Nodes (5): healthcheck, interval, retries, test, timeout

## Knowledge Gaps
- **503 isolated node(s):** `Now`, `Amount`, `CreatedAt`, `EndTime`, `Id` (+498 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1792 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **46 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `1. Kısaca` connect `MobilityImpactService` to `lotScoring.ts`, `CancellationToken`?**
  _High betweenness centrality (0.412) - this node is a cross-community bridge._
- **What connects `Now`, `Amount`, `CreatedAt` to the rest of the system?**
  _503 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `PaymentService.PayAsync` be split into smaller, more focused modules?**
  _Cohesion score 0.10793650793650794 - nodes in this community are weakly interconnected._
- **Why does `useSmartGuidance()` connect `lotScoring.ts` to `App.jsx`, `MobilityImpactService`?**
  _High betweenness centrality (0.410) - this node is a cross-community bridge._
- **Should `format.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09986504723346828 - nodes in this community are weakly interconnected._
- **Why does `MobilityImpactService` connect `MobilityImpactService` to `OtoparkSistemi.Api.Services`, `ParkingService`, `CancellationToken`, `MobilityTests`, `List`?**
  _High betweenness centrality (0.368) - this node is a cross-community bridge._
- **Should `GateService.ProcessAsync` be split into smaller, more focused modules?**
  _Cohesion score 0.13825757575757575 - nodes in this community are weakly interconnected._
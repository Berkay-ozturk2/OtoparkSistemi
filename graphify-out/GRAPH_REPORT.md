# Graph Report - OtoparkSistemi  (2026-12-27)

## Corpus Check
- 569 files · ~311,660 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 50 file(s) not represented in the graph (top: (none) 18, .bat 17, .example 4)

## Summary
- 5603 nodes · 16085 edges · 220 communities (184 shown, 36 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 1229 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f0c00093`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api/admin.js
- format.ts
- Kullanicilar.jsx
- useAuth
- ErrorAlert
- AgentManager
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
- Panel.jsx
- quick_login/mod.rs
- get
- PlateBadge
- test_agents.py
- numpy
- Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)
- OtoparkSistemi.Api.Services
- file.rs
- compilerOptions
- time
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
- Task
- convert-polycars.mjs
- egit_tahmin.py
- mobility/utils.js
- numpy
- CanliOperasyon.jsx
- dp_deney.py
- GateEvent
- OtoparkSistemi çalışma kuralları
- with
- simulator.py
- ParkingSession
- MockPaymentProvider
- LotContext.jsx
- ortak.py
- FeeCalculatorTests
- Payment
- PlateBadge
- introScene.js
- AuditService.LogAsync
- OtoparkSistemi.Api.csproj
- plaka_okuyucu.py
- contract.ts
- veri_topla.py
- DpReleaseService
- Acik ve koyu tema eksiksiz destegi
- User
- Navbar.jsx
- cameras
- SharedTestSettings
- pandas
- frontend/package.json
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
- AnaSayfa.jsx
- eslint.config.js
- InlineData
- PlateReview
- Reservation
- Subscription
- Layout.jsx
- DateTime
- EmailQueue
- ForecastOptions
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
- Akıllı Ulaşım (Konu 1): doluluk tahmini, akıllı yönlendirme ve tahmini etki
- fixtures.ts
- degerlendir.py
- queries/mobility.js
- Zone
- TestDb.Dispose
- forecast-service/app/schemas.py
- api/operator.js
- ParkingView.jsx
- hardware/mod.rs
- useCameraTest.js
- access_guard.py
- devDependencies
- Bulutu güncelleme (Render hesabının sahibi yapar)
- AppDbContext.OnModelCreating
- tauri.conf.json
- vite.config.js
- useOccupancyTest.js
- AccessControlTests
- ZoneState
- Helpers.cs
- degerlendir.py
- .prettierrc.json
- receipt.rs
- scripts
- desktop/package.json
- CardHelper
- MobilityPage.jsx
- NasilCalisir.jsx
- MobilityImpactService.GetSummaryAsync
- forecast-service/app/schemas.py
- OccupancySnapshot
- PlateAnonymizer
- DisabledPermit
- credentials.rs
- AppDbContext
- App.jsx
- argparse
- Vehicle
- YolTarifi.jsx
- PermitService
- compilerOptions
- FeeCalculator (pure fee calculation)
- main.jsx
- Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme
- kroki_to_slots.py
- MockPaymentProviderTests.Charge
- desktop/AGENTS.md
- officeCommands.js
- OccupancyRecorderWorker
- Tauri masaüstü kabuğu
- Program.cs
- OtoparkSistemi.Api.Dtos
- sys
- bolme.py
- RateLimitPolicies.cs
- BrevoEmailSender
- QuickLoginBridge
- tr_plate.py
- SettingsTests
- Skeleton.jsx
- otopark-sistemi-desktop
- JwtKeyProviderTests
- baseline_predict
- generate
- ApiError
- VisionApiKeyAttribute
- TypeCounts
- desktopAdapter.js
- TokenStore
- DiscreteLaplaceSampler
- Settings
- vision-service/app/schemas.py
- DpRelease
- ForecastService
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
4. `OtoparkSistemi.Api.Services` - 70 edges
5. `PlateBadge()` - 70 edges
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
- `3.2 Düzeltme` --references--> `DisabledPermit`  [INFERRED]
  docs/MAHREMIYET.md → backend/src/OtoparkSistemi.Api/Domain/Entities.cs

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

## Communities (220 total, 36 thin omitted)

### Community 0 - "api/admin.js"
Cohesion: 0.09
Nodes (44): createPermit(), createTariff(), deleteTariff(), generateDemoData(), getAbandoned(), getAdminLots(), getAuditLogs(), getOccupancyReport() (+36 more)

### Community 1 - "format.ts"
Cohesion: 0.06
Nodes (38): evKey(), GateRow(), isToday(), RecentGateEvents(), AnimatedNumber(), BentoGrid(), HomeHero(), LiveLotCard() (+30 more)

### Community 2 - "Kullanicilar.jsx"
Cohesion: 0.08
Nodes (33): createUser(), deleteUser(), getUsers(), updateUser(), resolveViolation(), Kullanicilar, CardPaymentForm(), groupCard() (+25 more)

### Community 3 - "useAuth"
Cohesion: 0.13
Nodes (26): App(), DesktopHome(), page(), StaffPage(), useAuth(), ProtectedRoute(), canAccessPath(), homePathForRole() (+18 more)

### Community 4 - "ErrorAlert"
Cohesion: 0.07
Nodes (62): completeEvChargers(), updateLot(), updateSlot(), api, CONNECTION_RESTORED_EVENT, getToken(), cashPayment(), getGateEvents() (+54 more)

### Community 5 - "AgentManager"
Cohesion: 0.10
Nodes (6): AgentManager, load_camera_config(), lifespan(), ManagerTests, DemoConfigTests, AgentAssignTests

### Community 6 - "json"
Cohesion: 0.07
Nodes (15): compute_slot_ratios(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotLayout, SlotObservation (+7 more)

### Community 7 - "ParkingService"
Cohesion: 0.05
Nodes (17): ReservationExpiryWorker, ViolationStatus, FalseAlarm, Open, Resolved, GateEventBroadcastDto, ResolveViolationRequest, SlotDto (+9 more)

### Community 8 - "VeriMahremiyeti.jsx"
Cohesion: 0.09
Nodes (49): getOpenHourlyEntries(), getPrivacyStatus(), migrateLegacyPlates(), publishDpReleases(), manualExit(), DenetimKayitlari, DateRangeBar(), presetRange() (+41 more)

### Community 9 - "MobilityImpactService"
Cohesion: 0.17
Nodes (10): ImpactTotals, MobilityImpactService, A, Now, ImpactAssumptions, AvoidedSearchMinutes, Co2KgPerLiter, CruisingSpeedKmh (+2 more)

### Community 10 - "CancellationToken"
Cohesion: 0.04
Nodes (28): AdminController, Now, ReportsController, PaymentsController, PrivacyController, ReservationsController, VehiclesController, MobilityController (+20 more)

### Community 11 - "ref_vitest"
Cohesion: 0.06
Nodes (28): ToastItem(), ToastProvider(), renderApp(), setWebNotifier(), hub, LOTS, operator, service (+20 more)

### Community 12 - "LoginThrottle"
Cohesion: 0.13
Nodes (9): LoginThrottle, Entry, Failures, WindowStart, MaxFailures, Window, LoginThrottleOptions, MaxFailures (+1 more)

### Community 13 - "lotScoring.ts"
Cohesion: 0.12
Nodes (28): postGuidance(), ArrivalForecast(), STATUS, ForecastNowCard(), Trend(), roundTo100(), useSmartGuidance(), LOTS (+20 more)

### Community 14 - "SubscriptionService"
Cohesion: 0.05
Nodes (26): AdminSubscriptionsController, WriteLock, SubscriptionPlan, Monthly, Yearly, CardDto, CreateSubscriptionRequest, LocateDto (+18 more)

### Community 15 - "PlateTracker"
Cohesion: 0.07
Nodes (16): _banner(), _draw_tracks(), GateAgent, _shift(), _confidence(), PlateTracker, VoteResult, VideoLoopTests (+8 more)

### Community 16 - "db"
Cohesion: 0.18
Nodes (11): container_name, environment, image, ports, restart, volumes, POSTGRES_DB, POSTGRES_PASSWORD (+3 more)

### Community 17 - "domain.ts"
Cohesion: 0.02
Nodes (91): AbandonedSessionDto, AdminUserDto, AgentHeartbeat, AgentStatusDto, AssignSlotRequest, AuditLogDto, CardDto, CreatePrivacyRequest (+83 more)

### Community 18 - "Panel.jsx"
Cohesion: 0.14
Nodes (27): addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits(), getMyReservations(), getMySessions() (+19 more)

### Community 19 - "quick_login/mod.rs"
Cohesion: 0.13
Nodes (31): active_api_url(), delete_secret(), entry(), error_message(), error_messages_prefer_the_server_text(), forget_account(), hex(), index_account() (+23 more)

### Community 20 - "get"
Cohesion: 0.05
Nodes (25): _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_layouts(), config_slots(), http_error_handler(), _layout_or_error() (+17 more)

### Community 21 - "PlateBadge"
Cohesion: 0.10
Nodes (41): paySubscription(), applySubscription(), getMySubscriptions(), getSubscriptionPlans(), getSubscriptionReport(), getSubscriptions(), updateSubscription(), withdrawSubscription() (+33 more)

### Community 22 - "test_agents.py"
Cohesion: 0.05
Nodes (18): OccupancyAgent, BackendClient, build_plate_event(), _error_message(), utc_now_iso(), ColorVehicleDetector, VehicleDetection, MockBackend (+10 more)

### Community 23 - "numpy"
Cohesion: 0.09
Nodes (28): ascii_text(), draw_car_top(), _polys(), render_background(), render_sample(), format_display(), DisplayTests, assign_cars() (+20 more)

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.07
Nodes (33): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+25 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.12
Nodes (6): SchemaInfo, OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "file.rs"
Cohesion: 0.09
Nodes (20): ExportKind, Csv, Pdf, FORBIDDEN, MAX_EXPORT_BYTES, MAX_STEM_CHARS, payload_must_match_its_kind(), scratch() (+12 more)

### Community 27 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, checkJs, isolatedModules, jsx, lib, module, moduleDetection (+14 more)

### Community 28 - "time"
Cohesion: 0.08
Nodes (15): _is_windows(), open_webcam(), _preview_base64(), _probe_result(), occupancy_analyze(), _read_upload(), recognize(), draw_layout() (+7 more)

### Community 29 - "PlateReader"
Cohesion: 0.05
Nodes (14): health(), ModelRegistry, auto_device(), limit_cpu_threads(), nvidia_gpu_present(), PlateReader, to_plate_result(), PlateResult (+6 more)

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.13
Nodes (30): three@^0.186.0, carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), loadFleet(), MODEL_WEIGHTS, PAINT_TOTAL (+22 more)

### Community 31 - "bridge.ts"
Cohesion: 0.06
Nodes (41): SunucuAyarlari, HealthBadge(), SERVER_PRESETS, SunucuAyarlari(), AlertSoundType, AppTarget, DesktopAdapterModule, DesktopPlatformAdapter (+33 more)

### Community 32 - "API contract (single source of truth)"
Cohesion: 0.10
Nodes (24): AgentStatusStore, DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), ReportService, ReservationService, Project agents / module distribution, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting) (+16 more)

### Community 33 - "test_shared_camera.py"
Cohesion: 0.06
Nodes (11): probe_webcams(), SharedWebcam, SharedWebcamReader, StillImageCapture, FakeCap, fake_open(), ProbeWebcamsTests, fake_open() (+3 more)

### Community 34 - "BaseCameraAgent"
Cohesion: 0.05
Nodes (22): BaseCameraAgent, is_camera_source(), is_file_source(), mask_source(), parse_source(), _dshow_device_names(), call(), release() (+14 more)

### Community 35 - "format.ts"
Cohesion: 0.07
Nodes (40): getPrivacyRequests(), updatePrivacyRequest(), KvkkTalepleri, DisabledSlotToggle(), QuoteSummary(), SelectionStep(), SlotGrid(), SlotModePicker() (+32 more)

### Community 36 - "ParkingService"
Cohesion: 0.05
Nodes (23): LotSummaryDto, UpdateLotRequest, ZoneDto, OccupancyRecorder, ParkingService, UtcNow, PaymentService, Now (+15 more)

### Community 37 - "client.ts"
Cohesion: 0.08
Nodes (33): getMe(), login(), register(), RegisterInput, API_URL, ConnectionRestoredDetail, emitServerStatus(), ErrorBody (+25 more)

### Community 38 - "with"
Cohesion: 0.05
Nodes (43): env, runs-on, steps, strategy, concurrency, group, needs, permissions (+35 more)

### Community 39 - "Task"
Cohesion: 0.05
Nodes (22): GateDecision, Allowed, Denied, PendingReview, GateType, Entry, Exit, CreateReservationRequest (+14 more)

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.06
Nodes (25): child, env, frontend, DEFAULT_PATTERNS, devSecretsFromEnvFile(), main(), scanForSecrets(), TEXT_EXTENSIONS (+17 more)

### Community 41 - "egit_tahmin.py"
Cohesion: 0.25
Nodes (6): birmingham(), main(), rapor_md(), _seri_ekle(), toplanan(), veritabani()

### Community 42 - "mobility/utils.js"
Cohesion: 0.19
Nodes (21): fmt(), ModelCard(), STATE_TEXT, pickAssumptions(), useMobility(), assumptionsDiffer(), avoidedKmPerTrip(), clockLabel() (+13 more)

### Community 43 - "numpy"
Cohesion: 0.05
Nodes (17): get_settings(), _load_dotenv(), Settings, _mae(), VehicleDetector, decode_yolov8_output(), letterbox(), nms() (+9 more)

### Community 44 - "CanliOperasyon.jsx"
Cohesion: 0.08
Nodes (39): COUNTS, DesktopOccupancySummary(), GateFeedFilter(), ManualGatePanel(), PlateCameraBar(), ReviewQueueList(), ParkingView(), useBackendAgents() (+31 more)

### Community 45 - "dp_deney.py"
Cohesion: 0.11
Nodes (17): beklenen_mae(), ciz(), csv_oturumlari(), db_oturumlari(), deney(), donem_hatasi(), gecen_hafta_tahmini(), GurultuKaynagi (+9 more)

### Community 46 - "GateEvent"
Cohesion: 0.09
Nodes (23): GateEvents, GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee (+15 more)

### Community 47 - "OtoparkSistemi çalışma kuralları"
Cohesion: 0.40
Nodes (4): Doğrulama, graphify, Mimari, OtoparkSistemi çalışma kuralları

### Community 48 - "with"
Cohesion: 0.07
Nodes (37): runs-on, steps, run, name, runs-on, steps, defaults, name (+29 more)

### Community 49 - "simulator.py"
Cohesion: 0.09
Nodes (8): FullDemoScenario, garble(), Http, LotState, now_iso(), parse_args(), random_plate(), Simulator

### Community 50 - "ParkingSession"
Cohesion: 0.08
Nodes (22): ParkingSessions, ParkingSession, DailyEntryRank, EntryTime, ExitTime, Fee, Id, IsDisabledPermit (+14 more)

### Community 51 - "MockPaymentProvider"
Cohesion: 0.33
Nodes (5): IPaymentProvider, Name, MockPaymentProvider, Name, PaymentProviderResult

### Community 52 - "LotContext.jsx"
Cohesion: 0.09
Nodes (41): getLotLayout(), getLots(), getRecommendation(), getSlots(), getSummary(), getZones(), queryKeys, LOTS_REFRESH_MS (+33 more)

### Community 53 - "ortak.py"
Cohesion: 0.19
Nodes (10): main(), make_single_class(), main(), write_classes(), copy_to_vision(), find_split_dir(), fix_data_yaml(), load_yaml() (+2 more)

### Community 55 - "Payment"
Cohesion: 0.10
Nodes (21): Payments, Payment, Amount, CardLast4, CreatedAt, CreatedBy, Id, Message (+13 more)

### Community 56 - "PlateBadge"
Cohesion: 0.08
Nodes (54): getVehicleOwners(), manualEntry(), resolveReview(), setVehicleVerified(), locateVehicle(), getPaymentQuote(), pay(), BarrierIndicator() (+46 more)

### Community 57 - "introScene.js"
Cohesion: 0.14
Nodes (25): gsap@^3.13.0, clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL (+17 more)

### Community 58 - "AuditService.LogAsync"
Cohesion: 0.15
Nodes (5): AssignSlotRequest, SlotDetailDto, SlotAssignmentService, UtcNow, SlotAssignmentTests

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

### Community 63 - "DpReleaseService"
Cohesion: 0.07
Nodes (12): AdminPrivacyController, OpenDataController, DemoDataResultDto, OpenHourlyEntriesResponse, PrivacyStatusDto, DemoDataService, FeeCalculator, DpContribution (+4 more)

### Community 64 - "Acik ve koyu tema eksiksiz destegi"
Cohesion: 0.13
Nodes (11): Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css), src/components/loader/CarLoader.css, frontend index.html uygulama kabugu (+3 more)

### Community 65 - "User"
Cohesion: 0.11
Nodes (17): Users, User, CreatedAt, Email, FullName, Id, IsActive, KvkkAccepted (+9 more)

### Community 66 - "Navbar.jsx"
Cohesion: 0.14
Nodes (20): BrandLogo(), CountBadge(), buildMenu(), groupBadgeTotal(), userInitials(), DrawerLink(), MobileDrawer(), panel (+12 more)

### Community 67 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+8 more)

### Community 68 - "SharedTestSettings"
Cohesion: 0.14
Nodes (4): SharedTestSettings, ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyFilter

### Community 69 - "pandas"
Cohesion: 0.11
Nodes (15): baseline_last(), baseline_last_week(), build_training_frame(), features_for_now(), is_holiday(), regularize(), time_features(), test_basit_yontem_gecen_hafta_eksikse_son_deger() (+7 more)

### Community 70 - "frontend/package.json"
Cohesion: 0.07
Nodes (36): dependencies, bootstrap@^5.3.6, bootstrap-icons@^1.13.1, chart.js@^4.4.9, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, @gsap/react@^2.1.2, leaflet@^1.9.4 (+28 more)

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
Cohesion: 0.20
Nodes (23): qs(), request(), agentStreamUrl(), assignAgent(), getOccupancyLayouts(), getSlotConfig(), getVisionAgents(), getVisionHealth() (+15 more)

### Community 75 - "plateCamera.js"
Cohesion: 0.23
Nodes (17): WebcamPicker(), entry, exit, occ, camerasForLot(), camerasToBind(), isExit(), isIriunSource() (+9 more)

### Community 76 - "pdfDocument.js"
Cohesion: 0.16
Nodes (15): jspdf@^4.2.1, jspdf-autotable@^5.0.9, pageCount(), spec, text(), buildPdf(), cell(), COLOR (+7 more)

### Community 77 - "ParkingLot"
Cohesion: 0.06
Nodes (34): ParkingLots, ParkingSlots, ParkingLot, Address, Code, CreatedAt, DecorJson, Description (+26 more)

### Community 78 - "AuthController.Login"
Cohesion: 0.06
Nodes (13): AuthController, RefreshSessionRequest, UserRole, Admin, Driver, Operator, CreateUserRequest, LoginResponse (+5 more)

### Community 79 - "SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi"
Cohesion: 0.18
Nodes (14): Training agent (Roboflow, YOLOv8, ONNX, B1), Sayfa -> use-case eslemesi (UC-01..UC-17), Vite proxy (/api, /hubs, /vision), SharkPark Web Arayuzu (frontend README), docs/AJANLAR.md (modul/ekip dagilimi), docs/API_SOZLESMESI.md (tek dogru kaynak), backend (ASP.NET Core 10, EF Core, SignalR, JWT), Veritabani: SQLite varsayilan / PostgreSQL 17 (+6 more)

### Community 80 - "Demo / Simulasyon Test Rehberi"
Cohesion: 0.16
Nodes (15): DbSeeder.cs (GAZI cep kodlari A01-C08), Demo kameralari (6_demo_baslat.bat, cameras.demo.yaml, CAMERAS_FILE), tools/demo_uret.py demo icerik uretici, Engelli cep ihlali tespiti (A02, 06 ENG 061), Uctan uca demo senaryosu (simulator.py --scenario full-demo, 26 kontrol), Demo / Simulasyon Test Rehberi, Kamera Testi plaka tanima testi (fotograf yukleme), Plakayla giris-cikis LPR zinciri (POST /api/vision/plate-events) (+7 more)

### Community 82 - "postgres"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 84 - "forecast-service/app/main.py"
Cohesion: 0.12
Nodes (9): _as_utc(), _auto_train(), health(), lifespan(), load_model(), model_info(), ModelHolder, ForecastModel (+1 more)

### Community 85 - "operator.rs"
Cohesion: 0.06
Nodes (17): main(), Action, Kiosk, Live, ManualGate, Open, PlateSearch, build_tray() (+9 more)

### Community 86 - "HubConnectionRegistry"
Cohesion: 0.20
Nodes (3): HubConnectionRegistry, ParkingHub, OtoparkSistemi.Api.Hubs

### Community 87 - "PrivacyRequest"
Cohesion: 0.05
Nodes (39): PrivacyRequests, PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note (+31 more)

### Community 88 - "HeroStage.jsx"
Cohesion: 0.22
Nodes (11): canUseWebGL(), HeroStage(), saveData(), sceneColors(), currentTheme(), prefersReducedMotion(), query(), hasScrollableAncestor() (+3 more)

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

### Community 96 - "AnaSayfa.jsx"
Cohesion: 0.13
Nodes (20): getFeeRules(), getPublicTariffs(), RecommendationActions(), LotCards(), freeBadgeClass(), MeterBar(), meterTone(), Reveal() (+12 more)

### Community 97 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): reactPlugins, reactRules, @eslint/js@^9.39.5, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.5.8, globals@^17.15.0, typescript-eslint@^8.74.0, @eslint/js (+4 more)

### Community 98 - "InlineData"
Cohesion: 0.20
Nodes (3): Now, PlateHelperTests, Now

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
Cohesion: 0.09
Nodes (25): adminGroups, DesktopNavigation(), MenuLink(), operatorTools, primaryOperatorLinks, Layout(), BottomNav(), showsBottomNav() (+17 more)

### Community 103 - "DateTime"
Cohesion: 0.04
Nodes (42): VisionController, SlotType, Disabled, Standard, AbandonedSessionDto, AgentHeartbeat, AgentStatusDto, AuditLogDto (+34 more)

### Community 104 - "EmailQueue"
Cohesion: 0.13
Nodes (14): EmailMessage, EmailOptions, ApiKey, Enabled, FromAddress, FromName, EmailQueue, Enabled (+6 more)

### Community 105 - "ForecastOptions"
Cohesion: 0.29
Nodes (7): ForecastOptions, BaseUrl, Enabled, HistoryDays, RetryAfterSeconds, TimeoutSeconds, UtcOffsetMinutes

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
Cohesion: 0.06
Nodes (40): APP_TARGET, browserDownload(), canCheckServerHealth(), canControlGate(), canPrintReceipt(), canQuickLogin(), checkServerHealth(), desktopModules (+32 more)

### Community 111 - "Favicon (Parking P Logo)"
Cohesion: 0.67
Nodes (4): Brand Red Rounded Square (#e0091f), C2PA Content Credentials Manifest (Claude-provided), Favicon (Parking P Logo), White Stroked 'P' Parking Glyph

### Community 112 - "DifferentialPrivacyOptions"
Cohesion: 0.20
Nodes (9): DifferentialPrivacyOptions, BackfillDays, ContributionBound, Enabled, Epsilon, PublishDelayMinutes, PlateAnonymizationMode, Delete (+1 more)

### Community 123 - "AjanOfisi.jsx"
Cohesion: 0.19
Nodes (20): agentSnapshotUrl(), AgentScreen(), AjanOfisi(), bubbleText(), buildPersonas(), ChatLog(), CHIEF, ChiefPanel() (+12 more)

### Community 124 - "train"
Cohesion: 0.11
Nodes (8): _frames(), _new_regressor(), train(), client(), _history(), test_forecast(), series(), trained()

### Community 125 - "Violation"
Cohesion: 0.17
Nodes (12): Violations, Violation, DetectedAt, Id, Lot, LotId, Note, ResolvedAt (+4 more)

### Community 127 - "Akıllı Ulaşım (Konu 1): doluluk tahmini, akıllı yönlendirme ve tahmini etki"
Cohesion: 0.14
Nodes (14): 2. Mimari, 3.1 Kaynaklar ve lisanslar, 3.2 Örnek veri etiketi, 3.3 Mahremiyet, 3. Veri, 4.1 Temel yöntemler ve değerlendirme, 4.2 Modeli eğitmek, 4. Model (+6 more)

### Community 128 - "fixtures.ts"
Cohesion: 0.31
Nodes (6): ACCOUNTS, collectErrors(), login(), Role, @playwright/test@^1.65.2, @playwright/test

### Community 129 - "degerlendir.py"
Cohesion: 0.27
Nodes (8): browserDownload(), saveFile(), toBytes(), bridge, doc, collectChartImages(), downloadPdf(), pdfFileName()

### Community 130 - "queries/mobility.js"
Cohesion: 0.24
Nodes (12): getAllForecasts(), getForecastModel(), getLotForecast(), getLotOutlook(), getMobilityImpact(), FORECAST_STALE_MS, useAllForecasts(), useForecastModel() (+4 more)

### Community 131 - "Zone"
Cohesion: 0.13
Nodes (13): Zones, DbSeeder, LotLayouts, Zone, Code, Floor, Id, Lot (+5 more)

### Community 132 - "TestDb.Dispose"
Cohesion: 0.22
Nodes (8): 1. UI işinde veri, canlı akış ve 3D mantığı değişmez, 2. Animasyonlar: tek kaynak `src/utils/motion.js`, 4. Küçük bileşenler ve modüler CSS, 5. Özellik bazlı modüller (`src/features/`), 6. Platform köprüsü, 7. Testler, Frontend kuralları, Tailwind CSS v4 (`src/theme/tailwind.css`)

### Community 134 - "api/operator.js"
Cohesion: 0.21
Nodes (15): assignSlot(), checkPermit(), getActiveSessions(), getBackendAgents(), getSlotDetail(), overrideSlot(), unassignSlot(), DISABLED_RULE_TITLE (+7 more)

### Community 135 - "ParkingView.jsx"
Cohesion: 0.13
Nodes (27): BoltIcon(), EV_LABEL, EV_SHORT, evClass, EvLegendItem(), EvSlotMarks(), isEvSlot(), ViewModeToggle() (+19 more)

### Community 136 - "hardware/mod.rs"
Cohesion: 0.10
Nodes (19): BarrierController, GateStatus, MockClosed, MockOpen, Unknown, MockBarrierController, tcp_skeleton_never_reports_a_physical_open(), TcpRelayBarrierController (+11 more)

### Community 137 - "useCameraTest.js"
Cohesion: 0.28
Nodes (9): FilePicker(), LayoutOptions(), OccupancyResult(), OccupancyTestCard(), AGENT_POLL_MS, DEFAULT_AGENT_LOT, floorLabel(), formatElapsed() (+1 more)

### Community 138 - "access_guard.py"
Cohesion: 0.12
Nodes (5): AccessGuard, _hostname(), _is_loopback(), AccessGuardTests, call()

### Community 140 - "devDependencies"
Cohesion: 0.07
Nodes (27): devDependencies, eslint@^9.39.5, jsdom@^31.0.1, openapi-typescript@^7.13.0, prettier@^3.10.1, tailwindcss@^4.3.5, @testing-library/dom@^10.4.2, @testing-library/jest-dom@^8.0.0 (+19 more)

### Community 141 - "Bulutu güncelleme (Render hesabının sahibi yapar)"
Cohesion: 0.25
Nodes (7): 1. API servisi (`sharkpark-api-test`) her zaman `main`'den yayımlansın, 2. Ortam değişkenleri, 3. Tahmin servisi (`sharkpark-forecast`), 4. Doğrulama, Bulutu güncelleme (Render hesabının sahibi yapar), Güvenlik notu, Yerel ve bulut çalıştırma

### Community 142 - "AppDbContext.OnModelCreating"
Cohesion: 0.07
Nodes (27): AuditLogs, OccupancyObservations, Tariffs, AuditLog, Action, CreatedAt, Details, Id (+19 more)

### Community 143 - "tauri.conf.json"
Cohesion: 0.10
Nodes (19): app, windows, build, beforeBuildCommand, beforeDevCommand, devUrl, frontendDist, bundle (+11 more)

### Community 144 - "vite.config.js"
Cohesion: 0.22
Nodes (7): @tailwindcss/vite@^4.3.5, vite@^6.3.5, @vitejs/plugin-react@^4.5.0, CHUNK_BY_PACKAGE, @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 145 - "useOccupancyTest.js"
Cohesion: 0.24
Nodes (8): analyzeOccupancy(), getOccupancySample(), recognizePlate(), useOccupancyTest(), useRecognizeTest(), Klasör şablonu, `src/features/` — özellik bazlı modüller, Yeni bir sayfayı bölme adımları

### Community 146 - "AccessControlTests"
Cohesion: 0.18
Nodes (3): SessionsController, AccessControlTests, OwnerId

### Community 147 - "ZoneState"
Cohesion: 0.13
Nodes (13): ZoneState, ActiveSessions, Disabled, EvFree, EvTotal, Free, Occupied, Reserved (+5 more)

### Community 148 - "Helpers.cs"
Cohesion: 0.33
Nodes (3): Money, TimeHelper, TurkeyTime

### Community 149 - "degerlendir.py"
Cohesion: 0.20
Nodes (10): char_accuracy(), main(), print_summary(), read_label_csv(), run_char_test(), run_detection_test(), run_end_to_end(), summarize() (+2 more)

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

### Community 155 - "MobilityPage.jsx"
Cohesion: 0.11
Nodes (29): 3. Açık ve koyu tema eksiksiz desteklenir, ImpactCalculator(), ImpactTrendChart(), MODES, LotOutlookCard(), ENDPOINTS, OpenDataCard(), PipelineStrip() (+21 more)

### Community 156 - "NasilCalisir.jsx"
Cohesion: 0.18
Nodes (8): ErrorBoundary, ErrorFallback(), VARIANTS, NasilCalisir(), Tanitim3D, Tanitim(), isLowEndDevice(), webglAvailable()

### Community 157 - "MobilityImpactService.GetSummaryAsync"
Cohesion: 0.42
Nodes (4): ImpactAssumptionsDto, ImpactDailyDto, ImpactLotDto, ImpactSummaryDto

### Community 158 - "forecast-service/app/schemas.py"
Cohesion: 0.19
Nodes (7): forecast(), ForecastRequest, ForecastResponse, HealthResponse, _Model, Observation, Prediction

### Community 159 - "OccupancySnapshot"
Cohesion: 0.11
Nodes (15): OccupancySnapshot, Disabled, EvFree, EvTotal, Free, FreeForPermitHolders, Lot, OccupancyRate (+7 more)

### Community 160 - "PlateAnonymizer"
Cohesion: 0.15
Nodes (7): PlateAnonymizer, KeyIsEphemeral, Mode, PrivacyOptions, Mode, PlateHmacKey, PlateAnonymizerTests

### Community 161 - "DisabledPermit"
Cohesion: 0.14
Nodes (14): DisabledPermits, DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate (+6 more)

### Community 162 - "credentials.rs"
Cohesion: 0.22
Nodes (6): KEYRING_LOCK, secure_clear_token(), secure_get_token(), secure_set_token(), STORE_ERROR, with_entry()

### Community 163 - "AppDbContext"
Cohesion: 0.17
Nodes (5): AppDbContext, SchemaGuard, LegacyMigrationResult, Total, PrivacyMaintenance

### Community 164 - "App.jsx"
Cohesion: 0.10
Nodes (19): Abonelikler, AjanOfisi, AkilliUlasim, AktifAraclar, CanliIzleme, CanliKamera, CanliOperasyon, Dashboard (+11 more)

### Community 165 - "argparse"
Cohesion: 0.25
Nodes (4): _has_test(), main(), main(), verify()

### Community 166 - "Vehicle"
Cohesion: 0.18
Nodes (10): Vehicles, Vehicle, CreatedAt, Id, Nickname, Plate, User, UserId (+2 more)

### Community 167 - "YolTarifi.jsx"
Cohesion: 0.11
Nodes (28): ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon, ACTIVE_RES, hasLocation() (+20 more)

### Community 168 - "PermitService"
Cohesion: 0.11
Nodes (13): PermitStatus, Approved, Pending, Rejected, Revoked, AdminCreatePermitRequest, CreatePermitRequest, PermitCheckDto (+5 more)

### Community 169 - "compilerOptions"
Cohesion: 0.20
Nodes (9): compilerOptions, allowJs, checkJs, module, moduleResolution, noEmit, skipLibCheck, target (+1 more)

### Community 170 - "FeeCalculator (pure fee calculation)"
Cohesion: 0.29
Nodes (6): Backend xUnit tests (SQLite in-memory), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, POST /api/payments/pay (Mock iyzico sandbox)

### Community 171 - "main.jsx"
Cohesion: 0.18
Nodes (5): react-dom@^19.1.0, splash, APP_TARGET, queryClient, react-dom

### Community 172 - "Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme"
Cohesion: 0.10
Nodes (19): DataRetentionWorker, 2. Tehdit modeli, 3.1 Açık, 3.3 Anahtar yönetimi, 3.4 KVKK notu, 3. Adım 1 — Mevcut açığın kapatılması, 4.1 Tanım, 4.2 Yayın tasarımı (+11 more)

### Community 173 - "kroki_to_slots.py"
Cohesion: 0.27
Nodes (6): build_layouts(), fetch_json(), floor_tag(), main(), parse_args(), write_layout()

### Community 174 - "MockPaymentProviderTests.Charge"
Cohesion: 0.36
Nodes (3): CardInfo, PaymentChargeRequest, MockPaymentProviderTests

### Community 176 - "officeCommands.js"
Cohesion: 0.43
Nodes (7): findLot(), has(), HELP_TEXT, normalizeTr(), parseCommand(), parseFloor(), TR_MAP

### Community 177 - "OccupancyRecorderWorker"
Cohesion: 0.22
Nodes (6): OccupancyRecorderWorker, MobilityOptions, Impact, ObservationIntervalMinutes, ObservationRetentionDays, 1. Kısaca

### Community 179 - "Tauri masaüstü kabuğu"
Cohesion: 0.09
Nodes (18): Masaüstü operatör olayları, Donanım köprüsü, Dosya kaydetme, Geliştirme ve paketleme, Kurulum paketlerinin dağıtımı, Oturum ve kayıtlı hızlı giriş, Sunucu adresleri, Tauri masaüstü kabuğu (+10 more)

### Community 181 - "Program.cs"
Cohesion: 0.10
Nodes (6): ClaimsPrincipalExtensions, JwtOptions, Audience, ExpiresMinutes, Issuer, Key

### Community 183 - "OtoparkSistemi.Api.Dtos"
Cohesion: 0.21
Nodes (4): SessionLoginRequest, OtoparkSistemi.Api.Middleware, OtoparkSistemi.Api.Dtos, OtoparkSistemi.Api.Controllers

### Community 184 - "sys"
Cohesion: 0.47
Nodes (4): download_roboflow(), extract_zip(), main(), summarize()

### Community 185 - "bolme.py"
Cohesion: 0.33
Nodes (4): collect(), label_for(), main(), split_items()

### Community 186 - "RateLimitPolicies.cs"
Cohesion: 0.40
Nodes (4): FixedWindowLimitOptions, PermitLimit, WindowSeconds, RateLimitPolicies

### Community 187 - "BrevoEmailSender"
Cohesion: 0.36
Nodes (3): EmailWorker, BrevoEmailSender, RetryDelay

### Community 189 - "tr_plate.py"
Cohesion: 0.07
Nodes (15): candidates(), _convert(), correct(), is_valid(), iter_all_city_codes(), levenshtein(), mask(), normalize() (+7 more)

### Community 191 - "Skeleton.jsx"
Cohesion: 0.54
Nodes (6): Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText(), Status()

### Community 199 - "TypeCounts"
Cohesion: 0.25
Nodes (7): TypeCounts, CameraOccupied, Free, Occupied, Reserved, Sessions, Total

### Community 204 - "desktopAdapter.js"
Cohesion: 0.19
Nodes (8): SERVER_CONFIG_EVENT, createDesktopAdapter(), persist(), defaults, reportFailure(), base, loadBridge(), sound

### Community 213 - "DiscreteLaplaceSampler"
Cohesion: 0.19
Nodes (4): OpenHourlyEntriesDto, DiscreteLaplaceSampler, DiscreteLaplaceSamplerTests, 1. TÜBİTAK 2026–2028 öncelikli konusu ile eşleme

### Community 214 - "Settings"
Cohesion: 0.24
Nodes (4): get_settings(), _read_env_file(), Settings, _to_bool()

### Community 215 - "vision-service/app/schemas.py"
Cohesion: 0.18
Nodes (13): AgentInfo, CamelModel, ErrorResponse, HealthResponse, LayoutSummary, ModelsHealth, OccupancyAnalyzeResponse, OccupancyPayload (+5 more)

### Community 218 - "DpRelease"
Cohesion: 0.13
Nodes (15): DpReleases, DpRelease, ContributionBound, CreatedAt, DayStartUtc, Epsilon, Id, LocalDate (+7 more)

### Community 219 - "ForecastService"
Cohesion: 0.05
Nodes (24): ForecastDto, GuidanceRequest, GuidanceResultDto, LotOutlookDto, OutlookForecastPointDto, OutlookPointDto, TypicalHourDto, ForecastCircuit (+16 more)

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
- **503 isolated node(s):** `Now`, `Id`, `FullName`, `Email`, `Phone` (+498 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1791 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **36 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `1. Kısaca` connect `OccupancyRecorderWorker` to `MobilityImpactService`, `lotScoring.ts`, `Akıllı Ulaşım (Konu 1): doluluk tahmini, akıllı yönlendirme ve tahmini etki`?**
  _High betweenness centrality (0.367) - this node is a cross-community bridge._
- **What connects `Now`, `Id`, `FullName` to the rest of the system?**
  _503 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api/admin.js` be split into smaller, more focused modules?**
  _Cohesion score 0.09098639455782313 - nodes in this community are weakly interconnected._
- **Why does `useSmartGuidance()` connect `lotScoring.ts` to `queries/mobility.js`, `YolTarifi.jsx`, `OccupancyRecorderWorker`?**
  _High betweenness centrality (0.364) - this node is a cross-community bridge._
- **Should `format.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06233538191395961 - nodes in this community are weakly interconnected._
- **Why does `MobilityImpactService` connect `MobilityImpactService` to `CancellationToken`, `OtoparkSistemi.Api.Services`, `DpReleaseService`, `DateTime`, `MobilityImpactService.GetSummaryAsync`, `AppDbContext`, `OccupancyRecorderWorker`, `ForecastService`?**
  _High betweenness centrality (0.328) - this node is a cross-community bridge._
- **Should `Kullanicilar.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0824829931972789 - nodes in this community are weakly interconnected._
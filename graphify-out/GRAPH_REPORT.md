# Graph Report - OtoparkSistemi  (2026-12-25)

## Corpus Check
- 548 files · ~303,272 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 49 file(s) not represented in the graph (top: (none) 18, .bat 17, .example 4)

## Summary
- 5397 nodes · 15103 edges · 211 communities (171 shown, 40 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 1059 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5d556978`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- model.py
- BaseCameraAgent
- forecast-service/app/main.py
- App.jsx
- ErrorAlert
- json
- Loading
- ParkingService
- ErrorAlert
- Task
- CancellationToken
- CanliOperasyon.jsx
- AuthRefreshTests
- RelayCommand
- Subscription
- PlateVoter
- db
- AgentManager
- auth.ts
- Settings
- model.py
- useToast
- numpy
- numpy
- Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)
- OtoparkSistemi.Api.Services
- Loading.jsx
- CancellationToken
- LayoutRegistry
- girisSecurity.test.jsx
- ParkingMap3D.jsx
- bridge.ts
- PlateBadge
- BaseCameraAgent
- API contract (single source of truth)
- format.ts
- AuditService.LogAsync
- client.ts
- with
- ColorVehicleDetector
- convert-polycars.mjs
- IRealtimeNotifier
- hubQuerySync.js
- numpy
- OtoparkSistemi.Tests
- AppDbContext
- User
- useCameraTest.js
- with
- FullDemoScenario
- ParkingSession
- egit_tahmin.py
- queries/admin.js
- sys
- argparse
- SavedQuickLogin.jsx
- react
- ColorVehicleDetector
- ZoneState
- OtoparkSistemi.Api.csproj
- AppException
- CameraViewModel
- officeCommands.js
- Violation
- Acik ve koyu tema eksiksiz destegi
- HeroStage.jsx
- TestDb
- cameras
- ErrorHandlingMiddleware
- pandas
- main.jsx
- system_windows_controls
- karakter_okuma
- cameras
- vision.js
- GateService.ProcessAsync
- Task
- ParkingLot
- MobilityTests
- SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi
- Demo / Simulasyon Test Rehberi
- Rezervasyon.jsx
- postgres
- PlateBadge
- ref_vitest
- operator.rs
- RealtimeNotifier.cs
- PlateBadge
- SharedTestSettingsTests.Ortak_test_eski_sema_icin_veritabanini_silmez
- StillImageCapture
- Database schema (EF Core Entities.cs, EnsureCreated)
- GateService (entry/exit decision)
- StatTile
- http
- server.rs
- HttpPost
- Lakebase Postgres Branching
- MockPaymentProviderTests.Charge
- OccupancySnapshot
- ParkingLot
- format.ts
- YoloModel
- AuthController.Login
- TokenService
- Subscription
- MobilityImpactService
- CameraTestPage.jsx
- Enums.cs
- Orange Rounded-Square Parking 'P' Badge
- graphify knowledge graph (graphify-out/)
- bridge.js
- Favicon (Parking P Logo)
- ParkingSlot
- AuditService
- .NET 8 downgrade procedure
- RealtimeNotifier
- ReservationExpiryWorker (per minute)
- TokenService (JWT)
- utils (plate.js, format.js, csv.js, sound.js, chartSetup.js)
- Seed giris hesaplari (Yonetici, Operator, Surucu)
- plateCamera.js
- EvCharging
- UserControl
- test_agents.py
- agentStatusInfo
- compilerOptions
- OccupancySnapshot
- HeroStage.jsx
- schemas.py
- .__init__
- DateTime
- SavedQuickLogin.jsx
- ParkingView.jsx
- barrier.rs
- Tanitim3D.jsx
- LoginThrottle
- SystemSettings
- frontend/package.json
- OccupancyTestCard.jsx
- AppDbContext.OnModelCreating
- tauri.conf.json
- receipt.js
- egit_tahmin.py
- User
- test_api.py
- Akıllı Ulaşım (Konu 1): doluluk tahmini, akıllı yönlendirme ve tahmini etki
- ForecastService
- .prettierrc.json
- receipt.rs
- Colors.xaml
- desktop/package.json
- EvChargingTests
- MobilityImpactService.RecordAsync
- NasilCalisir.jsx
- TypeCounts
- mod.rs
- synthetic.py
- FeeCalculatorTests
- MobilityImpactService
- credentials.rs
- Neon
- ClaimsPrincipalExtensions
- smoothScroll.js
- CityMap.jsx
- DataRetentionWorker
- compilerOptions
- AuthRefreshTests
- DevQuickLogin.jsx
- DiscreteLaplaceSampler
- Postgres Egress Optimizer
- useOccupancyTest.js
- Semantic Vector Search
- Passwords
- NasilCalisir.jsx
- Tauri masaüstü kabuğu
- Program.cs
- UI modernizasyonu — frontend kuralları
- .__init__
- AuditLogViewModel
- tr_plate.py
- SettingsTests
- otopark-sistemi-desktop
- CameraTests.MultipartReaderUsesCameraEndpointAndRetriesAfterEndOfStream
- TokenStore
- DiscreteLaplaceSampler
- JwtOptions
- UserRole
- query
- Dtos.cs
- AppDbContext
- UsersViewModel.SaveAsync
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
1. `react` - 100 edges
2. `AppDbContext` - 96 edges
3. `ErrorAlert()` - 79 edges
4. `PlateBadge()` - 66 edges
5. `ParkingLot` - 60 edges
6. `useToast()` - 60 edges
7. `OtoparkSistemi.Api.Services` - 60 edges
8. `PageHeader()` - 59 edges
9. `formatCurrency()` - 53 edges
10. `ParkingSession` - 52 edges

## Surprising Connections (you probably didn't know these)
- `1. API servisi (`sharkpark-api-test`) her zaman `main`'den yayımlansın` --references--> `SchemaGuard`  [INFERRED]
  docs/BULUT.md → backend/src/OtoparkSistemi.Api/Data/SchemaGuard.cs
- `dp_deney.py — Konu 3: ε – hata deneyi` --references--> `DpReleaseService`  [INFERRED]
  analytics/README.md → backend/src/OtoparkSistemi.Api/Services/Privacy/DpReleaseService.cs
- `Sözleşme sınırları ve masaüstü davranışı` --references--> `GateEvent`  [INFERRED]
  docs/desktop-api-notes.md → backend/src/OtoparkSistemi.Api/Domain/Entities.cs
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

## Communities (211 total, 40 thin omitted)

### Community 0 - "model.py"
Cohesion: 0.13
Nodes (6): baseline_last(), baseline_last_week(), _frames(), _mae(), _new_regressor(), train()

### Community 1 - "BaseCameraAgent"
Cohesion: 0.05
Nodes (10): BaseCameraAgent, is_file_source(), mask_source(), AgentManager, load_camera_config(), OccupancyAgent, lifespan(), ManagerTests (+2 more)

### Community 2 - "forecast-service/app/main.py"
Cohesion: 0.12
Nodes (9): _as_utc(), _auto_train(), health(), lifespan(), load_model(), model_info(), ModelHolder, ForecastModel (+1 more)

### Community 3 - "App.jsx"
Cohesion: 0.05
Nodes (68): lucide-react@^1.84.0, AktifAraclar, App(), CanliIzleme, CanliKamera, CanliOperasyon, DenetimKayitlari, DesktopHome() (+60 more)

### Community 4 - "ErrorAlert"
Cohesion: 0.09
Nodes (40): cashPayment(), getGateEvents(), manualEntry(), manualExit(), resolveViolation(), createPrivacyRequest(), Ihlaller, BarrierIndicator() (+32 more)

### Community 5 - "json"
Cohesion: 0.07
Nodes (14): compute_slot_ratios(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotObservation, SlotSmoother (+6 more)

### Community 6 - "Loading"
Cohesion: 0.06
Nodes (64): createTariff(), createUser(), deleteTariff(), deleteUser(), getAuditLogs(), getPrivacyRequests(), getSettings(), getTariffs() (+56 more)

### Community 7 - "ParkingService"
Cohesion: 0.07
Nodes (17): AdminController, Now, VisionController, ViolationStatus, FalseAlarm, Open, Resolved, LayoutZoneDto (+9 more)

### Community 8 - "ErrorAlert"
Cohesion: 0.07
Nodes (55): getOpenHourlyEntries(), getPrivacyStatus(), migrateLegacyPlates(), publishDpReleases(), Dashboard, VeriMahremiyeti, BlockOccupancy(), cellState() (+47 more)

### Community 9 - "Task"
Cohesion: 0.09
Nodes (12): CardDto, CreateReservationRequest, PayRequest, RecommendationDto, GateInput, GateService, Outcome, GateServiceTests (+4 more)

### Community 10 - "CancellationToken"
Cohesion: 0.06
Nodes (16): ReportsController, PaymentsController, SessionsController, MobilityController, ParkingController, PermitsController, AdminSubscriptionsController, SubscriptionsController (+8 more)

### Community 11 - "CanliOperasyon.jsx"
Cohesion: 0.05
Nodes (67): getActiveSessions(), getBackendAgents(), getReviewQueue(), overrideSlot(), BentoCell(), BentoGrid(), LiveBadge(), COUNTS (+59 more)

### Community 12 - "AuthRefreshTests"
Cohesion: 0.14
Nodes (10): LoginThrottleOptions, MaxFailures, WindowMinutes, JwtOptions, Audience, ExpiresMinutes, Issuer, Key (+2 more)

### Community 13 - "RelayCommand"
Cohesion: 0.13
Nodes (26): postGuidance(), ArrivalForecast(), STATUS, roundTo100(), useSmartGuidance(), LOTS, ArrivalStatus, arrivalStatus() (+18 more)

### Community 14 - "Subscription"
Cohesion: 0.09
Nodes (16): SubscriptionPlan, Monthly, Yearly, CreateSubscriptionRequest, SubscriptionDto, SubscriptionReportDto, SubscriptionReportMonthDto, UpdateSubscriptionRequest (+8 more)

### Community 15 - "PlateVoter"
Cohesion: 0.06
Nodes (19): _banner(), _draw_tracks(), GateAgent, _shift(), _confidence(), PlateTracker, VoteResult, PlateResult (+11 more)

### Community 16 - "db"
Cohesion: 0.18
Nodes (11): container_name, environment, image, ports, restart, volumes, POSTGRES_DB, POSTGRES_PASSWORD (+3 more)

### Community 17 - "AgentManager"
Cohesion: 0.02
Nodes (90): AbandonedSessionDto, AdminUserDto, AgentHeartbeat, AgentStatusDto, AssignSlotRequest, AuditLogDto, CardDto, CreatePrivacyRequest (+82 more)

### Community 18 - "auth.ts"
Cohesion: 0.20
Nodes (11): getMe(), login(), register(), RegisterInput, setUnauthorizedHandler(), AuthProvider(), isTokenExpired(), loadStored() (+3 more)

### Community 19 - "Settings"
Cohesion: 0.12
Nodes (32): normalize_email(), active_api_url(), delete_secret(), entry(), error_message(), error_messages_prefer_the_server_text(), forget_account(), hex() (+24 more)

### Community 20 - "model.py"
Cohesion: 0.07
Nodes (21): _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_slots(), http_error_handler(), _layout_or_error(), list_agents() (+13 more)

### Community 21 - "useToast"
Cohesion: 0.07
Nodes (56): completeEvChargers(), getAdminLots(), updateLot(), updateSlot(), assignSlot(), checkPermit(), getSlotDetail(), unassignSlot() (+48 more)

### Community 22 - "numpy"
Cohesion: 0.06
Nodes (13): BackendClient, build_plate_event(), _error_message(), utc_now_iso(), VehicleDetection, MockBackend, FakeVehicles, OccupancyAgentTests (+5 more)

### Community 23 - "numpy"
Cohesion: 0.05
Nodes (41): get_settings(), _load_dotenv(), Settings, draw_layout(), SlotLayout, annotate_plates(), decode_image(), encode_jpeg() (+33 more)

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.07
Nodes (33): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+25 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.19
Nodes (5): SchemaInfo, OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "Loading.jsx"
Cohesion: 0.09
Nodes (20): ExportKind, Csv, Pdf, FORBIDDEN, MAX_EXPORT_BYTES, MAX_STEM_CHARS, payload_must_match_its_kind(), scratch() (+12 more)

### Community 27 - "CancellationToken"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, checkJs, isolatedModules, jsx, lib, module, moduleDetection (+14 more)

### Community 28 - "LayoutRegistry"
Cohesion: 0.09
Nodes (11): config_layouts(), LayoutEntry, LayoutNotFound, LayoutRegistry, _lot_from_id(), ascii_text(), _detect(), KrokiToolTests (+3 more)

### Community 29 - "girisSecurity.test.jsx"
Cohesion: 0.05
Nodes (13): health(), ModelRegistry, auto_device(), limit_cpu_threads(), nvidia_gpu_present(), PlateReader, to_plate_result(), PlateModelSmokeTest (+5 more)

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.13
Nodes (29): three@^0.186.0, carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), MODEL_WEIGHTS, PAINT_TOTAL, PAINTS (+21 more)

### Community 31 - "bridge.ts"
Cohesion: 0.05
Nodes (44): SunucuAyarlari, BarrierPanel(), isOpenStatus(), HealthBadge(), SERVER_PRESETS, SunucuAyarlari(), AlertSoundType, AppTarget (+36 more)

### Community 32 - "PlateBadge"
Cohesion: 0.07
Nodes (71): api, addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits(), getMyReservations() (+63 more)

### Community 33 - "BaseCameraAgent"
Cohesion: 0.06
Nodes (12): _is_windows(), open_webcam(), _probe_result(), probe_webcams(), SharedWebcam, SharedWebcamReader, FakeCap, fake_open() (+4 more)

### Community 34 - "API contract (single source of truth)"
Cohesion: 0.29
Nodes (6): Backend xUnit tests (SQLite in-memory), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, POST /api/payments/pay (Mock iyzico sandbox)

### Community 35 - "format.ts"
Cohesion: 0.07
Nodes (40): createPermit(), updatePermit(), EngelliIzinleri, Stepper(), DisabledSlotToggle(), QuoteSummary(), SelectionStep(), SlotGrid() (+32 more)

### Community 36 - "AuditService.LogAsync"
Cohesion: 0.05
Nodes (18): PrivacyController, VehiclesController, OperatorController, AssignSlotRequest, GateDecisionResponse, ManualPlateRequest, PaymentResultDto, PrivacyRequestDto (+10 more)

### Community 37 - "client.ts"
Cohesion: 0.08
Nodes (22): API_URL, ApiError, ConnectionRestoredDetail, emitServerStatus(), ErrorBody, extractMessage(), HttpMethod, lastOnline (+14 more)

### Community 38 - "with"
Cohesion: 0.05
Nodes (43): env, runs-on, steps, strategy, concurrency, group, needs, permissions (+35 more)

### Community 39 - "ColorVehicleDetector"
Cohesion: 0.16
Nodes (3): ColorVehicleDetector, DemoContentTests, _load_demo_uret()

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.06
Nodes (25): child, env, frontend, DEFAULT_PATTERNS, devSecretsFromEnvFile(), main(), scanForSecrets(), TEXT_EXTENSIONS (+17 more)

### Community 41 - "IRealtimeNotifier"
Cohesion: 0.07
Nodes (19): GateDecision, Allowed, Denied, PendingReview, GateType, Entry, Exit, AgentHeartbeat (+11 more)

### Community 42 - "hubQuerySync.js"
Cohesion: 0.17
Nodes (21): ForecastNowCard(), Trend(), fmt(), ModelCard(), STATE_TEXT, assumptionsDiffer(), avoidedKmPerTrip(), clockLabel() (+13 more)

### Community 43 - "numpy"
Cohesion: 0.06
Nodes (20): is_camera_source(), parse_source(), _dshow_device_names(), call(), release(), ensure_iriun_running(), find_iriun_exe(), iriun_running() (+12 more)

### Community 45 - "AppDbContext"
Cohesion: 0.11
Nodes (18): beklenen_mae(), ciz(), csv_oturumlari(), db_oturumlari(), deney(), donem_hatasi(), gecen_hafta_tahmini(), GurultuKaynagi (+10 more)

### Community 46 - "User"
Cohesion: 0.08
Nodes (23): GateEvents, GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee (+15 more)

### Community 47 - "useCameraTest.js"
Cohesion: 0.40
Nodes (4): Doğrulama, graphify, Mimari, OtoparkSistemi çalışma kuralları

### Community 48 - "with"
Cohesion: 0.07
Nodes (37): runs-on, steps, run, name, runs-on, steps, defaults, name (+29 more)

### Community 49 - "FullDemoScenario"
Cohesion: 0.10
Nodes (7): FullDemoScenario, garble(), Http, LotState, now_iso(), random_plate(), Simulator

### Community 50 - "ParkingSession"
Cohesion: 0.09
Nodes (26): ParkingSessions, ParkingSession, DailyEntryRank, EntryTime, ExitTime, Fee, Id, IsDisabledPermit (+18 more)

### Community 51 - "egit_tahmin.py"
Cohesion: 0.25
Nodes (6): birmingham(), main(), rapor_md(), _seri_ekle(), toplanan(), veritabani()

### Community 52 - "queries/admin.js"
Cohesion: 0.07
Nodes (51): generateDemoData(), getAbandoned(), getOccupancyReport(), getPermits(), getRevenueReport(), CONNECTION_RESTORED_EVENT, getToken(), qs() (+43 more)

### Community 53 - "sys"
Cohesion: 0.19
Nodes (10): main(), make_single_class(), main(), write_classes(), copy_to_vision(), find_split_dir(), fix_data_yaml(), load_yaml() (+2 more)

### Community 54 - "argparse"
Cohesion: 0.14
Nodes (9): collect(), label_for(), main(), split_items(), _has_test(), main(), main(), verify() (+1 more)

### Community 55 - "SavedQuickLogin.jsx"
Cohesion: 0.09
Nodes (22): Payments, Payment, Amount, CardLast4, CreatedAt, CreatedBy, Id, Message (+14 more)

### Community 56 - "react"
Cohesion: 0.06
Nodes (45): evKey(), GateRow(), isToday(), RecentGateEvents(), QUICK_REASONS, AnimatedNumber(), SuccessCheck(), HomeHero() (+37 more)

### Community 57 - "ColorVehicleDetector"
Cohesion: 0.15
Nodes (24): loadFleet(), clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL (+16 more)

### Community 58 - "ZoneState"
Cohesion: 0.12
Nodes (14): ZoneRecommendation, ZoneState, ActiveSessions, Disabled, EvFree, EvTotal, Free, Occupied (+6 more)

### Community 59 - "OtoparkSistemi.Api.csproj"
Cohesion: 0.11
Nodes (17): net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), BCrypt.Net-Next (4.0.3), Microsoft.AspNetCore.Authentication.JwtBearer (10.0.0), Microsoft.EntityFrameworkCore (10.0.0), Microsoft.EntityFrameworkCore.Design (10.0.0) (+9 more)

### Community 60 - "AppException"
Cohesion: 0.05
Nodes (24): _arac_pencereleri(), _cakisanlari_ele(), _duzenleme_mesafesi(), _eksik_suphesi(), goruntu_iyilestir(), _harfe(), _hizala(), _iou() (+16 more)

### Community 61 - "CameraViewModel"
Cohesion: 0.15
Nodes (12): components, $defs, operations, paths, webhooks, Assert, Check, DeepLoose (+4 more)

### Community 62 - "officeCommands.js"
Cohesion: 0.21
Nodes (9): _al(), donustur(), Kayit, _liste_bul(), main(), oku(), _sayi(), tur() (+1 more)

### Community 63 - "Violation"
Cohesion: 0.17
Nodes (12): Violations, Violation, DetectedAt, Id, Lot, LotId, Note, ResolvedAt (+4 more)

### Community 64 - "Acik ve koyu tema eksiksiz destegi"
Cohesion: 0.13
Nodes (11): Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css), src/components/loader/CarLoader.css, frontend index.html uygulama kabugu (+3 more)

### Community 65 - "HeroStage.jsx"
Cohesion: 0.48
Nodes (5): canUseWebGL(), HeroStage(), saveData(), sceneColors(), currentTheme()

### Community 66 - "TestDb"
Cohesion: 0.07
Nodes (13): LotLocationTests, PrivacyRetentionTests, TestDb, Anonymizer, Audit, Clock, Db, Gate (+5 more)

### Community 67 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+8 more)

### Community 68 - "ErrorHandlingMiddleware"
Cohesion: 0.20
Nodes (3): ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyFilter

### Community 69 - "pandas"
Cohesion: 0.11
Nodes (16): build_training_frame(), features_for_now(), is_holiday(), regularize(), time_features(), baseline_predict(), series(), test_basit_yontem_gecen_hafta_eksikse_son_deger() (+8 more)

### Community 70 - "main.jsx"
Cohesion: 0.05
Nodes (36): dependencies, bootstrap@^5.3.6, bootstrap-icons@^1.13.1, chart.js@^4.4.9, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, gsap@^3.13.0, @gsap/react@^2.1.2 (+28 more)

### Community 71 - "system_windows_controls"
Cohesion: 0.13
Nodes (22): classify_status(), decode_index(), emails_are_normalized_like_the_server(), encode_index(), fallback_message(), index_add_remove_and_limits(), index_round_trips_and_drops_invalid_lines(), is_staff_role() (+14 more)

### Community 72 - "karakter_okuma"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 73 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 74 - "vision.js"
Cohesion: 0.24
Nodes (18): request(), assignAgent(), getOccupancyLayouts(), getSlotConfig(), getVisionAgents(), getVisionHealth(), getWebcams(), opts (+10 more)

### Community 75 - "GateService.ProcessAsync"
Cohesion: 0.24
Nodes (14): WebcamPicker(), entry, exit, occ, isCameraActive(), isCameraRunning(), isIriunSource(), isPlateCamera() (+6 more)

### Community 76 - "Task"
Cohesion: 0.16
Nodes (15): jspdf@^4.2.1, jspdf-autotable@^5.0.9, pageCount(), spec, text(), buildPdf(), cell(), COLOR (+7 more)

### Community 77 - "ParkingLot"
Cohesion: 0.12
Nodes (17): ParkingLots, ParkingLot, Address, Code, CreatedAt, DecorJson, Description, FloorsJson (+9 more)

### Community 78 - "MobilityTests"
Cohesion: 0.11
Nodes (16): OccupancyObservations, OccupancyObservation, Capacity, Free, Id, IsSample, LotId, ObservedAt (+8 more)

### Community 79 - "SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi"
Cohesion: 0.18
Nodes (14): Training agent (Roboflow, YOLOv8, ONNX, B1), Sayfa -> use-case eslemesi (UC-01..UC-17), Vite proxy (/api, /hubs, /vision), SharkPark Web Arayuzu (frontend README), docs/AJANLAR.md (modul/ekip dagilimi), docs/API_SOZLESMESI.md (tek dogru kaynak), backend (ASP.NET Core 10, EF Core, SignalR, JWT), Veritabani: SQLite varsayilan / PostgreSQL 17 (+6 more)

### Community 80 - "Demo / Simulasyon Test Rehberi"
Cohesion: 0.16
Nodes (15): DbSeeder.cs (GAZI cep kodlari A01-C08), Demo kameralari (6_demo_baslat.bat, cameras.demo.yaml, CAMERAS_FILE), tools/demo_uret.py demo icerik uretici, Engelli cep ihlali tespiti (A02, 06 ENG 061), Uctan uca demo senaryosu (simulator.py --scenario full-demo, 26 kontrol), Demo / Simulasyon Test Rehberi, Kamera Testi plaka tanima testi (fotograf yukleme), Plakayla giris-cikis LPR zinciri (POST /api/vision/plate-events) (+7 more)

### Community 82 - "postgres"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 83 - "PlateBadge"
Cohesion: 0.15
Nodes (12): char_accuracy(), main(), print_summary(), read_label_csv(), run_char_test(), run_detection_test(), run_end_to_end(), summarize() (+4 more)

### Community 84 - "ref_vitest"
Cohesion: 0.07
Nodes (31): @testing-library/jest-dom@^8.0.0, @testing-library/react@^16.3.3, @testing-library/user-event@^14.6.14, HISTORY_PREVIEW, ToastItem(), ToastProvider(), initPlatform(), registerDesktopAdapter() (+23 more)

### Community 85 - "operator.rs"
Cohesion: 0.06
Nodes (17): main(), Action, Kiosk, Live, ManualGate, Open, PlateSearch, build_tray() (+9 more)

### Community 87 - "PlateBadge"
Cohesion: 0.10
Nodes (20): PrivacyRequests, PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note (+12 more)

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
Cohesion: 0.16
Nodes (12): check_server_health(), health_requires_the_service_response_instead_of_any_http_success(), mock_service(), read(), read_health(), server_url(), server_urls_accept_lan_and_reject_credentials_and_non_http(), ServerConfig (+4 more)

### Community 95 - "HttpPost"
Cohesion: 0.40
Nodes (7): buildExitReceipt(), buildPaymentReceipt(), cleanReceiptLine(), duration(), receipt(), receiptMoney(), stamp()

### Community 96 - "Lakebase Postgres Branching"
Cohesion: 0.24
Nodes (6): build_layouts(), fetch_json(), floor_tag(), main(), parse_args(), write_layout()

### Community 97 - "MockPaymentProviderTests.Charge"
Cohesion: 0.11
Nodes (10): CardHelper, CardInfo, IPaymentProvider, Name, MockPaymentProvider, Name, PaymentChargeRequest, PaymentProviderResult (+2 more)

### Community 99 - "ParkingLot"
Cohesion: 0.11
Nodes (19): PlateReviews, PlateReview, CameraId, Confidence, CorrectedPlate, CreatedAt, Gate, GateEvent (+11 more)

### Community 100 - "format.ts"
Cohesion: 0.10
Nodes (20): Reservations, Reservation, Amount, CreatedAt, EndTime, Id, PaidAt, Plate (+12 more)

### Community 101 - "YoloModel"
Cohesion: 0.11
Nodes (5): VehicleDetector, decode_yolov8_output(), letterbox(), nms(), YoloModel

### Community 102 - "AuthController.Login"
Cohesion: 0.13
Nodes (5): AuthController, RefreshSessionRequest, LoginResponse, RegisterRequest, UserDto

### Community 103 - "TokenService"
Cohesion: 0.19
Nodes (3): RefreshableLoginResponse, TokenService, RefreshSessionRow

### Community 104 - "Subscription"
Cohesion: 0.10
Nodes (20): Subscriptions, Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId (+12 more)

### Community 105 - "MobilityImpactService"
Cohesion: 0.10
Nodes (18): ImpactTotals, ForecastOptions, BaseUrl, Enabled, HistoryDays, RetryAfterSeconds, TimeoutSeconds, UtcOffsetMinutes (+10 more)

### Community 106 - "CameraTestPage.jsx"
Cohesion: 0.22
Nodes (12): bodyBox(), CAR_POS, CAR_YAW, contactShadow(), createHeroScene(), applyLights(), loadCar(), loadGarage() (+4 more)

### Community 107 - "Enums.cs"
Cohesion: 0.11
Nodes (18): PaymentMethod, Card, Cash, ReservationStatus, Cancelled, CheckedIn, Completed, Confirmed (+10 more)

### Community 108 - "Orange Rounded-Square Parking 'P' Badge"
Cohesion: 0.40
Nodes (5): Wordmark for Dark Chrome Surfaces (navbar/showcase), Orange Brand Accent Color, Orange Rounded-Square Parking 'P' Badge, White Wordmark Lettering on Transparent Background, Brand Wordmark Image (light-on-dark)

### Community 110 - "bridge.js"
Cohesion: 0.06
Nodes (40): APP_TARGET, browserDownload(), canCheckServerHealth(), canControlGate(), canPrintReceipt(), canQuickLogin(), checkServerHealth(), desktopModules (+32 more)

### Community 111 - "Favicon (Parking P Logo)"
Cohesion: 0.67
Nodes (4): Brand Red Rounded Square (#e0091f), C2PA Content Credentials Manifest (Claude-provided), Favicon (Parking P Logo), White Stroked 'P' Parking Glyph

### Community 112 - "ParkingSlot"
Cohesion: 0.12
Nodes (16): ParkingSlots, ParkingSlot, Code, Confidence, HasCharger, Id, IsActive, IsOccupied (+8 more)

### Community 123 - "plateCamera.js"
Cohesion: 0.14
Nodes (26): AjanOfisi, AjanOfisi(), bubbleText(), buildPersonas(), ChatLog(), CHIEF, ChiefPanel(), floorLabel() (+18 more)

### Community 125 - "UserControl"
Cohesion: 0.14
Nodes (14): DisabledPermits, DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate (+6 more)

### Community 126 - "test_agents.py"
Cohesion: 0.30
Nodes (3): Editor, load_frame(), main()

### Community 127 - "agentStatusInfo"
Cohesion: 0.14
Nodes (14): 2. Mimari, 3.1 Kaynaklar ve lisanslar, 3.2 Örnek veri etiketi, 3.3 Mahremiyet, 3. Veri, 4.1 Temel yöntemler ve değerlendirme, 4.2 Modeli eğitmek, 4. Model (+6 more)

### Community 128 - "compilerOptions"
Cohesion: 0.31
Nodes (6): ACCOUNTS, collectErrors(), login(), Role, @playwright/test@^1.65.2, @playwright/test

### Community 129 - "OccupancySnapshot"
Cohesion: 0.12
Nodes (14): OccupancySnapshot, Disabled, EvFree, EvTotal, Free, FreeForPermitHolders, Lot, OccupancyRate (+6 more)

### Community 130 - "HeroStage.jsx"
Cohesion: 0.19
Nodes (15): getAllForecasts(), getForecastModel(), getLotForecast(), getLotOutlook(), getMobilityImpact(), AkilliUlasim, pickAssumptions(), useMobility() (+7 more)

### Community 131 - "schemas.py"
Cohesion: 0.18
Nodes (11): Zones, LotLayouts, Zone, Code, Floor, Id, Lot, LotId (+3 more)

### Community 132 - ".__init__"
Cohesion: 0.13
Nodes (16): 1. UI işinde veri, canlı akış ve 3D mantığı değişmez, 2. Animasyonlar: tek kaynak `src/utils/motion.js`, 3. Açık ve koyu tema eksiksiz desteklenir, 4. Küçük bileşenler ve modüler CSS, 5. Özellik bazlı modüller (`src/features/`), 6. Platform köprüsü, 7. Testler, Frontend kuralları (+8 more)

### Community 133 - "DateTime"
Cohesion: 0.07
Nodes (19): ReservationsController, SlotType, Disabled, Standard, LocateDto, PaymentQuoteDto, ReservationDto, ReservationQuoteDto (+11 more)

### Community 134 - "SavedQuickLogin.jsx"
Cohesion: 0.29
Nodes (7): SavedQuickLogin(), QuickLoginBridge, canQuickLogin(), quickLoginApi(), quickLoginForget(), quickLoginList(), quickLoginSignIn()

### Community 135 - "ParkingView.jsx"
Cohesion: 0.15
Nodes (25): BoltIcon(), EV_LABEL, EV_SHORT, evClass, EvLegendItem(), EvSlotMarks(), isEvSlot(), ViewModeToggle() (+17 more)

### Community 136 - "barrier.rs"
Cohesion: 0.14
Nodes (9): BarrierController, GateStatus, MockClosed, MockOpen, Unknown, MockBarrierController, tcp_skeleton_never_reports_a_physical_open(), TcpRelayBarrierController (+1 more)

### Community 137 - "Tanitim3D.jsx"
Cohesion: 0.28
Nodes (9): FilePicker(), LayoutOptions(), OccupancyResult(), OccupancyTestCard(), AGENT_POLL_MS, DEFAULT_AGENT_LOT, floorLabel(), formatElapsed() (+1 more)

### Community 138 - "LoginThrottle"
Cohesion: 0.16
Nodes (6): LoginThrottle, Entry, Failures, WindowStart, MaxFailures, Window

### Community 139 - "SystemSettings"
Cohesion: 0.14
Nodes (14): Settings, SystemSettings, AbandonedThresholdHours, ConfidenceThreshold, DailyMaxFee, DataRetentionDays, EvPolicyVersion, FreeMinutes (+6 more)

### Community 140 - "frontend/package.json"
Cohesion: 0.06
Nodes (49): reactPlugins, reactRules, description, devDependencies, eslint@^9.39.5, @eslint/js@^9.39.5, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.5.8 (+41 more)

### Community 141 - "OccupancyTestCard.jsx"
Cohesion: 0.25
Nodes (7): 1. API servisi (`sharkpark-api-test`) her zaman `main`'den yayımlansın, 2. Ortam değişkenleri, 3. Tahmin servisi (`sharkpark-forecast`), 4. Doğrulama, Bulutu güncelleme (Render hesabının sahibi yapar), Güvenlik notu, Yerel ve bulut çalıştırma

### Community 142 - "AppDbContext.OnModelCreating"
Cohesion: 0.08
Nodes (24): AuditLogs, Tariffs, Vehicles, AuditLog, Action, CreatedAt, Details, Id (+16 more)

### Community 143 - "tauri.conf.json"
Cohesion: 0.10
Nodes (19): app, windows, build, beforeBuildCommand, beforeDevCommand, devUrl, frontendDist, bundle (+11 more)

### Community 144 - "receipt.js"
Cohesion: 0.19
Nodes (7): forecast(), ForecastRequest, ForecastResponse, HealthResponse, _Model, Observation, Prediction

### Community 145 - "egit_tahmin.py"
Cohesion: 0.47
Nodes (4): download_roboflow(), extract_zip(), main(), summarize()

### Community 146 - "User"
Cohesion: 0.14
Nodes (14): Users, User, CreatedAt, Email, FullName, Id, IsActive, KvkkAccepted (+6 more)

### Community 147 - "test_api.py"
Cohesion: 0.22
Nodes (3): client(), _history(), test_forecast()

### Community 148 - "Akıllı Ulaşım (Konu 1): doluluk tahmini, akıllı yönlendirme ve tahmini etki"
Cohesion: 0.27
Nodes (8): browserDownload(), saveFile(), toBytes(), bridge, doc, collectChartImages(), downloadPdf(), pdfFileName()

### Community 149 - "ForecastService"
Cohesion: 0.10
Nodes (11): LotOutlookDto, OutlookForecastPointDto, OutlookPointDto, TypicalHourDto, ForecastService, LotContext, Now, Options (+3 more)

### Community 150 - ".prettierrc.json"
Cohesion: 0.20
Nodes (9): arrowParens, bracketSpacing, endOfLine, jsxSingleQuote, printWidth, semi, singleQuote, tabWidth (+1 more)

### Community 151 - "receipt.rs"
Cohesion: 0.23
Nodes (9): EscPosReceiptPrinter, mock_validates_input_and_escpos_returns_bytes_without_printing(), MockReceiptPrinter, PrintResult, Mock, Prepared, receipt(), ReceiptPayload (+1 more)

### Community 152 - "Colors.xaml"
Cohesion: 0.13
Nodes (15): scripts, build, build:desktop, check:dist-secrets, dev, format, format:check, gen:api-types (+7 more)

### Community 153 - "desktop/package.json"
Cohesion: 0.14
Nodes (16): devDependencies, @tauri-apps/cli@^2.0.0, typescript@5.9, vitest@^3.2.7, engines, node, typescript, vitest (+8 more)

### Community 155 - "MobilityImpactService.RecordAsync"
Cohesion: 0.11
Nodes (29): ImpactCalculator(), ImpactSummary(), ImpactTrendChart(), MODES, LotOutlookCard(), ENDPOINTS, OpenDataCard(), PipelineStrip() (+21 more)

### Community 156 - "NasilCalisir.jsx"
Cohesion: 0.22
Nodes (3): ErrorBoundary, ErrorFallback(), VARIANTS

### Community 157 - "TypeCounts"
Cohesion: 0.25
Nodes (7): TypeCounts, CameraOccupied, Free, Occupied, Reserved, Sessions, Total

### Community 158 - "mod.rs"
Cohesion: 0.22
Nodes (10): get_gate_status(), HardwareConfig, HardwareMode, Mock, Serial, Tcp, open_gate(), print_receipt() (+2 more)

### Community 160 - "FeeCalculatorTests"
Cohesion: 0.11
Nodes (10): PlateAnonymizer, KeyIsEphemeral, Mode, PlateAnonymizationMode, Delete, Hmac, PrivacyOptions, Mode (+2 more)

### Community 161 - "MobilityImpactService"
Cohesion: 0.24
Nodes (5): GuidanceRequest, GuidanceResultDto, MobilityImpactService, A, Now

### Community 162 - "credentials.rs"
Cohesion: 0.20
Nodes (6): KEYRING_LOCK, secure_clear_token(), secure_get_token(), secure_set_token(), STORE_ERROR, with_entry()

### Community 165 - "smoothScroll.js"
Cohesion: 0.39
Nodes (6): agentSnapshotUrl(), agentStreamUrl(), streamBase(), LivePreviewCard(), SnapshotPreview(), AgentScreen()

### Community 167 - "CityMap.jsx"
Cohesion: 0.11
Nodes (28): ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon, ACTIVE_RES, hasLocation() (+20 more)

### Community 168 - "DataRetentionWorker"
Cohesion: 0.08
Nodes (19): PermitStatus, Approved, Pending, Rejected, Revoked, UserRole, Admin, Driver (+11 more)

### Community 169 - "compilerOptions"
Cohesion: 0.20
Nodes (9): compilerOptions, allowJs, checkJs, module, moduleResolution, noEmit, skipLibCheck, target (+1 more)

### Community 170 - "AuthRefreshTests"
Cohesion: 0.10
Nodes (24): AgentStatusStore, DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), ReportService, ReservationService, Project agents / module distribution, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting) (+16 more)

### Community 172 - "DiscreteLaplaceSampler"
Cohesion: 0.11
Nodes (20): DpContribution, 2. Tehdit modeli, 3.1 Açık, 3.2 Düzeltme, 3.3 Anahtar yönetimi, 3.4 KVKK notu, 3. Adım 1 — Mevcut açığın kapatılması, 4.1 Tanım (+12 more)

### Community 174 - "useOccupancyTest.js"
Cohesion: 0.32
Nodes (6): analyzeOccupancy(), getOccupancySample(), useOccupancyTest(), Klasör şablonu, `src/features/` — özellik bazlı modüller, Yeni bir sayfayı bölme adımları

### Community 177 - "NasilCalisir.jsx"
Cohesion: 0.23
Nodes (13): Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText(), Status(), NasilCalisir(), Tanitim3D (+5 more)

### Community 179 - "Tauri masaüstü kabuğu"
Cohesion: 0.09
Nodes (18): Masaüstü operatör olayları, Donanım köprüsü, Dosya kaydetme, Geliştirme ve paketleme, Kurulum paketlerinin dağıtımı, Oturum ve kayıtlı hızlı giriş, Sunucu adresleri, Tauri masaüstü kabuğu (+10 more)

### Community 183 - "UI modernizasyonu — frontend kuralları"
Cohesion: 0.21
Nodes (4): SessionLoginRequest, OtoparkSistemi.Api.Middleware, OtoparkSistemi.Api.Dtos, OtoparkSistemi.Api.Controllers

### Community 186 - "AuditLogViewModel"
Cohesion: 0.40
Nodes (4): FixedWindowLimitOptions, PermitLimit, WindowSeconds, RateLimitPolicies

### Community 189 - "tr_plate.py"
Cohesion: 0.07
Nodes (13): candidates(), _convert(), correct(), is_valid(), iter_all_city_codes(), mask(), normalize(), PlateCorrection (+5 more)

### Community 204 - "CameraTests.MultipartReaderUsesCameraEndpointAndRetriesAfterEndOfStream"
Cohesion: 0.21
Nodes (8): SERVER_CONFIG_EVENT, createDesktopAdapter(), persist(), defaults, reportFailure(), base, loadBridge(), sound

### Community 213 - "DiscreteLaplaceSampler"
Cohesion: 0.12
Nodes (10): OpenHourlyEntriesDto, DiscreteLaplaceSampler, DifferentialPrivacyOptions, BackfillDays, ContributionBound, Enabled, Epsilon, PublishDelayMinutes (+2 more)

### Community 214 - "JwtOptions"
Cohesion: 0.24
Nodes (4): get_settings(), _read_env_file(), Settings, _to_bool()

### Community 215 - "UserRole"
Cohesion: 0.18
Nodes (13): AgentInfo, CamelModel, ErrorResponse, HealthResponse, LayoutSummary, ModelsHealth, OccupancyAnalyzeResponse, OccupancyPayload (+5 more)

### Community 218 - "query"
Cohesion: 0.13
Nodes (15): DpReleases, DpRelease, ContributionBound, CreatedAt, DayStartUtc, Epsilon, Id, LocalDate (+7 more)

### Community 219 - "Dtos.cs"
Cohesion: 0.04
Nodes (33): AdminCreatePermitRequest, CreatePrivacyRequest, CreateVehicleRequest, DailyOccupancyDto, DpPublishResultDto, FloorDto, HourlyOccupancyDto, ImpactAssumptionsDto (+25 more)

### Community 221 - "AppDbContext"
Cohesion: 0.06
Nodes (15): DataRetentionWorker, OccupancyRecorderWorker, ReservationExpiryWorker, AdminPrivacyController, OpenDataController, AppDbContext, SchemaGuard, DemoDataResultDto (+7 more)

### Community 222 - "UsersViewModel.SaveAsync"
Cohesion: 0.17
Nodes (9): analytics/, dp_deney.py — Konu 3: ε – hata deneyi, egit_tahmin.py — Konu 1: doluluk tahmin modeli, veri_topla.py — Konu 1: açık veri doluluk toplayıcı, Ayarlar (`.env`, örnek: `.env.example`), forecast-service — Doluluk tahmin servisi (Konu 1), Gerçek veriyle model, Kod (+1 more)

### Community 223 - "GuidanceEvent"
Cohesion: 0.15
Nodes (13): GuidanceEvents, GuidanceEvent, ChosenLotCode, ChosenPredictedFree, CreatedAt, DetourMeters, EtaMinutes, Id (+5 more)

### Community 230 - "forecast"
Cohesion: 0.20
Nodes (10): FORECAST_AUTO_TRAIN, FORECAST_MODEL_DIR, FORECAST_UTC_OFFSET_MINUTES, build, container_name, environment, ports, profiles (+2 more)

### Community 233 - "vision"
Cohesion: 0.22
Nodes (9): BACKEND_URL, VISION_API_KEY, vision, build, container_name, depends_on, environment, ports (+1 more)

### Community 238 - "backend"
Cohesion: 0.25
Nodes (8): build, container_name, depends_on, ports, profiles, condition, db, backend

### Community 240 - "environment"
Cohesion: 0.29
Nodes (7): environment, ConnectionStrings__PostgreSQL, Cors__Origins__0, Database__Provider, Forecast__BaseUrl, Privacy__PlateHmacKey, Urls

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
- **486 isolated node(s):** `Amount`, `CreatedAt`, `EndTime`, `Id`, `PaidAt` (+481 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1779 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **40 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `1. Kısaca` connect `AppDbContext` to `RelayCommand`, `agentStatusInfo`, `MobilityImpactService`?**
  _High betweenness centrality (0.392) - this node is a cross-community bridge._
- **What connects `Amount`, `CreatedAt`, `EndTime` to the rest of the system?**
  _486 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `model.py` be split into smaller, more focused modules?**
  _Cohesion score 0.12554112554112554 - nodes in this community are weakly interconnected._
- **Why does `useSmartGuidance()` connect `RelayCommand` to `HeroStage.jsx`, `CityMap.jsx`, `AppDbContext`?**
  _High betweenness centrality (0.389) - this node is a cross-community bridge._
- **Should `BaseCameraAgent` be split into smaller, more focused modules?**
  _Cohesion score 0.05261261261261261 - nodes in this community are weakly interconnected._
- **Why does `MobilityImpactService` connect `MobilityImpactService` to `CancellationToken`, `AuditService.LogAsync`, `MobilityImpactService`, `DateTime`, `Program.cs`, `Dtos.cs`, `AppDbContext`?**
  _High betweenness centrality (0.340) - this node is a cross-community bridge._
- **Should `forecast-service/app/main.py` be split into smaller, more focused modules?**
  _Cohesion score 0.1225071225071225 - nodes in this community are weakly interconnected._
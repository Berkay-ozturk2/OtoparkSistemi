# Graph Report - OtoparkSistemi  (2026-11-30)

## Corpus Check
- 303 files · ~178,527 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 61 file(s) not represented in the graph (top: .css 33, (none) 11, .bat 10)

## Summary
- 3557 nodes · 10689 edges · 132 communities (109 shown, 23 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 843 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1a93ca4e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DateTime
- Task
- numpy
- test_ocr_utils.py
- AjanOfisi.jsx
- occupancy.py
- Task
- CancellationToken
- react
- GateService.ProcessAsync
- AppException.BadRequest
- Rezervasyon.jsx
- ParkingService
- PageHeader
- SubscriptionService
- PlateVoter
- db
- AgentManager
- ErrorAlert
- ModelRegistry
- main.py
- MockApiClient
- ParkingModels.cs
- ColorVehicleDetector
- Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)
- OtoparkSistemi.Api.Services
- Panel.jsx
- MockPaymentProvider.ChargeAsync
- LayoutRegistry
- BackendClient
- ParkingMap3D.jsx
- App.jsx
- react
- SharedWebcamReader
- API contract (single source of truth)
- User
- useLot
- format.js
- AuditService.LogAsync
- Zone
- convert-polycars.mjs
- introScene.js
- ParkingView.jsx
- ortak.py
- Subscription
- AppDbContext
- GateEvent
- SignalRRealtimeService.WatchAsync
- DateTimeOffset
- FullDemoScenario
- ParkingSession
- FeeCalculatorTests
- ShellViewModel
- SidebarItem
- PrivacyRequest
- Payment
- PlateReview
- Reservation
- OccupancySnapshot
- OtoparkSistemi.Api.csproj
- OtoparkSistemi.Desktop.Tests
- demo_uret.py
- TokenService.cs
- schemas.py
- Acik ve koyu tema eksiksiz destegi
- theme.js
- AppException
- cameras
- ErrorHandlingMiddleware
- ApiClientTests.CreateHttp
- CameraViewModel
- NasilCalisir.jsx
- karakter_okuma
- cameras
- OtoparkSistemi.Api.Dtos
- UserControl
- OtoparkSistemi.Desktop.Core.Api
- ParkingSlot
- UserControl
- SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi
- Demo / Simulasyon Test Rehberi
- IAccessTokenStore
- postgres
- DisabledPermit
- Editor
- ParkingLot
- AnimatedNumber.jsx
- User
- DataRetentionWorker
- StatTile
- Database schema (EF Core Entities.cs, EnsureCreated)
- GateService (entry/exit decision)
- package.json
- http
- Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)
- ZoneState
- App.xaml.cs
- prefersReducedMotion
- SystemSettings
- StillImageCapture
- Tariff
- UserControl
- UserControl
- normalize
- FeeCalculator (pure fee calculation)
- CanliIzleme.jsx
- RealtimeNotifier.cs
- UserControl
- Orange Rounded-Square Parking 'P' Badge
- graphify knowledge graph (graphify-out/)
- system_windows
- Favicon (Parking P Logo)
- .__init__
- AuditService
- .NET 8 downgrade procedure
- RealtimeNotifier
- ReservationExpiryWorker (per minute)
- TokenService (JWT)
- utils (plate.js, format.js, csv.js, sound.js, chartSetup.js)
- Seed giris hesaplari (Yonetici, Operator, Surucu)
- CameraView
- ResourceDictionary
- Helpers.cs
- Colors.xaml
- Typography.xaml
- TypeCounts
- DemoDataService.GenerateAsync
- CardHelper
- Skeleton.jsx

## God Nodes (most connected - your core abstractions)
1. `MockApiClient` - 78 edges
2. `AppDbContext` - 72 edges
3. `react` - 71 edges
4. `ErrorAlert()` - 59 edges
5. `ApiClient` - 52 edges
6. `PageHeader()` - 50 edges
7. `PlateBadge()` - 50 edges
8. `ParkingLot` - 46 edges
9. `ParkingService` - 44 edges
10. `useToast()` - 44 edges

## Surprising Connections (you probably didn't know these)
- `Windows masaüstü uygulaması` --references--> `IApiClient`  [INFERRED]
  AGENTS.md → desktop/OtoparkSistemi.Desktop.Core/Api/IApiClient.cs
- `Windows masaüstü uygulaması` --references--> `IRealtimeService`  [INFERRED]
  AGENTS.md → desktop/OtoparkSistemi.Desktop.Core/Api/IRealtimeService.cs
- `4. Küçük bileşenler ve modüler CSS` --references--> `ErrorAlert()`  [INFERRED]
  AGENTS.md → frontend/src/components/ErrorAlert.jsx
- `4. Küçük bileşenler ve modüler CSS` --references--> `MeterBar()`  [INFERRED]
  AGENTS.md → frontend/src/components/MeterBar.jsx
- `4. Küçük bileşenler ve modüler CSS` --references--> `Modal()`  [INFERRED]
  AGENTS.md → frontend/src/components/Modal.jsx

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

## Communities (132 total, 23 thin omitted)

### Community 0 - "DateTime"
Cohesion: 0.08
Nodes (29): ReservationsController, SlotType, Disabled, Standard, AbandonedSessionDto, AssignSlotRequest, AuditLogDto, CreateVehicleRequest (+21 more)

### Community 1 - "Task"
Cohesion: 0.07
Nodes (19): CardDto, CreateReservationRequest, PayRequest, RecommendationDto, GateServiceTests, GoodCard, LotLocationTests, MultiLotAndPermitTests (+11 more)

### Community 2 - "numpy"
Cohesion: 0.07
Nodes (8): parse_source(), is_image_file(), _is_windows(), open_webcam(), levenshtein(), YoloModel, SourceTests, wait_for()

### Community 3 - "test_ocr_utils.py"
Cohesion: 0.05
Nodes (20): assemble_characters(), choose_best(), EasyOcrEngine, group_lines(), OcrResult, preprocess_variants(), score_candidate(), crop_plate() (+12 more)

### Community 4 - "AjanOfisi.jsx"
Cohesion: 0.06
Nodes (64): API_URL, ApiError, emitServerStatus(), extractMessage(), getToken(), parseBody(), request(), SERVER_STATUS_EVENT (+56 more)

### Community 5 - "occupancy.py"
Cohesion: 0.06
Nodes (18): OccupancyAgent, compute_slot_ratios(), draw_layout(), evaluate_slots(), footprint(), iou(), load_layout(), Slot (+10 more)

### Community 6 - "Task"
Cohesion: 0.09
Nodes (6): ApiClient, ErrorResponse, IApiClient, AbandonedVehicle, ParkingLotSummary, Tariff

### Community 7 - "CancellationToken"
Cohesion: 0.08
Nodes (16): AdminController, Now, ReportsController, SessionsController, ParkingController, FloorDto, LotLayoutDto, LotSummaryDto (+8 more)

### Community 8 - "react"
Cohesion: 0.05
Nodes (54): lucide-react@^1.84.0, evKey(), GateRow(), isToday(), RecentGateEvents(), BrandLogo(), Layout(), LiveFlash() (+46 more)

### Community 9 - "GateService.ProcessAsync"
Cohesion: 0.13
Nodes (16): VisionController, GateDecision, Allowed, Denied, PendingReview, GateType, Entry, Exit (+8 more)

### Community 10 - "AppException.BadRequest"
Cohesion: 0.10
Nodes (17): VehiclesController, PermitsController, PermitStatus, Approved, Pending, Rejected, Revoked, AdminCreatePermitRequest (+9 more)

### Community 11 - "Rezervasyon.jsx"
Cohesion: 0.14
Nodes (29): addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits(), getMyReservations(), getMySessions() (+21 more)

### Community 12 - "ParkingService"
Cohesion: 0.07
Nodes (20): ViolationStatus, FalseAlarm, Open, Resolved, AgentHeartbeat, AgentStatusDto, HeartbeatRequest, ResolveViolationRequest (+12 more)

### Community 13 - "PageHeader"
Cohesion: 0.10
Nodes (49): 4. Küçük bileşenler ve modüler CSS, createTariff(), deleteTariff(), getAbandoned(), getAuditLogs(), getOccupancyReport(), getPrivacyRequests(), getRevenueReport() (+41 more)

### Community 14 - "SubscriptionService"
Cohesion: 0.09
Nodes (18): AdminSubscriptionsController, SubscriptionsController, SubscriptionPlan, Monthly, Yearly, CreateSubscriptionRequest, SubscriptionDto, SubscriptionPlanDto (+10 more)

### Community 15 - "PlateVoter"
Cohesion: 0.09
Nodes (14): _banner(), GateAgent, PlateVoter, Reading, VoteResult, PlateResult, FakeRecognizer, GateAgentTests (+6 more)

### Community 16 - "db"
Cohesion: 0.04
Nodes (47): build, container_name, depends_on, environment, ports, profiles, condition, container_name (+39 more)

### Community 17 - "AgentManager"
Cohesion: 0.06
Nodes (11): BaseCameraAgent, is_file_source(), mask_source(), AgentManager, load_camera_config(), _read_env_file(), Settings, _to_bool() (+3 more)

### Community 18 - "ErrorAlert"
Cohesion: 0.14
Nodes (33): api, checkPermit(), manualEntry(), resolveReview(), locateVehicle(), getPaymentQuote(), createPrivacyRequest(), BarrierIndicator() (+25 more)

### Community 19 - "ModelRegistry"
Cohesion: 0.06
Nodes (12): _cuda_available(), ModelRegistry, BaseOcr, build_ocr(), load_char_classes(), NullOcr, YoloCharOcr, PlateDetector (+4 more)

### Community 20 - "main.py"
Cohesion: 0.06
Nodes (30): run_end_to_end(), utc_now_iso(), get_settings(), _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_layouts() (+22 more)

### Community 21 - "MockApiClient"
Cohesion: 0.08
Nodes (26): LoginResponse, ApiException, StatusCode, AdminUser, AuditLog, CreateUser, PrivacyRequest, PrivacyRequestStatus (+18 more)

### Community 22 - "ParkingModels.cs"
Cohesion: 0.13
Nodes (26): GateChanged, BarrierCommand, Floor, GateDecision, Allowed, Denied, PendingReview, GateEvent (+18 more)

### Community 23 - "ColorVehicleDetector"
Cohesion: 0.08
Nodes (11): ColorVehicleDetector, ascii_text(), draw_car_top(), _polys(), render_background(), render_sample(), VehicleDetection, FakeVehicles (+3 more)

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.07
Nodes (33): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+25 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.17
Nodes (5): OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "Panel.jsx"
Cohesion: 0.10
Nodes (41): generateDemoData(), applySubscription(), getMySubscriptions(), getSubscriptionPlans(), getSubscriptionReport(), getSubscriptions(), updateSubscription(), withdrawSubscription() (+33 more)

### Community 27 - "MockPaymentProvider.ChargeAsync"
Cohesion: 0.23
Nodes (8): CardInfo, IPaymentProvider, Name, MockPaymentProvider, Name, PaymentChargeRequest, PaymentProviderResult, MockPaymentProviderTests

### Community 28 - "LayoutRegistry"
Cohesion: 0.12
Nodes (7): LayoutEntry, LayoutRegistry, _lot_from_id(), KrokiToolTests, RegistryTests, SampleSceneTests, _tool()

### Community 29 - "BackendClient"
Cohesion: 0.12
Nodes (7): BackendClient, build_plate_event(), _error_message(), MockBackend, OccupancyAgentTests, BackendClientTests, ApiTests

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.14
Nodes (27): carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), loadFleet(), MODEL_WEIGHTS, PAINT_TOTAL, PAINTS (+19 more)

### Community 31 - "App.jsx"
Cohesion: 0.11
Nodes (31): setUnauthorizedHandler(), App(), NotFound(), AuthContext, AuthProvider(), isTokenExpired(), loadStored(), useAuth() (+23 more)

### Community 32 - "react"
Cohesion: 0.13
Nodes (19): createUser(), deleteUser(), getUsers(), updateUser(), QUICK_REASONS, ConfirmModal(), TONES, Modal() (+11 more)

### Community 33 - "SharedWebcamReader"
Cohesion: 0.09
Nodes (4): SharedWebcam, SharedWebcamReader, FakeCap, SharedWebcamTests

### Community 34 - "API contract (single source of truth)"
Cohesion: 0.10
Nodes (24): AgentStatusStore, DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), ReportService, ReservationService, Project agents / module distribution, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting) (+16 more)

### Community 35 - "User"
Cohesion: 0.08
Nodes (25): AuditLog, Action, CreatedAt, Details, Id, IpAddress, UserEmail, Vehicle (+17 more)

### Community 36 - "useLot"
Cohesion: 0.15
Nodes (20): getLots(), getPublicTariffs(), HomeHero(), LIVE_STATUS, LotCards(), freeBadgeClass(), LotSelector(), MeterBar() (+12 more)

### Community 37 - "format.js"
Cohesion: 0.11
Nodes (28): createPermit(), getPermits(), updatePermit(), ACTION_INFO, dateToIso(), EngelliIzinleri(), isoToDate(), TABS (+20 more)

### Community 38 - "AuditService.LogAsync"
Cohesion: 0.06
Nodes (26): AuthController, PaymentsController, PrivacyController, OperatorController, UserRole, Admin, Driver, Operator (+18 more)

### Community 39 - "Zone"
Cohesion: 0.19
Nodes (11): DbSeeder, LotLayouts, Zone, Code, Floor, Id, Lot, LotId (+3 more)

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.09
Nodes (13): CARS, decodePng(), findPalette(), flatten(), here, HEROES, loader, manifest (+5 more)

### Community 41 - "introScene.js"
Cohesion: 0.15
Nodes (24): clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL, HERO_PLATE (+16 more)

### Community 42 - "ParkingView.jsx"
Cohesion: 0.17
Nodes (18): ViewModeToggle(), CarShape(), clamp(), Decor(), fallbackDecor(), isDisabledSlot(), ParkingMap(), ROW_Y (+10 more)

### Community 43 - "ortak.py"
Cohesion: 0.06
Nodes (38): collect(), label_for(), main(), split_items(), char_accuracy(), main(), print_summary(), read_label_csv() (+30 more)

### Community 44 - "Subscription"
Cohesion: 0.09
Nodes (23): Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId, Note (+15 more)

### Community 45 - "AppDbContext"
Cohesion: 0.09
Nodes (19): AppDbContext, AuditLogs, DisabledPermits, GateEvents, ParkingLots, ParkingSessions, ParkingSlots, Payments (+11 more)

### Community 46 - "GateEvent"
Cohesion: 0.09
Nodes (22): GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee, FormatValid (+14 more)

### Community 47 - "SignalRRealtimeService.WatchAsync"
Cohesion: 0.11
Nodes (18): AgentsChanged, IRealtimeService, ParkingUpdate, RealtimeConnectionChanged, RealtimeState, Connected, Connecting, Disconnected (+10 more)

### Community 48 - "DateTimeOffset"
Cohesion: 0.12
Nodes (20): ManualTimeProvider, DemoPayment, ParkingSession, PaymentMethod, Card, Cash, SessionStatus, Active (+12 more)

### Community 49 - "FullDemoScenario"
Cohesion: 0.06
Nodes (16): candidates(), _convert(), correct(), is_valid(), iter_all_city_codes(), PlateCorrection, split_plate(), CorrectionTests (+8 more)

### Community 50 - "ParkingSession"
Cohesion: 0.09
Nodes (23): ParkingSession, EntryTime, ExitTime, Fee, Id, IsDisabledPermit, IsManualEntry, IsPaid (+15 more)

### Community 52 - "ShellViewModel"
Cohesion: 0.08
Nodes (20): INavigationService, CurrentViewModel, NavigationService, CurrentViewModel, LoginViewModel, DemoAccounts, UseMock, ShellViewModel (+12 more)

### Community 53 - "SidebarItem"
Cohesion: 0.12
Nodes (17): Card, SidebarItem, GroupName, Icon, IsSelected, Label, StatTile, Detail (+9 more)

### Community 54 - "PrivacyRequest"
Cohesion: 0.11
Nodes (19): PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note, Plate (+11 more)

### Community 55 - "Payment"
Cohesion: 0.10
Nodes (21): Payment, Amount, CardLast4, CreatedAt, CreatedBy, Id, Message, Method (+13 more)

### Community 56 - "PlateReview"
Cohesion: 0.11
Nodes (18): PlateReview, CameraId, Confidence, CorrectedPlate, CreatedAt, Gate, GateEvent, GateEventId (+10 more)

### Community 57 - "Reservation"
Cohesion: 0.08
Nodes (25): Reservation, Amount, CreatedAt, EndTime, Id, PaidAt, Plate, Slot (+17 more)

### Community 58 - "OccupancySnapshot"
Cohesion: 0.13
Nodes (13): OccupancySnapshot, Disabled, Free, FreeForPermitHolders, Lot, OccupancyRate, Occupied, Reserved (+5 more)

### Community 59 - "OtoparkSistemi.Api.csproj"
Cohesion: 0.12
Nodes (15): net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), Microsoft.NET.Test.Sdk (17.14.1), xunit (2.9.3), xunit.runner.visualstudio (3.1.4), Microsoft.NET.Sdk (+7 more)

### Community 60 - "OtoparkSistemi.Desktop.Tests"
Cohesion: 0.13
Nodes (14): net10.0, Microsoft.NET.Sdk, Microsoft.NET.Sdk, OtoparkSistemi.Desktop.Tests, net10.0, Microsoft.NET.Test.Sdk (17.14.1), xunit (2.9.3), xunit.runner.visualstudio (3.1.4) (+6 more)

### Community 61 - "demo_uret.py"
Cohesion: 0.06
Nodes (34): format_display(), DisplayTests, assign_cars(), _barrier_cabinet(), build_schedule(), car_sprite(), draw_barrier(), draw_car_front() (+26 more)

### Community 62 - "TokenService.cs"
Cohesion: 0.14
Nodes (6): ClaimsPrincipalExtensions, JwtOptions, Audience, ExpiresMinutes, Issuer, Key

### Community 63 - "schemas.py"
Cohesion: 0.18
Nodes (12): AgentInfo, CamelModel, ErrorResponse, HealthResponse, LayoutSummary, ModelsHealth, OccupancyAnalyzeResponse, OccupancyPayload (+4 more)

### Community 64 - "Acik ve koyu tema eksiksiz destegi"
Cohesion: 0.14
Nodes (11): Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css), src/components/loader/CarLoader.css, frontend index.html uygulama kabugu (+3 more)

### Community 65 - "theme.js"
Cohesion: 0.13
Nodes (17): 1. Veri, canlı akış ve 3D mantığına dokunma, 2. Animasyonlar: tek kaynak `src/utils/motion.js`, 3. Açık ve koyu tema eksiksiz desteklenir, graphify, OtoparkSistemi çalışma kuralları, UI modernizasyonu — frontend kuralları, Windows masaüstü uygulaması, applyTheme() (+9 more)

### Community 66 - "AppException"
Cohesion: 0.21
Nodes (6): SlotDetailDto, AppException, StatusCode, SlotAssignmentService, UtcNow, SlotAssignmentTests

### Community 67 - "cameras"
Cohesion: 0.11
Nodes (17): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+9 more)

### Community 68 - "ErrorHandlingMiddleware"
Cohesion: 0.18
Nodes (4): ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyFilter, OtoparkSistemi.Api.Middleware

### Community 69 - "ApiClientTests.CreateHttp"
Cohesion: 0.20
Nodes (6): ApiClientTests, TestHandler, TestTokenStore, RememberMe, StreamHandler, Requests

### Community 70 - "CameraViewModel"
Cohesion: 0.13
Nodes (11): CameraChoice, CameraReading, LocalTime, CameraViewModel, LastReading, Stream, ReadingOutcome, Denied (+3 more)

### Community 71 - "NasilCalisir.jsx"
Cohesion: 0.18
Nodes (8): ErrorBoundary, ErrorFallback(), VARIANTS, NasilCalisir(), Tanitim3D, Tanitim(), isLowEndDevice(), webglAvailable()

### Community 72 - "karakter_okuma"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 73 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 75 - "UserControl"
Cohesion: 0.09
Nodes (22): Cameras, Confidence, DataError, Direction, LastReading, LocalTime, Outcome, Plate (+14 more)

### Community 76 - "OtoparkSistemi.Desktop.Core.Api"
Cohesion: 0.07
Nodes (11): CurrentViewModel, OtoparkSistemi.Desktop, OtoparkSistemi.Desktop.Services, OtoparkSistemi.Desktop.Core.Api, OtoparkSistemi.Desktop.Core.Navigation, OtoparkSistemi.Desktop.Core.ViewModels, OtoparkSistemi.Desktop.Core.Camera, OtoparkSistemi.Desktop.Tests (+3 more)

### Community 77 - "ParkingSlot"
Cohesion: 0.14
Nodes (14): ParkingSlot, Code, Confidence, Id, IsActive, IsOccupied, MapH, MapW (+6 more)

### Community 78 - "UserControl"
Cohesion: 0.11
Nodes (17): BooleanVisibility, DemoAccounts, Email, ErrorMessage, IsBusy, RememberMe, UseMock, ViewportHeight (+9 more)

### Community 79 - "SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi"
Cohesion: 0.18
Nodes (14): Training agent (Roboflow, YOLOv8, ONNX, B1), Sayfa -> use-case eslemesi (UC-01..UC-17), Vite proxy (/api, /hubs, /vision), SharkPark Web Arayuzu (frontend README), docs/AJANLAR.md (modul/ekip dagilimi), docs/API_SOZLESMESI.md (tek dogru kaynak), backend (ASP.NET Core 10, EF Core, SignalR, JWT), Veritabani: SQLite varsayilan / PostgreSQL 17 (+6 more)

### Community 80 - "Demo / Simulasyon Test Rehberi"
Cohesion: 0.16
Nodes (15): DbSeeder.cs (GAZI cep kodlari A01-C08), Demo kameralari (6_demo_baslat.bat, cameras.demo.yaml, CAMERAS_FILE), tools/demo_uret.py demo icerik uretici, Engelli cep ihlali tespiti (A02, 06 ENG 061), Uctan uca demo senaryosu (simulator.py --scenario full-demo, 26 kontrol), Demo / Simulasyon Test Rehberi, Kamera Testi plaka tanima testi (fotograf yukleme), Plakayla giris-cikis LPR zinciri (POST /api/vision/plate-events) (+7 more)

### Community 82 - "postgres"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 83 - "DisabledPermit"
Cohesion: 0.15
Nodes (13): DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate, ReviewedAt (+5 more)

### Community 85 - "ParkingLot"
Cohesion: 0.11
Nodes (16): ParkingLot, Address, Code, CreatedAt, DecorJson, Description, FloorsJson, Id (+8 more)

### Community 86 - "AnimatedNumber.jsx"
Cohesion: 0.24
Nodes (7): AnimatedNumber(), LiveLotCard(), OccupancyRing(), meterTone(), DUR, dur(), EASE

### Community 87 - "User"
Cohesion: 0.15
Nodes (13): User, CreatedAt, Email, FullName, Id, IsActive, KvkkAccepted, KvkkAcceptedAt (+5 more)

### Community 89 - "StatTile"
Cohesion: 0.29
Nodes (6): Detail, Value, Root, UserControl, Title, UserControl

### Community 90 - "Database schema (EF Core Entities.cs, EnsureCreated)"
Cohesion: 0.17
Nodes (11): AppDbContext (UTC converters), DbSeeder + LotLayouts.Row (map generation), LotHelpers (LotDefaults.DefaultLotCode = GAZI), SchemaGuard (old schema detection), Seed lots (GAZI, MERKEZ, AVM, HASTANE), Database schema (EF Core Entities.cs, EnsureCreated), Tables (Users, Vehicles, Zones, ParkingSlots, ParkingSessions, Reservations, Payments, GateEvents, ...), Lot locations latitude/longitude (v3) (+3 more)

### Community 91 - "GateService (entry/exit decision)"
Cohesion: 0.20
Nodes (10): GateService (entry/exit decision), ParkingHub (SignalR /hubs/parking, operators group), ParkingService (occupancy/recommendation/locate), PermitService (+ PermitRules), Disabled-slot violation detection, DisabledPermit, MapDecor (road, entry, exit, building, elevator, label), Multi-lot and disabled parking (v2, section 11) (+2 more)

### Community 92 - "package.json"
Cohesion: 0.05
Nodes (50): dependencies, bootstrap@^5.3.6, bootstrap-icons@^1.13.1, chart.js@^4.4.9, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, gsap@^3.13.0, @gsap/react@^2.1.2 (+42 more)

### Community 93 - "http"
Cohesion: 0.18
Nodes (10): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, launchUrl, profiles (+2 more)

### Community 94 - "Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)"
Cohesion: 0.22
Nodes (9): src/api/*.js cagrilari, ParkingMap3D / introScene / carFleet 3D sahne, useParkingHub / useParkingLive hooks, api/client.js fetch sarmalayici (JWT, 401 -> cikis), AuthContext / ProtectedRoute (rol bazli), LotContext (secili otopark, akillipark_lot), Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16), ParkingMap SVG kroki (cok otopark/kat, zoom) (+1 more)

### Community 95 - "ZoneState"
Cohesion: 0.16
Nodes (11): ZoneState, ActiveSessions, Disabled, Free, Occupied, Reserved, ReservedSlotIds, Slots (+3 more)

### Community 97 - "prefersReducedMotion"
Cohesion: 0.24
Nodes (9): cardColor(), PanelBody(), RingMenu(), prefersReducedMotion(), query(), hasScrollableAncestor(), initSmoothScroll(), maxScroll() (+1 more)

### Community 98 - "SystemSettings"
Cohesion: 0.17
Nodes (12): SystemSettings, AbandonedThresholdHours, ConfidenceThreshold, DailyMaxFee, DataRetentionDays, FreeMinutes, GracePeriodMinutes, Id (+4 more)

### Community 100 - "Tariff"
Cohesion: 0.18
Nodes (8): Tariff, Id, IsActive, MaxMinutes, MinMinutes, Name, Price, FeeCalculator

### Community 101 - "UserControl"
Cohesion: 0.25
Nodes (7): GroupName, IsSelected, Root, UserControl, Icon, Label, UserControl

### Community 102 - "UserControl"
Cohesion: 0.25
Nodes (7): Status, Tag, Badge, Root, UserControl, Border, UserControl

### Community 103 - "normalize"
Cohesion: 0.21
Nodes (3): normalize(), LevenshteinTests, NormalizeTests

### Community 104 - "FeeCalculator (pure fee calculation)"
Cohesion: 0.29
Nodes (6): Backend xUnit tests (SQLite in-memory), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, POST /api/payments/pay (Mock iyzico sandbox)

### Community 105 - "CanliIzleme.jsx"
Cohesion: 0.08
Nodes (57): getAdminLots(), updateLot(), updateSlot(), qs(), assignSlot(), cashPayment(), getActiveSessions(), getBackendAgents() (+49 more)

### Community 106 - "RealtimeNotifier.cs"
Cohesion: 0.17
Nodes (3): SchemaInfo, ParkingHub, OtoparkSistemi.Api.Hubs

### Community 107 - "UserControl"
Cohesion: 0.15
Nodes (12): ActiveCameraPage, ConnectionLabel, ConnectionState, Pages, RoleLabel, SelectedPage, SelectedPage.Label, SignOutCommand (+4 more)

### Community 108 - "Orange Rounded-Square Parking 'P' Badge"
Cohesion: 0.40
Nodes (5): Wordmark for Dark Chrome Surfaces (navbar/showcase), Orange Brand Accent Color, Orange Rounded-Square Parking 'P' Badge, White Wordmark Lettering on Transparent Background, Brand Wordmark Image (light-on-dark)

### Community 109 - "graphify knowledge graph (graphify-out/)"
Cohesion: 0.50
Nodes (3): graphify skill (/graphify trigger), graphify knowledge graph (graphify-out/), graphify update . (AST-only rebuild)

### Community 110 - "system_windows"
Cohesion: 0.22
Nodes (3): OtoparkSistemi.Desktop.Controls, OtoparkSistemi.Desktop.Views, ShellView

### Community 111 - "Favicon (Parking P Logo)"
Cohesion: 0.67
Nodes (4): Brand Red Rounded Square (#e0091f), C2PA Content Credentials Manifest (Claude-provided), Favicon (Parking P Logo), White Stroked 'P' Parking Glyph

### Community 124 - "ResourceDictionary"
Cohesion: 0.40
Nodes (4): ResourceDictionary, Surface, Label, Border

### Community 125 - "Helpers.cs"
Cohesion: 0.18
Nodes (4): VisionApiKeyAttribute, Money, Passwords, TurkeyTime

### Community 128 - "TypeCounts"
Cohesion: 0.25
Nodes (7): TypeCounts, CameraOccupied, Free, Occupied, Reserved, Sessions, Total

### Community 131 - "Skeleton.jsx"
Cohesion: 0.54
Nodes (6): Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText(), Status()

## Knowledge Gaps
- **519 isolated node(s):** `Now`, `Users`, `Vehicles`, `ParkingLots`, `Zones` (+514 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1114 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Windows masaüstü uygulaması` connect `theme.js` to `Task`, `SignalRRealtimeService.WatchAsync`?**
  _High betweenness centrality (0.261) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `MockApiClient` (e.g. with `CameraTests.LiveCameraKeepsTenReadingsAndShowsTheSelectedCamera()` and `StaffWorkspaceTests.LoginOpensTheRoleMenuAndSignOutStopsTheSession()`) actually correct?**
  _`MockApiClient` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Now`, `Users`, `Vehicles` to the rest of the system?**
  _519 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DateTime` be split into smaller, more focused modules?**
  _Cohesion score 0.08305084745762711 - nodes in this community are weakly interconnected._
- **Why does `UI modernizasyonu — frontend kuralları` connect `theme.js` to `PageHeader`?**
  _High betweenness centrality (0.260) - this node is a cross-community bridge._
- **Should `Task` be split into smaller, more focused modules?**
  _Cohesion score 0.06590151795631248 - nodes in this community are weakly interconnected._
- **Should `numpy` be split into smaller, more focused modules?**
  _Cohesion score 0.06812291743798593 - nodes in this community are weakly interconnected._
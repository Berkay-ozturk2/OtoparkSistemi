# Graph Report - OtoparkSistemi  (2026-11-30)

## Corpus Check
- 308 files · ~180,067 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 61 file(s) not represented in the graph (top: .css 33, (none) 11, .bat 10)

## Summary
- 3627 nodes · 10863 edges · 137 communities (113 shown, 24 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 864 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `08fbde73`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DateTime
- TestDb
- numpy
- test_ocr_utils.py
- AjanOfisi.jsx
- occupancy.py
- Task
- ActionResult
- App.jsx
- GateService.ProcessAsync
- AppException.BadRequest
- Rezervasyon.jsx
- ParkingService
- ErrorAlert
- SubscriptionService
- PlateVoter
- db
- AgentManager
- ErrorAlert
- ModelRegistry
- main.py
- MockApiClient
- PaymentStatus
- ColorVehicleDetector
- Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)
- OtoparkSistemi.Api.Services
- Panel.jsx
- MockPaymentProvider.ChargeAsync
- LayoutRegistry
- BackendClient
- ParkingMap3D.jsx
- ShellViewModel
- admin.js
- SharedWebcamReader
- API contract (single source of truth)
- User
- OccupancyAgent
- format.js
- PaymentService.PayAsync
- Zone
- convert-polycars.mjs
- introScene.js
- ParkingView.jsx
- ortak.py
- motion
- AppDbContext
- GateEvent
- SignalRRealtimeService.WatchAsync
- json
- FullDemoScenario
- ParkingSession
- FeeCalculatorTests
- App.OnStartup
- CameraView.xaml.cs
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
- Fact
- react
- GateServiceTests
- DataRetentionWorker
- StatTile
- Database schema (EF Core Entities.cs, EnsureCreated)
- GateService (entry/exit decision)
- package.json
- http
- GateInput
- AgentManager (cameras.yaml, heartbeat every 10s)
- App.xaml.cs
- CityMap.jsx
- SystemSettings
- BaseCameraAgent
- ManualTimer
- UserControl
- UserControl
- tr_plate.py
- FeeCalculator (pure fee calculation)
- Dashboard.jsx
- RealtimeNotifier.cs
- UserControl
- Orange Rounded-Square Parking 'P' Badge
- graphify knowledge graph (graphify-out/)
- LoginView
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
- CameraPicker
- DemoDataService.GenerateAsync
- EmailInput
- Skeleton.jsx
- ReasonInput
- CameraLabel
- PreviewImage
- PreviewMessage
- PreviewPlaceholder

## God Nodes (most connected - your core abstractions)
1. `MockApiClient` - 82 edges
2. `AppDbContext` - 72 edges
3. `react` - 71 edges
4. `ErrorAlert()` - 59 edges
5. `ApiClient` - 53 edges
6. `PageHeader()` - 50 edges
7. `PlateBadge()` - 50 edges
8. `ParkingLot` - 46 edges
9. `ParkingService` - 44 edges
10. `useToast()` - 44 edges

## Surprising Connections (you probably didn't know these)
- `Windows masaüstü uygulaması` --references--> `IApiClient`  [INFERRED]
  AGENTS.md → desktop/OtoparkSistemi.Desktop.Core/Api/IApiClient.cs
- `4. Küçük bileşenler ve modüler CSS` --references--> `MeterBar()`  [INFERRED]
  AGENTS.md → frontend/src/components/MeterBar.jsx
- `4. Küçük bileşenler ve modüler CSS` --references--> `Modal()`  [INFERRED]
  AGENTS.md → frontend/src/components/Modal.jsx
- `4. Küçük bileşenler ve modüler CSS` --references--> `PlateBadge()`  [INFERRED]
  AGENTS.md → frontend/src/components/PlateBadge.jsx
- `3. Açık ve koyu tema eksiksiz desteklenir` --references--> `cssToken()`  [INFERRED]
  AGENTS.md → frontend/src/theme/theme.js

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

## Communities (137 total, 24 thin omitted)

### Community 0 - "DateTime"
Cohesion: 0.08
Nodes (31): SlotType, Disabled, Standard, AdminCreatePermitRequest, AgentHeartbeat, AgentStatusDto, AssignSlotRequest, AuditLogDto (+23 more)

### Community 1 - "TestDb"
Cohesion: 0.09
Nodes (11): LotLocationTests, ManualTimeProvider, TestDb, Clock, Db, Gate, Now, Parking (+3 more)

### Community 2 - "numpy"
Cohesion: 0.08
Nodes (7): parse_source(), is_image_file(), _is_windows(), open_webcam(), LayoutNotFound, SourceTests, wait_for()

### Community 3 - "test_ocr_utils.py"
Cohesion: 0.04
Nodes (27): assemble_characters(), BaseOcr, build_ocr(), choose_best(), EasyOcrEngine, group_lines(), load_char_classes(), NullOcr (+19 more)

### Community 4 - "AjanOfisi.jsx"
Cohesion: 0.06
Nodes (56): API_URL, ApiError, emitServerStatus(), extractMessage(), getToken(), parseBody(), request(), SERVER_STATUS_EVENT (+48 more)

### Community 5 - "occupancy.py"
Cohesion: 0.10
Nodes (12): compute_slot_ratios(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotLayout, EvaluateTests (+4 more)

### Community 6 - "Task"
Cohesion: 0.05
Nodes (27): ApiClient, ErrorResponse, LoginResponse, IApiClient, CreateUser, PrivacyRequest, PrivacyRequestStatus, Open (+19 more)

### Community 7 - "ActionResult"
Cohesion: 0.04
Nodes (36): AdminController, Now, ReportsController, AuthController, PrivacyController, ReservationsController, SessionsController, VehiclesController (+28 more)

### Community 8 - "App.jsx"
Cohesion: 0.05
Nodes (63): setUnauthorizedHandler(), App(), NotFound(), AuthContext, AuthProvider(), isTokenExpired(), loadStored(), useAuth() (+55 more)

### Community 9 - "GateService.ProcessAsync"
Cohesion: 0.13
Nodes (12): OperatorController, GateType, Entry, Exit, GateDecisionResponse, GateEventBroadcastDto, ManualPlateRequest, PlateEventRequest (+4 more)

### Community 10 - "AppException.BadRequest"
Cohesion: 0.11
Nodes (14): PermitStatus, Approved, Pending, Rejected, Revoked, CreatePermitRequest, DisabledPermitDto, PermitCheckDto (+6 more)

### Community 11 - "Rezervasyon.jsx"
Cohesion: 0.13
Nodes (29): addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits(), getMyReservations(), getMySessions() (+21 more)

### Community 12 - "ParkingService"
Cohesion: 0.07
Nodes (19): ViolationStatus, FalseAlarm, Open, Resolved, ResolveViolationRequest, SlotDetailDto, SlotDto, SummaryDto (+11 more)

### Community 13 - "ErrorAlert"
Cohesion: 0.09
Nodes (62): 4. Küçük bileşenler ve modüler CSS, getAdminLots(), getAuditLogs(), updateLot(), updateSlot(), cashPayment(), manualExit(), getLots() (+54 more)

### Community 14 - "SubscriptionService"
Cohesion: 0.06
Nodes (37): Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId, Note (+29 more)

### Community 15 - "PlateVoter"
Cohesion: 0.09
Nodes (15): _banner(), GateAgent, PlateVoter, Reading, VoteResult, PlateResult, levenshtein(), FakeRecognizer (+7 more)

### Community 16 - "db"
Cohesion: 0.04
Nodes (47): build, container_name, depends_on, environment, ports, profiles, condition, container_name (+39 more)

### Community 17 - "AgentManager"
Cohesion: 0.09
Nodes (8): AgentManager, load_camera_config(), _read_env_file(), Settings, _to_bool(), ManagerTests, SettingsTests, DemoConfigTests

### Community 18 - "ErrorAlert"
Cohesion: 0.12
Nodes (37): api, assignSlot(), checkPermit(), getActiveSessions(), getSlotDetail(), manualEntry(), resolveReview(), unassignSlot() (+29 more)

### Community 19 - "ModelRegistry"
Cohesion: 0.08
Nodes (6): _cuda_available(), ModelRegistry, PlateDetector, VehicleDetector, YoloModel, PlateModelSmokeTest

### Community 20 - "main.py"
Cohesion: 0.06
Nodes (29): utc_now_iso(), get_settings(), _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_layouts(), config_slots() (+21 more)

### Community 21 - "MockApiClient"
Cohesion: 0.05
Nodes (56): ApiException, StatusCode, AdminUser, AuditLog, UserRole, Admin, Driver, Operator (+48 more)

### Community 22 - "PaymentStatus"
Cohesion: 0.67
Nodes (3): PaymentStatus, Failed, Success

### Community 23 - "ColorVehicleDetector"
Cohesion: 0.12
Nodes (6): ColorVehicleDetector, VehicleDetection, FakeVehicles, DemoContentTests, _load_demo_uret(), _detect()

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.10
Nodes (21): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+13 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.17
Nodes (5): OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "Panel.jsx"
Cohesion: 0.11
Nodes (35): applySubscription(), getMySubscriptions(), getSubscriptionPlans(), updateSubscription(), withdrawSubscription(), PendingSubscriptions(), QUICK_REASONS, RejectSubscriptionModal() (+27 more)

### Community 27 - "MockPaymentProvider.ChargeAsync"
Cohesion: 0.17
Nodes (9): CardHelper, CardInfo, IPaymentProvider, Name, MockPaymentProvider, Name, PaymentChargeRequest, PaymentProviderResult (+1 more)

### Community 28 - "LayoutRegistry"
Cohesion: 0.12
Nodes (7): LayoutEntry, LayoutRegistry, _lot_from_id(), KrokiToolTests, RegistryTests, SampleSceneTests, _tool()

### Community 29 - "BackendClient"
Cohesion: 0.12
Nodes (7): BackendClient, build_plate_event(), _error_message(), MockBackend, OccupancyAgentTests, BackendClientTests, ApiTests

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.14
Nodes (27): carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), loadFleet(), MODEL_WEIGHTS, PAINT_TOTAL, PAINTS (+19 more)

### Community 31 - "ShellViewModel"
Cohesion: 0.07
Nodes (22): BarrierPanelViewModel, CanOpenManually, Entry, Exit, BarrierPhase, Closed, Closing, Open (+14 more)

### Community 32 - "admin.js"
Cohesion: 0.15
Nodes (24): createTariff(), createUser(), deleteTariff(), deleteUser(), getSettings(), getTariffs(), getUsers(), updateSettings() (+16 more)

### Community 33 - "SharedWebcamReader"
Cohesion: 0.09
Nodes (4): SharedWebcam, SharedWebcamReader, FakeCap, SharedWebcamTests

### Community 34 - "API contract (single source of truth)"
Cohesion: 0.10
Nodes (24): AgentStatusStore, DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), ReportService, ReservationService, Project agents / module distribution, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting) (+16 more)

### Community 35 - "User"
Cohesion: 0.07
Nodes (27): AuditLog, Action, CreatedAt, Details, Id, IpAddress, UserEmail, User (+19 more)

### Community 36 - "OccupancyAgent"
Cohesion: 0.15
Nodes (5): OccupancyAgent, SlotObservation, SlotSmoother, AgentAssignTests, SmootherTests

### Community 37 - "format.js"
Cohesion: 0.10
Nodes (33): createPermit(), getPrivacyRequests(), updatePermit(), updatePrivacyRequest(), ACTION_INFO, dateToIso(), EngelliIzinleri(), isoToDate() (+25 more)

### Community 38 - "PaymentService.PayAsync"
Cohesion: 0.16
Nodes (10): PaymentsController, LocateDto, PaymentQuoteDto, PaymentResultDto, SessionDto, TimeHelper, ChargeInfo, FeeContext (+2 more)

### Community 39 - "Zone"
Cohesion: 0.09
Nodes (29): DbSeeder, LotLayouts, ParkingLot, Address, Code, CreatedAt, DecorJson, Description (+21 more)

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.09
Nodes (13): CARS, decodePng(), findPalette(), flatten(), here, HEROES, loader, manifest (+5 more)

### Community 41 - "introScene.js"
Cohesion: 0.16
Nodes (23): clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL, HERO_PLATE (+15 more)

### Community 42 - "ParkingView.jsx"
Cohesion: 0.16
Nodes (20): ViewModeToggle(), CarShape(), clamp(), Decor(), fallbackDecor(), isDisabledSlot(), ParkingMap(), ROW_Y (+12 more)

### Community 43 - "ortak.py"
Cohesion: 0.06
Nodes (38): collect(), label_for(), main(), split_items(), char_accuracy(), main(), print_summary(), read_label_csv() (+30 more)

### Community 44 - "motion"
Cohesion: 0.15
Nodes (18): evKey(), GateRow(), isToday(), RecentGateEvents(), LiveFlash(), liveFlashHost, FLASH_TONE, LiveEventItem() (+10 more)

### Community 45 - "AppDbContext"
Cohesion: 0.09
Nodes (19): AppDbContext, AuditLogs, DisabledPermits, GateEvents, ParkingLots, ParkingSessions, ParkingSlots, Payments (+11 more)

### Community 46 - "GateEvent"
Cohesion: 0.08
Nodes (26): GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee, FormatValid (+18 more)

### Community 47 - "SignalRRealtimeService.WatchAsync"
Cohesion: 0.19
Nodes (11): AgentsChanged, ParkingUpdate, RealtimeConnectionChanged, RealtimeState, Connected, Connecting, Disconnected, Reconnecting (+3 more)

### Community 48 - "json"
Cohesion: 0.16
Nodes (8): _lin_to_srgb(), load_model(), manifest(), pick_car(), render(), _srgb_to_lin(), load_frame(), main()

### Community 49 - "FullDemoScenario"
Cohesion: 0.08
Nodes (10): is_valid(), ValidityTests, FullDemoScenario, garble(), Http, LotState, now_iso(), parse_args() (+2 more)

### Community 50 - "ParkingSession"
Cohesion: 0.08
Nodes (24): ParkingSession, EntryTime, ExitTime, Fee, Id, IsDisabledPermit, IsManualEntry, IsPaid (+16 more)

### Community 51 - "FeeCalculatorTests"
Cohesion: 0.12
Nodes (10): Tariff, Id, IsActive, MaxMinutes, MinMinutes, Name, Price, FeeCalculator (+2 more)

### Community 52 - "App.OnStartup"
Cohesion: 0.11
Nodes (12): CurrentViewModel, OtoparkSistemi.Desktop, OtoparkSistemi.Desktop.Core.Navigation, INavigationService, CurrentViewModel, NavigationService, CurrentViewModel, Window (+4 more)

### Community 53 - "CameraView.xaml.cs"
Cohesion: 0.07
Nodes (26): IsRaised, StateLabel, TimingLabel, OtoparkSistemi.Desktop.Controls, OtoparkSistemi.Desktop.Views, UserControl, Title, BarrierSimulatorControl (+18 more)

### Community 54 - "PrivacyRequest"
Cohesion: 0.10
Nodes (21): PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note, Plate (+13 more)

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
Cohesion: 0.07
Nodes (31): OccupancySnapshot, Disabled, Free, FreeForPermitHolders, Lot, OccupancyRate, Occupied, Reserved (+23 more)

### Community 59 - "OtoparkSistemi.Api.csproj"
Cohesion: 0.12
Nodes (15): net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), Microsoft.NET.Test.Sdk (17.14.1), xunit (2.9.3), xunit.runner.visualstudio (3.1.4), Microsoft.NET.Sdk (+7 more)

### Community 60 - "OtoparkSistemi.Desktop.Tests"
Cohesion: 0.13
Nodes (14): net10.0, Microsoft.NET.Sdk, Microsoft.NET.Sdk, OtoparkSistemi.Desktop.Tests, net10.0, Microsoft.NET.Test.Sdk (17.14.1), xunit (2.9.3), xunit.runner.visualstudio (3.1.4) (+6 more)

### Community 61 - "demo_uret.py"
Cohesion: 0.08
Nodes (31): ascii_text(), draw_car_top(), _polys(), render_background(), render_sample(), format_display(), DisplayTests, assign_cars() (+23 more)

### Community 62 - "TokenService.cs"
Cohesion: 0.14
Nodes (6): ClaimsPrincipalExtensions, JwtOptions, Audience, ExpiresMinutes, Issuer, Key

### Community 63 - "schemas.py"
Cohesion: 0.18
Nodes (12): AgentInfo, CamelModel, ErrorResponse, HealthResponse, LayoutSummary, ModelsHealth, OccupancyAnalyzeResponse, OccupancyPayload (+4 more)

### Community 64 - "Acik ve koyu tema eksiksiz destegi"
Cohesion: 0.09
Nodes (17): src/api/*.js cagrilari, Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), ParkingMap3D / introScene / carFleet 3D sahne, theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css) (+9 more)

### Community 65 - "theme.js"
Cohesion: 0.19
Nodes (11): 1. Veri, canlı akış ve 3D mantığına dokunma, 2. Animasyonlar: tek kaynak `src/utils/motion.js`, 3. Açık ve koyu tema eksiksiz desteklenir, UI modernizasyonu — frontend kuralları, applyTheme(), currentTheme(), DEFAULT_THEME, storedTheme() (+3 more)

### Community 66 - "AppException"
Cohesion: 0.31
Nodes (3): AppException, StatusCode, SlotAssignmentTests

### Community 67 - "cameras"
Cohesion: 0.11
Nodes (17): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+9 more)

### Community 68 - "ErrorHandlingMiddleware"
Cohesion: 0.18
Nodes (4): ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyFilter, OtoparkSistemi.Api.Middleware

### Community 69 - "ApiClientTests.CreateHttp"
Cohesion: 0.25
Nodes (4): ApiClientTests, TestHandler, TestTokenStore, RememberMe

### Community 70 - "CameraViewModel"
Cohesion: 0.12
Nodes (12): CameraChoice, CameraReading, LocalTime, CameraViewModel, Barriers, LastReading, Stream, ReadingOutcome (+4 more)

### Community 71 - "NasilCalisir.jsx"
Cohesion: 0.13
Nodes (12): ErrorBoundary, ErrorFallback(), VARIANTS, NasilCalisir(), Tanitim3D, STEPS, Tanitim(), cssToken() (+4 more)

### Community 72 - "karakter_okuma"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 73 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 75 - "UserControl"
Cohesion: 0.11
Nodes (18): Barriers, CanOpenManually, Confidence, DataError, Direction, Entry, Exit, Feedback (+10 more)

### Community 76 - "OtoparkSistemi.Desktop.Core.Api"
Cohesion: 0.10
Nodes (5): OtoparkSistemi.Desktop.Services, OtoparkSistemi.Desktop.Core.Api, OtoparkSistemi.Desktop.Core.ViewModels, OtoparkSistemi.Desktop.Core.Camera, OtoparkSistemi.Desktop.Tests

### Community 77 - "ParkingSlot"
Cohesion: 0.08
Nodes (25): ParkingSlot, Code, Confidence, Id, IsActive, IsOccupied, MapH, MapW (+17 more)

### Community 78 - "UserControl"
Cohesion: 0.15
Nodes (13): BooleanVisibility, DemoAccounts, ErrorMessage, IsBusy, RememberMe, UseMock, ViewportHeight, EmailLabel (+5 more)

### Community 79 - "SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi"
Cohesion: 0.18
Nodes (14): Training agent (Roboflow, YOLOv8, ONNX, B1), Sayfa -> use-case eslemesi (UC-01..UC-17), Vite proxy (/api, /hubs, /vision), SharkPark Web Arayuzu (frontend README), docs/AJANLAR.md (modul/ekip dagilimi), docs/API_SOZLESMESI.md (tek dogru kaynak), backend (ASP.NET Core 10, EF Core, SignalR, JWT), Veritabani: SQLite varsayilan / PostgreSQL 17 (+6 more)

### Community 80 - "Demo / Simulasyon Test Rehberi"
Cohesion: 0.14
Nodes (18): DbSeeder.cs (GAZI cep kodlari A01-C08), Demo kameralari (6_demo_baslat.bat, cameras.demo.yaml, CAMERAS_FILE), tools/demo_uret.py demo icerik uretici, Engelli cep ihlali tespiti (A02, 06 ENG 061), Uctan uca demo senaryosu (simulator.py --scenario full-demo, 26 kontrol), Demo / Simulasyon Test Rehberi, Kamera Testi plaka tanima testi (fotograf yukleme), Plakayla giris-cikis LPR zinciri (POST /api/vision/plate-events) (+10 more)

### Community 81 - "IAccessTokenStore"
Cohesion: 0.13
Nodes (8): graphify, OtoparkSistemi çalışma kuralları, Windows masaüstü uygulaması, IAccessTokenStore, IRealtimeService, DesktopClientRegistration, DpapiTokenStore, SignalRRealtimeService

### Community 82 - "postgres"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 83 - "DisabledPermit"
Cohesion: 0.15
Nodes (13): DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate, ReviewedAt (+5 more)

### Community 86 - "react"
Cohesion: 0.07
Nodes (38): getPublicTariffs(), AnimatedNumber(), HomeHero(), LiveLotCard(), OccupancyRing(), LIVE_STATUS, LotCards(), freeBadgeClass() (+30 more)

### Community 87 - "GateServiceTests"
Cohesion: 0.24
Nodes (4): CardDto, PayRequest, GateServiceTests, GoodCard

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
Nodes (46): dependencies, bootstrap@^5.3.6, bootstrap-icons@^1.13.1, chart.js@^4.4.9, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, gsap@^3.13.0, @gsap/react@^2.1.2 (+38 more)

### Community 93 - "http"
Cohesion: 0.18
Nodes (10): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, launchUrl, profiles (+2 more)

### Community 94 - "GateInput"
Cohesion: 0.26
Nodes (5): CreateReservationRequest, ReservationQuoteDto, GateInput, ReservationSlotTests, GoodCard

### Community 95 - "AgentManager (cameras.yaml, heartbeat every 10s)"
Cohesion: 0.21
Nodes (12): AgentManager (cameras.yaml, heartbeat every 10s), Backend vision API (POST /api/vision/plate-events, occupancy, heartbeat; X-Api-Key), config/cameras.yaml (camera agents, lotCode, slotsFile), GateAgent (Entry/Exit plate voting), tools/kroki_to_slots.py (generate top-view slots from backend kroki), tests.mock_backend (fake backend :5080), Coklu otopark v2 (lotCode on camera events, ?lot= param), OccupancyAgent (slot polygon intersection + smoothing) (+4 more)

### Community 97 - "CityMap.jsx"
Cohesion: 0.43
Nodes (6): ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon

### Community 98 - "SystemSettings"
Cohesion: 0.17
Nodes (12): SystemSettings, AbandonedThresholdHours, ConfidenceThreshold, DailyMaxFee, DataRetentionDays, FreeMinutes, GracePeriodMinutes, Id (+4 more)

### Community 99 - "BaseCameraAgent"
Cohesion: 0.09
Nodes (5): BaseCameraAgent, is_file_source(), mask_source(), StillImageCapture, StillImageTests

### Community 101 - "UserControl"
Cohesion: 0.25
Nodes (7): GroupName, IsSelected, Root, UserControl, Icon, Label, UserControl

### Community 102 - "UserControl"
Cohesion: 0.25
Nodes (7): Status, Tag, Badge, Root, UserControl, Border, UserControl

### Community 103 - "tr_plate.py"
Cohesion: 0.09
Nodes (10): candidates(), _convert(), correct(), iter_all_city_codes(), normalize(), PlateCorrection, split_plate(), CorrectionTests (+2 more)

### Community 104 - "FeeCalculator (pure fee calculation)"
Cohesion: 0.29
Nodes (6): Backend xUnit tests (SQLite in-memory), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, POST /api/payments/pay (Mock iyzico sandbox)

### Community 105 - "Dashboard.jsx"
Cohesion: 0.10
Nodes (42): generateDemoData(), getAbandoned(), getOccupancyReport(), getPermits(), getRevenueReport(), qs(), getBackendAgents(), getGateEvents() (+34 more)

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

### Community 111 - "Favicon (Parking P Logo)"
Cohesion: 0.67
Nodes (4): Brand Red Rounded Square (#e0091f), C2PA Content Credentials Manifest (Claude-provided), Favicon (Parking P Logo), White Stroked 'P' Parking Glyph

### Community 123 - "CameraView"
Cohesion: 0.17
Nodes (5): MjpegStreamService, CameraTests, StreamHandler, Requests, CameraView

### Community 124 - "ResourceDictionary"
Cohesion: 0.40
Nodes (4): ResourceDictionary, Surface, Label, Border

### Community 125 - "Helpers.cs"
Cohesion: 0.18
Nodes (4): VisionApiKeyAttribute, Money, Passwords, TurkeyTime

### Community 128 - "CameraPicker"
Cohesion: 0.50
Nodes (4): Cameras, SelectedCamera, CameraPicker, ComboBox

### Community 130 - "EmailInput"
Cohesion: 0.67
Nodes (3): Email, EmailInput, TextBox

### Community 131 - "Skeleton.jsx"
Cohesion: 0.54
Nodes (6): Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText(), Status()

### Community 132 - "ReasonInput"
Cohesion: 0.67
Nodes (3): Reason, ReasonInput, TextBox

### Community 133 - "CameraLabel"
Cohesion: 0.67
Nodes (3): CameraLabel, ReasonLabel, Label

## Knowledge Gaps
- **544 isolated node(s):** `Now`, `Users`, `Vehicles`, `ParkingLots`, `Zones` (+539 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1141 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Windows masaüstü uygulaması` connect `IAccessTokenStore` to `Task`?**
  _High betweenness centrality (0.272) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `MockApiClient` (e.g. with `BarrierTests.LiveCommandUsesCaptureTimeAndOnlyOpensTheMatchingLaneAndLot()` and `BarrierTests.ManualOpeningRequiresAReasonAndRecordsAuditWithoutCreatingAPassage()`) actually correct?**
  _`MockApiClient` has 6 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Now`, `Users`, `Vehicles` to the rest of the system?**
  _544 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DateTime` be split into smaller, more focused modules?**
  _Cohesion score 0.07506584723441616 - nodes in this community are weakly interconnected._
- **Why does `OtoparkSistemi çalışma kuralları` connect `IAccessTokenStore` to `theme.js`?**
  _High betweenness centrality (0.272) - this node is a cross-community bridge._
- **Should `TestDb` be split into smaller, more focused modules?**
  _Cohesion score 0.09486166007905138 - nodes in this community are weakly interconnected._
- **Why does `UI modernizasyonu — frontend kuralları` connect `theme.js` to `IAccessTokenStore`, `ErrorAlert`?**
  _High betweenness centrality (0.271) - this node is a cross-community bridge._
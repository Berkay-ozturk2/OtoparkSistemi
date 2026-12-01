# Graph Report - OtoparkSistemi  (2026-12-01)

## Corpus Check
- 348 files · ~191,808 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 61 file(s) not represented in the graph (top: .css 33, (none) 11, .bat 10)

## Summary
- 4202 nodes · 12168 edges · 146 communities (126 shown, 20 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 983 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `affe8925`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DateTime
- GateServiceTests
- App.jsx
- test_ocr_utils.py
- AjanOfisi.jsx
- occupancy.py
- UserControl
- ActionResult
- PlateBadge
- UserControl
- AppException.BadRequest
- Rezervasyon.jsx
- ParkingService
- useToast
- SubscriptionService
- PlateVoter
- db
- AgentManager
- admin.js
- numpy
- main.py
- MockApiClient
- DateTimeOffset
- ColorVehicleDetector
- Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)
- OtoparkSistemi.Api.Services
- TestDb
- Tariff
- LayoutRegistry
- .__init__
- ParkingMap3D.jsx
- BarrierPanelViewModel
- UserControl
- format.js
- API contract (single source of truth)
- User
- Fact
- ShellViewModel
- LoginViewModel
- Zone
- convert-polycars.mjs
- introScene.js
- ErrorBoundary
- ortak.py
- UserControl
- AppDbContext
- GateEvent
- SignalRRealtimeService.WatchAsync
- UserControl
- FullDemoScenario
- ParkingSession
- UserControl
- ParkingLot
- StatTile
- MockPaymentProvider.ChargeAsync
- Payment
- PlateReview
- Reservation
- OccupancySnapshot
- OtoparkSistemi.Api.csproj
- OtoparkSistemi.Desktop.Tests
- demo_uret.py
- TokenService.cs
- TariffViewModel
- Acik ve koyu tema eksiksiz destegi
- react
- DemoDataService.GenerateAsync
- cameras
- ErrorHandlingMiddleware
- ApiClientTests.CreateHttp
- CameraViewModel
- schemas.py
- karakter_okuma
- cameras
- OtoparkSistemi.Api.Dtos
- UserControl
- OtoparkSistemi.Desktop.Core.Api
- ParkingSlot
- UserControl
- SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi
- Demo / Simulasyon Test Rehberi
- PaymentService.PayAsync
- postgres
- ReportsViewModel
- Editor
- PrivacyRequest
- CanliIzleme.jsx
- SystemSettings
- User
- Violation
- Database schema (EF Core Entities.cs, EnsureCreated)
- GateService (entry/exit decision)
- package.json
- http
- Subscription
- QueueView.xaml.cs
- RecentViewModel
- DashboardView
- officeCommands.js
- SharedWebcamReader
- ObservableObject
- MockApiClient.GetRevenueReportAsync
- AppException
- UsersView.OnSave
- FeeCalculator (pure fee calculation)
- Dashboard.jsx
- RealtimeNotifier.cs
- UserControl
- Orange Rounded-Square Parking 'P' Badge
- graphify knowledge graph (graphify-out/)
- UserControl
- Favicon (Parking P Logo)
- UserControl
- AuditService
- .NET 8 downgrade procedure
- RealtimeNotifier
- ReservationExpiryWorker (per minute)
- TokenService (JWT)
- utils (plate.js, format.js, csv.js, sound.js, chartSetup.js)
- Seed giris hesaplari (Yonetici, Operator, Surucu)
- CityMap.jsx
- ResourceDictionary
- Task
- Colors.xaml
- Typography.xaml
- CameraView
- DashboardViewModel
- UsersViewModel.SaveAsync
- ParkingMap.jsx
- MjpegStreamService
- UsersViewModel
- PrivacyRequestType
- DesktopClientRegistration.AddDesktopClients
- theme.js
- Skeleton.jsx
- AggregateReport
- ocr.py
- ReportPlotControl
- IAccessTokenStore
- AgentManager (cameras.yaml, heartbeat every 10s)
- RealtimeState
- DataRetentionWorker
- Window

## God Nodes (most connected - your core abstractions)
1. `MockApiClient` - 114 edges
2. `AppDbContext` - 72 edges
3. `react` - 71 edges
4. `ApiClient` - 62 edges
5. `ErrorAlert()` - 59 edges
6. `IApiClient` - 54 edges
7. `PageHeader()` - 50 edges
8. `PlateBadge()` - 50 edges
9. `OtoparkSistemi.Desktop.Core.Api` - 47 edges
10. `ParkingLot` - 46 edges

## Surprising Connections (you probably didn't know these)
- `Windows masaüstü uygulaması` --references--> `IApiClient`  [INFERRED]
  AGENTS.md → desktop/OtoparkSistemi.Desktop.Core/Api/IApiClient.cs
- `4. Küçük bileşenler ve modüler CSS` --references--> `ErrorAlert()`  [INFERRED]
  AGENTS.md → frontend/src/components/ErrorAlert.jsx
- `4. Küçük bileşenler ve modüler CSS` --references--> `MeterBar()`  [INFERRED]
  AGENTS.md → frontend/src/components/MeterBar.jsx
- `4. Küçük bileşenler ve modüler CSS` --references--> `Modal()`  [INFERRED]
  AGENTS.md → frontend/src/components/Modal.jsx
- `4. Küçük bileşenler ve modüler CSS` --references--> `PageHeader()`  [INFERRED]
  AGENTS.md → frontend/src/components/PageHeader.jsx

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

## Communities (146 total, 20 thin omitted)

### Community 0 - "DateTime"
Cohesion: 0.05
Nodes (39): ReportsController, ReservationsController, SlotType, Disabled, Standard, AbandonedSessionDto, AgentHeartbeat, AgentStatusDto (+31 more)

### Community 1 - "GateServiceTests"
Cohesion: 0.14
Nodes (11): GateType, Entry, Exit, CardDto, CreateReservationRequest, PayRequest, GateInput, GateServiceTests (+3 more)

### Community 2 - "App.jsx"
Cohesion: 0.10
Nodes (34): setUnauthorizedHandler(), TOKEN_KEY, USER_KEY, App(), NotFound(), AuthContext, AuthProvider(), isTokenExpired() (+26 more)

### Community 3 - "test_ocr_utils.py"
Cohesion: 0.05
Nodes (19): assemble_characters(), choose_best(), EasyOcrEngine, group_lines(), preprocess_variants(), score_candidate(), crop_plate(), PlateDetection (+11 more)

### Community 4 - "AjanOfisi.jsx"
Cohesion: 0.08
Nodes (58): API_URL, ApiError, emitServerStatus(), extractMessage(), getToken(), parseBody(), qs(), request() (+50 more)

### Community 5 - "occupancy.py"
Cohesion: 0.07
Nodes (17): OccupancyAgent, compute_slot_ratios(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotLayout (+9 more)

### Community 6 - "UserControl"
Cohesion: 0.08
Nodes (25): Account.Email, Account.FullName, CanEditStatus, FormTitle, FullName, IsNew, IsSelf, LoginLabel (+17 more)

### Community 7 - "ActionResult"
Cohesion: 0.05
Nodes (36): AdminController, Now, AuthController, PrivacyController, SessionsController, VehiclesController, OperatorController, ParkingController (+28 more)

### Community 8 - "PlateBadge"
Cohesion: 0.12
Nodes (33): applySubscription(), getMySubscriptions(), getSubscriptionPlans(), updateSubscription(), withdrawSubscription(), PendingSubscriptions(), QUICK_REASONS, RejectSubscriptionModal() (+25 more)

### Community 9 - "UserControl"
Cohesion: 0.05
Nodes (42): ActivateCommand, DataContext.InspectCommand, Decor, Detail.EntryTime.LocalDateTime, Detail.Plate, Floors, H, IsFlashing (+34 more)

### Community 10 - "AppException.BadRequest"
Cohesion: 0.10
Nodes (18): PermitStatus, Approved, Pending, Rejected, Revoked, AdminCreatePermitRequest, CreatePermitRequest, DisabledPermitDto (+10 more)

### Community 11 - "Rezervasyon.jsx"
Cohesion: 0.08
Nodes (53): api, addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits(), getMyReservations() (+45 more)

### Community 12 - "ParkingService"
Cohesion: 0.07
Nodes (18): GateEventBroadcastDto, LayoutZoneDto, RecommendationDto, ResolveViolationRequest, SlotDto, SummaryDto, UpdateSlotRequest, ViolationDto (+10 more)

### Community 13 - "useToast"
Cohesion: 0.08
Nodes (57): 4. Küçük bileşenler ve modüler CSS, getAdminLots(), getAuditLogs(), getPrivacyRequests(), updateLot(), updatePrivacyRequest(), updateSlot(), assignSlot() (+49 more)

### Community 14 - "SubscriptionService"
Cohesion: 0.14
Nodes (11): SubscriptionPlan, Monthly, Yearly, CreateSubscriptionRequest, UpdateSubscriptionRequest, SubscriptionPricing, MonthlyPrice, YearlyPrice (+3 more)

### Community 15 - "PlateVoter"
Cohesion: 0.05
Nodes (23): parse_source(), _banner(), GateAgent, PlateVoter, Reading, VoteResult, BackendClient, build_plate_event() (+15 more)

### Community 16 - "db"
Cohesion: 0.04
Nodes (47): build, container_name, depends_on, environment, ports, profiles, condition, container_name (+39 more)

### Community 17 - "AgentManager"
Cohesion: 0.06
Nodes (9): BaseCameraAgent, is_file_source(), mask_source(), AgentManager, load_camera_config(), StillImageCapture, ManagerTests, DemoConfigTests (+1 more)

### Community 18 - "admin.js"
Cohesion: 0.14
Nodes (25): createTariff(), createUser(), deleteTariff(), deleteUser(), getSettings(), getTariffs(), getUsers(), updateSettings() (+17 more)

### Community 19 - "numpy"
Cohesion: 0.07
Nodes (9): verify(), is_image_file(), OcrResult, annotate_plates(), encode_jpeg(), to_base64_jpeg(), levenshtein(), wait_for() (+1 more)

### Community 20 - "main.py"
Cohesion: 0.07
Nodes (26): run_end_to_end(), utc_now_iso(), get_settings(), _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_layouts() (+18 more)

### Community 21 - "MockApiClient"
Cohesion: 0.06
Nodes (28): ApiException, StatusCode, AdminUser, AuditLog, CreateUser, UpdateUser, UserRole, Admin (+20 more)

### Community 22 - "DateTimeOffset"
Cohesion: 0.05
Nodes (40): GateChanged, AbandonedVehicle, BarrierCommand, Floor, GateDecision, Allowed, Denied, PendingReview (+32 more)

### Community 23 - "ColorVehicleDetector"
Cohesion: 0.14
Nodes (6): ColorVehicleDetector, VehicleDetection, FakeVehicles, DemoContentTests, _load_demo_uret(), _detect()

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.10
Nodes (21): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+13 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.18
Nodes (5): OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "TestDb"
Cohesion: 0.09
Nodes (11): LotLocationTests, ManualTimeProvider, TestDb, Clock, Db, Gate, Now, Parking (+3 more)

### Community 27 - "Tariff"
Cohesion: 0.09
Nodes (12): Tariff, Id, IsActive, MaxMinutes, MinMinutes, Name, Price, FeeCalculator (+4 more)

### Community 28 - "LayoutRegistry"
Cohesion: 0.10
Nodes (9): LayoutEntry, LayoutNotFound, LayoutRegistry, _lot_from_id(), ascii_text(), KrokiToolTests, RegistryTests, SampleSceneTests (+1 more)

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.15
Nodes (26): carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), MODEL_WEIGHTS, PAINT_TOTAL, PAINTS, plateTexture() (+18 more)

### Community 31 - "BarrierPanelViewModel"
Cohesion: 0.08
Nodes (15): BarrierPanelViewModel, CanOpenManually, Entry, Exit, BarrierPhase, Closed, Closing, Open (+7 more)

### Community 32 - "UserControl"
Cohesion: 0.08
Nodes (25): Amount, From, GotReport, IsCustom, LoadCommand, Options, PeakNote, Percent (+17 more)

### Community 33 - "format.js"
Cohesion: 0.12
Nodes (25): createPermit(), getPermits(), updatePermit(), ACTION_INFO, dateToIso(), EngelliIzinleri(), isoToDate(), TABS (+17 more)

### Community 34 - "API contract (single source of truth)"
Cohesion: 0.10
Nodes (24): AgentStatusStore, DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), ReportService, ReservationService, Project agents / module distribution, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting) (+16 more)

### Community 35 - "User"
Cohesion: 0.07
Nodes (27): AuditLog, Action, CreatedAt, Details, Id, IpAddress, UserEmail, DisabledPermit (+19 more)

### Community 37 - "ShellViewModel"
Cohesion: 0.06
Nodes (23): Application, App, OperatorTool, SessionToken, QueueViewModel, UseMock, ShellViewModel, ActiveTool (+15 more)

### Community 38 - "LoginViewModel"
Cohesion: 0.29
Nodes (3): LoginViewModel, DemoAccounts, UseMock

### Community 39 - "Zone"
Cohesion: 0.19
Nodes (11): DbSeeder, LotLayouts, Zone, Code, Floor, Id, Lot, LotId (+3 more)

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.09
Nodes (13): CARS, decodePng(), findPalette(), flatten(), here, HEROES, loader, manifest (+5 more)

### Community 41 - "introScene.js"
Cohesion: 0.13
Nodes (27): loadFleet(), clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL (+19 more)

### Community 42 - "ErrorBoundary"
Cohesion: 0.16
Nodes (9): ErrorBoundary, ErrorFallback(), VARIANTS, NasilCalisir(), Tanitim3D, STEPS, Tanitim(), isLowEndDevice() (+1 more)

### Community 43 - "ortak.py"
Cohesion: 0.06
Nodes (37): collect(), label_for(), main(), split_items(), char_accuracy(), main(), print_summary(), read_label_csv() (+29 more)

### Community 44 - "UserControl"
Cohesion: 0.08
Nodes (25): ApproveCommand, PlateImage, CreatedAt.LocalDateTime, Items, Items.Count, NewItemsNotice, PlateRead, RejectCommand (+17 more)

### Community 45 - "AppDbContext"
Cohesion: 0.09
Nodes (19): AppDbContext, AuditLogs, DisabledPermits, GateEvents, ParkingLots, ParkingSessions, ParkingSlots, Payments (+11 more)

### Community 46 - "GateEvent"
Cohesion: 0.07
Nodes (27): GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee, FormatValid (+19 more)

### Community 47 - "SignalRRealtimeService.WatchAsync"
Cohesion: 0.24
Nodes (9): AgentsChanged, ParkingUpdate, RealtimeConnectionChanged, ReviewQueueChanged, SlotsChanged, SummaryChanged, ViolationChanged, CameraAgent (+1 more)

### Community 48 - "UserControl"
Cohesion: 0.08
Nodes (24): ActiveSession, AssignCommand, CanUsePos, CashCommand, Code, EnterCommand, ExitCommand, FindCommand (+16 more)

### Community 49 - "FullDemoScenario"
Cohesion: 0.06
Nodes (16): candidates(), _convert(), correct(), is_valid(), iter_all_city_codes(), PlateCorrection, split_plate(), CorrectionTests (+8 more)

### Community 50 - "ParkingSession"
Cohesion: 0.10
Nodes (20): ParkingSession, EntryTime, ExitTime, Fee, Id, IsDisabledPermit, IsManualEntry, IsPaid (+12 more)

### Community 51 - "UserControl"
Cohesion: 0.06
Nodes (32): ActiveRules, AddCommand, At, CalculateCommand, CanSchedule, Cap, Details, EffectiveDate (+24 more)

### Community 52 - "ParkingLot"
Cohesion: 0.11
Nodes (16): ParkingLot, Address, Code, CreatedAt, DecorJson, Description, FloorsJson, Id (+8 more)

### Community 53 - "StatTile"
Cohesion: 0.05
Nodes (36): GroupName, IsSelected, Tag, Value, Root, UserControl, Icon, Label (+28 more)

### Community 54 - "MockPaymentProvider.ChargeAsync"
Cohesion: 0.17
Nodes (9): CardHelper, CardInfo, IPaymentProvider, Name, MockPaymentProvider, Name, PaymentChargeRequest, PaymentProviderResult (+1 more)

### Community 55 - "Payment"
Cohesion: 0.11
Nodes (18): Payment, Amount, CardLast4, CreatedAt, CreatedBy, Id, Message, Method (+10 more)

### Community 56 - "PlateReview"
Cohesion: 0.11
Nodes (18): PlateReview, CameraId, Confidence, CorrectedPlate, CreatedAt, Gate, GateEvent, GateEventId (+10 more)

### Community 57 - "Reservation"
Cohesion: 0.11
Nodes (18): Reservation, Amount, CreatedAt, EndTime, Id, PaidAt, Plate, Slot (+10 more)

### Community 58 - "OccupancySnapshot"
Cohesion: 0.07
Nodes (31): OccupancySnapshot, Disabled, Free, FreeForPermitHolders, Lot, OccupancyRate, Occupied, Reserved (+23 more)

### Community 59 - "OtoparkSistemi.Api.csproj"
Cohesion: 0.12
Nodes (15): net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), Microsoft.NET.Test.Sdk (17.14.1), xunit (2.9.3), xunit.runner.visualstudio (3.1.4), Microsoft.NET.Sdk (+7 more)

### Community 60 - "OtoparkSistemi.Desktop.Tests"
Cohesion: 0.12
Nodes (16): net10.0, Microsoft.NET.Sdk, Microsoft.NET.Sdk, OtoparkSistemi.Desktop.Tests, net10.0, Microsoft.NET.Test.Sdk (17.14.1), xunit (2.9.3), xunit.runner.visualstudio (3.1.4) (+8 more)

### Community 61 - "demo_uret.py"
Cohesion: 0.05
Nodes (41): decode_image(), draw_car_top(), _polys(), render_background(), render_sample(), format_display(), normalize(), DisplayTests (+33 more)

### Community 62 - "TokenService.cs"
Cohesion: 0.20
Nodes (5): JwtOptions, Audience, ExpiresMinutes, Issuer, Key

### Community 63 - "TariffViewModel"
Cohesion: 0.16
Nodes (9): TariffPricing, TariffDraft, Id, TariffHistoryRow, TariffViewModel, CanSchedule, EffectiveHint, HistoryLabel (+1 more)

### Community 64 - "Acik ve koyu tema eksiksiz destegi"
Cohesion: 0.09
Nodes (17): src/api/*.js cagrilari, Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), ParkingMap3D / introScene / carFleet 3D sahne, theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css) (+9 more)

### Community 65 - "react"
Cohesion: 0.04
Nodes (63): AnimatedNumber(), BentoGrid(), BrandLogo(), HomeHero(), LiveLotCard(), OccupancyRing(), Layout(), meterTone() (+55 more)

### Community 67 - "cameras"
Cohesion: 0.11
Nodes (17): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+9 more)

### Community 68 - "ErrorHandlingMiddleware"
Cohesion: 0.21
Nodes (3): ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyFilter

### Community 69 - "ApiClientTests.CreateHttp"
Cohesion: 0.34
Nodes (3): ApiClientTests, TestTokenStore, RememberMe

### Community 70 - "CameraViewModel"
Cohesion: 0.13
Nodes (12): CameraChoice, CameraReading, LocalTime, CameraViewModel, Barriers, LastReading, Stream, ReadingOutcome (+4 more)

### Community 71 - "schemas.py"
Cohesion: 0.18
Nodes (12): AgentInfo, CamelModel, ErrorResponse, HealthResponse, LayoutSummary, ModelsHealth, OccupancyAnalyzeResponse, OccupancyPayload (+4 more)

### Community 72 - "karakter_okuma"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 73 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 74 - "OtoparkSistemi.Api.Dtos"
Cohesion: 0.23
Nodes (4): VisionApiKeyAttribute, OtoparkSistemi.Api.Middleware, OtoparkSistemi.Api.Dtos, OtoparkSistemi.Api.Controllers

### Community 75 - "UserControl"
Cohesion: 0.06
Nodes (34): Barriers, Cameras, CanOpenManually, Confidence, DataError, Direction, Feedback, HasError (+26 more)

### Community 76 - "OtoparkSistemi.Desktop.Core.Api"
Cohesion: 0.06
Nodes (7): Money, Passwords, OtoparkSistemi.Desktop.Services, OtoparkSistemi.Desktop.Core.Api, OtoparkSistemi.Desktop.Core.ViewModels, OtoparkSistemi.Desktop.Core.Camera, OtoparkSistemi.Desktop.Tests

### Community 77 - "ParkingSlot"
Cohesion: 0.14
Nodes (14): ParkingSlot, Code, Confidence, Id, IsActive, IsOccupied, MapH, MapW (+6 more)

### Community 78 - "UserControl"
Cohesion: 0.12
Nodes (17): BooleanVisibility, DemoAccounts, ErrorMessage, IsBusy, RememberMe, ViewportHeight, EmailInput, EmailLabel (+9 more)

### Community 79 - "SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi"
Cohesion: 0.18
Nodes (14): Training agent (Roboflow, YOLOv8, ONNX, B1), Sayfa -> use-case eslemesi (UC-01..UC-17), Vite proxy (/api, /hubs, /vision), SharkPark Web Arayuzu (frontend README), docs/AJANLAR.md (modul/ekip dagilimi), docs/API_SOZLESMESI.md (tek dogru kaynak), backend (ASP.NET Core 10, EF Core, SignalR, JWT), Veritabani: SQLite varsayilan / PostgreSQL 17 (+6 more)

### Community 80 - "Demo / Simulasyon Test Rehberi"
Cohesion: 0.14
Nodes (18): DbSeeder.cs (GAZI cep kodlari A01-C08), Demo kameralari (6_demo_baslat.bat, cameras.demo.yaml, CAMERAS_FILE), tools/demo_uret.py demo icerik uretici, Engelli cep ihlali tespiti (A02, 06 ENG 061), Uctan uca demo senaryosu (simulator.py --scenario full-demo, 26 kontrol), Demo / Simulasyon Test Rehberi, Kamera Testi plaka tanima testi (fotograf yukleme), Plakayla giris-cikis LPR zinciri (POST /api/vision/plate-events) (+10 more)

### Community 81 - "PaymentService.PayAsync"
Cohesion: 0.16
Nodes (9): PaymentsController, PaymentQuoteDto, PaymentResultDto, SettingsDto, UpdateSettingsRequest, ChargeInfo, FeeContext, PaymentService (+1 more)

### Community 82 - "postgres"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 83 - "ReportsViewModel"
Cohesion: 0.13
Nodes (15): ReportRange, Custom, Month, Today, Week, ReportRangeOption, ReportsViewModel, From (+7 more)

### Community 85 - "PrivacyRequest"
Cohesion: 0.06
Nodes (32): PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note, Plate (+24 more)

### Community 86 - "CanliIzleme.jsx"
Cohesion: 0.12
Nodes (33): getBackendAgents(), getGateEvents(), manualEntry(), overrideSlot(), evKey(), GateRow(), isToday(), RecentGateEvents() (+25 more)

### Community 87 - "SystemSettings"
Cohesion: 0.17
Nodes (12): SystemSettings, AbandonedThresholdHours, ConfidenceThreshold, DailyMaxFee, DataRetentionDays, FreeMinutes, GracePeriodMinutes, Id (+4 more)

### Community 88 - "User"
Cohesion: 0.12
Nodes (17): User, CreatedAt, Email, FullName, Id, IsActive, KvkkAccepted, KvkkAcceptedAt (+9 more)

### Community 89 - "Violation"
Cohesion: 0.13
Nodes (15): Violation, DetectedAt, Id, Lot, LotId, Note, ResolvedAt, ResolvedBy (+7 more)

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

### Community 94 - "Subscription"
Cohesion: 0.09
Nodes (23): Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId, Note (+15 more)

### Community 95 - "QueueView.xaml.cs"
Cohesion: 0.08
Nodes (13): IsRaised, TimingLabel, OtoparkSistemi.Desktop.Controls, OtoparkSistemi.Desktop.Views, UserControl, StateLabel, Title, BarrierSimulatorControl (+5 more)

### Community 96 - "RecentViewModel"
Cohesion: 0.19
Nodes (9): OperationSource, Camera, Manual, Unknown, OperationRow, RecentViewModel, Sources, UseMock (+1 more)

### Community 98 - "officeCommands.js"
Cohesion: 0.43
Nodes (7): findLot(), has(), HELP_TEXT, normalizeTr(), parseCommand(), parseFloor(), TR_MAP

### Community 99 - "SharedWebcamReader"
Cohesion: 0.07
Nodes (6): _is_windows(), open_webcam(), SharedWebcam, SharedWebcamReader, FakeCap, SharedWebcamTests

### Community 100 - "ObservableObject"
Cohesion: 0.17
Nodes (8): OtoparkSistemi.Desktop, OtoparkSistemi.Desktop.Core.Navigation, INavigationService, CurrentViewModel, NavigationService, CurrentViewModel, NavigationServiceTests, TestViewModel

### Community 101 - "MockApiClient.GetRevenueReportAsync"
Cohesion: 0.19
Nodes (14): DemoPayment, PaymentMethod, Card, Cash, DailyOccupancy, HourlyOccupancy, OccupancyReport, ReportPeriod (+6 more)

### Community 102 - "AppException"
Cohesion: 0.19
Nodes (4): AppException, StatusCode, ClaimsPrincipalExtensions, SlotAssignmentTests

### Community 103 - "UsersView.OnSave"
Cohesion: 0.24
Nodes (6): CurrentViewModel, Window, Title, MainWindow, StaffCredentialWindow, UsersView

### Community 104 - "FeeCalculator (pure fee calculation)"
Cohesion: 0.29
Nodes (6): Backend xUnit tests (SQLite in-memory), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, POST /api/payments/pay (Mock iyzico sandbox)

### Community 105 - "Dashboard.jsx"
Cohesion: 0.09
Nodes (50): generateDemoData(), getAbandoned(), getOccupancyReport(), getRevenueReport(), getLots(), getPublicTariffs(), getSubscriptionReport(), getSubscriptions() (+42 more)

### Community 106 - "RealtimeNotifier.cs"
Cohesion: 0.17
Nodes (3): SchemaInfo, ParkingHub, OtoparkSistemi.Api.Hubs

### Community 107 - "UserControl"
Cohesion: 0.12
Nodes (13): ActiveTool, ConnectionLabel, ConnectionState, Pages, SelectedPage, SelectedPage.Label, SignOutCommand, User.FullName (+5 more)

### Community 108 - "Orange Rounded-Square Parking 'P' Badge"
Cohesion: 0.40
Nodes (5): Wordmark for Dark Chrome Surfaces (navbar/showcase), Orange Brand Accent Color, Orange Rounded-Square Parking 'P' Badge, White Wordmark Lettering on Transparent Background, Brand Wordmark Image (light-on-dark)

### Community 109 - "graphify knowledge graph (graphify-out/)"
Cohesion: 0.50
Nodes (3): graphify skill (/graphify trigger), graphify knowledge graph (graphify-out/), graphify update . (AST-only rebuild)

### Community 110 - "UserControl"
Cohesion: 0.11
Nodes (17): Abandoned, Alerts, Alerts.Count, ChartDate, ChartNote, DataContext.OpenAlertCommand, FreeSpots, Occupancy (+9 more)

### Community 111 - "Favicon (Parking P Logo)"
Cohesion: 0.67
Nodes (4): Brand Red Rounded Square (#e0091f), C2PA Content Credentials Manifest (Claude-provided), Favicon (Parking P Logo), White Stroked 'P' Parking Glyph

### Community 112 - "UserControl"
Cohesion: 0.12
Nodes (15): Date, Fee, Rows.Count, Sources, Spot, UserControl, Actor, Entry (+7 more)

### Community 123 - "CityMap.jsx"
Cohesion: 0.43
Nodes (6): ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon

### Community 124 - "ResourceDictionary"
Cohesion: 0.29
Nodes (6): Busy, ResourceDictionary, Surface, Error, Label, Border

### Community 125 - "Task"
Cohesion: 0.06
Nodes (15): ApiClient, ErrorResponse, LoginResponse, TariffSettings, IApiClient, PrivacyRequest, PrivacyRequestStatus, Open (+7 more)

### Community 129 - "DashboardViewModel"
Cohesion: 0.15
Nodes (12): DashboardAlert, DashboardDestination, Map, Queue, DashboardHour, DashboardViewModel, RefreshPart, Alerts (+4 more)

### Community 130 - "UsersViewModel.SaveAsync"
Cohesion: 0.20
Nodes (8): CreatedStaffCredential, Email, Password, StaffAccountRow, LoginLabel, RoleLabel, StateLabel, StaffChange

### Community 131 - "ParkingMap.jsx"
Cohesion: 0.17
Nodes (19): ViewModeToggle(), CarShape(), clamp(), Decor(), fallbackDecor(), isDisabledSlot(), ParkingMap(), ROW_Y (+11 more)

### Community 132 - "MjpegStreamService"
Cohesion: 0.22
Nodes (5): MjpegStreamService, TestHandler, CameraTests, StreamHandler, Requests

### Community 133 - "UsersViewModel"
Cohesion: 0.16
Nodes (8): StaffRoleOption, UsersViewModel, CanEditStatus, FormTitle, IsNew, IsSelf, RoleFilters, Roles

### Community 134 - "PrivacyRequestType"
Cohesion: 0.50
Nodes (4): PrivacyRequestType, Delete, Info, Objection

### Community 135 - "DesktopClientRegistration.AddDesktopClients"
Cohesion: 0.19
Nodes (7): graphify, OtoparkSistemi çalışma kuralları, Windows masaüstü uygulaması, IRealtimeService, DesktopClientRegistration, SignalRRealtimeService, SingleUpdate

### Community 136 - "theme.js"
Cohesion: 0.19
Nodes (11): 1. Veri, canlı akış ve 3D mantığına dokunma, 2. Animasyonlar: tek kaynak `src/utils/motion.js`, 3. Açık ve koyu tema eksiksiz desteklenir, UI modernizasyonu — frontend kuralları, applyTheme(), currentTheme(), DEFAULT_THEME, storedTheme() (+3 more)

### Community 137 - "Skeleton.jsx"
Cohesion: 0.54
Nodes (6): Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText(), Status()

### Community 138 - "AggregateReport"
Cohesion: 0.08
Nodes (19): AggregateReport, DailyPlot, From, HourlyPlot, IsMock, Methods, Occupancy, PeriodLabel (+11 more)

### Community 139 - "ocr.py"
Cohesion: 0.04
Nodes (17): _read_env_file(), Settings, _to_bool(), _cuda_available(), ModelRegistry, BaseOcr, build_ocr(), load_char_classes() (+9 more)

### Community 140 - "ReportPlotControl"
Cohesion: 0.23
Nodes (5): Chart, UserControl, Title, ReportPlotControl, CartesianChart

### Community 142 - "AgentManager (cameras.yaml, heartbeat every 10s)"
Cohesion: 0.21
Nodes (12): AgentManager (cameras.yaml, heartbeat every 10s), Backend vision API (POST /api/vision/plate-events, occupancy, heartbeat; X-Api-Key), config/cameras.yaml (camera agents, lotCode, slotsFile), GateAgent (Entry/Exit plate voting), tools/kroki_to_slots.py (generate top-view slots from backend kroki), tests.mock_backend (fake backend :5080), Coklu otopark v2 (lotCode on camera events, ?lot= param), OccupancyAgent (slot polygon intersection + smoothing) (+4 more)

### Community 143 - "RealtimeState"
Cohesion: 0.40
Nodes (5): RealtimeState, Connected, Connecting, Disconnected, Reconnecting

### Community 145 - "Window"
Cohesion: 0.50
Nodes (3): Password, Window, Email

## Knowledge Gaps
- **799 isolated node(s):** `Now`, `Users`, `Vehicles`, `ParkingLots`, `Zones` (+794 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1429 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Windows masaüstü uygulaması` connect `DesktopClientRegistration.AddDesktopClients` to `Task`?**
  _High betweenness centrality (0.239) - this node is a cross-community bridge._
- **Are the 16 inferred relationships involving `MockApiClient` (e.g. with `BarrierTests.LiveCommandUsesCaptureTimeAndOnlyOpensTheMatchingLaneAndLot()` and `BarrierTests.ManualOpeningRequiresAReasonAndRecordsAuditWithoutCreatingAPassage()`) actually correct?**
  _`MockApiClient` has 16 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Now`, `Users`, `Vehicles` to the rest of the system?**
  _799 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DateTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05176116838487973 - nodes in this community are weakly interconnected._
- **Why does `OtoparkSistemi çalışma kuralları` connect `DesktopClientRegistration.AddDesktopClients` to `theme.js`?**
  _High betweenness centrality (0.239) - this node is a cross-community bridge._
- **Should `GateServiceTests` be split into smaller, more focused modules?**
  _Cohesion score 0.1425287356321839 - nodes in this community are weakly interconnected._
- **Why does `UI modernizasyonu — frontend kuralları` connect `theme.js` to `useToast`, `DesktopClientRegistration.AddDesktopClients`?**
  _High betweenness centrality (0.238) - this node is a cross-community bridge._
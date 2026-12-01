# Graph Report - OtoparkSistemi  (2026-12-01)

## Corpus Check
- 334 files · ~188,095 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 61 file(s) not represented in the graph (top: .css 33, (none) 11, .bat 10)

## Summary
- 4021 nodes · 11808 edges · 140 communities (122 shown, 18 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 964 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `26ed9464`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DateTime
- Fact
- App.jsx
- test_ocr_utils.py
- AjanOfisi.jsx
- occupancy.py
- IReadOnlyList
- Dtos.cs
- format.js
- UserControl
- AppException.BadRequest
- Rezervasyon.jsx
- ParkingService
- ErrorAlert
- SubscriptionService
- PlateVoter
- db
- AgentManager
- ErrorAlert
- numpy
- main.py
- MockApiClient
- DateTimeOffset
- ColorVehicleDetector
- Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)
- OtoparkSistemi.Api.Services
- useToast
- MockPaymentProvider.ChargeAsync
- LayoutRegistry
- BackendClient
- ParkingMap3D.jsx
- BarrierPanelViewModel
- User
- recognizer.py
- API contract (single source of truth)
- User
- simulator.py
- ShellViewModel
- ManualViewModel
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
- PrivacyRequest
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
- Navbar.jsx
- AuditService.LogAsync
- cameras
- ErrorHandlingMiddleware
- ApiClientTests.CreateHttp
- CameraViewModel
- FeeCalculatorTests
- karakter_okuma
- cameras
- OtoparkSistemi.Api.Dtos
- UserControl
- OtoparkSistemi.Desktop.Core.Api
- ParkingSlot
- UserControl
- SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi
- Demo / Simulasyon Test Rehberi
- DataRetentionWorker
- postgres
- DisabledPermit
- Editor
- Enums.cs
- react
- RecentViewModel
- MockApiClient.GetRevenueReportAsync
- Violation
- Database schema (EF Core Entities.cs, EnsureCreated)
- GateService (entry/exit decision)
- package.json
- http
- Subscription
- QueueView.xaml.cs
- TimeSpan
- StatTile
- LoginViewModel
- AgentManager
- ObservableObject
- UserControl
- LotContext.jsx
- tr_plate.py
- FeeCalculator (pure fee calculation)
- CanliIzleme.jsx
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
- DesktopClientRegistration.AddDesktopClients
- ResourceDictionary
- Task
- Colors.xaml
- Typography.xaml
- CameraView
- Tariff
- Helpers.cs
- ParkingMap.jsx
- UserControl
- TestHandler
- PrivacyRequestType
- Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)
- UI modernizasyonu — frontend kuralları
- Skeleton.jsx
- PlateImageConverter
- ModelRegistry

## God Nodes (most connected - your core abstractions)
1. `MockApiClient` - 111 edges
2. `AppDbContext` - 72 edges
3. `react` - 71 edges
4. `ApiClient` - 62 edges
5. `ErrorAlert()` - 59 edges
6. `IApiClient` - 52 edges
7. `PageHeader()` - 50 edges
8. `PlateBadge()` - 50 edges
9. `ParkingLot` - 46 edges
10. `ParkingService` - 44 edges

## Surprising Connections (you probably didn't know these)
- `Windows masaüstü uygulaması` --references--> `IApiClient`  [INFERRED]
  AGENTS.md → desktop/OtoparkSistemi.Desktop.Core/Api/IApiClient.cs
- `Windows masaüstü uygulaması` --references--> `IRealtimeService`  [INFERRED]
  AGENTS.md → desktop/OtoparkSistemi.Desktop.Core/Api/IRealtimeService.cs
- `4. Küçük bileşenler ve modüler CSS` --references--> `MeterBar()`  [INFERRED]
  AGENTS.md → frontend/src/components/MeterBar.jsx
- `4. Küçük bileşenler ve modüler CSS` --references--> `PlateBadge()`  [INFERRED]
  AGENTS.md → frontend/src/components/PlateBadge.jsx
- `4. Küçük bileşenler ve modüler CSS` --references--> `StatCard()`  [INFERRED]
  AGENTS.md → frontend/src/components/StatCard.jsx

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

## Communities (140 total, 18 thin omitted)

### Community 0 - "DateTime"
Cohesion: 0.15
Nodes (11): ReservationsController, SlotType, Disabled, Standard, ReservationDto, ReservationQuoteDto, ReservationQuoteRequest, ReservationSlotOptionDto (+3 more)

### Community 1 - "Fact"
Cohesion: 0.05
Nodes (31): OperatorController, GateType, Entry, Exit, AssignSlotRequest, CardDto, CreateReservationRequest, GateDecisionResponse (+23 more)

### Community 2 - "App.jsx"
Cohesion: 0.10
Nodes (34): App(), NotFound(), useAuth(), ProtectedRoute(), canAccessPath(), homePathForRole(), ROLES, Layout() (+26 more)

### Community 3 - "test_ocr_utils.py"
Cohesion: 0.05
Nodes (21): assemble_characters(), BaseOcr, build_ocr(), choose_best(), EasyOcrEngine, group_lines(), load_char_classes(), NullOcr (+13 more)

### Community 4 - "AjanOfisi.jsx"
Cohesion: 0.08
Nodes (57): ApiError, emitServerStatus(), extractMessage(), parseBody(), request(), VISION_URL, agentSnapshotUrl(), agentStreamUrl() (+49 more)

### Community 5 - "occupancy.py"
Cohesion: 0.10
Nodes (12): compute_slot_ratios(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotLayout, EvaluateTests (+4 more)

### Community 6 - "IReadOnlyList"
Cohesion: 0.11
Nodes (23): AbandonedVehicle, Floor, MapDecoration, ParkingLayout, ParkingLot, ParkingLotSummary, ParkingSpot, PaymentStatus (+15 more)

### Community 7 - "Dtos.cs"
Cohesion: 0.05
Nodes (42): AdminController, Now, ReportsController, PrivacyController, SessionsController, VehiclesController, ParkingController, AbandonedSessionDto (+34 more)

### Community 8 - "format.js"
Cohesion: 0.07
Nodes (61): createPermit(), generateDemoData(), getOccupancyReport(), getPermits(), getRevenueReport(), updatePermit(), getSubscriptionReport(), getSubscriptions() (+53 more)

### Community 9 - "UserControl"
Cohesion: 0.05
Nodes (42): ActivateCommand, DataContext.InspectCommand, Decor, Detail.EntryTime.LocalDateTime, Detail.Plate, Floors, H, IsFlashing (+34 more)

### Community 10 - "AppException.BadRequest"
Cohesion: 0.12
Nodes (11): AdminCreatePermitRequest, CreatePermitRequest, CreateVehicleRequest, DisabledPermitDto, PermitCheckDto, UpdatePermitRequest, VehicleDto, PlateHelper (+3 more)

### Community 11 - "Rezervasyon.jsx"
Cohesion: 0.14
Nodes (27): addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits(), getMyReservations(), getMySessions() (+19 more)

### Community 12 - "ParkingService"
Cohesion: 0.06
Nodes (20): VisionController, AgentHeartbeat, AgentStatusDto, GateEventBroadcastDto, HeartbeatRequest, OccupancyRequest, OccupancySlotRequest, ResolveViolationRequest (+12 more)

### Community 13 - "ErrorAlert"
Cohesion: 0.09
Nodes (56): 4. Küçük bileşenler ve modüler CSS, createTariff(), createUser(), deleteTariff(), deleteUser(), getAbandoned(), getAdminLots(), getAuditLogs() (+48 more)

### Community 14 - "SubscriptionService"
Cohesion: 0.13
Nodes (12): AdminSubscriptionsController, SubscriptionsController, CreateSubscriptionRequest, SubscriptionDto, SubscriptionReportDto, SubscriptionReportMonthDto, UpdateSubscriptionRequest, AppException (+4 more)

### Community 15 - "PlateVoter"
Cohesion: 0.10
Nodes (13): _banner(), GateAgent, PlateVoter, Reading, VoteResult, FakeRecognizer, GateAgentTests, VideoLoopTests (+5 more)

### Community 16 - "db"
Cohesion: 0.04
Nodes (47): build, container_name, depends_on, environment, ports, profiles, condition, container_name (+39 more)

### Community 17 - "AgentManager"
Cohesion: 0.06
Nodes (14): AgentManager, load_camera_config(), OccupancyAgent, _read_env_file(), Settings, _to_bool(), SlotObservation, SlotSmoother (+6 more)

### Community 18 - "ErrorAlert"
Cohesion: 0.20
Nodes (25): manualEntry(), resolveReview(), locateVehicle(), getPaymentQuote(), pay(), BarrierIndicator(), Stepper(), SuccessCheck() (+17 more)

### Community 19 - "numpy"
Cohesion: 0.06
Nodes (11): parse_source(), is_image_file(), _is_windows(), open_webcam(), SharedWebcam, LayoutNotFound, VehicleDetection, nms() (+3 more)

### Community 20 - "main.py"
Cohesion: 0.06
Nodes (29): _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_layouts(), config_slots(), health(), http_error_handler() (+21 more)

### Community 21 - "MockApiClient"
Cohesion: 0.06
Nodes (27): LoginResponse, ApiException, StatusCode, AdminUser, AuditLog, CreateUser, UpdateUser, User (+19 more)

### Community 22 - "DateTimeOffset"
Cohesion: 0.13
Nodes (19): ManualTimeProvider, GateChanged, BarrierCommand, GateDecision, Allowed, Denied, PendingReview, GateEvent (+11 more)

### Community 23 - "ColorVehicleDetector"
Cohesion: 0.18
Nodes (4): ColorVehicleDetector, DemoContentTests, _load_demo_uret(), _detect()

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.07
Nodes (32): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+24 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.18
Nodes (5): OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "useToast"
Cohesion: 0.09
Nodes (39): assignSlot(), checkPermit(), getSlotDetail(), unassignSlot(), applySubscription(), getMySubscriptions(), getSubscriptionPlans(), updateSubscription() (+31 more)

### Community 27 - "MockPaymentProvider.ChargeAsync"
Cohesion: 0.17
Nodes (9): CardHelper, CardInfo, IPaymentProvider, Name, MockPaymentProvider, Name, PaymentChargeRequest, PaymentProviderResult (+1 more)

### Community 28 - "LayoutRegistry"
Cohesion: 0.12
Nodes (7): LayoutEntry, LayoutRegistry, _lot_from_id(), KrokiToolTests, RegistryTests, SampleSceneTests, _tool()

### Community 29 - "BackendClient"
Cohesion: 0.10
Nodes (8): BackendClient, build_plate_event(), _error_message(), MockBackend, do_POST(), _json(), BackendClientTests, ApiTests

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.13
Nodes (28): three@^0.186.0, carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), MODEL_WEIGHTS, PAINT_TOTAL, PAINTS (+20 more)

### Community 31 - "BarrierPanelViewModel"
Cohesion: 0.13
Nodes (13): BarrierPanelViewModel, CanOpenManually, Entry, Exit, BarrierPhase, Closed, Closing, Open (+5 more)

### Community 32 - "User"
Cohesion: 0.12
Nodes (17): User, CreatedAt, Email, FullName, Id, IsActive, KvkkAccepted, KvkkAcceptedAt (+9 more)

### Community 33 - "recognizer.py"
Cohesion: 0.10
Nodes (16): run_end_to_end(), utc_now_iso(), get_settings(), occupancy_analyze(), _read_upload(), recognize(), draw_layout(), crop_plate() (+8 more)

### Community 34 - "API contract (single source of truth)"
Cohesion: 0.10
Nodes (24): AgentStatusStore, DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), ReportService, ReservationService, Project agents / module distribution, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting) (+16 more)

### Community 35 - "User"
Cohesion: 0.07
Nodes (26): AuditLog, Action, CreatedAt, Details, Id, IpAddress, UserEmail, SystemSettings (+18 more)

### Community 36 - "simulator.py"
Cohesion: 0.16
Nodes (8): _lin_to_srgb(), load_model(), manifest(), pick_car(), render(), _srgb_to_lin(), load_frame(), main()

### Community 37 - "ShellViewModel"
Cohesion: 0.06
Nodes (30): DashboardAlert, DashboardDestination, Map, Queue, DashboardHour, DashboardViewModel, RefreshPart, Alerts (+22 more)

### Community 38 - "ManualViewModel"
Cohesion: 0.13
Nodes (7): PlateReadEvent, ManualViewModel, CanUsePos, OperatorTool, SessionToken, QueueViewModel, UseMock

### Community 39 - "Zone"
Cohesion: 0.19
Nodes (11): DbSeeder, LotLayouts, Zone, Code, Floor, Id, Lot, LotId (+3 more)

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.09
Nodes (13): CARS, decodePng(), findPalette(), flatten(), here, HEROES, loader, manifest (+5 more)

### Community 41 - "introScene.js"
Cohesion: 0.15
Nodes (25): loadFleet(), clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL (+17 more)

### Community 42 - "ErrorBoundary"
Cohesion: 0.18
Nodes (8): ErrorBoundary, ErrorFallback(), VARIANTS, NasilCalisir(), Tanitim3D, Tanitim(), isLowEndDevice(), webglAvailable()

### Community 43 - "ortak.py"
Cohesion: 0.05
Nodes (38): DemoDataService, collect(), label_for(), main(), split_items(), char_accuracy(), main(), print_summary() (+30 more)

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
Cohesion: 0.18
Nodes (14): AgentsChanged, ParkingUpdate, RealtimeConnectionChanged, RealtimeState, Connected, Connecting, Disconnected, Reconnecting (+6 more)

### Community 48 - "UserControl"
Cohesion: 0.08
Nodes (24): ActiveSession, AssignCommand, CanUsePos, CashCommand, Code, EnterCommand, ExitCommand, FindCommand (+16 more)

### Community 49 - "FullDemoScenario"
Cohesion: 0.08
Nodes (10): is_valid(), ValidityTests, FullDemoScenario, garble(), Http, LotState, now_iso(), parse_args() (+2 more)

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
Cohesion: 0.12
Nodes (14): Tag, Badge, Root, UserControl, Status, BadgeStatus, Disabled, Free (+6 more)

### Community 54 - "PrivacyRequest"
Cohesion: 0.11
Nodes (19): PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note, Plate (+11 more)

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
Nodes (15): net10.0, Microsoft.NET.Sdk, Microsoft.NET.Sdk, OtoparkSistemi.Desktop.Tests, net10.0, Microsoft.NET.Test.Sdk (17.14.1), xunit (2.9.3), xunit.runner.visualstudio (3.1.4) (+7 more)

### Community 61 - "demo_uret.py"
Cohesion: 0.08
Nodes (31): ascii_text(), draw_car_top(), _polys(), render_background(), render_sample(), format_display(), DisplayTests, assign_cars() (+23 more)

### Community 62 - "TokenService.cs"
Cohesion: 0.15
Nodes (6): ClaimsPrincipalExtensions, JwtOptions, Audience, ExpiresMinutes, Issuer, Key

### Community 63 - "TariffViewModel"
Cohesion: 0.14
Nodes (9): TariffPricing, TariffDraft, Id, TariffHistoryRow, TariffViewModel, CanSchedule, EffectiveHint, HistoryLabel (+1 more)

### Community 64 - "Acik ve koyu tema eksiksiz destegi"
Cohesion: 0.13
Nodes (11): Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css), src/components/loader/CarLoader.css, frontend index.html uygulama kabugu (+3 more)

### Community 65 - "Navbar.jsx"
Cohesion: 0.08
Nodes (35): BrandLogo(), CountBadge(), ADMIN_LINKS, ADMIN_MANAGE_LINKS, ADMIN_REPORT_LINKS, buildMenu(), DRIVER_BOTTOM_LINKS, DRIVER_LINKS (+27 more)

### Community 66 - "AuditService.LogAsync"
Cohesion: 0.08
Nodes (18): AuthController, PaymentsController, PermitsController, LoginRequest, LoginResponse, PaymentQuoteDto, RegisterRequest, SlotDetailDto (+10 more)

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

### Community 71 - "FeeCalculatorTests"
Cohesion: 0.17
Nodes (3): FeeCalculator, FeeCalculatorTests, PlateHelperTests

### Community 72 - "karakter_okuma"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 73 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 75 - "UserControl"
Cohesion: 0.06
Nodes (34): Barriers, Cameras, CanOpenManually, Confidence, DataError, Direction, Feedback, HasError (+26 more)

### Community 76 - "OtoparkSistemi.Desktop.Core.Api"
Cohesion: 0.08
Nodes (5): OtoparkSistemi.Desktop.Services, OtoparkSistemi.Desktop.Core.Api, OtoparkSistemi.Desktop.Core.ViewModels, OtoparkSistemi.Desktop.Core.Camera, OtoparkSistemi.Desktop.Tests

### Community 77 - "ParkingSlot"
Cohesion: 0.14
Nodes (14): ParkingSlot, Code, Confidence, Id, IsActive, IsOccupied, MapH, MapW (+6 more)

### Community 78 - "UserControl"
Cohesion: 0.11
Nodes (17): BooleanVisibility, DemoAccounts, Email, ErrorMessage, IsBusy, RememberMe, ViewportHeight, EmailInput (+9 more)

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
Cohesion: 0.11
Nodes (18): DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate, ReviewedAt (+10 more)

### Community 85 - "Enums.cs"
Cohesion: 0.11
Nodes (18): PaymentMethod, Card, Cash, ReservationStatus, Cancelled, CheckedIn, Completed, Confirmed (+10 more)

### Community 86 - "react"
Cohesion: 0.05
Nodes (53): getPublicTariffs(), evKey(), GateRow(), isToday(), RecentGateEvents(), AnimatedNumber(), HomeHero(), LiveLotCard() (+45 more)

### Community 87 - "RecentViewModel"
Cohesion: 0.18
Nodes (10): OperationSource, Camera, Manual, Unknown, RecentOperation, OperationRow, RecentViewModel, Sources (+2 more)

### Community 88 - "MockApiClient.GetRevenueReportAsync"
Cohesion: 0.23
Nodes (11): DemoPayment, PaymentMethod, Card, Cash, ReportPeriod, Day, Month, Week (+3 more)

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
Nodes (49): dependencies, bootstrap@^5.3.6, bootstrap-icons@^1.13.1, chart.js@^4.4.9, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, gsap@^3.13.0, @gsap/react@^2.1.2 (+41 more)

### Community 93 - "http"
Cohesion: 0.18
Nodes (10): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, launchUrl, profiles (+2 more)

### Community 94 - "Subscription"
Cohesion: 0.08
Nodes (24): Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId, Note (+16 more)

### Community 95 - "QueueView.xaml.cs"
Cohesion: 0.10
Nodes (7): OtoparkSistemi.Desktop.Controls, OtoparkSistemi.Desktop.Views, Card, ManualView, MapView, RecentView, TariffView

### Community 96 - "TimeSpan"
Cohesion: 0.18
Nodes (3): ManualClock, ManualTimer, DueTime

### Community 97 - "StatTile"
Cohesion: 0.18
Nodes (10): Value, Root, UserControl, Detail, Title, StatTile, Detail, Title (+2 more)

### Community 98 - "LoginViewModel"
Cohesion: 0.31
Nodes (4): LoginViewModel, DemoAccounts, UseMock, StaffWorkspaceTests

### Community 99 - "AgentManager"
Cohesion: 0.06
Nodes (8): BaseCameraAgent, is_file_source(), mask_source(), SharedWebcamReader, StillImageCapture, FakeCap, SharedWebcamTests, StillImageTests

### Community 100 - "ObservableObject"
Cohesion: 0.09
Nodes (14): CurrentViewModel, OtoparkSistemi.Desktop, OtoparkSistemi.Desktop.Core.Navigation, Application, App, INavigationService, CurrentViewModel, NavigationService (+6 more)

### Community 101 - "UserControl"
Cohesion: 0.15
Nodes (12): GroupName, IsSelected, Root, UserControl, Icon, Label, SidebarItem, GroupName (+4 more)

### Community 102 - "LotContext.jsx"
Cohesion: 0.08
Nodes (22): api, API_URL, getToken(), SERVER_STATUS_EVENT, setUnauthorizedHandler(), TOKEN_KEY, USER_KEY, getLots() (+14 more)

### Community 103 - "tr_plate.py"
Cohesion: 0.09
Nodes (11): candidates(), _convert(), correct(), iter_all_city_codes(), levenshtein(), normalize(), PlateCorrection, split_plate() (+3 more)

### Community 104 - "FeeCalculator (pure fee calculation)"
Cohesion: 0.29
Nodes (6): Backend xUnit tests (SQLite in-memory), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, POST /api/payments/pay (Mock iyzico sandbox)

### Community 105 - "CanliIzleme.jsx"
Cohesion: 0.12
Nodes (39): qs(), cashPayment(), getActiveSessions(), getBackendAgents(), getGateEvents(), getReviewQueue(), getViolations(), manualExit() (+31 more)

### Community 106 - "RealtimeNotifier.cs"
Cohesion: 0.14
Nodes (4): SchemaInfo, ParkingHub, OtoparkSistemi.Api.Middleware, OtoparkSistemi.Api.Hubs

### Community 107 - "UserControl"
Cohesion: 0.12
Nodes (13): ActiveTool, ConnectionLabel, ConnectionState, Pages, RoleLabel, SelectedPage, SelectedPage.Label, SignOutCommand (+5 more)

### Community 108 - "Orange Rounded-Square Parking 'P' Badge"
Cohesion: 0.40
Nodes (5): Wordmark for Dark Chrome Surfaces (navbar/showcase), Orange Brand Accent Color, Orange Rounded-Square Parking 'P' Badge, White Wordmark Lettering on Transparent Background, Brand Wordmark Image (light-on-dark)

### Community 109 - "graphify knowledge graph (graphify-out/)"
Cohesion: 0.50
Nodes (3): graphify skill (/graphify trigger), graphify knowledge graph (graphify-out/), graphify update . (AST-only rebuild)

### Community 110 - "UserControl"
Cohesion: 0.08
Nodes (18): Abandoned, Alerts, Alerts.Count, ChartDate, ChartNote, DataContext.OpenAlertCommand, FreeSpots, Occupancy (+10 more)

### Community 111 - "Favicon (Parking P Logo)"
Cohesion: 0.67
Nodes (4): Brand Red Rounded Square (#e0091f), C2PA Content Credentials Manifest (Claude-provided), Favicon (Parking P Logo), White Stroked 'P' Parking Glyph

### Community 112 - "UserControl"
Cohesion: 0.12
Nodes (15): Date, Fee, Rows.Count, Sources, Spot, UserControl, Actor, Entry (+7 more)

### Community 123 - "DesktopClientRegistration.AddDesktopClients"
Cohesion: 0.11
Nodes (9): IAccessTokenStore, IRealtimeService, MjpegStreamService, DesktopClientRegistration, DpapiTokenStore, SignalRRealtimeService, CameraTests, StreamHandler (+1 more)

### Community 124 - "ResourceDictionary"
Cohesion: 0.29
Nodes (6): Busy, ResourceDictionary, Surface, Error, Label, Border

### Community 125 - "Task"
Cohesion: 0.06
Nodes (11): ApiClient, ErrorResponse, TariffSettings, IApiClient, PrivacyRequest, PrivacyRequestStatus, Open, Rejected (+3 more)

### Community 129 - "Tariff"
Cohesion: 0.29
Nodes (7): Tariff, Id, IsActive, MaxMinutes, MinMinutes, Name, Price

### Community 130 - "Helpers.cs"
Cohesion: 0.16
Nodes (4): VisionApiKeyAttribute, Money, Passwords, TurkeyTime

### Community 131 - "ParkingMap.jsx"
Cohesion: 0.18
Nodes (20): ViewModeToggle(), CarShape(), clamp(), Decor(), fallbackDecor(), isDisabledSlot(), ParkingMap(), ROW_Y (+12 more)

### Community 132 - "UserControl"
Cohesion: 0.29
Nodes (6): IsRaised, StateLabel, TimingLabel, UserControl, Title, BarrierSimulatorControl

### Community 134 - "PrivacyRequestType"
Cohesion: 0.50
Nodes (4): PrivacyRequestType, Delete, Info, Objection

### Community 135 - "Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)"
Cohesion: 0.22
Nodes (10): src/api/*.js cagrilari, ParkingMap3D / introScene / carFleet 3D sahne, useParkingHub / useParkingLive hooks, api/client.js fetch sarmalayici (JWT, 401 -> cikis), AuthContext / ProtectedRoute (rol bazli), LotContext (secili otopark, akillipark_lot), Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16), ParkingMap SVG kroki (cok otopark/kat, zoom) (+2 more)

### Community 136 - "UI modernizasyonu — frontend kuralları"
Cohesion: 0.25
Nodes (7): 1. Veri, canlı akış ve 3D mantığına dokunma, 2. Animasyonlar: tek kaynak `src/utils/motion.js`, 3. Açık ve koyu tema eksiksiz desteklenir, graphify, OtoparkSistemi çalışma kuralları, UI modernizasyonu — frontend kuralları, Windows masaüstü uygulaması

### Community 137 - "Skeleton.jsx"
Cohesion: 0.54
Nodes (6): Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText(), Status()

### Community 139 - "ModelRegistry"
Cohesion: 0.06
Nodes (9): _cuda_available(), ModelRegistry, PlateDetector, VehicleDetector, decode_yolov8_output(), letterbox(), YoloModel, PlateModelSmokeTest (+1 more)

## Knowledge Gaps
- **713 isolated node(s):** `Now`, `Users`, `Vehicles`, `ParkingLots`, `Zones` (+708 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1333 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Windows masaüstü uygulaması` connect `UI modernizasyonu — frontend kuralları` to `DesktopClientRegistration.AddDesktopClients`, `Task`?**
  _High betweenness centrality (0.278) - this node is a cross-community bridge._
- **Are the 14 inferred relationships involving `MockApiClient` (e.g. with `BarrierTests.LiveCommandUsesCaptureTimeAndOnlyOpensTheMatchingLaneAndLot()` and `BarrierTests.ManualOpeningRequiresAReasonAndRecordsAuditWithoutCreatingAPassage()`) actually correct?**
  _`MockApiClient` has 14 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Now`, `Users`, `Vehicles` to the rest of the system?**
  _713 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DateTime` be split into smaller, more focused modules?**
  _Cohesion score 0.14509246088193456 - nodes in this community are weakly interconnected._
- **Why does `UI modernizasyonu — frontend kuralları` connect `UI modernizasyonu — frontend kuralları` to `ErrorAlert`?**
  _High betweenness centrality (0.277) - this node is a cross-community bridge._
- **Should `Fact` be split into smaller, more focused modules?**
  _Cohesion score 0.04798534798534799 - nodes in this community are weakly interconnected._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1036077705827937 - nodes in this community are weakly interconnected._
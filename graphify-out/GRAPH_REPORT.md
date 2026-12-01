# Graph Report - OtoparkSistemi  (2026-12-01)

## Corpus Check
- 367 files · ~196,141 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 62 file(s) not represented in the graph (top: .css 33, (none) 11, .bat 10)

## Summary
- 4405 nodes · 12619 edges · 152 communities (131 shown, 21 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 1036 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0f11be90`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- recognizer.py
- Fact
- App.jsx
- test_ocr_utils.py
- AjanOfisi.jsx
- occupancy.py
- UserControl
- ActionResult
- Abonelik.jsx
- UserControl
- AppException.BadRequest
- format.js
- ParkingService
- Task
- SubscriptionService
- PlateVoter
- db
- AgentManager
- ApiException
- ModelRegistry
- main.py
- CancellationToken
- MapViewModel
- ColorVehicleDetector
- Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)
- OtoparkSistemi.Api.Services
- AppException.NotFound
- PlateBadge
- LayoutRegistry
- BackendClient
- ParkingMap3D.jsx
- DateTimeOffset
- UserControl
- SharedWebcamReader
- API contract (single source of truth)
- client.js
- UserControl
- ShellViewModel
- App.xaml.cs
- List
- convert-polycars.mjs
- introScene.js
- UserControl
- FeeCalculatorTests
- UserControl
- AppDbContext
- GateEvent
- SignalRRealtimeService.WatchAsync
- UserControl
- FullDemoScenario
- ParkingView.jsx
- UserControl
- steps
- StatTile
- MockPaymentProvider.ChargeAsync
- Payment
- NasilCalisir.jsx
- DashboardViewModel
- OccupancySnapshot
- OtoparkSistemi.Api.csproj
- OtoparkSistemi.Desktop.Tests
- demo_uret.py
- TokenService.cs
- TariffViewModel
- Acik ve koyu tema eksiksiz destegi
- react
- Dtos.cs
- cameras
- ErrorHandlingMiddleware
- ApiClient
- ReadingOutcome
- package.json
- karakter_okuma
- cameras
- UserControl
- UserControl
- OtoparkSistemi.Desktop.Core.Api
- Otopark Sistemi masaüstü uygulaması
- UserControl
- SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi
- Demo / Simulasyon Test Rehberi
- YolTarifi.jsx
- postgres
- ReportsViewModel
- Editor
- PrivacyRequest
- Dashboard.jsx
- SchemaGuard.EnsureDatabaseAsync
- ParkingSession
- UserControl
- Database schema (EF Core Entities.cs, EnsureCreated)
- GateService (entry/exit decision)
- dependencies
- http
- Skeleton.jsx
- QueueView.xaml.cs
- RecentViewModel
- officeCommands.js
- BaseCameraAgent
- test_agents.py
- ObservableObject
- FeeCalculator (pure fee calculation)
- UserControl
- DashboardAlert
- AbandonedRow
- PageHeader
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
- IReadOnlyList
- Colors.xaml
- Typography.xaml
- CameraView
- RefreshPart
- AuditLogViewModel
- ErrorBoundary
- UsersView.OnSave
- UsersViewModel
- PrivacyViewModel
- Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)
- theme.js
- scripts
- AggregateReport
- CreatedStaffCredential
- ReportPlotControl
- DbSeeder
- SidebarItem
- sys
- format_display
- @fontsource-variable/inter
- @fontsource-variable/jetbrains-mono
- @microsoft/signalr
- devDependencies
- BarrierPanelViewModel
- .__init__
- Helpers.cs

## God Nodes (most connected - your core abstractions)
1. `MockApiClient` - 123 edges
2. `AppDbContext` - 72 edges
3. `react` - 71 edges
4. `ApiClient` - 68 edges
5. `IApiClient` - 63 edges
6. `ErrorAlert()` - 59 edges
7. `ShellViewModel` - 58 edges
8. `OtoparkSistemi.Desktop.Core.Api` - 54 edges
9. `PageHeader()` - 50 edges
10. `PlateBadge()` - 50 edges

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

## Communities (152 total, 21 thin omitted)

### Community 0 - "recognizer.py"
Cohesion: 0.09
Nodes (16): run_end_to_end(), get_settings(), occupancy_analyze(), _read_upload(), recognize(), draw_layout(), crop_plate(), PlateDetection (+8 more)

### Community 1 - "Fact"
Cohesion: 0.05
Nodes (32): ReservationsController, SlotType, Disabled, Standard, CardDto, CreateReservationRequest, PayRequest, ReservationDto (+24 more)

### Community 2 - "App.jsx"
Cohesion: 0.07
Nodes (48): App(), NotFound(), useAuth(), ProtectedRoute(), canAccessPath(), homePathForRole(), ROLES, BrandLogo() (+40 more)

### Community 3 - "test_ocr_utils.py"
Cohesion: 0.05
Nodes (25): assemble_characters(), BaseOcr, build_ocr(), choose_best(), EasyOcrEngine, group_lines(), load_char_classes(), NullOcr (+17 more)

### Community 4 - "AjanOfisi.jsx"
Cohesion: 0.11
Nodes (48): qs(), request(), agentSnapshotUrl(), agentStreamUrl(), analyzeOccupancy(), assignAgent(), getOccupancyLayouts(), getOccupancySample() (+40 more)

### Community 5 - "occupancy.py"
Cohesion: 0.06
Nodes (18): OccupancyAgent, _lot_from_id(), compute_slot_ratios(), evaluate_slots(), footprint(), iou(), load_layout(), Slot (+10 more)

### Community 6 - "UserControl"
Cohesion: 0.08
Nodes (25): Account.Email, Account.FullName, CanEditStatus, FormTitle, FullName, IsNew, IsSelf, LoginLabel (+17 more)

### Community 7 - "ActionResult"
Cohesion: 0.05
Nodes (37): AdminController, Now, PaymentsController, OperatorController, Tariff, Id, IsActive, MaxMinutes (+29 more)

### Community 8 - "Abonelik.jsx"
Cohesion: 0.11
Nodes (33): applySubscription(), getMySubscriptions(), getSubscriptionPlans(), getSubscriptionReport(), getSubscriptions(), updateSubscription(), withdrawSubscription(), PendingSubscriptions() (+25 more)

### Community 9 - "UserControl"
Cohesion: 0.05
Nodes (42): ActivateCommand, DataContext.InspectCommand, Detail.EntryTime.LocalDateTime, Detail.Plate, Floors, IsFlashing, IsOverdue, OverdueInfo (+34 more)

### Community 10 - "AppException.BadRequest"
Cohesion: 0.07
Nodes (33): VehiclesController, PermitsController, DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note (+25 more)

### Community 11 - "format.js"
Cohesion: 0.07
Nodes (63): 4. Küçük bileşenler ve modüler CSS, createPermit(), getPermits(), getPrivacyRequests(), updatePermit(), updatePrivacyRequest(), addVehicle(), applyPermit() (+55 more)

### Community 12 - "ParkingService"
Cohesion: 0.07
Nodes (15): ParkingController, VisionController, LayoutZoneDto, LotLayoutDto, RecommendationDto, SlotDto, SummaryDto, ViolationDto (+7 more)

### Community 13 - "Task"
Cohesion: 0.05
Nodes (17): NullRealtimeNotifier, IApiClient, Payment, PaymentStatus, Failed, Success, AbandonedViewModel, ActionHint (+9 more)

### Community 14 - "SubscriptionService"
Cohesion: 0.06
Nodes (40): AdminSubscriptionsController, SubscriptionsController, Subscription, CreatedAt, EndDate, HolderName, Id, Lot (+32 more)

### Community 15 - "PlateVoter"
Cohesion: 0.17
Nodes (5): _banner(), PlateVoter, Reading, R(), VotingTests

### Community 16 - "db"
Cohesion: 0.04
Nodes (47): build, container_name, depends_on, environment, ports, profiles, condition, container_name (+39 more)

### Community 17 - "AgentManager"
Cohesion: 0.09
Nodes (8): AgentManager, load_camera_config(), _read_env_file(), Settings, _to_bool(), ManagerTests, SettingsTests, DemoConfigTests

### Community 18 - "ApiException"
Cohesion: 0.10
Nodes (10): graphify, OtoparkSistemi çalışma kuralları, Windows masaüstü uygulaması, ApiException, StatusCode, IAccessTokenStore, IRealtimeService, DesktopClientRegistration (+2 more)

### Community 19 - "ModelRegistry"
Cohesion: 0.07
Nodes (4): _cuda_available(), ModelRegistry, PlateDetector, PlateModelSmokeTest

### Community 20 - "main.py"
Cohesion: 0.06
Nodes (29): _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_layouts(), config_slots(), health(), http_error_handler() (+21 more)

### Community 21 - "CancellationToken"
Cohesion: 0.09
Nodes (10): AuditLog, MockApiClient, Now, TariffToday, GateType, Entry, Exit, ParkingSession (+2 more)

### Community 22 - "MapViewModel"
Cohesion: 0.09
Nodes (18): Floor, MapDecoration, ParkingLayout, ParkingLot, ParkingSpot, SlotType, Disabled, Standard (+10 more)

### Community 23 - "ColorVehicleDetector"
Cohesion: 0.12
Nodes (6): ColorVehicleDetector, VehicleDetection, FakeVehicles, DemoContentTests, _load_demo_uret(), _detect()

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.07
Nodes (33): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+25 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.16
Nodes (7): OtoparkSistemi.Api.Dtos, OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services, OtoparkSistemi.Api.Controllers

### Community 26 - "AppException.NotFound"
Cohesion: 0.25
Nodes (5): AssignSlotRequest, SlotDetailDto, SlotAssignmentService, UtcNow, SlotAssignmentTests

### Community 27 - "PlateBadge"
Cohesion: 0.13
Nodes (36): assignSlot(), checkPermit(), getSlotDetail(), manualEntry(), unassignSlot(), locateVehicle(), getPaymentQuote(), pay() (+28 more)

### Community 28 - "LayoutRegistry"
Cohesion: 0.12
Nodes (7): LayoutEntry, LayoutNotFound, LayoutRegistry, KrokiToolTests, RegistryTests, SampleSceneTests, _tool()

### Community 29 - "BackendClient"
Cohesion: 0.10
Nodes (9): BackendClient, build_plate_event(), _error_message(), utc_now_iso(), MockBackend, GateAgentTests, OccupancyAgentTests, BackendClientTests (+1 more)

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.15
Nodes (26): carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), MODEL_WEIGHTS, PAINT_TOTAL, PAINTS, plateTexture() (+18 more)

### Community 31 - "DateTimeOffset"
Cohesion: 0.08
Nodes (30): GateChanged, DemoPayment, AbandonedVehicle, BarrierCommand, GateDecision, Allowed, Denied, PendingReview (+22 more)

### Community 32 - "UserControl"
Cohesion: 0.08
Nodes (25): Amount, From, GotReport, IsCustom, LoadCommand, Options, PeakNote, Percent (+17 more)

### Community 33 - "SharedWebcamReader"
Cohesion: 0.07
Nodes (6): _is_windows(), open_webcam(), SharedWebcam, SharedWebcamReader, FakeCap, SharedWebcamTests

### Community 34 - "API contract (single source of truth)"
Cohesion: 0.10
Nodes (24): AgentStatusStore, DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), ReportService, ReservationService, Project agents / module distribution, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting) (+16 more)

### Community 35 - "client.js"
Cohesion: 0.09
Nodes (20): api, API_URL, ApiError, emitServerStatus(), extractMessage(), getToken(), parseBody(), SERVER_STATUS_EVENT (+12 more)

### Community 36 - "UserControl"
Cohesion: 0.07
Nodes (26): Floor, LotName, MapH, MapW, MapX, MapY, Types, Zone (+18 more)

### Community 37 - "ShellViewModel"
Cohesion: 0.05
Nodes (32): LoginResponse, User, MockRealtimeService, LoginViewModel, DemoAccounts, UseMock, ShellViewModel, Abandoned (+24 more)

### Community 38 - "App.xaml.cs"
Cohesion: 0.10
Nodes (4): OtoparkSistemi.Desktop.Services, OtoparkSistemi.Desktop.Core.Camera, Application, App

### Community 39 - "List"
Cohesion: 0.09
Nodes (29): LotLayouts, ParkingLot, Address, Code, CreatedAt, DecorJson, Description, FloorsJson (+21 more)

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.09
Nodes (13): CARS, decodePng(), findPalette(), flatten(), here, HEROES, loader, manifest (+5 more)

### Community 41 - "introScene.js"
Cohesion: 0.15
Nodes (25): loadFleet(), clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL (+17 more)

### Community 42 - "UserControl"
Cohesion: 0.11
Nodes (18): ActionHint, CanSimulate, Due, NotifyCommand, Overdue, SaveThresholdCommand, Threshold, Vehicle.LotCode (+10 more)

### Community 43 - "FeeCalculatorTests"
Cohesion: 0.15
Nodes (3): FeeCalculator, FeeCalculatorTests, PlateHelperTests

### Community 44 - "UserControl"
Cohesion: 0.08
Nodes (25): ApproveCommand, PlateImage, CreatedAt.LocalDateTime, Items, Items.Count, NewItemsNotice, PlateRead, RejectCommand (+17 more)

### Community 45 - "AppDbContext"
Cohesion: 0.05
Nodes (30): DataRetentionWorker, ReservationExpiryWorker, AuthController, PrivacyController, SessionsController, AppDbContext, AuditLogs, DisabledPermits (+22 more)

### Community 46 - "GateEvent"
Cohesion: 0.04
Nodes (49): GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee, FormatValid (+41 more)

### Community 47 - "SignalRRealtimeService.WatchAsync"
Cohesion: 0.14
Nodes (15): AbandonedNotified, AgentsChanged, ParkingUpdate, RealtimeConnectionChanged, RealtimeState, Connected, Connecting, Disconnected (+7 more)

### Community 48 - "UserControl"
Cohesion: 0.08
Nodes (24): ActiveSession, AssignCommand, CanUsePos, CashCommand, EnterCommand, ExitCommand, FindCommand, PosCommand (+16 more)

### Community 49 - "FullDemoScenario"
Cohesion: 0.10
Nodes (7): FullDemoScenario, garble(), Http, LotState, now_iso(), random_plate(), Simulator

### Community 50 - "ParkingView.jsx"
Cohesion: 0.17
Nodes (18): ViewModeToggle(), CarShape(), clamp(), Decor(), fallbackDecor(), isDisabledSlot(), ParkingMap(), ROW_Y (+10 more)

### Community 51 - "UserControl"
Cohesion: 0.06
Nodes (32): ActiveRules, AddCommand, CalculateCommand, CanSchedule, Cap, EffectiveDate, EffectiveFrom, EffectiveHint (+24 more)

### Community 52 - "steps"
Cohesion: 0.09
Nodes (21): name, runs-on, steps, timeout-minutes, jobs, desktop, name, on (+13 more)

### Community 53 - "StatTile"
Cohesion: 0.13
Nodes (14): Tag, Badge, Root, UserControl, Status, BadgeStatus, Disabled, Free (+6 more)

### Community 54 - "MockPaymentProvider.ChargeAsync"
Cohesion: 0.16
Nodes (9): CardHelper, CardInfo, IPaymentProvider, Name, MockPaymentProvider, Name, PaymentChargeRequest, PaymentProviderResult (+1 more)

### Community 55 - "Payment"
Cohesion: 0.05
Nodes (37): Payment, Amount, CardLast4, CreatedAt, CreatedBy, Id, Message, Method (+29 more)

### Community 56 - "NasilCalisir.jsx"
Cohesion: 0.17
Nodes (14): cardColor(), PanelBody(), RingMenu(), NasilCalisir(), Tanitim3D, Tanitim(), prefersReducedMotion(), query() (+6 more)

### Community 57 - "DashboardViewModel"
Cohesion: 0.22
Nodes (5): DashboardHour, DashboardViewModel, DashboardTests, FixedClock, SingleUpdate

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
Cohesion: 0.06
Nodes (37): ascii_text(), draw_car_top(), _polys(), render_background(), render_sample(), assign_cars(), _barrier_cabinet(), build_schedule() (+29 more)

### Community 62 - "TokenService.cs"
Cohesion: 0.14
Nodes (6): ClaimsPrincipalExtensions, JwtOptions, Audience, ExpiresMinutes, Issuer, Key

### Community 63 - "TariffViewModel"
Cohesion: 0.08
Nodes (15): SaveTariff, Tariff, TariffConfiguration, TariffHistoryEntry, TariffPricing, TariffDraft, Id, TariffViewModel (+7 more)

### Community 64 - "Acik ve koyu tema eksiksiz destegi"
Cohesion: 0.12
Nodes (12): Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css), src/components/loader/CarLoader.css, frontend index.html uygulama kabugu (+4 more)

### Community 65 - "react"
Cohesion: 0.06
Nodes (42): evKey(), GateRow(), isToday(), RecentGateEvents(), AnimatedNumber(), HomeHero(), LiveLotCard(), OccupancyRing() (+34 more)

### Community 66 - "Dtos.cs"
Cohesion: 0.08
Nodes (20): ReportsController, AgentHeartbeat, AgentStatusDto, DailyOccupancyDto, DemoDataResultDto, HeartbeatRequest, HourlyOccupancyDto, OccupancyReportDto (+12 more)

### Community 67 - "cameras"
Cohesion: 0.11
Nodes (17): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+9 more)

### Community 68 - "ErrorHandlingMiddleware"
Cohesion: 0.13
Nodes (5): ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyAttribute, VisionApiKeyFilter, OtoparkSistemi.Api.Middleware

### Community 69 - "ApiClient"
Cohesion: 0.10
Nodes (10): AbandonedSettings, ApiClient, ErrorResponse, TariffSettings, ApiClientTests, TestHandler, TestTokenStore, RememberMe (+2 more)

### Community 70 - "ReadingOutcome"
Cohesion: 0.40
Nodes (5): ReadingOutcome, Denied, Open, Payment, Pending

### Community 71 - "package.json"
Cohesion: 0.17
Nodes (11): bootstrap-icons@^1.13.1, @gsap/react@^2.1.2, description, engines, node, name, private, type (+3 more)

### Community 72 - "karakter_okuma"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 73 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 74 - "UserControl"
Cohesion: 0.12
Nodes (16): Note, Request.FullName, Request.Id, Selected.Request.Email, Selected.Request.Message, Selected.Request.Plate, Statuses, UserControl (+8 more)

### Community 75 - "UserControl"
Cohesion: 0.06
Nodes (34): Barriers, Cameras, CanOpenManually, Confidence, DataError, Direction, Feedback, HasError (+26 more)

### Community 76 - "OtoparkSistemi.Desktop.Core.Api"
Cohesion: 0.09
Nodes (4): OtoparkSistemi.Desktop.Core.Api, OtoparkSistemi.Desktop.Core.ViewModels, OtoparkSistemi.Desktop.Tests, TariffHistoryRow

### Community 77 - "Otopark Sistemi masaüstü uygulaması"
Cohesion: 0.20
Nodes (8): Bağlantı, Masaüstü API entegrasyonu, Sözleşme farkları, Ayarlar, Derleme, test ve dağıtım, Ekranlar, Kurulum, Otopark Sistemi masaüstü uygulaması

### Community 78 - "UserControl"
Cohesion: 0.12
Nodes (17): BooleanVisibility, DemoAccounts, ErrorMessage, IsBusy, RememberMe, ViewportHeight, EmailInput, EmailLabel (+9 more)

### Community 79 - "SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi"
Cohesion: 0.18
Nodes (14): Training agent (Roboflow, YOLOv8, ONNX, B1), Sayfa -> use-case eslemesi (UC-01..UC-17), Vite proxy (/api, /hubs, /vision), SharkPark Web Arayuzu (frontend README), docs/AJANLAR.md (modul/ekip dagilimi), docs/API_SOZLESMESI.md (tek dogru kaynak), backend (ASP.NET Core 10, EF Core, SignalR, JWT), Veritabani: SQLite varsayilan / PostgreSQL 17 (+6 more)

### Community 80 - "Demo / Simulasyon Test Rehberi"
Cohesion: 0.14
Nodes (18): DbSeeder.cs (GAZI cep kodlari A01-C08), Demo kameralari (6_demo_baslat.bat, cameras.demo.yaml, CAMERAS_FILE), tools/demo_uret.py demo icerik uretici, Engelli cep ihlali tespiti (A02, 06 ENG 061), Uctan uca demo senaryosu (simulator.py --scenario full-demo, 26 kontrol), Demo / Simulasyon Test Rehberi, Kamera Testi plaka tanima testi (fotograf yukleme), Plakayla giris-cikis LPR zinciri (POST /api/vision/plate-events) (+10 more)

### Community 81 - "YolTarifi.jsx"
Cohesion: 0.28
Nodes (13): ACTIVE_RES, hasLocation(), YolTarifi(), DEMO_STARTS, fetchRoute(), formatDistance(), formatTravelTime(), getCurrentPosition() (+5 more)

### Community 82 - "postgres"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 83 - "ReportsViewModel"
Cohesion: 0.13
Nodes (15): ReportRange, Custom, Month, Today, Week, ReportRangeOption, ReportsViewModel, From (+7 more)

### Community 85 - "PrivacyRequest"
Cohesion: 0.10
Nodes (22): PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note, Plate (+14 more)

### Community 86 - "Dashboard.jsx"
Cohesion: 0.07
Nodes (71): generateDemoData(), getAdminLots(), updateLot(), updateSlot(), cashPayment(), getActiveSessions(), getBackendAgents(), getGateEvents() (+63 more)

### Community 88 - "ParkingSession"
Cohesion: 0.02
Nodes (102): AuditLog, Action, CreatedAt, Details, Id, IpAddress, UserEmail, ParkingSession (+94 more)

### Community 89 - "UserControl"
Cohesion: 0.12
Nodes (14): ExportFile, ExportStatus, UserControl, Action, Actor, At, Date, Details (+6 more)

### Community 90 - "Database schema (EF Core Entities.cs, EnsureCreated)"
Cohesion: 0.17
Nodes (11): AppDbContext (UTC converters), DbSeeder + LotLayouts.Row (map generation), LotHelpers (LotDefaults.DefaultLotCode = GAZI), SchemaGuard (old schema detection), Seed lots (GAZI, MERKEZ, AVM, HASTANE), Database schema (EF Core Entities.cs, EnsureCreated), Tables (Users, Vehicles, Zones, ParkingSlots, ParkingSessions, Reservations, Payments, GateEvents, ...), Lot locations latitude/longitude (v3) (+3 more)

### Community 91 - "GateService (entry/exit decision)"
Cohesion: 0.20
Nodes (10): GateService (entry/exit decision), ParkingHub (SignalR /hubs/parking, operators group), ParkingService (occupancy/recommendation/locate), PermitService (+ PermitRules), Disabled-slot violation detection, DisabledPermit, MapDecor (road, entry, exit, building, elevator, label), Multi-lot and disabled parking (v2, section 11) (+2 more)

### Community 92 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, bootstrap@^5.3.6, chart.js@^4.4.9, gsap@^3.13.0, lucide-react@^1.84.0, motion@^14.14.0, react@^19.1.0, react-chartjs-2@^5.3.0 (+7 more)

### Community 93 - "http"
Cohesion: 0.18
Nodes (10): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, launchUrl, profiles (+2 more)

### Community 94 - "Skeleton.jsx"
Cohesion: 0.54
Nodes (6): Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText(), Status()

### Community 95 - "QueueView.xaml.cs"
Cohesion: 0.10
Nodes (8): OtoparkSistemi.Desktop.Controls, OtoparkSistemi.Desktop.Views, Card, LotStructureView, ManualView, MapView, RecentView, TariffView

### Community 96 - "RecentViewModel"
Cohesion: 0.30
Nodes (5): OperationRow, RecentViewModel, Sources, UseMock, SourceOption

### Community 97 - "officeCommands.js"
Cohesion: 0.43
Nodes (7): findLot(), has(), HELP_TEXT, normalizeTr(), parseCommand(), parseFloor(), TR_MAP

### Community 98 - "BaseCameraAgent"
Cohesion: 0.09
Nodes (5): BaseCameraAgent, is_file_source(), mask_source(), StillImageCapture, StillImageTests

### Community 99 - "test_agents.py"
Cohesion: 0.06
Nodes (13): parse_source(), GateAgent, is_image_file(), VoteResult, levenshtein(), VehicleDetector, YoloModel, SourceTests (+5 more)

### Community 100 - "ObservableObject"
Cohesion: 0.21
Nodes (7): OtoparkSistemi.Desktop.Core.Navigation, INavigationService, CurrentViewModel, NavigationService, CurrentViewModel, NavigationServiceTests, TestViewModel

### Community 101 - "FeeCalculator (pure fee calculation)"
Cohesion: 0.29
Nodes (6): Backend xUnit tests (SQLite in-memory), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, POST /api/payments/pay (Mock iyzico sandbox)

### Community 102 - "UserControl"
Cohesion: 0.29
Nodes (6): IsRaised, TimingLabel, UserControl, StateLabel, Title, BarrierSimulatorControl

### Community 103 - "DashboardAlert"
Cohesion: 0.33
Nodes (5): DashboardAlert, DashboardDestination, Abandoned, Map, Queue

### Community 104 - "AbandonedRow"
Cohesion: 0.50
Nodes (4): AbandonedRow, Due, Entry, Overdue

### Community 105 - "PageHeader"
Cohesion: 0.08
Nodes (53): createTariff(), createUser(), deleteTariff(), deleteUser(), getAbandoned(), getAuditLogs(), getOccupancyReport(), getRevenueReport() (+45 more)

### Community 106 - "RealtimeNotifier.cs"
Cohesion: 0.17
Nodes (3): SchemaInfo, ParkingHub, OtoparkSistemi.Api.Hubs

### Community 107 - "UserControl"
Cohesion: 0.10
Nodes (15): ActiveTool, ConnectionLabel, ConnectionState, DismissNoticeCommand, OperatorNotice, Pages, SelectedPage, SelectedPage.Label (+7 more)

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
Nodes (15): Fee, Sources, Spot, UserControl, Actor, Date, Entry, Exit (+7 more)

### Community 123 - "CityMap.jsx"
Cohesion: 0.24
Nodes (10): leaflet@^1.9.4, react-leaflet@^5.0.0, ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon (+2 more)

### Community 124 - "ResourceDictionary"
Cohesion: 0.29
Nodes (6): Busy, ResourceDictionary, Surface, Error, Label, Border

### Community 125 - "IReadOnlyList"
Cohesion: 0.09
Nodes (14): CameraAgent, OperationSource, Camera, Manual, Unknown, ParkingLotSummary, ParkingViolation, RecentOperation (+6 more)

### Community 129 - "RefreshPart"
Cohesion: 0.33
Nodes (6): RefreshPart, Alerts, All, Capacity, None, Reports

### Community 130 - "AuditLogViewModel"
Cohesion: 0.26
Nodes (3): CsvText, AuditLogViewModel, AuditRow

### Community 131 - "ErrorBoundary"
Cohesion: 0.22
Nodes (3): ErrorBoundary, ErrorFallback(), VARIANTS

### Community 132 - "UsersView.OnSave"
Cohesion: 0.14
Nodes (10): CurrentViewModel, Password, OtoparkSistemi.Desktop, Window, Title, MainWindow, Window, Email (+2 more)

### Community 133 - "UsersViewModel"
Cohesion: 0.09
Nodes (21): AdminUser, CreateUser, UpdateUser, UserRole, Admin, Driver, Operator, Account (+13 more)

### Community 134 - "PrivacyViewModel"
Cohesion: 0.13
Nodes (16): PrivacyRequest, PrivacyRequestStatus, Open, Rejected, Resolved, PrivacyRequestType, Delete, Info (+8 more)

### Community 135 - "Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)"
Cohesion: 0.33
Nodes (5): src/api/*.js cagrilari, ParkingMap3D / introScene / carFleet 3D sahne, useParkingHub / useParkingLive hooks, api/client.js fetch sarmalayici (JWT, 401 -> cikis), AuthContext / ProtectedRoute (rol bazli)

### Community 136 - "theme.js"
Cohesion: 0.19
Nodes (11): 1. Veri, canlı akış ve 3D mantığına dokunma, 2. Animasyonlar: tek kaynak `src/utils/motion.js`, 3. Açık ve koyu tema eksiksiz desteklenir, UI modernizasyonu — frontend kuralları, applyTheme(), currentTheme(), DEFAULT_THEME, storedTheme() (+3 more)

### Community 137 - "scripts"
Cohesion: 0.50
Nodes (4): scripts, build, dev, preview

### Community 138 - "AggregateReport"
Cohesion: 0.08
Nodes (19): AggregateReport, DailyPlot, From, HourlyPlot, IsMock, Methods, Occupancy, PeriodLabel (+11 more)

### Community 139 - "CreatedStaffCredential"
Cohesion: 0.67
Nodes (3): CreatedStaffCredential, Email, Password

### Community 140 - "ReportPlotControl"
Cohesion: 0.26
Nodes (5): Chart, UserControl, Title, ReportPlotControl, CartesianChart

### Community 142 - "SidebarItem"
Cohesion: 0.08
Nodes (22): GroupName, IsSelected, Value, Root, UserControl, Icon, Label, SidebarItem (+14 more)

### Community 143 - "sys"
Cohesion: 0.06
Nodes (38): collect(), label_for(), main(), split_items(), char_accuracy(), main(), print_summary(), read_label_csv() (+30 more)

### Community 144 - "format_display"
Cohesion: 0.07
Nodes (14): candidates(), _convert(), correct(), format_display(), is_valid(), iter_all_city_codes(), normalize(), PlateCorrection (+6 more)

### Community 148 - "devDependencies"
Cohesion: 0.40
Nodes (5): devDependencies, vite@^6.3.5, @vitejs/plugin-react@^4.5.0, vite, @vitejs/plugin-react

### Community 149 - "BarrierPanelViewModel"
Cohesion: 0.08
Nodes (16): BarrierPanelViewModel, CanOpenManually, Entry, Exit, BarrierPhase, Closed, Closing, Open (+8 more)

## Knowledge Gaps
- **881 isolated node(s):** `Now`, `Users`, `Vehicles`, `ParkingLots`, `Zones` (+876 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1535 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Windows masaüstü uygulaması` connect `ApiException` to `Task`?**
  _High betweenness centrality (0.263) - this node is a cross-community bridge._
- **Are the 16 inferred relationships involving `MockApiClient` (e.g. with `BarrierTests.LiveCommandUsesCaptureTimeAndOnlyOpensTheMatchingLaneAndLot()` and `BarrierTests.ManualOpeningRequiresAReasonAndRecordsAuditWithoutCreatingAPassage()`) actually correct?**
  _`MockApiClient` has 16 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Now`, `Users`, `Vehicles` to the rest of the system?**
  _881 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `recognizer.py` be split into smaller, more focused modules?**
  _Cohesion score 0.09246088193456614 - nodes in this community are weakly interconnected._
- **Why does `OtoparkSistemi çalışma kuralları` connect `ApiException` to `theme.js`?**
  _High betweenness centrality (0.263) - this node is a cross-community bridge._
- **Should `Fact` be split into smaller, more focused modules?**
  _Cohesion score 0.051490037030506086 - nodes in this community are weakly interconnected._
- **Why does `UI modernizasyonu — frontend kuralları` connect `theme.js` to `ApiException`, `format.js`?**
  _High betweenness centrality (0.262) - this node is a cross-community bridge._
# Graph Report - OtoparkSistemi  (2026-12-01)

## Corpus Check
- 328 files · ~186,006 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 61 file(s) not represented in the graph (top: .css 33, (none) 11, .bat 10)

## Summary
- 3930 nodes · 11563 edges · 144 communities (126 shown, 18 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 933 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bb50917d`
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
- CancellationToken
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
- AuditService.LogAsync
- SharedWebcamReader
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
- Tanitim3D.jsx
- admin.js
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
- schemas.py
- Acik ve koyu tema eksiksiz destegi
- theme.js
- SlotAssignmentService.AssignAsync
- cameras
- ErrorHandlingMiddleware
- ApiClient
- CameraViewModel
- PaymentService.PayAsync
- karakter_okuma
- cameras
- OtoparkSistemi.Api.Dtos
- UserControl
- OtoparkSistemi.Desktop.Core.Api
- ParkingSlot
- UserControl
- SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi
- Demo / Simulasyon Test Rehberi
- TimeProvider
- postgres
- DisabledPermit
- Editor
- AracimNerede.jsx
- react
- RecentViewModel
- MockApiClient.GetRevenueReportAsync
- MockApiClient.GetActiveSessionsAsync
- Database schema (EF Core Entities.cs, EnsureCreated)
- GateService (entry/exit decision)
- package.json
- http
- Subscription
- QueueView.xaml.cs
- DashboardViewModel
- CityMap.jsx
- TestDb
- AgentManager
- App.xaml.cs
- UserControl
- main.jsx
- tr_plate.py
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
- CameraView
- ResourceDictionary
- IReadOnlyList
- Colors.xaml
- Typography.xaml
- SystemSettings
- Dtos.cs
- Helpers.cs
- ParkingMap.jsx
- dependencies
- GateService.ProcessAsync
- ObservableObject
- Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)
- UI modernizasyonu — frontend kuralları
- Skeleton.jsx
- PlateImageConverter
- RefreshPart
- devDependencies
- scripts
- .__init__

## God Nodes (most connected - your core abstractions)
1. `MockApiClient` - 96 edges
2. `AppDbContext` - 72 edges
3. `react` - 71 edges
4. `ErrorAlert()` - 59 edges
5. `ApiClient` - 58 edges
6. `PageHeader()` - 50 edges
7. `PlateBadge()` - 50 edges
8. `IApiClient` - 48 edges
9. `ParkingLot` - 46 edges
10. `ParkingService` - 44 edges

## Surprising Connections (you probably didn't know these)
- `Windows masaüstü uygulaması` --references--> `IApiClient`  [INFERRED]
  AGENTS.md → desktop/OtoparkSistemi.Desktop.Core/Api/IApiClient.cs
- `Windows masaüstü uygulaması` --references--> `IRealtimeService`  [INFERRED]
  AGENTS.md → desktop/OtoparkSistemi.Desktop.Core/Api/IRealtimeService.cs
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

## Communities (144 total, 18 thin omitted)

### Community 0 - "DateTime"
Cohesion: 0.16
Nodes (10): ReservationsController, SlotType, Disabled, Standard, ReservationDto, ReservationQuoteDto, ReservationQuoteRequest, ReservationSlotOptionDto (+2 more)

### Community 1 - "Fact"
Cohesion: 0.09
Nodes (10): CardDto, CreateReservationRequest, PayRequest, GateInput, GateServiceTests, GoodCard, LotLocationTests, MultiLotAndPermitTests (+2 more)

### Community 2 - "App.jsx"
Cohesion: 0.06
Nodes (61): setUnauthorizedHandler(), TOKEN_KEY, USER_KEY, App(), NotFound(), AuthContext, AuthProvider(), isTokenExpired() (+53 more)

### Community 3 - "test_ocr_utils.py"
Cohesion: 0.05
Nodes (25): assemble_characters(), BaseOcr, build_ocr(), choose_best(), EasyOcrEngine, group_lines(), load_char_classes(), NullOcr (+17 more)

### Community 4 - "AjanOfisi.jsx"
Cohesion: 0.06
Nodes (70): api, API_URL, ApiError, emitServerStatus(), extractMessage(), getToken(), parseBody(), qs() (+62 more)

### Community 5 - "occupancy.py"
Cohesion: 0.07
Nodes (15): compute_slot_ratios(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotLayout, SlotObservation (+7 more)

### Community 6 - "IReadOnlyList"
Cohesion: 0.11
Nodes (17): Floor, MapDecoration, ParkingLayout, ParkingLot, PaymentStatus, Failed, Success, SessionStatus (+9 more)

### Community 7 - "CancellationToken"
Cohesion: 0.12
Nodes (10): OperatorController, ParkingController, SubscriptionsController, GateDecisionResponse, LotSummaryDto, ManualPlateRequest, SessionDto, SubscriptionDto (+2 more)

### Community 8 - "format.js"
Cohesion: 0.10
Nodes (33): createPermit(), getPermits(), getPrivacyRequests(), updatePermit(), updatePrivacyRequest(), ACTION_INFO, dateToIso(), EngelliIzinleri() (+25 more)

### Community 9 - "UserControl"
Cohesion: 0.05
Nodes (42): ActivateCommand, DataContext.InspectCommand, Decor, Detail.EntryTime.LocalDateTime, Detail.Plate, Floors, H, IsFlashing (+34 more)

### Community 10 - "AppException.BadRequest"
Cohesion: 0.12
Nodes (17): VehiclesController, PermitsController, PermitStatus, Approved, Pending, Rejected, Revoked, AdminCreatePermitRequest (+9 more)

### Community 11 - "Rezervasyon.jsx"
Cohesion: 0.12
Nodes (36): addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits(), getMyReservations(), getMySessions() (+28 more)

### Community 12 - "ParkingService"
Cohesion: 0.08
Nodes (18): VisionController, ViolationStatus, FalseAlarm, Open, Resolved, LayoutZoneDto, LotLayoutDto, ResolveViolationRequest (+10 more)

### Community 13 - "ErrorAlert"
Cohesion: 0.10
Nodes (55): 4. Küçük bileşenler ve modüler CSS, getAdminLots(), getAuditLogs(), updateLot(), updateSlot(), getLots(), getPublicTariffs(), DateRangeBar() (+47 more)

### Community 14 - "SubscriptionService"
Cohesion: 0.09
Nodes (17): SessionsController, AdminSubscriptionsController, SubscriptionPlan, Monthly, Yearly, CreateSubscriptionRequest, SubscriptionPlanDto, SubscriptionReportDto (+9 more)

### Community 15 - "PlateVoter"
Cohesion: 0.10
Nodes (11): _banner(), GateAgent, PlateVoter, Reading, VoteResult, FakeRecognizer, VideoLoopTests, VideoLoopTests (+3 more)

### Community 16 - "db"
Cohesion: 0.04
Nodes (47): build, container_name, depends_on, environment, ports, profiles, condition, container_name (+39 more)

### Community 17 - "AgentManager"
Cohesion: 0.08
Nodes (10): AgentManager, load_camera_config(), _read_env_file(), Settings, _to_bool(), ModelRegistry, ManagerTests, SettingsTests (+2 more)

### Community 18 - "ErrorAlert"
Cohesion: 0.15
Nodes (32): assignSlot(), cashPayment(), checkPermit(), getActiveSessions(), getSlotDetail(), manualEntry(), manualExit(), resolveReview() (+24 more)

### Community 19 - "numpy"
Cohesion: 0.06
Nodes (7): is_image_file(), _cuda_available(), LayoutNotFound, PlateDetector, VehicleDetector, YoloModel, PlateModelSmokeTest

### Community 20 - "main.py"
Cohesion: 0.05
Nodes (33): run_end_to_end(), utc_now_iso(), get_settings(), _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_layouts() (+25 more)

### Community 21 - "MockApiClient"
Cohesion: 0.07
Nodes (25): IApiClient, AdminUser, AuditLog, CreateUser, PrivacyRequest, PrivacyRequestStatus, Open, Rejected (+17 more)

### Community 22 - "DateTimeOffset"
Cohesion: 0.12
Nodes (18): GateChanged, BarrierCommand, GateDecision, Allowed, Denied, PendingReview, GateEvent, GateResult (+10 more)

### Community 23 - "ColorVehicleDetector"
Cohesion: 0.12
Nodes (6): ColorVehicleDetector, VehicleDetection, FakeVehicles, DemoContentTests, _load_demo_uret(), _detect()

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.07
Nodes (33): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+25 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.17
Nodes (5): OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "useToast"
Cohesion: 0.09
Nodes (40): resolveViolation(), applySubscription(), getMySubscriptions(), getSubscriptionPlans(), getSubscriptionReport(), getSubscriptions(), updateSubscription(), withdrawSubscription() (+32 more)

### Community 27 - "MockPaymentProvider.ChargeAsync"
Cohesion: 0.08
Nodes (19): Tariff, Id, IsActive, MaxMinutes, MinMinutes, Name, Price, FeeCalculator (+11 more)

### Community 28 - "LayoutRegistry"
Cohesion: 0.12
Nodes (7): LayoutEntry, LayoutRegistry, _lot_from_id(), KrokiToolTests, RegistryTests, SampleSceneTests, _tool()

### Community 29 - "BackendClient"
Cohesion: 0.08
Nodes (12): parse_source(), OccupancyAgent, BackendClient, build_plate_event(), _error_message(), MockBackend, GateAgentTests, OccupancyAgentTests (+4 more)

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.22
Nodes (18): plateTexture(), randomSeed(), buildCars(), buildSlots(), buildStatic(), canvasTexture(), disposeGroup(), easeIn() (+10 more)

### Community 31 - "BarrierPanelViewModel"
Cohesion: 0.09
Nodes (15): BarrierPanelViewModel, CanOpenManually, Entry, Exit, BarrierPhase, Closed, Closing, Open (+7 more)

### Community 32 - "AuditService.LogAsync"
Cohesion: 0.09
Nodes (19): AdminController, Now, PrivacyController, UserRole, Admin, Driver, Operator, AdminUserDto (+11 more)

### Community 33 - "SharedWebcamReader"
Cohesion: 0.07
Nodes (7): _is_windows(), open_webcam(), SharedWebcam, SharedWebcamReader, FakeCap, SharedWebcamTests, wait_for()

### Community 34 - "API contract (single source of truth)"
Cohesion: 0.10
Nodes (24): AgentStatusStore, DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), ReportService, ReservationService, Project agents / module distribution, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting) (+16 more)

### Community 35 - "User"
Cohesion: 0.07
Nodes (27): AuditLog, Action, CreatedAt, Details, Id, IpAddress, UserEmail, User (+19 more)

### Community 36 - "simulator.py"
Cohesion: 0.13
Nodes (8): _lin_to_srgb(), load_model(), manifest(), pick_car(), render(), _srgb_to_lin(), load_frame(), main()

### Community 37 - "ShellViewModel"
Cohesion: 0.06
Nodes (26): LoginResponse, User, MockRealtimeService, LoginViewModel, DemoAccounts, UseMock, ShellViewModel, ActiveTool (+18 more)

### Community 38 - "ManualViewModel"
Cohesion: 0.11
Nodes (7): ParkingLotSummary, ManualViewModel, CanUsePos, OperatorTool, SessionToken, QueueViewModel, UseMock

### Community 39 - "Zone"
Cohesion: 0.09
Nodes (29): DbSeeder, LotLayouts, ParkingLot, Address, Code, CreatedAt, DecorJson, Description (+21 more)

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.09
Nodes (13): CARS, decodePng(), findPalette(), flatten(), here, HEROES, loader, manifest (+5 more)

### Community 41 - "introScene.js"
Cohesion: 0.14
Nodes (25): three@^0.186.0, carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), loadFleet(), MODEL_WEIGHTS, PAINT_TOTAL (+17 more)

### Community 42 - "ErrorBoundary"
Cohesion: 0.22
Nodes (3): ErrorBoundary, ErrorFallback(), VARIANTS

### Community 43 - "ortak.py"
Cohesion: 0.06
Nodes (38): collect(), label_for(), main(), split_items(), char_accuracy(), main(), print_summary(), read_label_csv() (+30 more)

### Community 44 - "UserControl"
Cohesion: 0.08
Nodes (25): ApproveCommand, PlateImage, CreatedAt.LocalDateTime, Items, Items.Count, NewItemsNotice, PlateRead, RejectCommand (+17 more)

### Community 45 - "AppDbContext"
Cohesion: 0.09
Nodes (19): AppDbContext, AuditLogs, DisabledPermits, GateEvents, ParkingLots, ParkingSessions, ParkingSlots, Payments (+11 more)

### Community 46 - "GateEvent"
Cohesion: 0.09
Nodes (22): GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee, FormatValid (+14 more)

### Community 47 - "SignalRRealtimeService.WatchAsync"
Cohesion: 0.12
Nodes (16): AgentsChanged, IRealtimeService, ParkingUpdate, RealtimeConnectionChanged, RealtimeState, Connected, Connecting, Disconnected (+8 more)

### Community 48 - "UserControl"
Cohesion: 0.08
Nodes (24): ActiveSession, AssignCommand, CanUsePos, CashCommand, Code, EnterCommand, ExitCommand, FindCommand (+16 more)

### Community 49 - "FullDemoScenario"
Cohesion: 0.09
Nodes (9): is_valid(), ValidityTests, FullDemoScenario, garble(), Http, LotState, now_iso(), random_plate() (+1 more)

### Community 50 - "ParkingSession"
Cohesion: 0.09
Nodes (23): ParkingSession, EntryTime, ExitTime, Fee, Id, IsDisabledPermit, IsManualEntry, IsPaid (+15 more)

### Community 51 - "Tanitim3D.jsx"
Cohesion: 0.18
Nodes (16): HERO_PLATE, PHASES, TARGET_SLOT, NasilCalisir(), Tanitim3D, applyHud(), fadeCard(), fmtHour() (+8 more)

### Community 52 - "admin.js"
Cohesion: 0.19
Nodes (19): createTariff(), createUser(), deleteTariff(), deleteUser(), getSettings(), getTariffs(), getUsers(), updateSettings() (+11 more)

### Community 53 - "StatTile"
Cohesion: 0.07
Nodes (24): Tag, Value, Root, UserControl, Detail, Title, StatTile, Detail (+16 more)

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

### Community 63 - "schemas.py"
Cohesion: 0.18
Nodes (12): AgentInfo, CamelModel, ErrorResponse, HealthResponse, LayoutSummary, ModelsHealth, OccupancyAnalyzeResponse, OccupancyPayload (+4 more)

### Community 64 - "Acik ve koyu tema eksiksiz destegi"
Cohesion: 0.14
Nodes (11): Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css), src/components/loader/CarLoader.css, frontend index.html uygulama kabugu (+3 more)

### Community 65 - "theme.js"
Cohesion: 0.24
Nodes (8): ThemeToggle(), applyTheme(), currentTheme(), DEFAULT_THEME, storedTheme(), THEME_EVENT, THEME_KEY, useTheme()

### Community 66 - "SlotAssignmentService.AssignAsync"
Cohesion: 0.18
Nodes (6): SlotDetailDto, AppException, StatusCode, SlotAssignmentService, UtcNow, SlotAssignmentTests

### Community 67 - "cameras"
Cohesion: 0.11
Nodes (17): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+9 more)

### Community 68 - "ErrorHandlingMiddleware"
Cohesion: 0.18
Nodes (4): ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyFilter, OtoparkSistemi.Api.Middleware

### Community 69 - "ApiClient"
Cohesion: 0.11
Nodes (8): ApiException, StatusCode, IAccessTokenStore, DpapiTokenStore, ApiClientTests, TestHandler, TestTokenStore, RememberMe

### Community 70 - "CameraViewModel"
Cohesion: 0.12
Nodes (12): CameraChoice, CameraReading, LocalTime, CameraViewModel, Barriers, LastReading, Stream, ReadingOutcome (+4 more)

### Community 71 - "PaymentService.PayAsync"
Cohesion: 0.19
Nodes (8): PaymentsController, LocateDto, PaymentQuoteDto, PaymentResultDto, TimeHelper, ChargeInfo, PaymentService, Now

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
Cohesion: 0.12
Nodes (3): OtoparkSistemi.Desktop.Core.Api, OtoparkSistemi.Desktop.Core.ViewModels, OtoparkSistemi.Desktop.Tests

### Community 77 - "ParkingSlot"
Cohesion: 0.08
Nodes (25): ParkingSlot, Code, Confidence, Id, IsActive, IsOccupied, MapH, MapW (+17 more)

### Community 78 - "UserControl"
Cohesion: 0.12
Nodes (17): BooleanVisibility, DemoAccounts, Email, ErrorMessage, IsBusy, RememberMe, ViewportHeight, EmailInput (+9 more)

### Community 79 - "SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi"
Cohesion: 0.18
Nodes (14): Training agent (Roboflow, YOLOv8, ONNX, B1), Sayfa -> use-case eslemesi (UC-01..UC-17), Vite proxy (/api, /hubs, /vision), SharkPark Web Arayuzu (frontend README), docs/AJANLAR.md (modul/ekip dagilimi), docs/API_SOZLESMESI.md (tek dogru kaynak), backend (ASP.NET Core 10, EF Core, SignalR, JWT), Veritabani: SQLite varsayilan / PostgreSQL 17 (+6 more)

### Community 80 - "Demo / Simulasyon Test Rehberi"
Cohesion: 0.16
Nodes (15): DbSeeder.cs (GAZI cep kodlari A01-C08), Demo kameralari (6_demo_baslat.bat, cameras.demo.yaml, CAMERAS_FILE), tools/demo_uret.py demo icerik uretici, Engelli cep ihlali tespiti (A02, 06 ENG 061), Uctan uca demo senaryosu (simulator.py --scenario full-demo, 26 kontrol), Demo / Simulasyon Test Rehberi, Kamera Testi plaka tanima testi (fotograf yukleme), Plakayla giris-cikis LPR zinciri (POST /api/vision/plate-events) (+7 more)

### Community 81 - "TimeProvider"
Cohesion: 0.11
Nodes (11): DataRetentionWorker, ReservationExpiryWorker, AuthController, DemoDataResultDto, LoginRequest, LoginResponse, RegisterRequest, UserDto (+3 more)

### Community 82 - "postgres"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 83 - "DisabledPermit"
Cohesion: 0.15
Nodes (13): DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate, ReviewedAt (+5 more)

### Community 85 - "AracimNerede.jsx"
Cohesion: 0.29
Nodes (13): getLotLayout(), getRecommendation(), getSlots(), getSummary(), getZones(), locateVehicle(), Reveal(), RevealItem() (+5 more)

### Community 86 - "react"
Cohesion: 0.06
Nodes (48): evKey(), GateRow(), isToday(), RecentGateEvents(), AnimatedNumber(), HomeHero(), LiveLotCard(), OccupancyRing() (+40 more)

### Community 87 - "RecentViewModel"
Cohesion: 0.16
Nodes (10): OperationSource, Camera, Manual, Unknown, RecentOperation, OperationRow, RecentViewModel, Sources (+2 more)

### Community 88 - "MockApiClient.GetRevenueReportAsync"
Cohesion: 0.17
Nodes (14): DemoPayment, PaymentMethod, Card, Cash, DailyOccupancy, HourlyOccupancy, OccupancyReport, ReportPeriod (+6 more)

### Community 89 - "MockApiClient.GetActiveSessionsAsync"
Cohesion: 0.17
Nodes (4): ParkingSession, ParkingSummary, FixedClock, MockApiClientTests

### Community 90 - "Database schema (EF Core Entities.cs, EnsureCreated)"
Cohesion: 0.17
Nodes (11): AppDbContext (UTC converters), DbSeeder + LotLayouts.Row (map generation), LotHelpers (LotDefaults.DefaultLotCode = GAZI), SchemaGuard (old schema detection), Seed lots (GAZI, MERKEZ, AVM, HASTANE), Database schema (EF Core Entities.cs, EnsureCreated), Tables (Users, Vehicles, Zones, ParkingSlots, ParkingSessions, Reservations, Payments, GateEvents, ...), Lot locations latitude/longitude (v3) (+3 more)

### Community 91 - "GateService (entry/exit decision)"
Cohesion: 0.20
Nodes (10): GateService (entry/exit decision), ParkingHub (SignalR /hubs/parking, operators group), ParkingService (occupancy/recommendation/locate), PermitService (+ PermitRules), Disabled-slot violation detection, DisabledPermit, MapDecor (road, entry, exit, building, elevator, label), Multi-lot and disabled parking (v2, section 11) (+2 more)

### Community 92 - "package.json"
Cohesion: 0.17
Nodes (11): chart.js@^4.4.9, @gsap/react@^2.1.2, description, engines, node, name, private, type (+3 more)

### Community 93 - "http"
Cohesion: 0.18
Nodes (10): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, launchUrl, profiles (+2 more)

### Community 94 - "Subscription"
Cohesion: 0.09
Nodes (23): Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId, Note (+15 more)

### Community 95 - "QueueView.xaml.cs"
Cohesion: 0.08
Nodes (12): IsRaised, StateLabel, TimingLabel, OtoparkSistemi.Desktop.Controls, OtoparkSistemi.Desktop.Views, UserControl, Title, BarrierSimulatorControl (+4 more)

### Community 96 - "DashboardViewModel"
Cohesion: 0.24
Nodes (6): DashboardAlert, DashboardDestination, Map, Queue, DashboardHour, DashboardViewModel

### Community 97 - "CityMap.jsx"
Cohesion: 0.24
Nodes (10): leaflet@^1.9.4, react-leaflet@^5.0.0, ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon (+2 more)

### Community 98 - "TestDb"
Cohesion: 0.11
Nodes (10): ManualTimeProvider, TestDb, Clock, Db, Gate, Now, Parking, Payments (+2 more)

### Community 99 - "AgentManager"
Cohesion: 0.09
Nodes (5): BaseCameraAgent, is_file_source(), mask_source(), StillImageCapture, StillImageTests

### Community 100 - "App.xaml.cs"
Cohesion: 0.08
Nodes (10): CurrentViewModel, OtoparkSistemi.Desktop, OtoparkSistemi.Desktop.Services, OtoparkSistemi.Desktop.Core.Navigation, OtoparkSistemi.Desktop.Core.Camera, Application, App, Window (+2 more)

### Community 101 - "UserControl"
Cohesion: 0.15
Nodes (12): GroupName, IsSelected, Root, UserControl, Icon, Label, SidebarItem, GroupName (+4 more)

### Community 102 - "main.jsx"
Cohesion: 0.13
Nodes (11): bootstrap@^5.3.6, bootstrap-icons@^1.13.1, @fontsource-variable/jetbrains-mono@^5.3.0, react-dom@^19.1.0, ToastItem(), ToastProvider(), splash, bootstrap (+3 more)

### Community 103 - "tr_plate.py"
Cohesion: 0.09
Nodes (11): candidates(), _convert(), correct(), iter_all_city_codes(), levenshtein(), normalize(), PlateCorrection, split_plate() (+3 more)

### Community 104 - "FeeCalculator (pure fee calculation)"
Cohesion: 0.29
Nodes (6): Backend xUnit tests (SQLite in-memory), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, POST /api/payments/pay (Mock iyzico sandbox)

### Community 105 - "Dashboard.jsx"
Cohesion: 0.11
Nodes (30): generateDemoData(), getAbandoned(), getOccupancyReport(), getRevenueReport(), getBackendAgents(), getGateEvents(), getReviewQueue(), getViolations() (+22 more)

### Community 106 - "RealtimeNotifier.cs"
Cohesion: 0.17
Nodes (3): SchemaInfo, ParkingHub, OtoparkSistemi.Api.Hubs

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
Nodes (18): Abandoned, Action, Alerts, Alerts.Count, ChartDate, ChartNote, DataContext.OpenAlertCommand, FreeSpots (+10 more)

### Community 111 - "Favicon (Parking P Logo)"
Cohesion: 0.67
Nodes (4): Brand Red Rounded Square (#e0091f), C2PA Content Credentials Manifest (Claude-provided), Favicon (Parking P Logo), White Stroked 'P' Parking Glyph

### Community 112 - "UserControl"
Cohesion: 0.12
Nodes (15): Actor, Date, Fee, Rows, Rows.Count, Sources, Spot, UserControl (+7 more)

### Community 123 - "CameraView"
Cohesion: 0.20
Nodes (5): MjpegStreamService, CameraTests, StreamHandler, Requests, CameraView

### Community 124 - "ResourceDictionary"
Cohesion: 0.29
Nodes (6): Busy, Error, ResourceDictionary, Surface, Label, Border

### Community 125 - "IReadOnlyList"
Cohesion: 0.12
Nodes (5): ApiClient, ErrorResponse, AbandonedVehicle, ParkingViolation, PlateReadEvent

### Community 128 - "SystemSettings"
Cohesion: 0.17
Nodes (12): SystemSettings, AbandonedThresholdHours, ConfidenceThreshold, DailyMaxFee, DataRetentionDays, FreeMinutes, GracePeriodMinutes, Id (+4 more)

### Community 129 - "Dtos.cs"
Cohesion: 0.07
Nodes (33): ReportsController, GateDecision, Allowed, Denied, PendingReview, GateType, Entry, Exit (+25 more)

### Community 130 - "Helpers.cs"
Cohesion: 0.21
Nodes (3): VisionApiKeyAttribute, Money, TurkeyTime

### Community 131 - "ParkingMap.jsx"
Cohesion: 0.19
Nodes (18): ViewModeToggle(), CarShape(), clamp(), Decor(), fallbackDecor(), isDisabledSlot(), ParkingMap(), ROW_Y (+10 more)

### Community 132 - "dependencies"
Cohesion: 0.17
Nodes (12): dependencies, @fontsource-variable/inter@^5.3.0, gsap@^3.13.0, lucide-react@^1.84.0, @microsoft/signalr@^8.0.7, motion@^14.14.0, react@^19.1.0, react-chartjs-2@^5.3.0 (+4 more)

### Community 134 - "ObservableObject"
Cohesion: 0.31
Nodes (6): INavigationService, CurrentViewModel, NavigationService, CurrentViewModel, NavigationServiceTests, TestViewModel

### Community 135 - "Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)"
Cohesion: 0.22
Nodes (9): src/api/*.js cagrilari, ParkingMap3D / introScene / carFleet 3D sahne, useParkingHub / useParkingLive hooks, api/client.js fetch sarmalayici (JWT, 401 -> cikis), AuthContext / ProtectedRoute (rol bazli), LotContext (secili otopark, akillipark_lot), Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16), ParkingMap SVG kroki (cok otopark/kat, zoom) (+1 more)

### Community 136 - "UI modernizasyonu — frontend kuralları"
Cohesion: 0.25
Nodes (7): 1. Veri, canlı akış ve 3D mantığına dokunma, 2. Animasyonlar: tek kaynak `src/utils/motion.js`, 3. Açık ve koyu tema eksiksiz desteklenir, graphify, OtoparkSistemi çalışma kuralları, UI modernizasyonu — frontend kuralları, Windows masaüstü uygulaması

### Community 137 - "Skeleton.jsx"
Cohesion: 0.54
Nodes (6): Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText(), Status()

### Community 140 - "RefreshPart"
Cohesion: 0.33
Nodes (6): RefreshPart, Alerts, All, Capacity, None, Reports

### Community 141 - "devDependencies"
Cohesion: 0.40
Nodes (5): devDependencies, vite@^6.3.5, @vitejs/plugin-react@^4.5.0, vite, @vitejs/plugin-react

### Community 142 - "scripts"
Cohesion: 0.50
Nodes (4): scripts, build, dev, preview

## Knowledge Gaps
- **674 isolated node(s):** `Now`, `Users`, `Vehicles`, `ParkingLots`, `Zones` (+669 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1289 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Windows masaüstü uygulaması` connect `UI modernizasyonu — frontend kuralları` to `MockApiClient`, `SignalRRealtimeService.WatchAsync`?**
  _High betweenness centrality (0.274) - this node is a cross-community bridge._
- **Are the 12 inferred relationships involving `MockApiClient` (e.g. with `BarrierTests.LiveCommandUsesCaptureTimeAndOnlyOpensTheMatchingLaneAndLot()` and `BarrierTests.ManualOpeningRequiresAReasonAndRecordsAuditWithoutCreatingAPassage()`) actually correct?**
  _`MockApiClient` has 12 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Now`, `Users`, `Vehicles` to the rest of the system?**
  _674 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Fact` be split into smaller, more focused modules?**
  _Cohesion score 0.08944099378881988 - nodes in this community are weakly interconnected._
- **Why does `UI modernizasyonu — frontend kuralları` connect `UI modernizasyonu — frontend kuralları` to `ErrorAlert`?**
  _High betweenness centrality (0.273) - this node is a cross-community bridge._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05949367088607595 - nodes in this community are weakly interconnected._
- **Should `test_ocr_utils.py` be split into smaller, more focused modules?**
  _Cohesion score 0.04525418748163385 - nodes in this community are weakly interconnected._
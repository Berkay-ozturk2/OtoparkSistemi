# Graph Report - OtoparkSistemi  (2026-12-01)

## Corpus Check
- 324 files · ~184,567 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 61 file(s) not represented in the graph (top: .css 33, (none) 11, .bat 10)

## Summary
- 3858 nodes · 11385 edges · 143 communities (121 shown, 22 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 914 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f27bbb37`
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
- ActionResult
- App.jsx
- UserControl
- AppException.BadRequest
- Rezervasyon.jsx
- ParkingService
- ErrorAlert
- SubscriptionService
- PlateVoter
- db
- ModelRegistry
- ErrorAlert
- recognizer.py
- main.py
- MockApiClient
- DateTimeOffset
- ColorVehicleDetector
- Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)
- OtoparkSistemi.Api.Services
- format.js
- MockPaymentProvider.ChargeAsync
- LayoutRegistry
- BackendClient
- ParkingMap3D.jsx
- TimeSpan
- AuditService.LogAsync
- SharedWebcamReader
- API contract (single source of truth)
- User
- test_agents.py
- ShellViewModel
- ManualViewModel
- Zone
- convert-polycars.mjs
- introScene.js
- ParkingView.jsx
- ortak.py
- UserControl
- AppDbContext
- GateEvent
- SignalRRealtimeService.WatchAsync
- UserControl
- FullDemoScenario
- ParkingSession
- Enums.cs
- admin.js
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
- PrivacyRequest
- react
- RecentViewModel
- MockApiClient.GetRevenueReportAsync
- StatTile
- Database schema (EF Core Entities.cs, EnsureCreated)
- GateService (entry/exit decision)
- package.json
- http
- Subscription
- QueueView.xaml.cs
- App.xaml.cs
- CityMap.jsx
- TestDb
- AgentManager
- App.xaml.cs
- UserControl
- UserControl
- normalize
- FeeCalculator (pure fee calculation)
- CanliIzleme.jsx
- RealtimeNotifier.cs
- UserControl
- Orange Rounded-Square Parking 'P' Badge
- graphify knowledge graph (graphify-out/)
- LoginView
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
- IApiClient
- Colors.xaml
- Typography.xaml
- CameraPicker
- Dtos.cs
- User
- ParkingMap.jsx
- ReasonInput
- prefersReducedMotion
- Violation
- Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)
- StillImageCapture
- Window
- PlateImageConverter
- BarrierPhase
- ReadingOutcome
- kamera_bul.py
- scripts

## God Nodes (most connected - your core abstractions)
1. `MockApiClient` - 93 edges
2. `AppDbContext` - 72 edges
3. `react` - 71 edges
4. `ErrorAlert()` - 59 edges
5. `ApiClient` - 57 edges
6. `PageHeader()` - 50 edges
7. `PlateBadge()` - 50 edges
8. `ParkingLot` - 46 edges
9. `IApiClient` - 46 edges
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
- `2. Animasyonlar: tek kaynak `src/utils/motion.js`` --references--> `prefersReducedMotion()`  [INFERRED]
  AGENTS.md → frontend/src/utils/motion.js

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

## Communities (143 total, 22 thin omitted)

### Community 0 - "DateTime"
Cohesion: 0.15
Nodes (12): ReservationsController, SlotType, Disabled, Standard, RecommendationDto, ReservationDto, ReservationQuoteDto, ReservationQuoteRequest (+4 more)

### Community 1 - "Fact"
Cohesion: 0.09
Nodes (12): CardDto, CreateReservationRequest, PayRequest, GateInput, GateService, Outcome, GateServiceTests, GoodCard (+4 more)

### Community 2 - "App.jsx"
Cohesion: 0.06
Nodes (54): API_URL, emitServerStatus(), extractMessage(), getToken(), parseBody(), SERVER_STATUS_EVENT, setUnauthorizedHandler(), TOKEN_KEY (+46 more)

### Community 3 - "test_ocr_utils.py"
Cohesion: 0.06
Nodes (16): assemble_characters(), choose_best(), group_lines(), preprocess_variants(), score_candidate(), decode_yolov8_output(), letterbox(), nms() (+8 more)

### Community 4 - "AjanOfisi.jsx"
Cohesion: 0.09
Nodes (53): ApiError, request(), agentSnapshotUrl(), agentStreamUrl(), analyzeOccupancy(), assignAgent(), getOccupancyLayouts(), getOccupancySample() (+45 more)

### Community 5 - "occupancy.py"
Cohesion: 0.08
Nodes (15): compute_slot_ratios(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotLayout, SlotObservation (+7 more)

### Community 6 - "IReadOnlyList"
Cohesion: 0.09
Nodes (14): AuditLog, AbandonedVehicle, Floor, MapDecoration, ParkingLayout, ParkingLot, ParkingLotSummary, SpotDetail (+6 more)

### Community 7 - "ActionResult"
Cohesion: 0.10
Nodes (14): ParkingController, AbandonedSessionDto, AuditLogDto, FloorDto, LayoutZoneDto, LotLayoutDto, LotSummaryDto, ParkingLotDto (+6 more)

### Community 8 - "App.jsx"
Cohesion: 0.09
Nodes (31): getSubscriptions(), BrandLogo(), CountBadge(), ADMIN_LINKS, ADMIN_MANAGE_LINKS, ADMIN_REPORT_LINKS, buildMenu(), DRIVER_BOTTOM_LINKS (+23 more)

### Community 9 - "UserControl"
Cohesion: 0.05
Nodes (42): ActivateCommand, DataContext.InspectCommand, Decor, Detail.EntryTime.LocalDateTime, Detail.Plate, Floors, H, IsFlashing (+34 more)

### Community 10 - "AppException.BadRequest"
Cohesion: 0.12
Nodes (16): VehiclesController, PermitsController, PermitStatus, Approved, Pending, Rejected, Revoked, CreatePermitRequest (+8 more)

### Community 11 - "Rezervasyon.jsx"
Cohesion: 0.10
Nodes (39): api, addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits(), getMyReservations() (+31 more)

### Community 12 - "ParkingService"
Cohesion: 0.07
Nodes (19): VisionController, ViolationStatus, FalseAlarm, Open, Resolved, AgentHeartbeat, AgentStatusDto, GateEventBroadcastDto (+11 more)

### Community 13 - "ErrorAlert"
Cohesion: 0.10
Nodes (60): 4. Küçük bileşenler ve modüler CSS, getAdminLots(), getAuditLogs(), getRevenueReport(), updateLot(), updateSlot(), cashPayment(), manualExit() (+52 more)

### Community 14 - "SubscriptionService"
Cohesion: 0.09
Nodes (18): AdminSubscriptionsController, SubscriptionsController, SubscriptionPlan, Monthly, Yearly, CreateSubscriptionRequest, SubscriptionDto, SubscriptionPlanDto (+10 more)

### Community 15 - "PlateVoter"
Cohesion: 0.09
Nodes (13): _banner(), GateAgent, PlateVoter, Reading, VoteResult, PlateResult, FakeRecognizer, GateAgentTests (+5 more)

### Community 16 - "db"
Cohesion: 0.04
Nodes (47): build, container_name, depends_on, environment, ports, profiles, condition, container_name (+39 more)

### Community 17 - "ModelRegistry"
Cohesion: 0.15
Nodes (5): _read_env_file(), Settings, _to_bool(), ModelRegistry, SettingsTests

### Community 18 - "ErrorAlert"
Cohesion: 0.15
Nodes (28): assignSlot(), checkPermit(), getSlotDetail(), manualEntry(), unassignSlot(), locateVehicle(), BarrierIndicator(), STATE_LABEL (+20 more)

### Community 19 - "recognizer.py"
Cohesion: 0.04
Nodes (18): _cuda_available(), BaseOcr, build_ocr(), EasyOcrEngine, load_char_classes(), NullOcr, OcrResult, YoloCharOcr (+10 more)

### Community 20 - "main.py"
Cohesion: 0.06
Nodes (29): run_end_to_end(), get_settings(), _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_layouts(), config_slots() (+21 more)

### Community 21 - "MockApiClient"
Cohesion: 0.09
Nodes (10): ApiException, StatusCode, AdminUser, CreateUser, MockApiClient, Account, Now, MapAndRecentTests (+2 more)

### Community 22 - "DateTimeOffset"
Cohesion: 0.13
Nodes (20): GateChanged, BarrierCommand, GateDecision, Allowed, Denied, PendingReview, GateEvent, GateResult (+12 more)

### Community 23 - "ColorVehicleDetector"
Cohesion: 0.10
Nodes (6): ColorVehicleDetector, VehicleDetection, FakeVehicles, DemoContentTests, _load_demo_uret(), _detect()

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.07
Nodes (33): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+25 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.18
Nodes (5): OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "format.js"
Cohesion: 0.06
Nodes (71): createPermit(), generateDemoData(), getAbandoned(), getOccupancyReport(), getPermits(), updatePermit(), getActiveSessions(), applySubscription() (+63 more)

### Community 27 - "MockPaymentProvider.ChargeAsync"
Cohesion: 0.08
Nodes (19): Tariff, Id, IsActive, MaxMinutes, MinMinutes, Name, Price, FeeCalculator (+11 more)

### Community 28 - "LayoutRegistry"
Cohesion: 0.11
Nodes (8): LayoutEntry, LayoutNotFound, LayoutRegistry, _lot_from_id(), KrokiToolTests, RegistryTests, SampleSceneTests, _tool()

### Community 29 - "BackendClient"
Cohesion: 0.10
Nodes (9): BackendClient, build_plate_event(), _error_message(), MockBackend, do_POST(), _json(), OccupancyAgentTests, BackendClientTests (+1 more)

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.14
Nodes (27): carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), loadFleet(), MODEL_WEIGHTS, PAINT_TOTAL, PAINTS (+19 more)

### Community 31 - "TimeSpan"
Cohesion: 0.16
Nodes (5): BarrierTests, ManualClock, ManualTimer, DueTime, ScriptedRealtime

### Community 32 - "AuditService.LogAsync"
Cohesion: 0.10
Nodes (11): AdminController, Now, OperatorController, AdminUserDto, GateDecisionResponse, ManualPlateRequest, PrivacyRequestDto, SettingsDto (+3 more)

### Community 33 - "SharedWebcamReader"
Cohesion: 0.09
Nodes (4): SharedWebcam, SharedWebcamReader, FakeCap, SharedWebcamTests

### Community 34 - "API contract (single source of truth)"
Cohesion: 0.10
Nodes (24): AgentStatusStore, DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), ReportService, ReservationService, Project agents / module distribution, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting) (+16 more)

### Community 35 - "User"
Cohesion: 0.07
Nodes (26): AuditLog, Action, CreatedAt, Details, Id, IpAddress, UserEmail, SystemSettings (+18 more)

### Community 36 - "test_agents.py"
Cohesion: 0.08
Nodes (11): parse_source(), OccupancyAgent, is_image_file(), _is_windows(), open_webcam(), utc_now_iso(), SourceTests, wait_for() (+3 more)

### Community 37 - "ShellViewModel"
Cohesion: 0.07
Nodes (23): MjpegStreamService, INavigationService, CurrentViewModel, NavigationService, CurrentViewModel, ShellViewModel, ActiveTool, Camera (+15 more)

### Community 38 - "ManualViewModel"
Cohesion: 0.12
Nodes (7): PlateReadEvent, ManualViewModel, CanUsePos, OperatorTool, SessionToken, QueueViewModel, UseMock

### Community 39 - "Zone"
Cohesion: 0.10
Nodes (26): DbSeeder, LotLayouts, ParkingLot, Address, Code, CreatedAt, DecorJson, Description (+18 more)

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.09
Nodes (13): CARS, decodePng(), findPalette(), flatten(), here, HEROES, loader, manifest (+5 more)

### Community 41 - "introScene.js"
Cohesion: 0.16
Nodes (23): clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL, HERO_PLATE (+15 more)

### Community 42 - "ParkingView.jsx"
Cohesion: 0.11
Nodes (21): ErrorBoundary, ErrorFallback(), VARIANTS, ViewModeToggle(), FALLBACK_TEXT, Legend3D(), ParkingMap3D, ParkingView() (+13 more)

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
Cohesion: 0.09
Nodes (22): GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee, FormatValid (+14 more)

### Community 47 - "SignalRRealtimeService.WatchAsync"
Cohesion: 0.11
Nodes (17): AgentsChanged, IRealtimeService, ParkingUpdate, RealtimeConnectionChanged, RealtimeState, Connected, Connecting, Disconnected (+9 more)

### Community 48 - "UserControl"
Cohesion: 0.08
Nodes (24): ActiveSession, AssignCommand, CanUsePos, CashCommand, Code, EnterCommand, ExitCommand, FindCommand (+16 more)

### Community 49 - "FullDemoScenario"
Cohesion: 0.05
Nodes (17): candidates(), _convert(), correct(), is_valid(), iter_all_city_codes(), PlateCorrection, split_plate(), CorrectionTests (+9 more)

### Community 50 - "ParkingSession"
Cohesion: 0.10
Nodes (20): ParkingSession, EntryTime, ExitTime, Fee, Id, IsDisabledPermit, IsManualEntry, IsPaid (+12 more)

### Community 51 - "Enums.cs"
Cohesion: 0.11
Nodes (18): PaymentMethod, Card, Cash, ReservationStatus, Cancelled, CheckedIn, Completed, Confirmed (+10 more)

### Community 52 - "admin.js"
Cohesion: 0.11
Nodes (30): createTariff(), createUser(), deleteTariff(), deleteUser(), getPrivacyRequests(), getSettings(), getTariffs(), getUsers() (+22 more)

### Community 53 - "CameraView.xaml.cs"
Cohesion: 0.07
Nodes (26): IsRaised, StateLabel, TimingLabel, UserControl, Title, BarrierSimulatorControl, Card, SidebarItem (+18 more)

### Community 54 - "PrivacyRequest"
Cohesion: 0.10
Nodes (20): PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note, Plate (+12 more)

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
Cohesion: 0.13
Nodes (14): net10.0, Microsoft.NET.Sdk, Microsoft.NET.Sdk, OtoparkSistemi.Desktop.Tests, net10.0, Microsoft.NET.Test.Sdk (17.14.1), xunit (2.9.3), xunit.runner.visualstudio (3.1.4) (+6 more)

### Community 61 - "demo_uret.py"
Cohesion: 0.06
Nodes (36): ascii_text(), draw_car_top(), _polys(), render_background(), render_sample(), format_display(), DisplayTests, assign_cars() (+28 more)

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
Cohesion: 0.12
Nodes (17): 1. Veri, canlı akış ve 3D mantığına dokunma, 2. Animasyonlar: tek kaynak `src/utils/motion.js`, 3. Açık ve koyu tema eksiksiz desteklenir, graphify, OtoparkSistemi çalışma kuralları, UI modernizasyonu — frontend kuralları, Windows masaüstü uygulaması, STEPS (+9 more)

### Community 66 - "SlotAssignmentService.AssignAsync"
Cohesion: 0.21
Nodes (5): AssignSlotRequest, SlotDetailDto, SlotAssignmentService, UtcNow, SlotAssignmentTests

### Community 67 - "cameras"
Cohesion: 0.11
Nodes (17): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+9 more)

### Community 68 - "ErrorHandlingMiddleware"
Cohesion: 0.11
Nodes (6): ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyAttribute, VisionApiKeyFilter, Money, OtoparkSistemi.Api.Middleware

### Community 69 - "ApiClient"
Cohesion: 0.07
Nodes (14): ApiClient, ErrorResponse, LoginResponse, IAccessTokenStore, User, LoginViewModel, DemoAccounts, UseMock (+6 more)

### Community 70 - "CameraViewModel"
Cohesion: 0.08
Nodes (15): BarrierPanelViewModel, CanOpenManually, Entry, Exit, BarrierViewModel, IsRaised, StateLabel, Title (+7 more)

### Community 71 - "PaymentService.PayAsync"
Cohesion: 0.18
Nodes (9): PaymentsController, LocateDto, PaymentQuoteDto, PaymentResultDto, TimeHelper, ChargeInfo, FeeContext, PaymentService (+1 more)

### Community 72 - "karakter_okuma"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 73 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 75 - "UserControl"
Cohesion: 0.07
Nodes (27): Barriers, CanOpenManually, Confidence, DataError, Direction, Feedback, HasError, LastReading (+19 more)

### Community 76 - "OtoparkSistemi.Desktop.Core.Api"
Cohesion: 0.13
Nodes (3): OtoparkSistemi.Desktop.Core.Api, OtoparkSistemi.Desktop.Core.ViewModels, OtoparkSistemi.Desktop.Tests

### Community 77 - "ParkingSlot"
Cohesion: 0.14
Nodes (14): ParkingSlot, Code, Confidence, Id, IsActive, IsOccupied, MapH, MapW (+6 more)

### Community 78 - "UserControl"
Cohesion: 0.12
Nodes (16): BooleanVisibility, DemoAccounts, Email, ErrorMessage, IsBusy, RememberMe, ViewportHeight, EmailInput (+8 more)

### Community 79 - "SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi"
Cohesion: 0.18
Nodes (14): Training agent (Roboflow, YOLOv8, ONNX, B1), Sayfa -> use-case eslemesi (UC-01..UC-17), Vite proxy (/api, /hubs, /vision), SharkPark Web Arayuzu (frontend README), docs/AJANLAR.md (modul/ekip dagilimi), docs/API_SOZLESMESI.md (tek dogru kaynak), backend (ASP.NET Core 10, EF Core, SignalR, JWT), Veritabani: SQLite varsayilan / PostgreSQL 17 (+6 more)

### Community 80 - "Demo / Simulasyon Test Rehberi"
Cohesion: 0.16
Nodes (15): DbSeeder.cs (GAZI cep kodlari A01-C08), Demo kameralari (6_demo_baslat.bat, cameras.demo.yaml, CAMERAS_FILE), tools/demo_uret.py demo icerik uretici, Engelli cep ihlali tespiti (A02, 06 ENG 061), Uctan uca demo senaryosu (simulator.py --scenario full-demo, 26 kontrol), Demo / Simulasyon Test Rehberi, Kamera Testi plaka tanima testi (fotograf yukleme), Plakayla giris-cikis LPR zinciri (POST /api/vision/plate-events) (+7 more)

### Community 81 - "TimeProvider"
Cohesion: 0.09
Nodes (15): DataRetentionWorker, ReservationExpiryWorker, ReportsController, AuthController, PrivacyController, SessionsController, LoginRequest, LoginResponse (+7 more)

### Community 82 - "postgres"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 83 - "DisabledPermit"
Cohesion: 0.15
Nodes (13): DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate, ReviewedAt (+5 more)

### Community 85 - "PrivacyRequest"
Cohesion: 0.16
Nodes (14): PrivacyRequest, PrivacyRequestStatus, Open, Rejected, Resolved, PrivacyRequestType, Delete, Info (+6 more)

### Community 86 - "react"
Cohesion: 0.07
Nodes (37): evKey(), GateRow(), isToday(), RecentGateEvents(), AnimatedNumber(), HomeHero(), LiveLotCard(), OccupancyRing() (+29 more)

### Community 87 - "RecentViewModel"
Cohesion: 0.16
Nodes (10): OperationSource, Camera, Manual, Unknown, RecentOperation, OperationRow, RecentViewModel, Sources (+2 more)

### Community 88 - "MockApiClient.GetRevenueReportAsync"
Cohesion: 0.15
Nodes (15): DemoPayment, PaymentMethod, Card, Cash, DailyOccupancy, HourlyOccupancy, OccupancyReport, ReportPeriod (+7 more)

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
Cohesion: 0.06
Nodes (42): dependencies, bootstrap@^5.3.6, bootstrap-icons@^1.13.1, chart.js@^4.4.9, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, gsap@^3.13.0, @gsap/react@^2.1.2 (+34 more)

### Community 93 - "http"
Cohesion: 0.18
Nodes (10): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, launchUrl, profiles (+2 more)

### Community 94 - "Subscription"
Cohesion: 0.11
Nodes (18): Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId, Note (+10 more)

### Community 97 - "CityMap.jsx"
Cohesion: 0.43
Nodes (6): ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon

### Community 98 - "TestDb"
Cohesion: 0.11
Nodes (10): ManualTimeProvider, TestDb, Clock, Db, Gate, Now, Parking, Payments (+2 more)

### Community 99 - "AgentManager"
Cohesion: 0.07
Nodes (6): BaseCameraAgent, is_file_source(), mask_source(), AgentManager, load_camera_config(), ManagerTests

### Community 101 - "UserControl"
Cohesion: 0.25
Nodes (7): GroupName, IsSelected, Root, UserControl, Icon, Label, UserControl

### Community 102 - "UserControl"
Cohesion: 0.25
Nodes (7): Tag, Badge, Root, UserControl, Status, Border, UserControl

### Community 104 - "FeeCalculator (pure fee calculation)"
Cohesion: 0.29
Nodes (6): Backend xUnit tests (SQLite in-memory), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, POST /api/payments/pay (Mock iyzico sandbox)

### Community 105 - "CanliIzleme.jsx"
Cohesion: 0.14
Nodes (28): qs(), getBackendAgents(), getGateEvents(), getReviewQueue(), getViolations(), overrideSlot(), resolveReview(), resolveViolation() (+20 more)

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

### Community 111 - "Favicon (Parking P Logo)"
Cohesion: 0.67
Nodes (4): Brand Red Rounded Square (#e0091f), C2PA Content Credentials Manifest (Claude-provided), Favicon (Parking P Logo), White Stroked 'P' Parking Glyph

### Community 112 - "UserControl"
Cohesion: 0.12
Nodes (15): Actor, Date, Fee, RefreshCommand, Rows, Rows.Count, Sources, Spot (+7 more)

### Community 124 - "ResourceDictionary"
Cohesion: 0.29
Nodes (6): Busy, Error, ResourceDictionary, Surface, Label, Border

### Community 125 - "IApiClient"
Cohesion: 0.19
Nodes (7): IApiClient, Payment, PaymentStatus, Failed, Success, SaveTariff, Tariff

### Community 128 - "CameraPicker"
Cohesion: 0.50
Nodes (4): Cameras, SelectedCamera, CameraPicker, ComboBox

### Community 129 - "Dtos.cs"
Cohesion: 0.06
Nodes (33): GateDecision, Allowed, Denied, PendingReview, GateType, Entry, Exit, UserRole (+25 more)

### Community 130 - "User"
Cohesion: 0.15
Nodes (13): User, CreatedAt, Email, FullName, Id, IsActive, KvkkAccepted, KvkkAcceptedAt (+5 more)

### Community 131 - "ParkingMap.jsx"
Cohesion: 0.29
Nodes (11): CarShape(), clamp(), Decor(), fallbackDecor(), isDisabledSlot(), ParkingMap(), ROW_Y, SLOT_TYPE_LABEL (+3 more)

### Community 132 - "ReasonInput"
Cohesion: 0.67
Nodes (3): ReasonInput, Reason, TextBox

### Community 133 - "prefersReducedMotion"
Cohesion: 0.24
Nodes (9): cardColor(), PanelBody(), RingMenu(), prefersReducedMotion(), query(), hasScrollableAncestor(), initSmoothScroll(), maxScroll() (+1 more)

### Community 134 - "Violation"
Cohesion: 0.18
Nodes (11): Violation, DetectedAt, Id, Lot, LotId, Note, ResolvedAt, ResolvedBy (+3 more)

### Community 135 - "Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)"
Cohesion: 0.22
Nodes (9): src/api/*.js cagrilari, ParkingMap3D / introScene / carFleet 3D sahne, useParkingHub / useParkingLive hooks, api/client.js fetch sarmalayici (JWT, 401 -> cikis), AuthContext / ProtectedRoute (rol bazli), LotContext (secili otopark, akillipark_lot), Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16), ParkingMap SVG kroki (cok otopark/kat, zoom) (+1 more)

### Community 137 - "Window"
Cohesion: 0.17
Nodes (6): CurrentViewModel, OtoparkSistemi.Desktop, OtoparkSistemi.Desktop.Core.Navigation, Window, Title, MainWindow

### Community 139 - "BarrierPhase"
Cohesion: 0.40
Nodes (5): BarrierPhase, Closed, Closing, Open, Opening

### Community 140 - "ReadingOutcome"
Cohesion: 0.40
Nodes (5): ReadingOutcome, Denied, Open, Payment, Pending

### Community 141 - "kamera_bul.py"
Cohesion: 0.60
Nodes (3): backends(), main(), try_camera()

### Community 142 - "scripts"
Cohesion: 0.50
Nodes (4): scripts, build, dev, preview

## Knowledge Gaps
- **650 isolated node(s):** `Now`, `Users`, `Vehicles`, `ParkingLots`, `Zones` (+645 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1256 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Windows masaüstü uygulaması` connect `theme.js` to `IApiClient`, `SignalRRealtimeService.WatchAsync`?**
  _High betweenness centrality (0.266) - this node is a cross-community bridge._
- **Are the 10 inferred relationships involving `MockApiClient` (e.g. with `BarrierTests.LiveCommandUsesCaptureTimeAndOnlyOpensTheMatchingLaneAndLot()` and `BarrierTests.ManualOpeningRequiresAReasonAndRecordsAuditWithoutCreatingAPassage()`) actually correct?**
  _`MockApiClient` has 10 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Now`, `Users`, `Vehicles` to the rest of the system?**
  _650 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DateTime` be split into smaller, more focused modules?**
  _Cohesion score 0.14564564564564564 - nodes in this community are weakly interconnected._
- **Why does `UI modernizasyonu — frontend kuralları` connect `theme.js` to `ErrorAlert`?**
  _High betweenness centrality (0.265) - this node is a cross-community bridge._
- **Should `Fact` be split into smaller, more focused modules?**
  _Cohesion score 0.08544087491455912 - nodes in this community are weakly interconnected._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05679974034404414 - nodes in this community are weakly interconnected._
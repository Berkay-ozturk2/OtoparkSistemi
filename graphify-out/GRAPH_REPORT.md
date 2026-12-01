# Graph Report - OtoparkSistemi  (2026-12-01)

## Corpus Check
- 365 files · ~195,487 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 61 file(s) not represented in the graph (top: .css 33, (none) 11, .bat 10)

## Summary
- 4377 nodes · 12591 edges · 153 communities (132 shown, 21 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 1036 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `32f52a6b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DateTime
- Fact
- motion.js
- test_ocr_utils.py
- AjanOfisi.jsx
- occupancy.py
- UserControl
- ActionResult
- format.js
- UserControl
- AppException.BadRequest
- Rezervasyon.jsx
- ParkingService
- Task
- SubscriptionService
- PlateVoter
- db
- AgentManager
- admin.js
- pathlib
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
- ParkingModels.cs
- UserControl
- PrivacyRequest
- API contract (single source of truth)
- DisabledPermit
- UserControl
- ShellViewModel
- App.xaml.cs
- Zone
- convert-polycars.mjs
- introScene.js
- UserControl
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
- Tariff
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
- Dtos.cs
- cameras
- ErrorHandlingMiddleware
- ApiClient
- ReadingOutcome
- schemas.py
- karakter_okuma
- cameras
- UserControl
- UserControl
- OtoparkSistemi.Desktop.Core.Api
- ParkingSlot
- UserControl
- SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi
- Demo / Simulasyon Test Rehberi
- App.jsx
- postgres
- ReportsViewModel
- Editor
- Enums.cs
- CanliIzleme.jsx
- SystemSettings
- User
- UserControl
- Database schema (EF Core Entities.cs, EnsureCreated)
- GateService (entry/exit decision)
- package.json
- http
- Subscription
- QueueView.xaml.cs
- RecentViewModel
- degerlendir.py
- BaseCameraAgent
- test_agents.py
- ObservableObject
- DateTimeOffset
- AuditService.LogAsync
- sys
- TimeSpan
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
- CancellationToken
- Colors.xaml
- Typography.xaml
- CameraView
- RefreshPart
- CultureInfo
- ParkingView.jsx
- UsersView.OnSave
- UsersViewModel
- PrivacyViewModel
- Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)
- theme.js
- AgentManager (cameras.yaml, heartbeat every 10s)
- AggregateReport
- Violation
- ReportPlotControl
- kroki_to_slots.py
- StatTile
- indir_veri.py
- normalize
- ReportPdf
- ReportsView
- pathlib
- devDependencies
- BarrierViewModel
- ReportsTests.TodayUsesTurkeyMidnightAndCsvContainsOnlyAggregates
- .__init__
- TurkeyTime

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

## Communities (153 total, 21 thin omitted)

### Community 0 - "DateTime"
Cohesion: 0.16
Nodes (11): ReservationsController, SlotType, Disabled, Standard, ReservationDto, ReservationQuoteDto, ReservationQuoteRequest, ReservationSlotOptionDto (+3 more)

### Community 1 - "Fact"
Cohesion: 0.05
Nodes (28): PaymentsController, CardDto, CreateReservationRequest, PaymentQuoteDto, PaymentResultDto, PayRequest, GateInput, GateService (+20 more)

### Community 2 - "motion.js"
Cohesion: 0.05
Nodes (59): AnimatedNumber(), BrandLogo(), HomeHero(), LiveLotCard(), OccupancyRing(), Layout(), LIVE_STATUS, Reveal() (+51 more)

### Community 3 - "test_ocr_utils.py"
Cohesion: 0.06
Nodes (17): assemble_characters(), choose_best(), group_lines(), OcrResult, preprocess_variants(), score_candidate(), decode_yolov8_output(), letterbox() (+9 more)

### Community 4 - "AjanOfisi.jsx"
Cohesion: 0.07
Nodes (64): API_URL, ApiError, emitServerStatus(), extractMessage(), getToken(), parseBody(), request(), SERVER_STATUS_EVENT (+56 more)

### Community 5 - "occupancy.py"
Cohesion: 0.06
Nodes (17): OccupancyAgent, compute_slot_ratios(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotLayout (+9 more)

### Community 6 - "UserControl"
Cohesion: 0.08
Nodes (25): Account.Email, Account.FullName, CanEditStatus, FormTitle, FullName, IsNew, IsSelf, LoginLabel (+17 more)

### Community 7 - "ActionResult"
Cohesion: 0.08
Nodes (17): AdminController, Now, ReportsController, ParkingController, LocateDto, LotSummaryDto, RecommendationDto, SessionDto (+9 more)

### Community 8 - "format.js"
Cohesion: 0.06
Nodes (72): createPermit(), getPrivacyRequests(), updatePermit(), updatePrivacyRequest(), resolveViolation(), applySubscription(), getMySubscriptions(), getSubscriptionPlans() (+64 more)

### Community 9 - "UserControl"
Cohesion: 0.05
Nodes (42): ActivateCommand, DataContext.InspectCommand, Detail.EntryTime.LocalDateTime, Detail.Plate, Floors, IsFlashing, IsOverdue, OverdueInfo (+34 more)

### Community 10 - "AppException.BadRequest"
Cohesion: 0.10
Nodes (17): VehiclesController, PermitsController, PermitStatus, Approved, Pending, Rejected, Revoked, CreatePermitRequest (+9 more)

### Community 11 - "Rezervasyon.jsx"
Cohesion: 0.10
Nodes (35): api, addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits(), getMyReservations() (+27 more)

### Community 12 - "ParkingService"
Cohesion: 0.08
Nodes (15): ViolationStatus, FalseAlarm, Open, Resolved, GateEventBroadcastDto, ResolveViolationRequest, SlotDto, SummaryDto (+7 more)

### Community 13 - "Task"
Cohesion: 0.05
Nodes (16): IApiClient, Payment, PlateReadEvent, AbandonedRow, Due, Entry, Overdue, AbandonedViewModel (+8 more)

### Community 14 - "SubscriptionService"
Cohesion: 0.08
Nodes (22): SubscriptionsController, SubscriptionPlan, Monthly, Yearly, SubscriptionStatus, Active, Cancelled, Pending (+14 more)

### Community 15 - "PlateVoter"
Cohesion: 0.09
Nodes (13): _banner(), GateAgent, PlateVoter, Reading, VoteResult, PlateResult, FakeRecognizer, GateAgentTests (+5 more)

### Community 16 - "db"
Cohesion: 0.04
Nodes (47): build, container_name, depends_on, environment, ports, profiles, condition, container_name (+39 more)

### Community 17 - "AgentManager"
Cohesion: 0.08
Nodes (9): AgentManager, load_camera_config(), _read_env_file(), Settings, _to_bool(), ModelRegistry, ManagerTests, SettingsTests (+1 more)

### Community 18 - "admin.js"
Cohesion: 0.19
Nodes (19): createTariff(), createUser(), deleteTariff(), deleteUser(), getSettings(), getTariffs(), getUsers(), updateSettings() (+11 more)

### Community 19 - "pathlib"
Cohesion: 0.03
Nodes (24): run_end_to_end(), get_settings(), _cuda_available(), BaseOcr, build_ocr(), EasyOcrEngine, load_char_classes(), NullOcr (+16 more)

### Community 20 - "main.py"
Cohesion: 0.07
Nodes (22): utc_now_iso(), _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_layouts(), config_slots(), health() (+14 more)

### Community 21 - "CancellationToken"
Cohesion: 0.08
Nodes (13): AdminUser, AuditLog, UpdateUser, MockApiClient, Account, Now, TariffToday, MockRealtimeService (+5 more)

### Community 22 - "MapViewModel"
Cohesion: 0.11
Nodes (18): Floor, MapDecoration, ParkingLayout, ParkingLot, ParkingLotSummary, ParkingSpot, SlotType, Disabled (+10 more)

### Community 23 - "ColorVehicleDetector"
Cohesion: 0.12
Nodes (6): ColorVehicleDetector, VehicleDetection, FakeVehicles, DemoContentTests, _load_demo_uret(), _detect()

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.10
Nodes (21): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+13 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.12
Nodes (9): SchemaInfo, OtoparkSistemi.Api.Middleware, OtoparkSistemi.Api.Dtos, OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services (+1 more)

### Community 26 - "AppException.NotFound"
Cohesion: 0.16
Nodes (7): AssignSlotRequest, SlotDetailDto, AppException, StatusCode, SlotAssignmentService, UtcNow, SlotAssignmentTests

### Community 27 - "PlateBadge"
Cohesion: 0.13
Nodes (36): assignSlot(), checkPermit(), getActiveSessions(), getSlotDetail(), manualEntry(), resolveReview(), unassignSlot(), locateVehicle() (+28 more)

### Community 28 - "LayoutRegistry"
Cohesion: 0.10
Nodes (9): LayoutEntry, LayoutNotFound, LayoutRegistry, _lot_from_id(), ascii_text(), KrokiToolTests, RegistryTests, SampleSceneTests (+1 more)

### Community 29 - "BackendClient"
Cohesion: 0.13
Nodes (7): BackendClient, build_plate_event(), _error_message(), MockBackend, OccupancyAgentTests, BackendClientTests, ApiTests

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.13
Nodes (29): three@^0.186.0, carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), loadFleet(), MODEL_WEIGHTS, PAINT_TOTAL (+21 more)

### Community 31 - "ParkingModels.cs"
Cohesion: 0.05
Nodes (37): GateChanged, AbandonedVehicle, BarrierCommand, GateDecision, Allowed, Denied, PendingReview, GateEvent (+29 more)

### Community 32 - "UserControl"
Cohesion: 0.08
Nodes (24): Amount, From, GotReport, IsCustom, LoadCommand, Options, PeakNote, Percent (+16 more)

### Community 33 - "PrivacyRequest"
Cohesion: 0.18
Nodes (11): PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note, Plate (+3 more)

### Community 34 - "API contract (single source of truth)"
Cohesion: 0.07
Nodes (33): AgentStatusStore, Backend xUnit tests (SQLite in-memory), DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService (+25 more)

### Community 35 - "DisabledPermit"
Cohesion: 0.15
Nodes (13): DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate, ReviewedAt (+5 more)

### Community 36 - "UserControl"
Cohesion: 0.07
Nodes (26): Floor, LotName, MapH, MapW, MapX, MapY, Types, Zone (+18 more)

### Community 37 - "ShellViewModel"
Cohesion: 0.06
Nodes (32): DashboardAlert, DashboardDestination, Abandoned, Map, Queue, DashboardHour, DashboardViewModel, ShellViewModel (+24 more)

### Community 38 - "App.xaml.cs"
Cohesion: 0.09
Nodes (4): OtoparkSistemi.Desktop.Services, OtoparkSistemi.Desktop.Core.Camera, Application, App

### Community 39 - "Zone"
Cohesion: 0.19
Nodes (11): DbSeeder, LotLayouts, Zone, Code, Floor, Id, Lot, LotId (+3 more)

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.09
Nodes (13): CARS, decodePng(), findPalette(), flatten(), here, HEROES, loader, manifest (+5 more)

### Community 41 - "introScene.js"
Cohesion: 0.16
Nodes (23): clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL, HERO_PLATE (+15 more)

### Community 42 - "UserControl"
Cohesion: 0.11
Nodes (18): ActionHint, CanSimulate, Due, NotifyCommand, Overdue, SaveThresholdCommand, Threshold, Vehicle.LotCode (+10 more)

### Community 43 - "ortak.py"
Cohesion: 0.20
Nodes (7): collect(), label_for(), main(), split_items(), make_single_class(), names_list(), save_yaml()

### Community 44 - "UserControl"
Cohesion: 0.08
Nodes (25): ApproveCommand, PlateImage, CreatedAt.LocalDateTime, Items, Items.Count, NewItemsNotice, PlateRead, RejectCommand (+17 more)

### Community 45 - "AppDbContext"
Cohesion: 0.08
Nodes (21): DataRetentionWorker, ReservationExpiryWorker, AppDbContext, AuditLogs, DisabledPermits, GateEvents, ParkingLots, ParkingSessions (+13 more)

### Community 46 - "GateEvent"
Cohesion: 0.09
Nodes (22): GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee, FormatValid (+14 more)

### Community 47 - "SignalRRealtimeService.WatchAsync"
Cohesion: 0.09
Nodes (19): AbandonedNotified, AgentsChanged, IRealtimeService, ParkingUpdate, RealtimeConnectionChanged, RealtimeState, Connected, Connecting (+11 more)

### Community 48 - "UserControl"
Cohesion: 0.08
Nodes (24): ActiveSession, AssignCommand, CanUsePos, CashCommand, EnterCommand, ExitCommand, FindCommand, PosCommand (+16 more)

### Community 49 - "FullDemoScenario"
Cohesion: 0.05
Nodes (17): candidates(), _convert(), correct(), is_valid(), iter_all_city_codes(), PlateCorrection, split_plate(), CorrectionTests (+9 more)

### Community 50 - "ParkingSession"
Cohesion: 0.10
Nodes (20): ParkingSession, EntryTime, ExitTime, Fee, Id, IsDisabledPermit, IsManualEntry, IsPaid (+12 more)

### Community 51 - "UserControl"
Cohesion: 0.06
Nodes (32): ActiveRules, AddCommand, CalculateCommand, CanSchedule, Cap, EffectiveDate, EffectiveFrom, EffectiveHint (+24 more)

### Community 52 - "ParkingLot"
Cohesion: 0.12
Nodes (18): ParkingLot, Address, Code, CreatedAt, DecorJson, Description, FloorsJson, Id (+10 more)

### Community 53 - "StatTile"
Cohesion: 0.07
Nodes (26): GroupName, IsSelected, Tag, Root, UserControl, Icon, Label, SidebarItem (+18 more)

### Community 54 - "Tariff"
Cohesion: 0.07
Nodes (19): Tariff, Id, IsActive, MaxMinutes, MinMinutes, Name, Price, FeeCalculator (+11 more)

### Community 55 - "Payment"
Cohesion: 0.13
Nodes (15): Payment, Amount, CardLast4, CreatedAt, CreatedBy, Id, Message, Method (+7 more)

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
Nodes (16): net10.0, Microsoft.NET.Sdk, Microsoft.NET.Sdk, OtoparkSistemi.Desktop.Tests, net10.0, Microsoft.NET.Test.Sdk (17.14.1), xunit (2.9.3), xunit.runner.visualstudio (3.1.4) (+8 more)

### Community 61 - "demo_uret.py"
Cohesion: 0.07
Nodes (34): decode_image(), draw_car_top(), _polys(), render_background(), render_sample(), format_display(), DisplayTests, assign_cars() (+26 more)

### Community 62 - "TokenService.cs"
Cohesion: 0.14
Nodes (6): ClaimsPrincipalExtensions, JwtOptions, Audience, ExpiresMinutes, Issuer, Key

### Community 63 - "TariffViewModel"
Cohesion: 0.12
Nodes (10): TariffConfiguration, TariffPricing, TariffDraft, Id, TariffHistoryRow, TariffViewModel, CanSchedule, EffectiveHint (+2 more)

### Community 64 - "Acik ve koyu tema eksiksiz destegi"
Cohesion: 0.14
Nodes (11): Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css), src/components/loader/CarLoader.css, frontend index.html uygulama kabugu (+3 more)

### Community 65 - "react"
Cohesion: 0.10
Nodes (32): getAdminLots(), updateLot(), updateSlot(), evKey(), GateRow(), isToday(), RecentGateEvents(), LiveFlash() (+24 more)

### Community 66 - "Dtos.cs"
Cohesion: 0.08
Nodes (22): VisionController, AdminCreatePermitRequest, AgentHeartbeat, AgentStatusDto, AuditLogDto, DailyOccupancyDto, DemoDataResultDto, HeartbeatRequest (+14 more)

### Community 67 - "cameras"
Cohesion: 0.11
Nodes (17): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+9 more)

### Community 68 - "ErrorHandlingMiddleware"
Cohesion: 0.21
Nodes (3): ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyFilter

### Community 69 - "ApiClient"
Cohesion: 0.08
Nodes (16): LoginResponse, ApiException, StatusCode, IAccessTokenStore, User, LoginViewModel, DemoAccounts, UseMock (+8 more)

### Community 70 - "ReadingOutcome"
Cohesion: 0.21
Nodes (8): ReadingOutcome, Denied, Open, Payment, Pending, CreatedStaffCredential, Email, Password

### Community 71 - "schemas.py"
Cohesion: 0.18
Nodes (12): AgentInfo, CamelModel, ErrorResponse, HealthResponse, LayoutSummary, ModelsHealth, OccupancyAnalyzeResponse, OccupancyPayload (+4 more)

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
Cohesion: 0.08
Nodes (5): VisionApiKeyAttribute, Money, OtoparkSistemi.Desktop.Core.Api, OtoparkSistemi.Desktop.Core.ViewModels, OtoparkSistemi.Desktop.Tests

### Community 77 - "ParkingSlot"
Cohesion: 0.14
Nodes (14): ParkingSlot, Code, Confidence, Id, IsActive, IsOccupied, MapH, MapW (+6 more)

### Community 78 - "UserControl"
Cohesion: 0.11
Nodes (17): BooleanVisibility, DemoAccounts, ErrorMessage, IsBusy, RememberMe, ViewportHeight, EmailInput, EmailLabel (+9 more)

### Community 79 - "SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi"
Cohesion: 0.18
Nodes (14): Training agent (Roboflow, YOLOv8, ONNX, B1), Sayfa -> use-case eslemesi (UC-01..UC-17), Vite proxy (/api, /hubs, /vision), SharkPark Web Arayuzu (frontend README), docs/AJANLAR.md (modul/ekip dagilimi), docs/API_SOZLESMESI.md (tek dogru kaynak), backend (ASP.NET Core 10, EF Core, SignalR, JWT), Veritabani: SQLite varsayilan / PostgreSQL 17 (+6 more)

### Community 80 - "Demo / Simulasyon Test Rehberi"
Cohesion: 0.16
Nodes (15): DbSeeder.cs (GAZI cep kodlari A01-C08), Demo kameralari (6_demo_baslat.bat, cameras.demo.yaml, CAMERAS_FILE), tools/demo_uret.py demo icerik uretici, Engelli cep ihlali tespiti (A02, 06 ENG 061), Uctan uca demo senaryosu (simulator.py --scenario full-demo, 26 kontrol), Demo / Simulasyon Test Rehberi, Kamera Testi plaka tanima testi (fotograf yukleme), Plakayla giris-cikis LPR zinciri (POST /api/vision/plate-events) (+7 more)

### Community 81 - "App.jsx"
Cohesion: 0.10
Nodes (36): setUnauthorizedHandler(), TOKEN_KEY, USER_KEY, createPrivacyRequest(), App(), NotFound(), AuthContext, AuthProvider() (+28 more)

### Community 82 - "postgres"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 83 - "ReportsViewModel"
Cohesion: 0.16
Nodes (13): ReportRange, Custom, Month, Today, Week, ReportRangeOption, ReportsViewModel, From (+5 more)

### Community 84 - "Editor"
Cohesion: 0.30
Nodes (3): Editor, load_frame(), main()

### Community 85 - "Enums.cs"
Cohesion: 0.07
Nodes (31): GateDecision, Allowed, Denied, PendingReview, GateType, Entry, Exit, PaymentMethod (+23 more)

### Community 86 - "CanliIzleme.jsx"
Cohesion: 0.10
Nodes (41): generateDemoData(), getAbandoned(), getOccupancyReport(), getPermits(), getRevenueReport(), qs(), getBackendAgents(), getGateEvents() (+33 more)

### Community 87 - "SystemSettings"
Cohesion: 0.17
Nodes (12): SystemSettings, AbandonedThresholdHours, ConfidenceThreshold, DailyMaxFee, DataRetentionDays, FreeMinutes, GracePeriodMinutes, Id (+4 more)

### Community 88 - "User"
Cohesion: 0.07
Nodes (27): AuditLog, Action, CreatedAt, Details, Id, IpAddress, UserEmail, User (+19 more)

### Community 89 - "UserControl"
Cohesion: 0.15
Nodes (12): ExportStatus, UserControl, Action, Actor, At, Date, Details, RefreshCommand (+4 more)

### Community 90 - "Database schema (EF Core Entities.cs, EnsureCreated)"
Cohesion: 0.17
Nodes (11): AppDbContext (UTC converters), DbSeeder + LotLayouts.Row (map generation), LotHelpers (LotDefaults.DefaultLotCode = GAZI), SchemaGuard (old schema detection), Seed lots (GAZI, MERKEZ, AVM, HASTANE), Database schema (EF Core Entities.cs, EnsureCreated), Tables (Users, Vehicles, Zones, ParkingSlots, ParkingSessions, Reservations, Payments, GateEvents, ...), Lot locations latitude/longitude (v3) (+3 more)

### Community 91 - "GateService (entry/exit decision)"
Cohesion: 0.20
Nodes (10): GateService (entry/exit decision), ParkingHub (SignalR /hubs/parking, operators group), ParkingService (occupancy/recommendation/locate), PermitService (+ PermitRules), Disabled-slot violation detection, DisabledPermit, MapDecor (road, entry, exit, building, elevator, label), Multi-lot and disabled parking (v2, section 11) (+2 more)

### Community 92 - "package.json"
Cohesion: 0.06
Nodes (41): dependencies, bootstrap@^5.3.6, bootstrap-icons@^1.13.1, chart.js@^4.4.9, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, gsap@^3.13.0, @gsap/react@^2.1.2 (+33 more)

### Community 93 - "http"
Cohesion: 0.18
Nodes (10): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, launchUrl, profiles (+2 more)

### Community 94 - "Subscription"
Cohesion: 0.11
Nodes (18): Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId, Note (+10 more)

### Community 95 - "QueueView.xaml.cs"
Cohesion: 0.08
Nodes (14): IsRaised, TimingLabel, OtoparkSistemi.Desktop.Controls, OtoparkSistemi.Desktop.Views, UserControl, StateLabel, Title, BarrierSimulatorControl (+6 more)

### Community 96 - "RecentViewModel"
Cohesion: 0.30
Nodes (5): OperationRow, RecentViewModel, Sources, UseMock, SourceOption

### Community 97 - "degerlendir.py"
Cohesion: 0.24
Nodes (7): char_accuracy(), main(), print_summary(), read_label_csv(), run_detection_test(), summarize(), stats()

### Community 98 - "BaseCameraAgent"
Cohesion: 0.10
Nodes (4): BaseCameraAgent, is_file_source(), StillImageCapture, StillImageTests

### Community 99 - "test_agents.py"
Cohesion: 0.05
Nodes (15): mask_source(), parse_source(), is_image_file(), _is_windows(), open_webcam(), SharedWebcam, SharedWebcamReader, SourceTests (+7 more)

### Community 100 - "ObservableObject"
Cohesion: 0.15
Nodes (8): OtoparkSistemi.Desktop, OtoparkSistemi.Desktop.Core.Navigation, INavigationService, CurrentViewModel, NavigationService, CurrentViewModel, NavigationServiceTests, TestViewModel

### Community 101 - "DateTimeOffset"
Cohesion: 0.14
Nodes (18): DemoPayment, PaymentMethod, Card, Cash, SpotDetail, DailyOccupancy, HourlyOccupancy, OccupancyReport (+10 more)

### Community 102 - "AuditService.LogAsync"
Cohesion: 0.08
Nodes (21): AuthController, PrivacyController, SessionsController, OperatorController, AdminSubscriptionsController, UserRole, Admin, Driver (+13 more)

### Community 103 - "sys"
Cohesion: 0.26
Nodes (6): main(), main(), write_classes(), _has_test(), main(), copy_to_vision()

### Community 104 - "TimeSpan"
Cohesion: 0.18
Nodes (4): AuditLogViewModel, AuditRow, ManualTimer, DueTime

### Community 105 - "Dashboard.jsx"
Cohesion: 0.11
Nodes (53): 4. Küçük bileşenler ve modüler CSS, getAuditLogs(), cashPayment(), manualExit(), getLots(), getPublicTariffs(), DateRangeBar(), presetRange() (+45 more)

### Community 107 - "UserControl"
Cohesion: 0.11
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
Cohesion: 0.43
Nodes (6): ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon

### Community 124 - "ResourceDictionary"
Cohesion: 0.29
Nodes (6): Busy, ResourceDictionary, Surface, Error, Label, Border

### Community 125 - "CancellationToken"
Cohesion: 0.08
Nodes (9): AbandonedSettings, ApiClient, ErrorResponse, TariffSettings, ParkingViolation, RecentOperation, SaveTariff, Tariff (+1 more)

### Community 129 - "RefreshPart"
Cohesion: 0.33
Nodes (6): RefreshPart, Alerts, All, Capacity, None, Reports

### Community 130 - "CultureInfo"
Cohesion: 0.18
Nodes (3): CsvText, AuditLogView, PlateImageConverter

### Community 131 - "ParkingView.jsx"
Cohesion: 0.12
Nodes (21): ErrorBoundary, ErrorFallback(), VARIANTS, ViewModeToggle(), FALLBACK_TEXT, Legend3D(), ParkingMap3D, ParkingView() (+13 more)

### Community 132 - "UsersView.OnSave"
Cohesion: 0.16
Nodes (9): CurrentViewModel, Password, Window, Title, MainWindow, Window, Email, StaffCredentialWindow (+1 more)

### Community 133 - "UsersViewModel"
Cohesion: 0.08
Nodes (19): CreateUser, UserRole, Admin, Driver, Operator, StaffAccountRow, LoginLabel, RoleLabel (+11 more)

### Community 134 - "PrivacyViewModel"
Cohesion: 0.12
Nodes (17): PrivacyRequest, PrivacyRequestStatus, Open, Rejected, Resolved, PrivacyRequestType, Delete, Info (+9 more)

### Community 135 - "Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)"
Cohesion: 0.22
Nodes (9): src/api/*.js cagrilari, ParkingMap3D / introScene / carFleet 3D sahne, useParkingHub / useParkingLive hooks, api/client.js fetch sarmalayici (JWT, 401 -> cikis), AuthContext / ProtectedRoute (rol bazli), LotContext (secili otopark, akillipark_lot), Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16), ParkingMap SVG kroki (cok otopark/kat, zoom) (+1 more)

### Community 136 - "theme.js"
Cohesion: 0.11
Nodes (19): 1. Veri, canlı akış ve 3D mantığına dokunma, 2. Animasyonlar: tek kaynak `src/utils/motion.js`, 3. Açık ve koyu tema eksiksiz desteklenir, graphify, OtoparkSistemi çalışma kuralları, UI modernizasyonu — frontend kuralları, Windows masaüstü uygulaması, STEPS (+11 more)

### Community 137 - "AgentManager (cameras.yaml, heartbeat every 10s)"
Cohesion: 0.21
Nodes (12): AgentManager (cameras.yaml, heartbeat every 10s), Backend vision API (POST /api/vision/plate-events, occupancy, heartbeat; X-Api-Key), config/cameras.yaml (camera agents, lotCode, slotsFile), GateAgent (Entry/Exit plate voting), tools/kroki_to_slots.py (generate top-view slots from backend kroki), tests.mock_backend (fake backend :5080), Coklu otopark v2 (lotCode on camera events, ?lot= param), OccupancyAgent (slot polygon intersection + smoothing) (+4 more)

### Community 138 - "AggregateReport"
Cohesion: 0.11
Nodes (17): AggregateReport, DailyPlot, From, HourlyPlot, IsMock, Methods, Occupancy, PeriodLabel (+9 more)

### Community 139 - "Violation"
Cohesion: 0.18
Nodes (11): Violation, DetectedAt, Id, Lot, LotId, Note, ResolvedAt, ResolvedBy (+3 more)

### Community 140 - "ReportPlotControl"
Cohesion: 0.26
Nodes (5): Chart, UserControl, Title, ReportPlotControl, CartesianChart

### Community 141 - "kroki_to_slots.py"
Cohesion: 0.27
Nodes (6): build_layouts(), fetch_json(), floor_tag(), main(), parse_args(), write_layout()

### Community 142 - "StatTile"
Cohesion: 0.18
Nodes (10): Value, Root, UserControl, Detail, Title, StatTile, Detail, Title (+2 more)

### Community 143 - "indir_veri.py"
Cohesion: 0.22
Nodes (9): run_char_test(), download_roboflow(), extract_zip(), main(), summarize(), find_split_dir(), fix_data_yaml(), list_images() (+1 more)

### Community 148 - "devDependencies"
Cohesion: 0.40
Nodes (5): devDependencies, vite@^6.3.5, @vitejs/plugin-react@^4.5.0, vite, @vitejs/plugin-react

### Community 149 - "BarrierViewModel"
Cohesion: 0.17
Nodes (9): BarrierPhase, Closed, Closing, Open, Opening, BarrierViewModel, IsRaised, StateLabel (+1 more)

## Knowledge Gaps
- **881 isolated node(s):** `Now`, `Users`, `Vehicles`, `ParkingLots`, `Zones` (+876 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1518 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `IApiClient` connect `Task` to `RecentViewModel`, `UsersViewModel`, `ApiClient`, `DateTimeOffset`, `theme.js`, `PrivacyViewModel`, `TimeSpan`, `ShellViewModel`, `OtoparkSistemi.Desktop.Core.Api`, `SignalRRealtimeService.WatchAsync`, `ReportsViewModel`, `CancellationToken`, `MapViewModel`, `ParkingModels.cs`, `CancellationToken`, `TariffViewModel`?**
  _High betweenness centrality (0.254) - this node is a cross-community bridge._
- **Are the 16 inferred relationships involving `MockApiClient` (e.g. with `BarrierTests.LiveCommandUsesCaptureTimeAndOnlyOpensTheMatchingLaneAndLot()` and `BarrierTests.ManualOpeningRequiresAReasonAndRecordsAuditWithoutCreatingAPassage()`) actually correct?**
  _`MockApiClient` has 16 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Now`, `Users`, `Vehicles` to the rest of the system?**
  _881 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Fact` be split into smaller, more focused modules?**
  _Cohesion score 0.04968047825190682 - nodes in this community are weakly interconnected._
- **Why does `Windows masaüstü uygulaması` connect `theme.js` to `Task`, `SignalRRealtimeService.WatchAsync`?**
  _High betweenness centrality (0.251) - this node is a cross-community bridge._
- **Should `motion.js` be split into smaller, more focused modules?**
  _Cohesion score 0.04553264604810996 - nodes in this community are weakly interconnected._
- **Should `test_ocr_utils.py` be split into smaller, more focused modules?**
  _Cohesion score 0.05902980713033314 - nodes in this community are weakly interconnected._
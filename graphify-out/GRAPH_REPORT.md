# Graph Report - OtoparkSistemi  (2026-11-30)

## Corpus Check
- 298 files · ~176,604 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 61 file(s) not represented in the graph (top: .css 33, (none) 11, .bat 10)

## Summary
- 3482 nodes · 10507 edges · 131 communities (110 shown, 21 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 831 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9b880a3e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DateTime
- Task
- numpy
- test_ocr_utils.py
- AjanOfisi.jsx
- occupancy.py
- ApiClient
- CancellationToken
- react
- GateService.ProcessAsync
- AppException.BadRequest
- Rezervasyon.jsx
- ParkingService
- ErrorAlert
- SubscriptionService
- PlateVoter
- db
- AgentManager
- normalizePlate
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
- Violation
- ParkingMap3D.jsx
- App.jsx
- OccupancyAgent
- SharedWebcamReader
- API contract (single source of truth)
- User
- AnaSayfa.jsx
- Dashboard.jsx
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
- TimeProvider
- NasilCalisir.jsx
- karakter_okuma
- cameras
- OtoparkSistemi.Api.Dtos
- ReservationService.CreateAsync
- OtoparkSistemi.Desktop.Core.Api
- ParkingSlot
- UserControl
- SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi
- Demo / Simulasyon Test Rehberi
- ApiClient.ReadAsync
- postgres
- DisabledPermit
- Editor
- ParkingLot
- Settings
- BadgeStatus
- DataRetentionWorker.ApplyRetentionAsync
- StatTile
- Database schema (EF Core Entities.cs, EnsureCreated)
- GateService (entry/exit decision)
- package.json
- http
- Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)
- ZoneState
- App.xaml.cs
- Program.cs
- SystemSettings
- StillImageCapture
- Tariff
- UserControl
- UserControl
- AdminUser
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
- CityMap.jsx
- ResourceDictionary
- Helpers.cs
- Colors.xaml
- Typography.xaml
- TypeCounts
- DemoDataService.GenerateAsync
- CardHelper

## God Nodes (most connected - your core abstractions)
1. `MockApiClient` - 77 edges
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
- `4. Küçük bileşenler ve modüler CSS` --references--> `MeterBar()`  [INFERRED]
  AGENTS.md → frontend/src/components/MeterBar.jsx
- `4. Küçük bileşenler ve modüler CSS` --references--> `Modal()`  [INFERRED]
  AGENTS.md → frontend/src/components/Modal.jsx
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

## Communities (131 total, 21 thin omitted)

### Community 0 - "DateTime"
Cohesion: 0.09
Nodes (31): ReportsController, GateDecision, Allowed, Denied, PendingReview, GateType, Entry, Exit (+23 more)

### Community 1 - "Task"
Cohesion: 0.07
Nodes (20): CardDto, CreateReservationRequest, PayRequest, RecommendationDto, GateInput, GateServiceTests, GoodCard, LotLocationTests (+12 more)

### Community 2 - "numpy"
Cohesion: 0.05
Nodes (24): run_end_to_end(), parse_source(), is_image_file(), _is_windows(), open_webcam(), utc_now_iso(), get_settings(), draw_layout() (+16 more)

### Community 3 - "test_ocr_utils.py"
Cohesion: 0.05
Nodes (23): assemble_characters(), BaseOcr, choose_best(), EasyOcrEngine, group_lines(), NullOcr, OcrResult, preprocess_variants() (+15 more)

### Community 4 - "AjanOfisi.jsx"
Cohesion: 0.05
Nodes (71): API_URL, ApiError, emitServerStatus(), extractMessage(), getToken(), parseBody(), request(), SERVER_STATUS_EVENT (+63 more)

### Community 5 - "occupancy.py"
Cohesion: 0.11
Nodes (12): compute_slot_ratios(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotLayout, EvaluateTests (+4 more)

### Community 6 - "ApiClient"
Cohesion: 0.12
Nodes (10): ApiClient, ErrorResponse, IApiClient, AuditLog, AbandonedVehicle, CameraAgent, ParkingLotSummary, PlateReadEvent (+2 more)

### Community 7 - "CancellationToken"
Cohesion: 0.09
Nodes (12): AdminController, Now, ParkingController, LotSummaryDto, SessionDto, SettingsDto, TariffDto, TariffRequest (+4 more)

### Community 8 - "react"
Cohesion: 0.05
Nodes (55): evKey(), GateRow(), isToday(), RecentGateEvents(), BrandLogo(), Layout(), LiveFlash(), liveFlashHost (+47 more)

### Community 9 - "GateService.ProcessAsync"
Cohesion: 0.14
Nodes (10): OperatorController, VisionController, AgentHeartbeat, AgentStatusDto, GateDecisionResponse, HeartbeatRequest, ManualPlateRequest, AgentStatusStore (+2 more)

### Community 10 - "AppException.BadRequest"
Cohesion: 0.11
Nodes (16): PermitsController, PermitStatus, Approved, Pending, Rejected, Revoked, AdminCreatePermitRequest, CreatePermitRequest (+8 more)

### Community 11 - "Rezervasyon.jsx"
Cohesion: 0.08
Nodes (49): addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits(), getMyReservations(), getMySessions() (+41 more)

### Community 12 - "ParkingService"
Cohesion: 0.08
Nodes (16): ViolationStatus, FalseAlarm, Open, Resolved, GateEventBroadcastDto, ResolveViolationRequest, SlotDto, SummaryDto (+8 more)

### Community 13 - "ErrorAlert"
Cohesion: 0.08
Nodes (70): 4. Küçük bileşenler ve modüler CSS, createPermit(), createTariff(), createUser(), deleteTariff(), deleteUser(), getAdminLots(), getAuditLogs() (+62 more)

### Community 14 - "SubscriptionService"
Cohesion: 0.11
Nodes (15): SubscriptionPlan, Monthly, Yearly, CreateSubscriptionRequest, SubscriptionDto, SubscriptionReportDto, SubscriptionReportMonthDto, UpdateSubscriptionRequest (+7 more)

### Community 15 - "PlateVoter"
Cohesion: 0.06
Nodes (20): _banner(), GateAgent, PlateVoter, Reading, VoteResult, BackendClient, build_plate_event(), _error_message() (+12 more)

### Community 16 - "db"
Cohesion: 0.04
Nodes (47): build, container_name, depends_on, environment, ports, profiles, condition, container_name (+39 more)

### Community 17 - "AgentManager"
Cohesion: 0.07
Nodes (9): BaseCameraAgent, is_file_source(), mask_source(), AgentManager, load_camera_config(), OccupancyAgent, ManagerTests, DemoConfigTests (+1 more)

### Community 18 - "normalizePlate"
Cohesion: 0.13
Nodes (29): api, qs(), getLotLayout(), getRecommendation(), getSlots(), getSummary(), getZones(), locateVehicle() (+21 more)

### Community 19 - "ModelRegistry"
Cohesion: 0.05
Nodes (10): _cuda_available(), ModelRegistry, build_ocr(), load_char_classes(), YoloCharOcr, PlateDetector, VehicleDetector, YoloModel (+2 more)

### Community 20 - "main.py"
Cohesion: 0.08
Nodes (21): _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_layouts(), config_slots(), health(), http_error_handler() (+13 more)

### Community 21 - "MockApiClient"
Cohesion: 0.13
Nodes (5): ApiException, StatusCode, MockApiClient, Now, MockApiClientTests

### Community 22 - "ParkingModels.cs"
Cohesion: 0.09
Nodes (28): GateChanged, BarrierCommand, Floor, GateDecision, Allowed, Denied, PendingReview, GateEvent (+20 more)

### Community 23 - "ColorVehicleDetector"
Cohesion: 0.10
Nodes (9): ColorVehicleDetector, ascii_text(), draw_car_top(), _polys(), render_background(), render_sample(), DemoContentTests, _load_demo_uret() (+1 more)

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.07
Nodes (33): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+25 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.17
Nodes (5): OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "Panel.jsx"
Cohesion: 0.09
Nodes (42): assignSlot(), getSlotDetail(), unassignSlot(), applySubscription(), getMySubscriptions(), getSubscriptionPlans(), getSubscriptionReport(), getSubscriptions() (+34 more)

### Community 27 - "MockPaymentProvider.ChargeAsync"
Cohesion: 0.23
Nodes (8): CardInfo, IPaymentProvider, Name, MockPaymentProvider, Name, PaymentChargeRequest, PaymentProviderResult, MockPaymentProviderTests

### Community 28 - "LayoutRegistry"
Cohesion: 0.12
Nodes (7): LayoutEntry, LayoutRegistry, _lot_from_id(), KrokiToolTests, RegistryTests, SampleSceneTests, _tool()

### Community 29 - "Violation"
Cohesion: 0.18
Nodes (11): Violation, DetectedAt, Id, Lot, LotId, Note, ResolvedAt, ResolvedBy (+3 more)

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.13
Nodes (29): three@^0.186.0, carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), loadFleet(), MODEL_WEIGHTS, PAINT_TOTAL (+21 more)

### Community 31 - "App.jsx"
Cohesion: 0.11
Nodes (34): App(), NotFound(), useAuth(), ProtectedRoute(), canAccessPath(), homePathForRole(), ROLES, cardColor() (+26 more)

### Community 32 - "OccupancyAgent"
Cohesion: 0.28
Nodes (3): SlotObservation, SlotSmoother, SmootherTests

### Community 33 - "SharedWebcamReader"
Cohesion: 0.09
Nodes (4): SharedWebcam, SharedWebcamReader, FakeCap, SharedWebcamTests

### Community 34 - "API contract (single source of truth)"
Cohesion: 0.10
Nodes (24): AgentStatusStore, DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), ReportService, ReservationService, Project agents / module distribution, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting) (+16 more)

### Community 35 - "User"
Cohesion: 0.07
Nodes (27): AuditLog, Action, CreatedAt, Details, Id, IpAddress, UserEmail, User (+19 more)

### Community 36 - "AnaSayfa.jsx"
Cohesion: 0.11
Nodes (19): getPublicTariffs(), AnimatedNumber(), HomeHero(), LiveLotCard(), OccupancyRing(), LIVE_STATUS, LotCards(), freeBadgeClass() (+11 more)

### Community 37 - "Dashboard.jsx"
Cohesion: 0.12
Nodes (41): generateDemoData(), getAbandoned(), getOccupancyReport(), getRevenueReport(), getActiveSessions(), manualExit(), getLots(), BlockOccupancy() (+33 more)

### Community 38 - "AuditService.LogAsync"
Cohesion: 0.09
Nodes (17): PaymentsController, UserRole, Admin, Driver, Operator, AdminUserDto, CreatePrivacyRequest, CreateUserRequest (+9 more)

### Community 39 - "Zone"
Cohesion: 0.19
Nodes (11): DbSeeder, LotLayouts, Zone, Code, Floor, Id, Lot, LotId (+3 more)

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.09
Nodes (13): CARS, decodePng(), findPalette(), flatten(), here, HEROES, loader, manifest (+5 more)

### Community 41 - "introScene.js"
Cohesion: 0.16
Nodes (23): clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL, HERO_PLATE (+15 more)

### Community 42 - "ParkingView.jsx"
Cohesion: 0.19
Nodes (18): ViewModeToggle(), CarShape(), clamp(), Decor(), fallbackDecor(), isDisabledSlot(), ParkingMap(), ROW_Y (+10 more)

### Community 43 - "ortak.py"
Cohesion: 0.06
Nodes (37): collect(), label_for(), main(), split_items(), char_accuracy(), main(), print_summary(), read_label_csv() (+29 more)

### Community 44 - "Subscription"
Cohesion: 0.09
Nodes (23): Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId, Note (+15 more)

### Community 45 - "AppDbContext"
Cohesion: 0.09
Nodes (18): AppDbContext, AuditLogs, DisabledPermits, GateEvents, ParkingLots, ParkingSessions, ParkingSlots, Payments (+10 more)

### Community 46 - "GateEvent"
Cohesion: 0.09
Nodes (22): GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee, FormatValid (+14 more)

### Community 47 - "SignalRRealtimeService.WatchAsync"
Cohesion: 0.19
Nodes (12): AgentsChanged, ParkingUpdate, RealtimeConnectionChanged, RealtimeState, Connected, Connecting, Disconnected, Reconnecting (+4 more)

### Community 48 - "DateTimeOffset"
Cohesion: 0.12
Nodes (17): ManualTimeProvider, DemoPayment, ParkingSession, PaymentMethod, Card, Cash, DailyOccupancy, HourlyOccupancy (+9 more)

### Community 49 - "FullDemoScenario"
Cohesion: 0.05
Nodes (17): candidates(), _convert(), correct(), is_valid(), iter_all_city_codes(), PlateCorrection, split_plate(), CorrectionTests (+9 more)

### Community 50 - "ParkingSession"
Cohesion: 0.09
Nodes (23): ParkingSession, EntryTime, ExitTime, Fee, Id, IsDisabledPermit, IsManualEntry, IsPaid (+15 more)

### Community 52 - "ShellViewModel"
Cohesion: 0.07
Nodes (18): LoginResponse, User, INavigationService, CurrentViewModel, NavigationService, CurrentViewModel, LoginViewModel, DemoAccounts (+10 more)

### Community 53 - "SidebarItem"
Cohesion: 0.16
Nodes (12): Card, SidebarItem, GroupName, Icon, IsSelected, Label, StatTile, Detail (+4 more)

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
Cohesion: 0.14
Nodes (13): net10.0, Microsoft.NET.Sdk, Microsoft.NET.Sdk, OtoparkSistemi.Desktop.Tests, net10.0, Microsoft.NET.Test.Sdk (17.14.1), xunit (2.9.3), xunit.runner.visualstudio (3.1.4) (+5 more)

### Community 61 - "demo_uret.py"
Cohesion: 0.06
Nodes (33): format_display(), normalize(), DisplayTests, NormalizeTests, assign_cars(), _barrier_cabinet(), build_schedule(), car_sprite() (+25 more)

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
Cohesion: 0.15
Nodes (16): 1. Veri, canlı akış ve 3D mantığına dokunma, 2. Animasyonlar: tek kaynak `src/utils/motion.js`, 3. Açık ve koyu tema eksiksiz desteklenir, UI modernizasyonu — frontend kuralları, STEPS, Tanitim(), applyTheme(), cssToken() (+8 more)

### Community 66 - "AppException"
Cohesion: 0.20
Nodes (6): SlotDetailDto, AppException, StatusCode, SlotAssignmentService, UtcNow, SlotAssignmentTests

### Community 67 - "cameras"
Cohesion: 0.11
Nodes (17): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+9 more)

### Community 68 - "ErrorHandlingMiddleware"
Cohesion: 0.21
Nodes (3): ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyFilter

### Community 69 - "ApiClientTests.CreateHttp"
Cohesion: 0.21
Nodes (4): ApiClientTests, TestHandler, TestTokenStore, RememberMe

### Community 70 - "TimeProvider"
Cohesion: 0.11
Nodes (13): AuthController, PrivacyController, SessionsController, VehiclesController, AdminSubscriptionsController, SubscriptionsController, LoginRequest, LoginResponse (+5 more)

### Community 71 - "NasilCalisir.jsx"
Cohesion: 0.14
Nodes (13): ErrorBoundary, ErrorFallback(), VARIANTS, Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText() (+5 more)

### Community 72 - "karakter_okuma"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 73 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 75 - "ReservationService.CreateAsync"
Cohesion: 0.18
Nodes (10): ReservationsController, SlotType, Disabled, Standard, ReservationDto, ReservationQuoteDto, ReservationQuoteRequest, ReservationSlotOptionDto (+2 more)

### Community 76 - "OtoparkSistemi.Desktop.Core.Api"
Cohesion: 0.07
Nodes (11): CurrentViewModel, OtoparkSistemi.Desktop, OtoparkSistemi.Desktop.Services, OtoparkSistemi.Desktop.Core.Api, OtoparkSistemi.Desktop.Core.Navigation, OtoparkSistemi.Desktop.Core.ViewModels, OtoparkSistemi.Desktop.Tests, StaffPage (+3 more)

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

### Community 81 - "ApiClient.ReadAsync"
Cohesion: 0.11
Nodes (9): graphify, OtoparkSistemi çalışma kuralları, Windows masaüstü uygulaması, IAccessTokenStore, IRealtimeService, MockRealtimeService, DesktopClientRegistration, DpapiTokenStore (+1 more)

### Community 82 - "postgres"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 83 - "DisabledPermit"
Cohesion: 0.15
Nodes (13): DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate, ReviewedAt (+5 more)

### Community 85 - "ParkingLot"
Cohesion: 0.12
Nodes (16): ParkingLot, Address, Code, CreatedAt, DecorJson, Description, FloorsJson, Id (+8 more)

### Community 86 - "Settings"
Cohesion: 0.20
Nodes (4): _read_env_file(), Settings, _to_bool(), SettingsTests

### Community 87 - "BadgeStatus"
Cohesion: 0.40
Nodes (5): BadgeStatus, Disabled, Free, Occupied, PendingReview

### Community 88 - "DataRetentionWorker.ApplyRetentionAsync"
Cohesion: 0.23
Nodes (3): DataRetentionWorker, ReservationExpiryWorker, SchemaGuard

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
Nodes (43): dependencies, bootstrap@^5.3.6, bootstrap-icons@^1.13.1, chart.js@^4.4.9, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, gsap@^3.13.0, @gsap/react@^2.1.2 (+35 more)

### Community 93 - "http"
Cohesion: 0.18
Nodes (10): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, launchUrl, profiles (+2 more)

### Community 94 - "Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)"
Cohesion: 0.22
Nodes (9): src/api/*.js cagrilari, ParkingMap3D / introScene / carFleet 3D sahne, useParkingHub / useParkingLive hooks, api/client.js fetch sarmalayici (JWT, 401 -> cikis), AuthContext / ProtectedRoute (rol bazli), LotContext (secili otopark, akillipark_lot), Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16), ParkingMap SVG kroki (cok otopark/kat, zoom) (+1 more)

### Community 95 - "ZoneState"
Cohesion: 0.16
Nodes (11): ZoneState, ActiveSessions, Disabled, Free, Occupied, Reserved, ReservedSlotIds, Slots (+3 more)

### Community 97 - "Program.cs"
Cohesion: 0.17
Nodes (3): SchemaInfo, VisionApiKeyAttribute, OtoparkSistemi.Api.Middleware

### Community 98 - "SystemSettings"
Cohesion: 0.17
Nodes (12): SystemSettings, AbandonedThresholdHours, ConfidenceThreshold, DailyMaxFee, DataRetentionDays, FreeMinutes, GracePeriodMinutes, Id (+4 more)

### Community 100 - "Tariff"
Cohesion: 0.20
Nodes (8): Tariff, Id, IsActive, MaxMinutes, MinMinutes, Name, Price, FeeCalculator

### Community 101 - "UserControl"
Cohesion: 0.25
Nodes (7): GroupName, IsSelected, Root, UserControl, Icon, Label, UserControl

### Community 102 - "UserControl"
Cohesion: 0.25
Nodes (7): Status, Tag, Badge, Root, UserControl, Border, UserControl

### Community 103 - "AdminUser"
Cohesion: 0.13
Nodes (17): AdminUser, CreateUser, PrivacyRequest, PrivacyRequestStatus, Open, Rejected, Resolved, PrivacyRequestType (+9 more)

### Community 104 - "FeeCalculator (pure fee calculation)"
Cohesion: 0.29
Nodes (6): Backend xUnit tests (SQLite in-memory), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, POST /api/payments/pay (Mock iyzico sandbox)

### Community 105 - "CanliIzleme.jsx"
Cohesion: 0.16
Nodes (26): checkPermit(), getBackendAgents(), getGateEvents(), getReviewQueue(), getViolations(), manualEntry(), overrideSlot(), BarrierIndicator() (+18 more)

### Community 107 - "UserControl"
Cohesion: 0.17
Nodes (11): ConnectionLabel, ConnectionState, Pages, RoleLabel, SelectedPage, SelectedPage.Label, SignOutCommand, User.FullName (+3 more)

### Community 108 - "Orange Rounded-Square Parking 'P' Badge"
Cohesion: 0.40
Nodes (5): Wordmark for Dark Chrome Surfaces (navbar/showcase), Orange Brand Accent Color, Orange Rounded-Square Parking 'P' Badge, White Wordmark Lettering on Transparent Background, Brand Wordmark Image (light-on-dark)

### Community 109 - "graphify knowledge graph (graphify-out/)"
Cohesion: 0.50
Nodes (3): graphify skill (/graphify trigger), graphify knowledge graph (graphify-out/), graphify update . (AST-only rebuild)

### Community 110 - "system_windows"
Cohesion: 0.31
Nodes (3): OtoparkSistemi.Desktop.Controls, OtoparkSistemi.Desktop.Views, ShellView

### Community 111 - "Favicon (Parking P Logo)"
Cohesion: 0.67
Nodes (4): Brand Red Rounded Square (#e0091f), C2PA Content Credentials Manifest (Claude-provided), Favicon (Parking P Logo), White Stroked 'P' Parking Glyph

### Community 123 - "CityMap.jsx"
Cohesion: 0.24
Nodes (10): leaflet@^1.9.4, react-leaflet@^5.0.0, ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon (+2 more)

### Community 124 - "ResourceDictionary"
Cohesion: 0.40
Nodes (4): ResourceDictionary, Surface, Label, Border

### Community 125 - "Helpers.cs"
Cohesion: 0.25
Nodes (4): Money, Passwords, TimeHelper, TurkeyTime

### Community 128 - "TypeCounts"
Cohesion: 0.25
Nodes (7): TypeCounts, CameraOccupied, Free, Occupied, Reserved, Sessions, Total

## Knowledge Gaps
- **491 isolated node(s):** `Now`, `Users`, `Vehicles`, `ParkingLots`, `Zones` (+486 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1089 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Windows masaüstü uygulaması` connect `ApiClient.ReadAsync` to `ApiClient`?**
  _High betweenness centrality (0.253) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `MockApiClient` (e.g. with `StaffWorkspaceTests.LoginOpensTheRoleMenuAndSignOutStopsTheSession()` and `StaffWorkspaceTests.LoginShowsValidationAndDriverErrorsWithoutOpeningWorkspace()`) actually correct?**
  _`MockApiClient` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Now`, `Users`, `Vehicles` to the rest of the system?**
  _491 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DateTime` be split into smaller, more focused modules?**
  _Cohesion score 0.09393939393939393 - nodes in this community are weakly interconnected._
- **Why does `OtoparkSistemi çalışma kuralları` connect `ApiClient.ReadAsync` to `theme.js`?**
  _High betweenness centrality (0.253) - this node is a cross-community bridge._
- **Should `Task` be split into smaller, more focused modules?**
  _Cohesion score 0.06965174129353234 - nodes in this community are weakly interconnected._
- **Why does `UI modernizasyonu — frontend kuralları` connect `theme.js` to `ApiClient.ReadAsync`, `ErrorAlert`?**
  _High betweenness centrality (0.252) - this node is a cross-community bridge._
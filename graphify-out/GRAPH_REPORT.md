# Graph Report - OtoparkSistemi  (2026-12-02)

## Corpus Check
- 383 files · ~203,674 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 70 file(s) not represented in the graph (top: .css 35, (none) 13, .bat 10)

## Summary
- 4589 nodes · 13023 edges · 162 communities (142 shown, 20 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 1048 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d0b28257`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Dtos.cs
- Fact
- numpy
- test_ocr_utils.py
- AjanOfisi.jsx
- occupancy.py
- Task
- List
- react
- DateTimeOffset
- AppException.BadRequest
- Dashboard.jsx
- ParkingService
- App.jsx
- SubscriptionService
- PlateVoter
- db
- AgentManager
- DateTime
- Settings
- main.py
- AppException.BadRequest
- OccupancyAgent
- ColorVehicleDetector
- Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)
- OtoparkSistemi.Api.Services
- server.rs
- CancellationToken
- LayoutRegistry
- ApiClient
- ParkingMap3D.jsx
- TariffViewModel
- ParkingModels.cs
- SharedWebcamReader
- API contract (single source of truth)
- client.js
- motion.js
- system_windows_controls
- App.xaml.cs
- List
- convert-polycars.mjs
- introScene.js
- react
- UserControl
- AggregateReport
- AppDbContext
- GateEvent
- ActionResult
- IReadOnlyList
- FullDemoScenario
- ParkingView.jsx
- Tariff
- UsersViewModel
- ortak.py
- bridge.js
- Payment
- NasilCalisir.jsx
- DashboardViewModel
- OccupancySnapshot
- OtoparkSistemi.Api.csproj
- RelayCommand
- ShellViewModel
- TokenService.cs
- TariffViewModel
- Acik ve koyu tema eksiksiz destegi
- react
- Dtos.cs
- cameras
- ErrorHandlingMiddleware
- ApiClient
- ReadingOutcome
- UserControl
- karakter_okuma
- cameras
- UserControl
- User
- OtoparkSistemi.Desktop.Core.Api
- Otopark Sistemi masaüstü uygulaması
- UserControl
- SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi
- Demo / Simulasyon Test Rehberi
- AracimNerede.jsx
- postgres
- ReportsViewModel
- UserControl
- Toast.jsx
- Dashboard.jsx
- prefersReducedMotion
- UserControl
- UserControl
- Database schema (EF Core Entities.cs, EnsureCreated)
- GateService (entry/exit decision)
- TimeSpan
- http
- UserControl
- UserControl
- UserControl
- UserControl
- UserControl
- SignalRRealtimeService.WatchAsync
- PlateBadge
- degerlendir.py
- test_ocr_utils.py
- DashboardViewModel
- AbandonedRow
- format.js
- NasilCalisir.jsx
- UserControl
- Orange Rounded-Square Parking 'P' Badge
- graphify knowledge graph (graphify-out/)
- PrivacyViewModel
- Favicon (Parking P Logo)
- steps
- AuditService
- .NET 8 downgrade procedure
- RealtimeNotifier
- ReservationExpiryWorker (per minute)
- TokenService (JWT)
- utils (plate.js, format.js, csv.js, sound.js, chartSetup.js)
- Seed giris hesaplari (Yonetici, Operator, Surucu)
- ColorVehicleDetector
- UserControl
- UserControl
- App.xaml.cs
- OtoparkSistemi.Desktop.csproj
- Subscription
- UserControl
- ReportsViewModel
- UserControl
- tauri.conf.json
- desktop/package.json
- ReportPlotControl
- RecentViewModel
- ParkingLot
- normalize
- Otopark Sistemi masaüstü uygulaması
- StillImageCapture
- kroki_to_slots.py
- Editor
- sys
- CameraView
- ResourceDictionary
- bolme.py
- BarrierPhase
- RefreshPart
- ReadingOutcome
- Tauri masaüstü kabuğu
- TurkeyTime
- CreatedStaffCredential
- Colors.xaml
- Typography.xaml
- otopark-sistemi-desktop
- UserControl
- SystemSettings
- .__init__
- officeCommands.js
- shutil

## God Nodes (most connected - your core abstractions)
1. `MockApiClient` - 123 edges
2. `AppDbContext` - 77 edges
3. `react` - 72 edges
4. `ApiClient` - 68 edges
5. `IApiClient` - 63 edges
6. `ErrorAlert()` - 59 edges
7. `ShellViewModel` - 58 edges
8. `OtoparkSistemi.Desktop.Core.Api` - 54 edges
9. `PageHeader()` - 50 edges
10. `PlateBadge()` - 50 edges

## Surprising Connections (you probably didn't know these)
- `4. Küçük bileşenler ve modüler CSS` --references--> `ErrorAlert()`  [INFERRED]
  AGENTS.md → frontend/src/components/ErrorAlert.jsx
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

## Communities (162 total, 20 thin omitted)

### Community 0 - "Dtos.cs"
Cohesion: 0.06
Nodes (31): ReportsController, PaymentMethod, Card, Cash, PrivacyRequestStatus, Open, Rejected, Resolved (+23 more)

### Community 1 - "Fact"
Cohesion: 0.06
Nodes (21): CardDto, PayRequest, RecommendationDto, AuthRefreshTests, GateServiceTests, GoodCard, LotLocationTests, MultiLotAndPermitTests (+13 more)

### Community 2 - "numpy"
Cohesion: 0.06
Nodes (15): parse_source(), is_image_file(), _is_windows(), open_webcam(), BackendClient, build_plate_event(), _error_message(), utc_now_iso() (+7 more)

### Community 3 - "test_ocr_utils.py"
Cohesion: 0.04
Nodes (17): _cuda_available(), ModelRegistry, BaseOcr, build_ocr(), EasyOcrEngine, load_char_classes(), NullOcr, OcrResult (+9 more)

### Community 4 - "AjanOfisi.jsx"
Cohesion: 0.08
Nodes (53): api, ApiError, emitServerStatus(), extractMessage(), parseBody(), request(), SERVER_STATUS_EVENT, VISION_URL (+45 more)

### Community 5 - "occupancy.py"
Cohesion: 0.10
Nodes (12): compute_slot_ratios(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotLayout, EvaluateTests (+4 more)

### Community 6 - "Task"
Cohesion: 0.06
Nodes (10): DataRetentionWorker, ReservationExpiryWorker, SchemaGuard, AbandonedRow, Due, Entry, Overdue, AbandonedViewModel (+2 more)

### Community 7 - "List"
Cohesion: 0.11
Nodes (12): SessionStatus, Active, Completed, AbandonedSessionDto, AuditLogDto, LocateDto, LotSummaryDto, PaymentQuoteDto (+4 more)

### Community 8 - "react"
Cohesion: 0.11
Nodes (31): manualEntry(), resolveReview(), getPublicTariffs(), BlockOccupancy(), cellState(), groupByBlock(), naturalCode(), AnimatedNumber() (+23 more)

### Community 9 - "DateTimeOffset"
Cohesion: 0.09
Nodes (29): GateChanged, DemoPayment, BarrierCommand, GateDecision, Allowed, Denied, PendingReview, GateEvent (+21 more)

### Community 10 - "AppException.BadRequest"
Cohesion: 0.10
Nodes (16): PermitStatus, Approved, Pending, Rejected, Revoked, AdminCreatePermitRequest, CreatePermitRequest, CreateVehicleRequest (+8 more)

### Community 11 - "Dashboard.jsx"
Cohesion: 0.08
Nodes (59): createTariff(), deleteTariff(), generateDemoData(), getAbandoned(), getAdminLots(), getOccupancyReport(), getPermits(), getRevenueReport() (+51 more)

### Community 12 - "ParkingService"
Cohesion: 0.05
Nodes (38): AdminController, Now, PaymentsController, PrivacyController, SessionsController, VehiclesController, OperatorController, ParkingController (+30 more)

### Community 13 - "App.jsx"
Cohesion: 0.10
Nodes (41): createUser(), deleteUser(), getUsers(), updateUser(), setUnauthorizedHandler(), TOKEN_KEY, USER_KEY, App() (+33 more)

### Community 14 - "SubscriptionService"
Cohesion: 0.08
Nodes (23): AdminSubscriptionsController, SubscriptionsController, SubscriptionPlan, Monthly, Yearly, SubscriptionStatus, Active, Cancelled (+15 more)

### Community 15 - "PlateVoter"
Cohesion: 0.08
Nodes (14): _banner(), GateAgent, PlateVoter, Reading, VoteResult, PlateResult, levenshtein(), FakeRecognizer (+6 more)

### Community 16 - "db"
Cohesion: 0.04
Nodes (47): build, container_name, depends_on, environment, ports, profiles, condition, container_name (+39 more)

### Community 17 - "AgentManager"
Cohesion: 0.07
Nodes (7): BaseCameraAgent, is_file_source(), mask_source(), AgentManager, load_camera_config(), ManagerTests, DemoConfigTests

### Community 18 - "DateTime"
Cohesion: 0.15
Nodes (11): ReservationsController, SlotType, Disabled, Standard, CreateReservationRequest, ReservationDto, ReservationQuoteDto, ReservationQuoteRequest (+3 more)

### Community 19 - "Settings"
Cohesion: 0.20
Nodes (4): _read_env_file(), Settings, _to_bool(), SettingsTests

### Community 20 - "main.py"
Cohesion: 0.06
Nodes (26): _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_layouts(), config_slots(), health(), http_error_handler() (+18 more)

### Community 21 - "AppException.BadRequest"
Cohesion: 0.06
Nodes (19): AuthController, RefreshSessionRequest, UserRole, Admin, Driver, Operator, AdminUserDto, CreateUserRequest (+11 more)

### Community 22 - "OccupancyAgent"
Cohesion: 0.12
Nodes (5): OccupancyAgent, SlotObservation, SlotSmoother, ApiTests, SmootherTests

### Community 23 - "ColorVehicleDetector"
Cohesion: 0.06
Nodes (36): draw_car_top(), _polys(), render_background(), render_sample(), format_display(), DisplayTests, assign_cars(), _barrier_cabinet() (+28 more)

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.07
Nodes (33): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+25 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.18
Nodes (6): OtoparkSistemi.Api.Dtos, OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "server.rs"
Cohesion: 0.07
Nodes (20): KEYRING_LOCK, secure_clear_token(), secure_get_token(), secure_set_token(), STORE_ERROR, with_entry(), check_server_health(), get_server_config() (+12 more)

### Community 27 - "CancellationToken"
Cohesion: 0.07
Nodes (11): AuditLog, MockApiClient, Now, TariffToday, MockRealtimeService, ParkingSession, Payment, MapAndRecentTests (+3 more)

### Community 28 - "LayoutRegistry"
Cohesion: 0.09
Nodes (11): LayoutEntry, LayoutNotFound, LayoutRegistry, _lot_from_id(), ascii_text(), AgentAssignTests, _detect(), KrokiToolTests (+3 more)

### Community 29 - "ApiClient"
Cohesion: 0.06
Nodes (21): Windows masaüstü uygulaması, LoginResponse, ApiException, StatusCode, IAccessTokenStore, IApiClient, User, IRealtimeService (+13 more)

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.14
Nodes (27): carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), loadFleet(), MODEL_WEIGHTS, PAINT_TOTAL, PAINTS (+19 more)

### Community 31 - "TariffViewModel"
Cohesion: 0.09
Nodes (15): SaveTariff, Tariff, TariffConfiguration, TariffPricing, TariffDraft, Id, TariffHistoryRow, TariffViewModel (+7 more)

### Community 32 - "ParkingModels.cs"
Cohesion: 0.08
Nodes (19): Floor, MapDecoration, ParkingLayout, ParkingLot, ParkingLotSummary, ParkingSpot, SlotType, Disabled (+11 more)

### Community 33 - "SharedWebcamReader"
Cohesion: 0.08
Nodes (5): SharedWebcam, SharedWebcamReader, FakeCap, SharedWebcamTests, wait_for()

### Community 34 - "API contract (single source of truth)"
Cohesion: 0.10
Nodes (24): AgentStatusStore, DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), ReportService, ReservationService, Project agents / module distribution, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting) (+16 more)

### Community 35 - "client.js"
Cohesion: 0.08
Nodes (25): AuditLog, Action, CreatedAt, Details, Id, IpAddress, UserEmail, PrivacyRequest (+17 more)

### Community 36 - "motion.js"
Cohesion: 0.05
Nodes (60): evKey(), GateRow(), isToday(), RecentGateEvents(), BrandLogo(), Layout(), LIVE_STATUS, LiveFlash() (+52 more)

### Community 37 - "system_windows_controls"
Cohesion: 0.10
Nodes (7): OtoparkSistemi.Desktop.Controls, OtoparkSistemi.Desktop.Views, Card, LotStructureView, MapView, RecentView, TariffView

### Community 38 - "App.xaml.cs"
Cohesion: 0.21
Nodes (7): AssignSlotRequest, SlotDetailDto, AppException, StatusCode, SlotAssignmentService, UtcNow, SlotAssignmentTests

### Community 39 - "List"
Cohesion: 0.19
Nodes (11): DbSeeder, LotLayouts, Zone, Code, Floor, Id, Lot, LotId (+3 more)

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.07
Nodes (16): child, env, frontend, CARS, decodePng(), findPalette(), flatten(), here (+8 more)

### Community 41 - "introScene.js"
Cohesion: 0.16
Nodes (23): clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL, HERO_PLATE (+15 more)

### Community 42 - "react"
Cohesion: 0.10
Nodes (22): ErrorBoundary, ErrorFallback(), VARIANTS, ViewModeToggle(), CarShape(), clamp(), Decor(), fallbackDecor() (+14 more)

### Community 43 - "UserControl"
Cohesion: 0.05
Nodes (42): ActivateCommand, DataContext.InspectCommand, Detail.EntryTime.LocalDateTime, Detail.Plate, Floors, IsFlashing, IsOverdue, OverdueInfo (+34 more)

### Community 44 - "AggregateReport"
Cohesion: 0.07
Nodes (20): AggregateReport, DailyPlot, From, HourlyPlot, IsMock, Methods, Occupancy, PeriodLabel (+12 more)

### Community 45 - "AppDbContext"
Cohesion: 0.09
Nodes (18): AppDbContext, AuditLogs, DisabledPermits, GateEvents, ParkingLots, ParkingSessions, ParkingSlots, Payments (+10 more)

### Community 46 - "GateEvent"
Cohesion: 0.09
Nodes (22): GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee, FormatValid (+14 more)

### Community 47 - "ActionResult"
Cohesion: 0.13
Nodes (14): GateDecision, Allowed, Denied, PendingReview, GateType, Entry, Exit, GateDecisionResponse (+6 more)

### Community 48 - "IReadOnlyList"
Cohesion: 0.10
Nodes (12): AbandonedSettings, ApiClient, ErrorResponse, TariffSettings, AbandonedVehicle, CameraAgent, ParkingSummary, ParkingViolation (+4 more)

### Community 49 - "FullDemoScenario"
Cohesion: 0.05
Nodes (17): candidates(), _convert(), correct(), is_valid(), iter_all_city_codes(), PlateCorrection, split_plate(), CorrectionTests (+9 more)

### Community 50 - "ParkingView.jsx"
Cohesion: 0.10
Nodes (20): ParkingSession, EntryTime, ExitTime, Fee, Id, IsDisabledPermit, IsManualEntry, IsPaid (+12 more)

### Community 51 - "Tariff"
Cohesion: 0.07
Nodes (17): Tariff, Id, IsActive, MaxMinutes, MinMinutes, Name, Price, FeeCalculator (+9 more)

### Community 52 - "UsersViewModel"
Cohesion: 0.09
Nodes (21): AdminUser, CreateUser, UpdateUser, UserRole, Admin, Driver, Operator, Account (+13 more)

### Community 53 - "ortak.py"
Cohesion: 0.16
Nodes (12): main(), make_single_class(), main(), write_classes(), _has_test(), main(), copy_to_vision(), find_split_dir() (+4 more)

### Community 54 - "bridge.js"
Cohesion: 0.09
Nodes (26): APP_TARGET, desktopModules, emitConfigChange(), envConfig(), getServerConfig(), initPlatform(), LEVEL_TO_TOAST, normalizeConfig() (+18 more)

### Community 55 - "Payment"
Cohesion: 0.11
Nodes (18): Payment, Amount, CardLast4, CreatedAt, CreatedBy, Id, Message, Method (+10 more)

### Community 56 - "NasilCalisir.jsx"
Cohesion: 0.11
Nodes (18): PlateReview, CameraId, Confidence, CorrectedPlate, CreatedAt, Gate, GateEvent, GateEventId (+10 more)

### Community 57 - "DashboardViewModel"
Cohesion: 0.08
Nodes (25): Reservation, Amount, CreatedAt, EndTime, Id, PaidAt, Plate, Slot (+17 more)

### Community 58 - "OccupancySnapshot"
Cohesion: 0.07
Nodes (31): OccupancySnapshot, Disabled, Free, FreeForPermitHolders, Lot, OccupancyRate, Occupied, Reserved (+23 more)

### Community 59 - "OtoparkSistemi.Api.csproj"
Cohesion: 0.12
Nodes (15): net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), Microsoft.NET.Test.Sdk (17.14.1), xunit (2.9.3), xunit.runner.visualstudio (3.1.4), Microsoft.NET.Sdk (+7 more)

### Community 60 - "RelayCommand"
Cohesion: 0.11
Nodes (7): PlateReadEvent, ManualViewModel, CanUsePos, OperatorTool, SessionToken, QueueViewModel, UseMock

### Community 61 - "ShellViewModel"
Cohesion: 0.04
Nodes (43): INavigationService, CurrentViewModel, NavigationService, CurrentViewModel, BarrierPanelViewModel, CanOpenManually, Entry, Exit (+35 more)

### Community 62 - "TokenService.cs"
Cohesion: 0.17
Nodes (6): ClaimsPrincipalExtensions, JwtOptions, Audience, ExpiresMinutes, Issuer, Key

### Community 63 - "TariffViewModel"
Cohesion: 0.18
Nodes (12): AgentInfo, CamelModel, ErrorResponse, HealthResponse, LayoutSummary, ModelsHealth, OccupancyAnalyzeResponse, OccupancyPayload (+4 more)

### Community 64 - "Acik ve koyu tema eksiksiz destegi"
Cohesion: 0.12
Nodes (12): Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css), src/components/loader/CarLoader.css, frontend index.html uygulama kabugu (+4 more)

### Community 65 - "react"
Cohesion: 0.13
Nodes (18): 1. Veri, canlı akış ve 3D mantığına dokunma, 2. Animasyonlar: tek kaynak `src/utils/motion.js`, 3. Açık ve koyu tema eksiksiz desteklenir, graphify, OtoparkSistemi çalışma kuralları, UI modernizasyonu — frontend kuralları, canUseWebGL(), HeroStage() (+10 more)

### Community 66 - "Dtos.cs"
Cohesion: 0.21
Nodes (13): bodyBox(), CAR_POS, CAR_YAW, contactShadow(), createHeroScene(), applyLights(), loadCar(), loadGarage() (+5 more)

### Community 67 - "cameras"
Cohesion: 0.11
Nodes (17): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+9 more)

### Community 68 - "ErrorHandlingMiddleware"
Cohesion: 0.15
Nodes (4): ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyAttribute, VisionApiKeyFilter

### Community 69 - "ApiClient"
Cohesion: 0.33
Nodes (5): src/api/*.js cagrilari, ParkingMap3D / introScene / carFleet 3D sahne, useParkingHub / useParkingLive hooks, api/client.js fetch sarmalayici (JWT, 401 -> cikis), AuthContext / ProtectedRoute (rol bazli)

### Community 70 - "ReadingOutcome"
Cohesion: 0.05
Nodes (50): dependencies, bootstrap@^5.3.6, bootstrap-icons@^1.13.1, chart.js@^4.4.9, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, gsap@^3.13.0, @gsap/react@^2.1.2 (+42 more)

### Community 71 - "UserControl"
Cohesion: 0.06
Nodes (30): Account.Email, Account.FullName, CanEditStatus, FormTitle, FullName, IsNew, IsSelf, LoginLabel (+22 more)

### Community 72 - "karakter_okuma"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 73 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 74 - "UserControl"
Cohesion: 0.30
Nodes (3): SessionLoginRequest, OtoparkSistemi.Api.Middleware, OtoparkSistemi.Api.Controllers

### Community 75 - "User"
Cohesion: 0.11
Nodes (16): User, CreatedAt, Email, FullName, Id, IsActive, KvkkAccepted, KvkkAcceptedAt (+8 more)

### Community 76 - "OtoparkSistemi.Desktop.Core.Api"
Cohesion: 0.08
Nodes (4): Money, OtoparkSistemi.Desktop.Core.Api, OtoparkSistemi.Desktop.Core.ViewModels, OtoparkSistemi.Desktop.Tests

### Community 77 - "Otopark Sistemi masaüstü uygulaması"
Cohesion: 0.08
Nodes (25): ParkingSlot, Code, Confidence, Id, IsActive, IsOccupied, MapH, MapW (+17 more)

### Community 78 - "UserControl"
Cohesion: 0.06
Nodes (34): Barriers, Cameras, CanOpenManually, Confidence, DataError, Direction, Feedback, HasError (+26 more)

### Community 79 - "SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi"
Cohesion: 0.18
Nodes (14): Training agent (Roboflow, YOLOv8, ONNX, B1), Sayfa -> use-case eslemesi (UC-01..UC-17), Vite proxy (/api, /hubs, /vision), SharkPark Web Arayuzu (frontend README), docs/AJANLAR.md (modul/ekip dagilimi), docs/API_SOZLESMESI.md (tek dogru kaynak), backend (ASP.NET Core 10, EF Core, SignalR, JWT), Veritabani: SQLite varsayilan / PostgreSQL 17 (+6 more)

### Community 80 - "Demo / Simulasyon Test Rehberi"
Cohesion: 0.14
Nodes (18): DbSeeder.cs (GAZI cep kodlari A01-C08), Demo kameralari (6_demo_baslat.bat, cameras.demo.yaml, CAMERAS_FILE), tools/demo_uret.py demo icerik uretici, Engelli cep ihlali tespiti (A02, 06 ENG 061), Uctan uca demo senaryosu (simulator.py --scenario full-demo, 26 kontrol), Demo / Simulasyon Test Rehberi, Kamera Testi plaka tanima testi (fotograf yukleme), Plakayla giris-cikis LPR zinciri (POST /api/vision/plate-events) (+10 more)

### Community 81 - "AracimNerede.jsx"
Cohesion: 0.16
Nodes (20): API_URL, getToken(), getLotLayout(), getRecommendation(), getSlots(), getSummary(), getZones(), locateVehicle() (+12 more)

### Community 82 - "postgres"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 83 - "ReportsViewModel"
Cohesion: 0.15
Nodes (13): DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate, ReviewedAt (+5 more)

### Community 84 - "UserControl"
Cohesion: 0.06
Nodes (32): ActiveRules, AddCommand, CalculateCommand, CanSchedule, Cap, EffectiveDate, EffectiveFrom, EffectiveHint (+24 more)

### Community 85 - "Toast.jsx"
Cohesion: 0.14
Nodes (13): getLots(), ICONS, ToastContext, ToastItem(), ToastProvider(), DEFAULT_LOT, LOT_STORAGE_KEY, LotContext (+5 more)

### Community 86 - "Dashboard.jsx"
Cohesion: 0.15
Nodes (3): SchemaInfo, ParkingHub, OtoparkSistemi.Api.Hubs

### Community 87 - "prefersReducedMotion"
Cohesion: 0.24
Nodes (9): cardColor(), PanelBody(), RingMenu(), prefersReducedMotion(), query(), hasScrollableAncestor(), initSmoothScroll(), maxScroll() (+1 more)

### Community 88 - "UserControl"
Cohesion: 0.08
Nodes (25): Amount, From, GotReport, IsCustom, LoadCommand, Options, PeakNote, Percent (+17 more)

### Community 89 - "UserControl"
Cohesion: 0.07
Nodes (24): Tag, Value, Root, UserControl, Detail, Title, StatTile, Detail (+16 more)

### Community 90 - "Database schema (EF Core Entities.cs, EnsureCreated)"
Cohesion: 0.17
Nodes (11): AppDbContext (UTC converters), DbSeeder + LotLayouts.Row (map generation), LotHelpers (LotDefaults.DefaultLotCode = GAZI), SchemaGuard (old schema detection), Seed lots (GAZI, MERKEZ, AVM, HASTANE), Database schema (EF Core Entities.cs, EnsureCreated), Tables (Users, Vehicles, Zones, ParkingSlots, ParkingSessions, Reservations, Payments, GateEvents, ...), Lot locations latitude/longitude (v3) (+3 more)

### Community 91 - "GateService (entry/exit decision)"
Cohesion: 0.20
Nodes (10): GateService (entry/exit decision), ParkingHub (SignalR /hubs/parking, operators group), ParkingService (occupancy/recommendation/locate), PermitService (+ PermitRules), Disabled-slot violation detection, DisabledPermit, MapDecor (road, entry, exit, building, elevator, label), Multi-lot and disabled parking (v2, section 11) (+2 more)

### Community 92 - "TimeSpan"
Cohesion: 0.12
Nodes (7): AuditLogViewModel, AuditRow, BarrierTests, ManualClock, ManualTimer, DueTime, ScriptedRealtime

### Community 93 - "http"
Cohesion: 0.18
Nodes (10): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, launchUrl, profiles (+2 more)

### Community 94 - "UserControl"
Cohesion: 0.08
Nodes (18): Abandoned, Alerts, Alerts.Count, ChartDate, ChartNote, DataContext.OpenAlertCommand, FreeSpots, Occupancy (+10 more)

### Community 95 - "UserControl"
Cohesion: 0.08
Nodes (25): ApproveCommand, PlateImage, CreatedAt.LocalDateTime, Items, Items.Count, NewItemsNotice, PlateRead, RejectCommand (+17 more)

### Community 96 - "UserControl"
Cohesion: 0.07
Nodes (26): Floor, LotName, MapH, MapW, MapX, MapY, Types, Zone (+18 more)

### Community 97 - "UserControl"
Cohesion: 0.08
Nodes (25): ActiveSession, AssignCommand, CanUsePos, CashCommand, EnterCommand, ExitCommand, FindCommand, PosCommand (+17 more)

### Community 98 - "UserControl"
Cohesion: 0.12
Nodes (14): ExportFile, ExportStatus, UserControl, Action, Actor, At, Date, Details (+6 more)

### Community 99 - "SignalRRealtimeService.WatchAsync"
Cohesion: 0.16
Nodes (14): AbandonedNotified, AgentsChanged, ParkingUpdate, RealtimeConnectionChanged, RealtimeState, Connected, Connecting, Disconnected (+6 more)

### Community 100 - "PlateBadge"
Cohesion: 0.06
Nodes (64): assignSlot(), checkPermit(), getSlotDetail(), unassignSlot(), getPaymentQuote(), pay(), applySubscription(), getMySubscriptions() (+56 more)

### Community 101 - "degerlendir.py"
Cohesion: 0.20
Nodes (10): char_accuracy(), main(), print_summary(), read_label_csv(), run_char_test(), run_detection_test(), run_end_to_end(), summarize() (+2 more)

### Community 102 - "test_ocr_utils.py"
Cohesion: 0.06
Nodes (16): assemble_characters(), choose_best(), group_lines(), preprocess_variants(), score_candidate(), decode_yolov8_output(), letterbox(), nms() (+8 more)

### Community 103 - "DashboardViewModel"
Cohesion: 0.15
Nodes (10): DashboardAlert, DashboardDestination, Abandoned, Map, Queue, DashboardHour, DashboardViewModel, DashboardTests (+2 more)

### Community 104 - "AbandonedRow"
Cohesion: 0.29
Nodes (6): Backend xUnit tests (SQLite in-memory), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, POST /api/payments/pay (Mock iyzico sandbox)

### Community 105 - "format.js"
Cohesion: 0.06
Nodes (84): 4. Küçük bileşenler ve modüler CSS, createPermit(), getAuditLogs(), getPrivacyRequests(), updatePermit(), updatePrivacyRequest(), addVehicle(), applyPermit() (+76 more)

### Community 106 - "NasilCalisir.jsx"
Cohesion: 0.29
Nodes (11): Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText(), Status(), NasilCalisir(), Tanitim3D (+3 more)

### Community 107 - "UserControl"
Cohesion: 0.10
Nodes (15): ActiveTool, ConnectionLabel, ConnectionState, DismissNoticeCommand, OperatorNotice, Pages, SelectedPage, SelectedPage.Label (+7 more)

### Community 108 - "Orange Rounded-Square Parking 'P' Badge"
Cohesion: 0.40
Nodes (5): Wordmark for Dark Chrome Surfaces (navbar/showcase), Orange Brand Accent Color, Orange Rounded-Square Parking 'P' Badge, White Wordmark Lettering on Transparent Background, Brand Wordmark Image (light-on-dark)

### Community 109 - "graphify knowledge graph (graphify-out/)"
Cohesion: 0.50
Nodes (3): graphify skill (/graphify trigger), graphify knowledge graph (graphify-out/), graphify update . (AST-only rebuild)

### Community 110 - "PrivacyViewModel"
Cohesion: 0.11
Nodes (17): PrivacyRequest, PrivacyRequestStatus, Open, Rejected, Resolved, PrivacyRequestType, Delete, Info (+9 more)

### Community 111 - "Favicon (Parking P Logo)"
Cohesion: 0.67
Nodes (4): Brand Red Rounded Square (#e0091f), C2PA Content Credentials Manifest (Claude-provided), Favicon (Parking P Logo), White Stroked 'P' Parking Glyph

### Community 112 - "steps"
Cohesion: 0.09
Nodes (21): name, runs-on, steps, timeout-minutes, jobs, desktop, name, on (+13 more)

### Community 123 - "ColorVehicleDetector"
Cohesion: 0.12
Nodes (5): ColorVehicleDetector, VehicleDetection, FakeVehicles, DemoContentTests, _load_demo_uret()

### Community 124 - "UserControl"
Cohesion: 0.11
Nodes (18): ActionHint, CanSimulate, Due, NotifyCommand, Overdue, SaveThresholdCommand, Threshold, Vehicle.LotCode (+10 more)

### Community 125 - "UserControl"
Cohesion: 0.12
Nodes (17): BooleanVisibility, DemoAccounts, ErrorMessage, IsBusy, RememberMe, ViewportHeight, EmailInput, EmailLabel (+9 more)

### Community 126 - "App.xaml.cs"
Cohesion: 0.08
Nodes (10): CurrentViewModel, OtoparkSistemi.Desktop, OtoparkSistemi.Desktop.Services, OtoparkSistemi.Desktop.Core.Navigation, OtoparkSistemi.Desktop.Core.Camera, Application, App, Window (+2 more)

### Community 127 - "OtoparkSistemi.Desktop.csproj"
Cohesion: 0.12
Nodes (16): net10.0, Microsoft.NET.Sdk, Microsoft.NET.Sdk, OtoparkSistemi.Desktop.Tests, net10.0, Microsoft.NET.Test.Sdk (17.14.1), xunit (2.9.3), xunit.runner.visualstudio (3.1.4) (+8 more)

### Community 128 - "Subscription"
Cohesion: 0.11
Nodes (18): Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId, Note (+10 more)

### Community 129 - "UserControl"
Cohesion: 0.12
Nodes (16): Note, Request.FullName, Request.Id, Selected.Request.Email, Selected.Request.Message, Selected.Request.Plate, Statuses, UserControl (+8 more)

### Community 130 - "ReportsViewModel"
Cohesion: 0.12
Nodes (15): ReportRange, Custom, Month, Today, Week, ReportRangeOption, ReportsViewModel, From (+7 more)

### Community 131 - "UserControl"
Cohesion: 0.08
Nodes (21): Fee, IsRaised, Sources, Spot, TimingLabel, UserControl, StateLabel, Title (+13 more)

### Community 132 - "tauri.conf.json"
Cohesion: 0.13
Nodes (14): app, windows, build, beforeBuildCommand, beforeDevCommand, devUrl, frontendDist, bundle (+6 more)

### Community 133 - "desktop/package.json"
Cohesion: 0.17
Nodes (12): devDependencies, @tauri-apps/cli@^2.0.0, engines, node, name, private, scripts, frontend:build (+4 more)

### Community 134 - "ReportPlotControl"
Cohesion: 0.26
Nodes (5): Chart, UserControl, Title, ReportPlotControl, CartesianChart

### Community 135 - "RecentViewModel"
Cohesion: 0.17
Nodes (10): OperationSource, Camera, Manual, Unknown, RecentOperation, OperationRow, RecentViewModel, Sources (+2 more)

### Community 136 - "ParkingLot"
Cohesion: 0.11
Nodes (18): ParkingLot, Address, Code, CreatedAt, DecorJson, Description, FloorsJson, Id (+10 more)

### Community 137 - "normalize"
Cohesion: 0.19
Nodes (3): normalize(), LevenshteinTests, NormalizeTests

### Community 138 - "Otopark Sistemi masaüstü uygulaması"
Cohesion: 0.20
Nodes (8): Bağlantı, Masaüstü API entegrasyonu, Sözleşme farkları, Ayarlar, Derleme, test ve dağıtım, Ekranlar, Kurulum, Otopark Sistemi masaüstü uygulaması

### Community 140 - "kroki_to_slots.py"
Cohesion: 0.27
Nodes (6): build_layouts(), fetch_json(), floor_tag(), main(), parse_args(), write_layout()

### Community 141 - "Editor"
Cohesion: 0.25
Nodes (3): Editor, load_frame(), main()

### Community 142 - "sys"
Cohesion: 0.40
Nodes (4): download_roboflow(), extract_zip(), main(), summarize()

### Community 144 - "ResourceDictionary"
Cohesion: 0.29
Nodes (6): Busy, ResourceDictionary, Surface, Error, Label, Border

### Community 145 - "bolme.py"
Cohesion: 0.33
Nodes (4): collect(), label_for(), main(), split_items()

### Community 146 - "BarrierPhase"
Cohesion: 0.40
Nodes (5): BarrierPhase, Closed, Closing, Open, Opening

### Community 147 - "RefreshPart"
Cohesion: 0.33
Nodes (6): RefreshPart, Alerts, All, Capacity, None, Reports

### Community 148 - "ReadingOutcome"
Cohesion: 0.40
Nodes (5): ReadingOutcome, Denied, Open, Payment, Pending

### Community 149 - "Tauri masaüstü kabuğu"
Cohesion: 0.40
Nodes (4): Geliştirme ve paketleme, Sunucu adresleri, Tauri masaüstü kabuğu, Önkoşullar

### Community 151 - "CreatedStaffCredential"
Cohesion: 0.67
Nodes (3): CreatedStaffCredential, Email, Password

### Community 157 - "UserControl"
Cohesion: 0.15
Nodes (12): GroupName, IsSelected, Root, UserControl, Icon, Label, SidebarItem, GroupName (+4 more)

### Community 158 - "SystemSettings"
Cohesion: 0.17
Nodes (12): SystemSettings, AbandonedThresholdHours, ConfidenceThreshold, DailyMaxFee, DataRetentionDays, FreeMinutes, GracePeriodMinutes, Id (+4 more)

### Community 160 - "officeCommands.js"
Cohesion: 0.43
Nodes (7): findLot(), has(), HELP_TEXT, normalizeTr(), parseCommand(), parseFloor(), TR_MAP

## Knowledge Gaps
- **882 isolated node(s):** `Now`, `Users`, `Vehicles`, `ParkingLots`, `Zones` (+877 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1605 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `IApiClient` connect `ApiClient` to `ParkingModels.cs`, `ReportsViewModel`, `Task`, `RecentViewModel`, `DashboardViewModel`, `DateTimeOffset`, `OtoparkSistemi.Desktop.Core.Api`, `PrivacyViewModel`, `TimeSpan`, `IReadOnlyList`, `UsersViewModel`, `CancellationToken`, `RelayCommand`, `ShellViewModel`, `TariffViewModel`?**
  _High betweenness centrality (0.273) - this node is a cross-community bridge._
- **Are the 16 inferred relationships involving `MockApiClient` (e.g. with `BarrierTests.LiveCommandUsesCaptureTimeAndOnlyOpensTheMatchingLaneAndLot()` and `BarrierTests.ManualOpeningRequiresAReasonAndRecordsAuditWithoutCreatingAPassage()`) actually correct?**
  _`MockApiClient` has 16 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Now`, `Users`, `Vehicles` to the rest of the system?**
  _882 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Dtos.cs` be split into smaller, more focused modules?**
  _Cohesion score 0.06464646464646465 - nodes in this community are weakly interconnected._
- **Why does `Windows masaüstü uygulaması` connect `ApiClient` to `react`?**
  _High betweenness centrality (0.271) - this node is a cross-community bridge._
- **Should `Fact` be split into smaller, more focused modules?**
  _Cohesion score 0.0575139146567718 - nodes in this community are weakly interconnected._
- **Why does `OtoparkSistemi çalışma kuralları` connect `react` to `ApiClient`?**
  _High betweenness centrality (0.271) - this node is a cross-community bridge._
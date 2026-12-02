# Graph Report - OtoparkSistemi  (2026-12-02)

## Corpus Check
- 377 files · ~200,379 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 69 file(s) not represented in the graph (top: .css 35, (none) 12, .bat 10)

## Summary
- 4472 nodes · 12711 edges · 157 communities (136 shown, 21 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 1037 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ace0425b`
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
- ActionResult
- Abonelik.jsx
- DateTimeOffset
- AppException.BadRequest
- useToast
- ParkingService
- ShellViewModel
- SubscriptionService
- PlateVoter
- db
- AgentManager
- ApiException
- ModelRegistry
- main.py
- AdminController
- MapViewModel
- ColorVehicleDetector
- Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)
- OtoparkSistemi.Api.Services
- format.js
- CancellationToken
- LayoutRegistry
- ApiClient
- ParkingMap3D.jsx
- TariffViewModel
- ParkingModels.cs
- SharedWebcamReader
- API contract (single source of truth)
- client.js
- App.jsx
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
- SignalRRealtimeService.WatchAsync
- CityMap.jsx
- FullDemoScenario
- ParkingView.jsx
- Tariff
- UsersViewModel
- StatTile
- Enums.cs
- Payment
- NasilCalisir.jsx
- DashboardViewModel
- OccupancySnapshot
- OtoparkSistemi.Api.csproj
- RelayCommand
- CameraViewModel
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
- UserControl
- OtoparkSistemi.Desktop.Core.Api
- Otopark Sistemi masaüstü uygulaması
- UserControl
- SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi
- Demo / Simulasyon Test Rehberi
- YolTarifi.jsx
- postgres
- ReportsViewModel
- UserControl
- PrivacyRequest
- Dashboard.jsx
- prefersReducedMotion
- UserControl
- SidebarItem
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
- ObservableObject
- FeeCalculator (pure fee calculation)
- TimeProvider
- DashboardViewModel
- AbandonedRow
- ErrorAlert
- ObservableObject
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
- PrivacyRequest
- StatTile
- Otopark Sistemi masaüstü uygulaması
- StillImageCapture
- PlateResult
- Editor
- UI modernizasyonu — frontend kuralları
- CameraView
- ResourceDictionary
- UserControl
- BarrierPhase
- RefreshPart
- ReadingOutcome
- Tauri masaüstü kabuğu
- TurkeyTime
- CreatedStaffCredential
- Colors.xaml
- Typography.xaml
- otopark-sistemi-desktop

## God Nodes (most connected - your core abstractions)
1. `MockApiClient` - 123 edges
2. `AppDbContext` - 72 edges
3. `react` - 72 edges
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

## Communities (157 total, 21 thin omitted)

### Community 0 - "Dtos.cs"
Cohesion: 0.07
Nodes (22): ReportsController, AssignSlotRequest, DailyOccupancyDto, DemoDataResultDto, HourlyOccupancyDto, LoginRequest, LoginResponse, OccupancyReportDto (+14 more)

### Community 1 - "Fact"
Cohesion: 0.05
Nodes (26): PaymentsController, CardDto, PaymentQuoteDto, PaymentResultDto, PayRequest, GateInput, GateService, Outcome (+18 more)

### Community 2 - "numpy"
Cohesion: 0.07
Nodes (4): is_image_file(), levenshtein(), wait_for(), LevenshteinTests

### Community 3 - "test_ocr_utils.py"
Cohesion: 0.06
Nodes (18): assemble_characters(), choose_best(), EasyOcrEngine, group_lines(), OcrResult, preprocess_variants(), score_candidate(), decode_yolov8_output() (+10 more)

### Community 4 - "AjanOfisi.jsx"
Cohesion: 0.07
Nodes (62): API_URL, ApiError, emitServerStatus(), extractMessage(), parseBody(), qs(), request(), SERVER_STATUS_EVENT (+54 more)

### Community 5 - "occupancy.py"
Cohesion: 0.10
Nodes (12): compute_slot_ratios(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotLayout, EvaluateTests (+4 more)

### Community 6 - "Task"
Cohesion: 0.07
Nodes (15): IApiClient, AuditLog, AbandonedVehicle, CameraAgent, ParkingSummary, ParkingViolation, RecentOperation, AbandonedRow (+7 more)

### Community 7 - "ActionResult"
Cohesion: 0.07
Nodes (22): OperatorController, ParkingController, SessionStatus, Active, Completed, AbandonedSessionDto, AuditLogDto, GateDecisionResponse (+14 more)

### Community 8 - "Abonelik.jsx"
Cohesion: 0.06
Nodes (48): getBackendAgents(), overrideSlot(), evKey(), GateRow(), isToday(), RecentGateEvents(), AnimatedNumber(), BarrierIndicator() (+40 more)

### Community 9 - "DateTimeOffset"
Cohesion: 0.10
Nodes (23): GateChanged, DemoPayment, BarrierCommand, GateDecision, Allowed, Denied, PendingReview, GateEvent (+15 more)

### Community 10 - "AppException.BadRequest"
Cohesion: 0.09
Nodes (16): VehiclesController, PermitStatus, Approved, Pending, Rejected, Revoked, AdminCreatePermitRequest, CreatePermitRequest (+8 more)

### Community 11 - "useToast"
Cohesion: 0.08
Nodes (44): createTariff(), createUser(), deleteTariff(), deleteUser(), getPrivacyRequests(), getSettings(), getTariffs(), getUsers() (+36 more)

### Community 12 - "ParkingService"
Cohesion: 0.08
Nodes (18): VisionController, ViolationStatus, FalseAlarm, Open, Resolved, AgentHeartbeat, AgentStatusDto, GateEventBroadcastDto (+10 more)

### Community 13 - "ShellViewModel"
Cohesion: 0.04
Nodes (37): LoginResponse, User, MockRealtimeService, MjpegStreamService, LoginViewModel, DemoAccounts, UseMock, ShellViewModel (+29 more)

### Community 14 - "SubscriptionService"
Cohesion: 0.09
Nodes (23): AdminSubscriptionsController, SubscriptionsController, SubscriptionPlan, Monthly, Yearly, SubscriptionStatus, Active, Cancelled (+15 more)

### Community 15 - "PlateVoter"
Cohesion: 0.10
Nodes (13): _banner(), GateAgent, PlateVoter, Reading, VoteResult, FakeRecognizer, GateAgentTests, VideoLoopTests (+5 more)

### Community 16 - "db"
Cohesion: 0.04
Nodes (47): build, container_name, depends_on, environment, ports, profiles, condition, container_name (+39 more)

### Community 17 - "AgentManager"
Cohesion: 0.06
Nodes (9): BaseCameraAgent, is_file_source(), mask_source(), parse_source(), AgentManager, load_camera_config(), ManagerTests, SourceTests (+1 more)

### Community 18 - "ApiException"
Cohesion: 0.15
Nodes (11): ReservationsController, SlotType, Disabled, Standard, CreateReservationRequest, ReservationDto, ReservationQuoteDto, ReservationQuoteRequest (+3 more)

### Community 19 - "ModelRegistry"
Cohesion: 0.05
Nodes (19): run_end_to_end(), get_settings(), _read_env_file(), Settings, _to_bool(), _cuda_available(), ModelRegistry, BaseOcr (+11 more)

### Community 20 - "main.py"
Cohesion: 0.06
Nodes (26): utc_now_iso(), _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_layouts(), config_slots(), health() (+18 more)

### Community 21 - "AdminController"
Cohesion: 0.11
Nodes (14): AdminController, Now, UserRole, Admin, Driver, Operator, AdminUserDto, CreateUserRequest (+6 more)

### Community 22 - "MapViewModel"
Cohesion: 0.07
Nodes (12): OccupancyAgent, BackendClient, build_plate_event(), _error_message(), SlotObservation, SlotSmoother, MockBackend, OccupancyAgentTests (+4 more)

### Community 23 - "ColorVehicleDetector"
Cohesion: 0.08
Nodes (30): annotate_plates(), format_display(), normalize(), DisplayTests, NormalizeTests, assign_cars(), _barrier_cabinet(), build_schedule() (+22 more)

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.07
Nodes (33): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+25 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.18
Nodes (5): OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "format.js"
Cohesion: 0.05
Nodes (76): createPermit(), generateDemoData(), getAbandoned(), getOccupancyReport(), getPermits(), getRevenueReport(), updatePermit(), getGateEvents() (+68 more)

### Community 27 - "CancellationToken"
Cohesion: 0.09
Nodes (14): MockApiClient, Now, TariffToday, GateResult, GateType, Entry, Exit, ParkingSession (+6 more)

### Community 28 - "LayoutRegistry"
Cohesion: 0.08
Nodes (13): LayoutEntry, LayoutNotFound, LayoutRegistry, _lot_from_id(), ascii_text(), draw_car_top(), _polys(), render_background() (+5 more)

### Community 29 - "ApiClient"
Cohesion: 0.08
Nodes (13): AbandonedSettings, ApiClient, ErrorResponse, TariffSettings, ApiException, StatusCode, IAccessTokenStore, DesktopClientRegistration (+5 more)

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.14
Nodes (27): carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), MODEL_WEIGHTS, PAINT_TOTAL, PAINTS, plateTexture() (+19 more)

### Community 31 - "TariffViewModel"
Cohesion: 0.08
Nodes (16): SaveTariff, Tariff, TariffConfiguration, TariffHistoryEntry, TariffPricing, TariffDraft, Id, TariffHistoryRow (+8 more)

### Community 32 - "ParkingModels.cs"
Cohesion: 0.08
Nodes (24): Floor, MapDecoration, OperationSource, Camera, Manual, Unknown, ParkingLayout, ParkingLot (+16 more)

### Community 33 - "SharedWebcamReader"
Cohesion: 0.07
Nodes (6): _is_windows(), open_webcam(), SharedWebcam, SharedWebcamReader, FakeCap, SharedWebcamTests

### Community 34 - "API contract (single source of truth)"
Cohesion: 0.10
Nodes (24): AgentStatusStore, DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), ReportService, ReservationService, Project agents / module distribution, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting) (+16 more)

### Community 35 - "client.js"
Cohesion: 0.07
Nodes (27): AuditLog, Action, CreatedAt, Details, Id, IpAddress, UserEmail, User (+19 more)

### Community 36 - "App.jsx"
Cohesion: 0.05
Nodes (69): setUnauthorizedHandler(), createPrivacyRequest(), App(), NotFound(), AuthContext, AuthProvider(), isTokenExpired(), loadStored() (+61 more)

### Community 37 - "system_windows_controls"
Cohesion: 0.09
Nodes (9): OtoparkSistemi.Desktop.Controls, OtoparkSistemi.Desktop.Services, OtoparkSistemi.Desktop.Views, Card, LotStructureView, ManualView, MapView, RecentView (+1 more)

### Community 38 - "App.xaml.cs"
Cohesion: 0.16
Nodes (5): SlotDetailDto, SlotUpdateResult, SlotAssignmentService, UtcNow, SlotAssignmentTests

### Community 39 - "List"
Cohesion: 0.19
Nodes (11): DbSeeder, LotLayouts, Zone, Code, Floor, Id, Lot, LotId (+3 more)

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.07
Nodes (16): child, env, frontend, CARS, decodePng(), findPalette(), flatten(), here (+8 more)

### Community 41 - "introScene.js"
Cohesion: 0.15
Nodes (24): loadFleet(), clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL (+16 more)

### Community 42 - "react"
Cohesion: 0.07
Nodes (39): ErrorBoundary, ErrorFallback(), VARIANTS, CarLoader(), SPOKES, Wheel(), ViewModeToggle(), CarShape() (+31 more)

### Community 43 - "UserControl"
Cohesion: 0.05
Nodes (42): ActivateCommand, DataContext.InspectCommand, Detail.EntryTime.LocalDateTime, Detail.Plate, Floors, IsFlashing, IsOverdue, OverdueInfo (+34 more)

### Community 44 - "AggregateReport"
Cohesion: 0.07
Nodes (19): AggregateReport, DailyPlot, From, HourlyPlot, IsMock, Methods, Occupancy, PeriodLabel (+11 more)

### Community 45 - "AppDbContext"
Cohesion: 0.09
Nodes (19): AppDbContext, AuditLogs, DisabledPermits, GateEvents, ParkingLots, ParkingSessions, ParkingSlots, Payments (+11 more)

### Community 46 - "GateEvent"
Cohesion: 0.09
Nodes (22): GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee, FormatValid (+14 more)

### Community 47 - "SignalRRealtimeService.WatchAsync"
Cohesion: 0.12
Nodes (18): ParkingLot, Address, Code, CreatedAt, DecorJson, Description, FloorsJson, Id (+10 more)

### Community 48 - "CityMap.jsx"
Cohesion: 0.43
Nodes (6): ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon

### Community 49 - "FullDemoScenario"
Cohesion: 0.05
Nodes (17): candidates(), _convert(), correct(), is_valid(), iter_all_city_codes(), PlateCorrection, split_plate(), CorrectionTests (+9 more)

### Community 50 - "ParkingView.jsx"
Cohesion: 0.10
Nodes (20): ParkingSession, EntryTime, ExitTime, Fee, Id, IsDisabledPermit, IsManualEntry, IsPaid (+12 more)

### Community 51 - "Tariff"
Cohesion: 0.07
Nodes (19): Tariff, Id, IsActive, MaxMinutes, MinMinutes, Name, Price, FeeCalculator (+11 more)

### Community 52 - "UsersViewModel"
Cohesion: 0.09
Nodes (21): AdminUser, CreateUser, UpdateUser, UserRole, Admin, Driver, Operator, Account (+13 more)

### Community 53 - "StatTile"
Cohesion: 0.06
Nodes (37): collect(), label_for(), main(), split_items(), char_accuracy(), main(), print_summary(), read_label_csv() (+29 more)

### Community 54 - "Enums.cs"
Cohesion: 0.07
Nodes (27): GateDecision, Allowed, Denied, PendingReview, GateType, Entry, Exit, PaymentMethod (+19 more)

### Community 55 - "Payment"
Cohesion: 0.13
Nodes (15): Payment, Amount, CardLast4, CreatedAt, CreatedBy, Id, Message, Method (+7 more)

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
Cohesion: 0.10
Nodes (8): Payment, PlateReadEvent, ManualViewModel, CanUsePos, OperatorTool, SessionToken, QueueViewModel, UseMock

### Community 61 - "CameraViewModel"
Cohesion: 0.09
Nodes (15): BarrierPanelViewModel, CanOpenManually, Entry, Exit, BarrierViewModel, IsRaised, StateLabel, Title (+7 more)

### Community 62 - "TokenService.cs"
Cohesion: 0.14
Nodes (6): ClaimsPrincipalExtensions, JwtOptions, Audience, ExpiresMinutes, Issuer, Key

### Community 63 - "TariffViewModel"
Cohesion: 0.18
Nodes (12): AgentInfo, CamelModel, ErrorResponse, HealthResponse, LayoutSummary, ModelsHealth, OccupancyAnalyzeResponse, OccupancyPayload (+4 more)

### Community 64 - "Acik ve koyu tema eksiksiz destegi"
Cohesion: 0.12
Nodes (12): Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css), src/components/loader/CarLoader.css, frontend index.html uygulama kabugu (+4 more)

### Community 65 - "react"
Cohesion: 0.19
Nodes (14): canUseWebGL(), HeroStage(), saveData(), sceneColors(), applyTheme(), cssToken(), currentTheme(), DEFAULT_THEME (+6 more)

### Community 66 - "Dtos.cs"
Cohesion: 0.21
Nodes (13): bodyBox(), CAR_POS, CAR_YAW, contactShadow(), createHeroScene(), applyLights(), loadCar(), loadGarage() (+5 more)

### Community 67 - "cameras"
Cohesion: 0.11
Nodes (17): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+9 more)

### Community 68 - "ErrorHandlingMiddleware"
Cohesion: 0.21
Nodes (3): ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyFilter

### Community 69 - "ApiClient"
Cohesion: 0.33
Nodes (5): src/api/*.js cagrilari, ParkingMap3D / introScene / carFleet 3D sahne, useParkingHub / useParkingLive hooks, api/client.js fetch sarmalayici (JWT, 401 -> cikis), AuthContext / ProtectedRoute (rol bazli)

### Community 70 - "ReadingOutcome"
Cohesion: 0.06
Nodes (45): dependencies, bootstrap@^5.3.6, bootstrap-icons@^1.13.1, chart.js@^4.4.9, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, gsap@^3.13.0, @gsap/react@^2.1.2 (+37 more)

### Community 71 - "UserControl"
Cohesion: 0.06
Nodes (30): Account.Email, Account.FullName, CanEditStatus, FormTitle, FullName, IsNew, IsSelf, LoginLabel (+22 more)

### Community 72 - "karakter_okuma"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 73 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 75 - "UserControl"
Cohesion: 0.18
Nodes (11): Violation, DetectedAt, Id, Lot, LotId, Note, ResolvedAt, ResolvedBy (+3 more)

### Community 76 - "OtoparkSistemi.Desktop.Core.Api"
Cohesion: 0.08
Nodes (5): VisionApiKeyAttribute, Money, OtoparkSistemi.Desktop.Core.Api, OtoparkSistemi.Desktop.Core.ViewModels, OtoparkSistemi.Desktop.Tests

### Community 77 - "Otopark Sistemi masaüstü uygulaması"
Cohesion: 0.14
Nodes (14): ParkingSlot, Code, Confidence, Id, IsActive, IsOccupied, MapH, MapW (+6 more)

### Community 78 - "UserControl"
Cohesion: 0.06
Nodes (34): Barriers, Cameras, CanOpenManually, Confidence, DataError, Direction, Feedback, HasError (+26 more)

### Community 79 - "SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi"
Cohesion: 0.18
Nodes (14): Training agent (Roboflow, YOLOv8, ONNX, B1), Sayfa -> use-case eslemesi (UC-01..UC-17), Vite proxy (/api, /hubs, /vision), SharkPark Web Arayuzu (frontend README), docs/AJANLAR.md (modul/ekip dagilimi), docs/API_SOZLESMESI.md (tek dogru kaynak), backend (ASP.NET Core 10, EF Core, SignalR, JWT), Veritabani: SQLite varsayilan / PostgreSQL 17 (+6 more)

### Community 80 - "Demo / Simulasyon Test Rehberi"
Cohesion: 0.14
Nodes (18): DbSeeder.cs (GAZI cep kodlari A01-C08), Demo kameralari (6_demo_baslat.bat, cameras.demo.yaml, CAMERAS_FILE), tools/demo_uret.py demo icerik uretici, Engelli cep ihlali tespiti (A02, 06 ENG 061), Uctan uca demo senaryosu (simulator.py --scenario full-demo, 26 kontrol), Demo / Simulasyon Test Rehberi, Kamera Testi plaka tanima testi (fotograf yukleme), Plakayla giris-cikis LPR zinciri (POST /api/vision/plate-events) (+10 more)

### Community 81 - "YolTarifi.jsx"
Cohesion: 0.16
Nodes (8): _lin_to_srgb(), load_model(), manifest(), pick_car(), render(), _srgb_to_lin(), load_frame(), main()

### Community 82 - "postgres"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 83 - "ReportsViewModel"
Cohesion: 0.15
Nodes (13): DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate, ReviewedAt (+5 more)

### Community 84 - "UserControl"
Cohesion: 0.06
Nodes (32): ActiveRules, AddCommand, CalculateCommand, CanSchedule, Cap, EffectiveDate, EffectiveFrom, EffectiveHint (+24 more)

### Community 85 - "PrivacyRequest"
Cohesion: 0.17
Nodes (12): SystemSettings, AbandonedThresholdHours, ConfidenceThreshold, DailyMaxFee, DataRetentionDays, FreeMinutes, GracePeriodMinutes, Id (+4 more)

### Community 86 - "Dashboard.jsx"
Cohesion: 0.14
Nodes (4): SchemaInfo, ParkingHub, OtoparkSistemi.Api.Middleware, OtoparkSistemi.Api.Hubs

### Community 87 - "prefersReducedMotion"
Cohesion: 0.24
Nodes (9): cardColor(), PanelBody(), RingMenu(), prefersReducedMotion(), query(), hasScrollableAncestor(), initSmoothScroll(), maxScroll() (+1 more)

### Community 88 - "UserControl"
Cohesion: 0.08
Nodes (25): Amount, From, GotReport, IsCustom, LoadCommand, Options, PeakNote, Percent (+17 more)

### Community 89 - "SidebarItem"
Cohesion: 0.07
Nodes (26): GroupName, IsSelected, Tag, Root, UserControl, Icon, Label, SidebarItem (+18 more)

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
Nodes (24): ActiveSession, AssignCommand, CanUsePos, CashCommand, EnterCommand, ExitCommand, FindCommand, PosCommand (+16 more)

### Community 98 - "UserControl"
Cohesion: 0.09
Nodes (15): CsvText, ExportFile, ExportStatus, UserControl, Action, Actor, At, Date (+7 more)

### Community 99 - "SignalRRealtimeService.WatchAsync"
Cohesion: 0.18
Nodes (15): AbandonedNotified, AgentsChanged, IRealtimeService, ParkingUpdate, RealtimeConnectionChanged, RealtimeState, Connected, Connecting (+7 more)

### Community 100 - "ObservableObject"
Cohesion: 0.08
Nodes (59): api, addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits(), getMyReservations() (+51 more)

### Community 102 - "TimeProvider"
Cohesion: 0.12
Nodes (9): DataRetentionWorker, ReservationExpiryWorker, AuthController, PrivacyController, SessionsController, PermitsController, AuditService, PlateHelper (+1 more)

### Community 103 - "DashboardViewModel"
Cohesion: 0.16
Nodes (10): DashboardAlert, DashboardDestination, Abandoned, Map, Queue, DashboardHour, DashboardViewModel, DashboardTests (+2 more)

### Community 104 - "AbandonedRow"
Cohesion: 0.29
Nodes (6): Backend xUnit tests (SQLite in-memory), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, POST /api/payments/pay (Mock iyzico sandbox)

### Community 105 - "ErrorAlert"
Cohesion: 0.09
Nodes (67): 4. Küçük bileşenler ve modüler CSS, getAdminLots(), getAuditLogs(), getToken(), cashPayment(), manualEntry(), manualExit(), getLots() (+59 more)

### Community 106 - "ObservableObject"
Cohesion: 0.12
Nodes (12): CurrentViewModel, OtoparkSistemi.Desktop, OtoparkSistemi.Desktop.Core.Navigation, INavigationService, CurrentViewModel, NavigationService, CurrentViewModel, Window (+4 more)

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
Cohesion: 0.15
Nodes (16): PrivacyRequest, PrivacyRequestStatus, Open, Rejected, Resolved, PrivacyRequestType, Delete, Info (+8 more)

### Community 111 - "Favicon (Parking P Logo)"
Cohesion: 0.67
Nodes (4): Brand Red Rounded Square (#e0091f), C2PA Content Credentials Manifest (Claude-provided), Favicon (Parking P Logo), White Stroked 'P' Parking Glyph

### Community 112 - "steps"
Cohesion: 0.09
Nodes (21): name, runs-on, steps, timeout-minutes, jobs, desktop, name, on (+13 more)

### Community 123 - "ColorVehicleDetector"
Cohesion: 0.12
Nodes (6): ColorVehicleDetector, VehicleDetection, FakeVehicles, DemoContentTests, _load_demo_uret(), _detect()

### Community 124 - "UserControl"
Cohesion: 0.11
Nodes (18): ActionHint, CanSimulate, Due, NotifyCommand, Overdue, SaveThresholdCommand, Threshold, Vehicle.LotCode (+10 more)

### Community 125 - "UserControl"
Cohesion: 0.12
Nodes (17): BooleanVisibility, DemoAccounts, ErrorMessage, IsBusy, RememberMe, ViewportHeight, EmailInput, EmailLabel (+9 more)

### Community 126 - "App.xaml.cs"
Cohesion: 0.12
Nodes (3): OtoparkSistemi.Desktop.Core.Camera, Application, App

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
Cohesion: 0.16
Nodes (13): ReportRange, Custom, Month, Today, Week, ReportRangeOption, ReportsViewModel, From (+5 more)

### Community 131 - "UserControl"
Cohesion: 0.12
Nodes (15): Fee, Sources, Spot, UserControl, Actor, Date, Entry, Exit (+7 more)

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
Cohesion: 0.30
Nodes (5): OperationRow, RecentViewModel, Sources, UseMock, SourceOption

### Community 136 - "PrivacyRequest"
Cohesion: 0.18
Nodes (11): PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note, Plate (+3 more)

### Community 137 - "StatTile"
Cohesion: 0.18
Nodes (10): Value, Root, UserControl, Detail, Title, StatTile, Detail, Title (+2 more)

### Community 138 - "Otopark Sistemi masaüstü uygulaması"
Cohesion: 0.20
Nodes (8): Bağlantı, Masaüstü API entegrasyonu, Sözleşme farkları, Ayarlar, Derleme, test ve dağıtım, Ekranlar, Kurulum, Otopark Sistemi masaüstü uygulaması

### Community 140 - "PlateResult"
Cohesion: 0.22
Nodes (3): crop_plate(), PlateDetection, PlateResult

### Community 142 - "UI modernizasyonu — frontend kuralları"
Cohesion: 0.25
Nodes (7): 1. Veri, canlı akış ve 3D mantığına dokunma, 2. Animasyonlar: tek kaynak `src/utils/motion.js`, 3. Açık ve koyu tema eksiksiz desteklenir, graphify, OtoparkSistemi çalışma kuralları, UI modernizasyonu — frontend kuralları, Windows masaüstü uygulaması

### Community 144 - "ResourceDictionary"
Cohesion: 0.29
Nodes (6): Busy, ResourceDictionary, Surface, Error, Label, Border

### Community 145 - "UserControl"
Cohesion: 0.29
Nodes (6): IsRaised, TimingLabel, UserControl, StateLabel, Title, BarrierSimulatorControl

### Community 146 - "BarrierPhase"
Cohesion: 0.33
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

## Knowledge Gaps
- **882 isolated node(s):** `Now`, `Users`, `Vehicles`, `ParkingLots`, `Zones` (+877 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1570 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Windows masaüstü uygulaması` connect `UI modernizasyonu — frontend kuralları` to `SignalRRealtimeService.WatchAsync`, `Task`?**
  _High betweenness centrality (0.263) - this node is a cross-community bridge._
- **Are the 16 inferred relationships involving `MockApiClient` (e.g. with `BarrierTests.LiveCommandUsesCaptureTimeAndOnlyOpensTheMatchingLaneAndLot()` and `BarrierTests.ManualOpeningRequiresAReasonAndRecordsAuditWithoutCreatingAPassage()`) actually correct?**
  _`MockApiClient` has 16 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Now`, `Users`, `Vehicles` to the rest of the system?**
  _882 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Dtos.cs` be split into smaller, more focused modules?**
  _Cohesion score 0.06848357791754019 - nodes in this community are weakly interconnected._
- **Why does `IApiClient` connect `Task` to `ParkingModels.cs`, `ReportsViewModel`, `DashboardViewModel`, `RecentViewModel`, `DateTimeOffset`, `OtoparkSistemi.Desktop.Core.Api`, `ShellViewModel`, `UI modernizasyonu — frontend kuralları`, `PrivacyViewModel`, `TimeSpan`, `CameraViewModel`, `UsersViewModel`, `CancellationToken`, `RelayCommand`, `ApiClient`, `TariffViewModel`?**
  _High betweenness centrality (0.259) - this node is a cross-community bridge._
- **Should `Fact` be split into smaller, more focused modules?**
  _Cohesion score 0.05368289637952559 - nodes in this community are weakly interconnected._
- **Should `numpy` be split into smaller, more focused modules?**
  _Cohesion score 0.0748462064251538 - nodes in this community are weakly interconnected._
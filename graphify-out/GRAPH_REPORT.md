# Graph Report - OtoparkSistemi  (2026-12-03)

## Corpus Check
- 481 files · ~248,147 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 73 file(s) not represented in the graph (top: .css 36, (none) 14, .bat 10)

## Summary
- 5438 nodes · 14496 edges · 213 communities (185 shown, 28 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 1083 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `72bf627a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DateTime
- LoginViewModel
- Navbar.jsx
- MockApiClient
- officeCommands.js
- test_layouts.py
- RelayCommand
- ParkingSession
- react
- Fact
- AppException.BadRequest
- PlateBadge
- IRealtimeNotifier
- DateTimeOffset
- SubscriptionService
- PlateVoter
- db
- AgentManager
- DateTime
- pathlib
- main.py
- UsersViewModel
- test_agents.py
- ColorVehicleDetector
- Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)
- OtoparkSistemi.Api.Services
- Loading.jsx
- CancellationToken
- PrivacyRequest
- OtoparkSistemi.Desktop.Core.Api
- ParkingMap3D.jsx
- bridge.ts
- Panel.jsx
- test_shared_camera.py
- API contract (single source of truth)
- AppDbContext.OnModelCreating
- App.jsx
- NasilCalisir.jsx
- with
- ParkingLot
- convert-polycars.mjs
- introScene.js
- UserControl
- UserControl
- CanliIzleme.jsx
- AppDbContext
- GateEvent
- SignalRRealtimeService.WatchAsync
- with
- FullDemoScenario
- operator.rs
- MockPaymentProvider.ChargeAsync
- UsersViewModel
- sys
- bridge.js
- barrier.rs
- ObservableObject
- NasilCalisir.jsx
- OccupancySnapshot
- OtoparkSistemi.Api.csproj
- ShellViewModel
- CameraViewModel
- ShellViewModel
- receipt.rs
- Acik ve koyu tema eksiksiz destegi
- react
- Dtos.cs
- cameras
- ErrorHandlingMiddleware
- AgentManager (cameras.yaml, heartbeat every 10s)
- ReadingOutcome
- system_windows_controls
- karakter_okuma
- cameras
- UcretOde.jsx
- UserControl
- ParkingModels.cs
- ParkingSlot
- assemble_characters
- SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi
- Demo / Simulasyon Test Rehberi
- Rezervasyon.jsx
- postgres
- UserControl
- UserControl
- operator.rs
- Program.cs
- MjpegStreamService
- UserControl
- StatTile
- Database schema (EF Core Entities.cs, EnsureCreated)
- GateService (entry/exit decision)
- StatTile
- http
- server.rs
- Task
- Lakebase Postgres Branching
- UserControl
- UserControl
- SignalRRealtimeService.WatchAsync
- format.ts
- CameraViewModel
- UserControl
- AggregateReport
- auth.ts
- Dashboard.jsx
- Tanitim3D.jsx
- SchemaGuard.EnsureDatabaseAsync
- Orange Rounded-Square Parking 'P' Badge
- graphify knowledge graph (graphify-out/)
- bridge.js
- Favicon (Parking P Logo)
- steps
- AuditService
- .NET 8 downgrade procedure
- RealtimeNotifier
- ReservationExpiryWorker (per minute)
- TokenService (JWT)
- utils (plate.js, format.js, csv.js, sound.js, chartSetup.js)
- Seed giris hesaplari (Yonetici, Operator, Surucu)
- AjanOfisi.jsx
- UserControl
- UserControl
- UserControl
- OtoparkSistemi.Desktop.csproj
- compilerOptions
- UserControl
- App.xaml.cs
- Zone
- TariffViewModel
- CameraViewModel
- UserControl
- BarrierPanelViewModel
- barrier.rs
- DesktopClientRegistration.AddDesktopClients
- UserControl
- Lakebase Postgres
- frontend/package.json
- ObservableObject
- ApiClientTests.CreateHttp
- tauri.conf.json
- OtoparkSistemi.Desktop.csproj
- AppException
- MockApiClient.GetRevenueReportAsync
- UserControl
- UserControl
- CameraView
- .prettierrc.json
- receipt.rs
- Colors.xaml
- desktop/package.json
- Action
- UserControl
- RecentViewModel
- ReportsViewModel
- mod.rs
- prefersReducedMotion
- FeeCalculatorTests
- Layout.jsx
- credentials.rs
- Neon
- gen-api-types.mjs
- ReportPlotControl
- TimeSpan
- CityMap.jsx
- DisabledPermit
- compilerOptions
- Otopark Sistemi masaüstü uygulaması
- SystemSettings
- UI modernizasyonu — frontend kuralları
- Postgres Egress Optimizer
- UserControl
- Semantic Vector Search
- Violation
- ResourceDictionary
- neon/SKILL.md
- Tauri masaüstü kabuğu
- Getting started with Neon: skills, CLI, MCP, and linking
- TokenService.cs
- DashboardViewModel
- RateLimitPolicies.cs
- neon-postgres/SKILL.md
- Managing Lakebase Search with Drizzle
- PrivacyViewModel
- CameraView
- DesktopPlatformAdapter
- EVENTS.md
- Colors.xaml
- Typography.xaml
- otopark-sistemi-desktop
- Claimable Neon
- Example `neon.ts`
- AbandonedRow
- UserControl
- sound.js
- Step 3: Fix
- Full-Text Search with BM25 Ranking
- Setup Flow
- Troubleshooting and Neon-Specific Performance
- App
- desktopAdapter.js
- ReadingOutcome
- TokenStore
- Getting Started with Neon
- Neon Documentation
- Neon Infrastructure as Code
- function-triggers.md
- parse-env.md
- sdk.md

## God Nodes (most connected - your core abstractions)
1. `MockApiClient` - 123 edges
2. `AppDbContext` - 77 edges
3. `react` - 77 edges
4. `ApiClient` - 68 edges
5. `IApiClient` - 63 edges
6. `ErrorAlert()` - 63 edges
7. `ShellViewModel` - 58 edges
8. `OtoparkSistemi.Desktop.Core.Api` - 54 edges
9. `PageHeader()` - 51 edges
10. `PlateBadge()` - 51 edges

## Surprising Connections (you probably didn't know these)
- `AI SDK (Recommended)` --references--> `query()`  [INFERRED]
  .agents/skills/neon-postgres/references/vector-search.md → frontend/src/utils/motion.js
- `Windows masaüstü uygulaması` --references--> `IApiClient`  [INFERRED]
  AGENTS.md → desktop/OtoparkSistemi.Desktop.Core/Api/IApiClient.cs
- `Windows masaüstü uygulaması` --references--> `IRealtimeService`  [INFERRED]
  AGENTS.md → desktop/OtoparkSistemi.Desktop.Core/Api/IRealtimeService.cs
- `4. Küçük bileşenler ve modüler CSS` --references--> `MeterBar()`  [INFERRED]
  AGENTS.md → frontend/src/components/MeterBar.jsx
- `4. Küçük bileşenler ve modüler CSS` --references--> `PlateBadge()`  [INFERRED]
  AGENTS.md → frontend/src/components/PlateBadge.jsx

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

## Communities (213 total, 28 thin omitted)

### Community 0 - "DateTime"
Cohesion: 0.05
Nodes (38): ReportsController, SlotType, Disabled, Standard, AbandonedSessionDto, AgentHeartbeat, AssignSlotRequest, AuditLogDto (+30 more)

### Community 1 - "LoginViewModel"
Cohesion: 0.39
Nodes (3): LoginViewModel, DemoAccounts, UseMock

### Community 2 - "Navbar.jsx"
Cohesion: 0.10
Nodes (29): BrandLogo(), CountBadge(), ADMIN_LINKS, ADMIN_MANAGE_LINKS, ADMIN_REPORT_LINKS, buildMenu(), DRIVER_BOTTOM_LINKS, DRIVER_LINKS (+21 more)

### Community 3 - "MockApiClient"
Cohesion: 0.12
Nodes (8): AdminUser, AuditLog, MockApiClient, Account, Now, TariffToday, TariffConfiguration, TariffHistoryEntry

### Community 4 - "officeCommands.js"
Cohesion: 0.43
Nodes (7): findLot(), has(), HELP_TEXT, normalizeTr(), parseCommand(), parseFloor(), TR_MAP

### Community 5 - "test_layouts.py"
Cohesion: 0.06
Nodes (17): compute_slot_ratios(), draw_layout(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotLayout (+9 more)

### Community 6 - "RelayCommand"
Cohesion: 0.12
Nodes (9): PlateReadEvent, AuditLogViewModel, AuditRow, ManualViewModel, CanUsePos, OperatorTool, SessionToken, QueueViewModel (+1 more)

### Community 7 - "ParkingSession"
Cohesion: 0.04
Nodes (48): AdminController, Now, PaymentsController, PrivacyController, ReservationsController, SessionsController, OperatorController, ParkingController (+40 more)

### Community 8 - "react"
Cohesion: 0.08
Nodes (72): 4. Küçük bileşenler ve modüler CSS, createPermit(), createTariff(), createUser(), deleteTariff(), deleteUser(), generateDemoData(), getSettings() (+64 more)

### Community 9 - "Fact"
Cohesion: 0.05
Nodes (28): GateType, Entry, Exit, CardDto, GateDecisionResponse, ManualPlateRequest, PayRequest, PlateEventRequest (+20 more)

### Community 10 - "AppException.BadRequest"
Cohesion: 0.07
Nodes (24): VehiclesController, PermitStatus, Approved, Pending, Rejected, Revoked, UserRole, Admin (+16 more)

### Community 11 - "PlateBadge"
Cohesion: 0.07
Nodes (58): assignSlot(), checkPermit(), getBackendAgents(), getGateEvents(), getSlotDetail(), manualEntry(), manualExit(), unassignSlot() (+50 more)

### Community 12 - "IRealtimeNotifier"
Cohesion: 0.11
Nodes (10): GateDecision, Allowed, Denied, PendingReview, AgentStatusDto, GateEventBroadcastDto, GateEventDto, SummaryDto (+2 more)

### Community 13 - "DateTimeOffset"
Cohesion: 0.12
Nodes (19): ManualTimeProvider, GateChanged, BarrierCommand, GateDecision, Allowed, Denied, PendingReview, GateEvent (+11 more)

### Community 14 - "SubscriptionService"
Cohesion: 0.11
Nodes (15): SubscriptionPlan, Monthly, Yearly, CreateSubscriptionRequest, SubscriptionDto, SubscriptionPlanDto, SubscriptionReportDto, SubscriptionReportMonthDto (+7 more)

### Community 15 - "PlateVoter"
Cohesion: 0.05
Nodes (21): _banner(), GateAgent, AgentManager, load_camera_config(), OccupancyAgent, PlateVoter, Reading, VoteResult (+13 more)

### Community 16 - "db"
Cohesion: 0.04
Nodes (47): build, container_name, depends_on, environment, ports, profiles, condition, container_name (+39 more)

### Community 17 - "AgentManager"
Cohesion: 0.02
Nodes (88): AdminUserDto, AgentHeartbeat, AgentStatusDto, AssignSlotRequest, AuditLogDto, CardDto, CreatePrivacyRequest, CreateReservationRequest (+80 more)

### Community 18 - "DateTime"
Cohesion: 0.15
Nodes (22): ACTIVE_RES, hasLocation(), YolTarifi(), capitalize(), CurrentPosition, DEMO_STARTS, DemoStart, fetchRoute() (+14 more)

### Community 19 - "pathlib"
Cohesion: 0.04
Nodes (18): _read_env_file(), Settings, _to_bool(), _cuda_available(), ModelRegistry, BaseOcr, build_ocr(), load_char_classes() (+10 more)

### Community 20 - "main.py"
Cohesion: 0.04
Nodes (42): get_settings(), _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_layouts(), config_slots(), health() (+34 more)

### Community 21 - "UsersViewModel"
Cohesion: 0.04
Nodes (48): Account.Email, Account.FullName, CanEditStatus, FormTitle, FullName, IsNew, IsSelf, LoginLabel (+40 more)

### Community 22 - "test_agents.py"
Cohesion: 0.09
Nodes (8): BackendClient, build_plate_event(), _error_message(), utc_now_iso(), MockBackend, OccupancyAgentTests, BackendClientTests, ApiTests

### Community 23 - "ColorVehicleDetector"
Cohesion: 0.05
Nodes (41): ascii_text(), draw_car_top(), _polys(), render_background(), render_sample(), format_display(), levenshtein(), normalize() (+33 more)

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.10
Nodes (21): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+13 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.17
Nodes (6): DbSeeder, OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "Loading.jsx"
Cohesion: 0.14
Nodes (17): CarLoader(), SPOKES, Wheel(), Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText() (+9 more)

### Community 27 - "CancellationToken"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, checkJs, isolatedModules, jsx, lib, module, moduleDetection (+14 more)

### Community 28 - "PrivacyRequest"
Cohesion: 0.12
Nodes (8): LayoutEntry, LayoutNotFound, LayoutRegistry, _lot_from_id(), KrokiToolTests, RegistryTests, SampleSceneTests, _tool()

### Community 29 - "OtoparkSistemi.Desktop.Core.Api"
Cohesion: 0.09
Nodes (4): Money, OtoparkSistemi.Desktop.Core.Api, OtoparkSistemi.Desktop.Core.ViewModels, OtoparkSistemi.Desktop.Tests

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.13
Nodes (29): three@^0.186.0, carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), MODEL_WEIGHTS, PAINT_TOTAL, PAINTS (+21 more)

### Community 31 - "bridge.ts"
Cohesion: 0.11
Nodes (21): AlertSoundType, AppTarget, DesktopAdapterModule, NotifyLevel, NotifyMessage, ServerConfig, ServerConfigInput, desktopModules (+13 more)

### Community 32 - "Panel.jsx"
Cohesion: 0.17
Nodes (23): addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits(), getMyReservations(), getMySessions() (+15 more)

### Community 33 - "test_shared_camera.py"
Cohesion: 0.04
Nodes (14): BaseCameraAgent, is_file_source(), mask_source(), parse_source(), is_image_file(), _is_windows(), open_webcam(), SharedWebcam (+6 more)

### Community 34 - "API contract (single source of truth)"
Cohesion: 0.10
Nodes (24): AgentStatusStore, DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), ReportService, ReservationService, Project agents / module distribution, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting) (+16 more)

### Community 35 - "AppDbContext.OnModelCreating"
Cohesion: 0.09
Nodes (21): AuditLog, Action, CreatedAt, Details, Id, IpAddress, UserEmail, Tariff (+13 more)

### Community 36 - "App.jsx"
Cohesion: 0.07
Nodes (48): bootstrap@^5.3.6, @fontsource-variable/inter@^5.3.0, setUnauthorizedHandler(), AktifAraclar, App(), Dashboard, DenetimKayitlari, DesktopHome() (+40 more)

### Community 37 - "NasilCalisir.jsx"
Cohesion: 0.13
Nodes (12): gsap@^3.13.0, ErrorBoundary, ErrorFallback(), VARIANTS, NasilCalisir(), Tanitim3D, STEPS, Tanitim() (+4 more)

### Community 38 - "with"
Cohesion: 0.05
Nodes (43): env, runs-on, steps, strategy, concurrency, group, needs, permissions (+35 more)

### Community 39 - "ParkingLot"
Cohesion: 0.11
Nodes (18): ParkingLot, Address, Code, CreatedAt, DecorJson, Description, FloorsJson, Id (+10 more)

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.10
Nodes (13): CARS, decodePng(), findPalette(), flatten(), here, HEROES, loader, manifest (+5 more)

### Community 41 - "introScene.js"
Cohesion: 0.15
Nodes (24): loadFleet(), clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL (+16 more)

### Community 42 - "UserControl"
Cohesion: 0.05
Nodes (42): ActivateCommand, DataContext.InspectCommand, Detail.EntryTime.LocalDateTime, Detail.Plate, Floors, IsFlashing, IsOverdue, OverdueInfo (+34 more)

### Community 43 - "UserControl"
Cohesion: 0.07
Nodes (34): api, API_URL, ApiError, CONNECTION_RESTORED_EVENT, ConnectionRestoredDetail, emitServerStatus(), ErrorBody, extractMessage() (+26 more)

### Community 44 - "CanliIzleme.jsx"
Cohesion: 0.07
Nodes (45): CanliIzleme, evKey(), GateRow(), isToday(), RecentGateEvents(), BarrierIndicator(), BentoCell(), BentoGrid() (+37 more)

### Community 45 - "AppDbContext"
Cohesion: 0.09
Nodes (18): AppDbContext, AuditLogs, DisabledPermits, GateEvents, ParkingLots, ParkingSessions, ParkingSlots, Payments (+10 more)

### Community 46 - "GateEvent"
Cohesion: 0.09
Nodes (22): GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee, FormatValid (+14 more)

### Community 47 - "SignalRRealtimeService.WatchAsync"
Cohesion: 0.12
Nodes (18): AbandonedNotified, AgentsChanged, IRealtimeService, ParkingUpdate, RealtimeConnectionChanged, RealtimeState, Connected, Connecting (+10 more)

### Community 48 - "with"
Cohesion: 0.07
Nodes (38): runs-on, steps, run, name, runs-on, steps, runs-on, steps (+30 more)

### Community 49 - "FullDemoScenario"
Cohesion: 0.06
Nodes (16): candidates(), _convert(), correct(), is_valid(), iter_all_city_codes(), PlateCorrection, split_plate(), CorrectionTests (+8 more)

### Community 50 - "operator.rs"
Cohesion: 0.09
Nodes (23): ParkingSession, EntryTime, ExitTime, Fee, Id, IsDisabledPermit, IsManualEntry, IsPaid (+15 more)

### Community 51 - "MockPaymentProvider.ChargeAsync"
Cohesion: 0.17
Nodes (9): CardHelper, CardInfo, IPaymentProvider, Name, MockPaymentProvider, Name, PaymentChargeRequest, PaymentProviderResult (+1 more)

### Community 52 - "UsersViewModel"
Cohesion: 0.26
Nodes (4): SlotDetailDto, SlotAssignmentService, UtcNow, SlotAssignmentTests

### Community 53 - "sys"
Cohesion: 0.05
Nodes (41): collect(), label_for(), main(), split_items(), char_accuracy(), main(), print_summary(), read_label_csv() (+33 more)

### Community 54 - "bridge.js"
Cohesion: 0.11
Nodes (19): PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note, Plate (+11 more)

### Community 55 - "barrier.rs"
Cohesion: 0.10
Nodes (21): Payment, Amount, CardLast4, CreatedAt, CreatedBy, Id, Message, Method (+13 more)

### Community 56 - "ObservableObject"
Cohesion: 0.11
Nodes (18): PlateReview, CameraId, Confidence, CorrectedPlate, CreatedAt, Gate, GateEvent, GateEventId (+10 more)

### Community 57 - "NasilCalisir.jsx"
Cohesion: 0.08
Nodes (25): Reservation, Amount, CreatedAt, EndTime, Id, PaidAt, Plate, Slot (+17 more)

### Community 58 - "OccupancySnapshot"
Cohesion: 0.07
Nodes (31): OccupancySnapshot, Disabled, Free, FreeForPermitHolders, Lot, OccupancyRate, Occupied, Reserved (+23 more)

### Community 59 - "OtoparkSistemi.Api.csproj"
Cohesion: 0.12
Nodes (15): net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), Microsoft.NET.Test.Sdk (17.14.1), xunit (2.9.3), xunit.runner.visualstudio (3.1.4), Microsoft.NET.Sdk (+7 more)

### Community 60 - "ShellViewModel"
Cohesion: 0.15
Nodes (13): User, CreatedAt, Email, FullName, Id, IsActive, KvkkAccepted, KvkkAcceptedAt (+5 more)

### Community 61 - "CameraViewModel"
Cohesion: 0.15
Nodes (12): components, $defs, operations, paths, webhooks, Assert, Check, DeepLoose (+4 more)

### Community 62 - "ShellViewModel"
Cohesion: 0.08
Nodes (24): ShellViewModel, Abandoned, ActiveTool, Audit, Camera, ConnectionLabel, Dashboard, LotStructure (+16 more)

### Community 63 - "receipt.rs"
Cohesion: 0.11
Nodes (5): ColorVehicleDetector, VehicleDetection, FakeVehicles, DemoContentTests, _load_demo_uret()

### Community 64 - "Acik ve koyu tema eksiksiz destegi"
Cohesion: 0.14
Nodes (11): Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css), src/components/loader/CarLoader.css, frontend index.html uygulama kabugu (+3 more)

### Community 65 - "react"
Cohesion: 0.22
Nodes (11): canUseWebGL(), HeroStage(), saveData(), sceneColors(), applyTheme(), currentTheme(), DEFAULT_THEME, storedTheme() (+3 more)

### Community 66 - "Dtos.cs"
Cohesion: 0.21
Nodes (13): bodyBox(), CAR_POS, CAR_YAW, contactShadow(), createHeroScene(), applyLights(), loadCar(), loadGarage() (+5 more)

### Community 67 - "cameras"
Cohesion: 0.11
Nodes (17): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+9 more)

### Community 68 - "ErrorHandlingMiddleware"
Cohesion: 0.17
Nodes (4): SharedTestSettings, ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyFilter

### Community 69 - "AgentManager (cameras.yaml, heartbeat every 10s)"
Cohesion: 0.21
Nodes (12): AgentManager (cameras.yaml, heartbeat every 10s), Backend vision API (POST /api/vision/plate-events, occupancy, heartbeat; X-Api-Key), config/cameras.yaml (camera agents, lotCode, slotsFile), GateAgent (Entry/Exit plate voting), tools/kroki_to_slots.py (generate top-view slots from backend kroki), tests.mock_backend (fake backend :5080), Coklu otopark v2 (lotCode on camera events, ?lot= param), OccupancyAgent (slot polygon intersection + smoothing) (+4 more)

### Community 70 - "ReadingOutcome"
Cohesion: 0.07
Nodes (34): dependencies, bootstrap-icons@^1.13.1, chart.js@^4.4.9, @fontsource-variable/jetbrains-mono@^5.3.0, @gsap/react@^2.1.2, leaflet@^1.9.4, lucide-react@^1.84.0, @microsoft/signalr@^8.0.7 (+26 more)

### Community 71 - "system_windows_controls"
Cohesion: 0.09
Nodes (8): OtoparkSistemi.Desktop.Controls, OtoparkSistemi.Desktop.Views, Card, LotStructureView, ManualView, MapView, RecentView, TariffView

### Community 72 - "karakter_okuma"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 73 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 74 - "UcretOde.jsx"
Cohesion: 0.14
Nodes (17): getPaymentQuote(), pay(), CardPaymentForm(), groupCard(), luhnValid(), MONTHS, TEST_CARDS, THIS_YEAR (+9 more)

### Community 75 - "UserControl"
Cohesion: 0.06
Nodes (34): Barriers, Cameras, CanOpenManually, Confidence, DataError, Direction, Feedback, HasError (+26 more)

### Community 76 - "ParkingModels.cs"
Cohesion: 0.08
Nodes (30): AbandonedVehicle, Floor, MapDecoration, OperationSource, Camera, Manual, Unknown, ParkingLayout (+22 more)

### Community 77 - "ParkingSlot"
Cohesion: 0.14
Nodes (14): ParkingSlot, Code, Confidence, Id, IsActive, IsOccupied, MapH, MapW (+6 more)

### Community 78 - "assemble_characters"
Cohesion: 0.05
Nodes (16): assemble_characters(), choose_best(), EasyOcrEngine, group_lines(), preprocess_variants(), score_candidate(), decode_yolov8_output(), letterbox() (+8 more)

### Community 79 - "SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi"
Cohesion: 0.18
Nodes (14): Training agent (Roboflow, YOLOv8, ONNX, B1), Sayfa -> use-case eslemesi (UC-01..UC-17), Vite proxy (/api, /hubs, /vision), SharkPark Web Arayuzu (frontend README), docs/AJANLAR.md (modul/ekip dagilimi), docs/API_SOZLESMESI.md (tek dogru kaynak), backend (ASP.NET Core 10, EF Core, SignalR, JWT), Veritabani: SQLite varsayilan / PostgreSQL 17 (+6 more)

### Community 80 - "Demo / Simulasyon Test Rehberi"
Cohesion: 0.10
Nodes (24): src/api/*.js cagrilari, ParkingMap3D / introScene / carFleet 3D sahne, useParkingHub / useParkingLive hooks, DbSeeder.cs (GAZI cep kodlari A01-C08), Demo kameralari (6_demo_baslat.bat, cameras.demo.yaml, CAMERAS_FILE), tools/demo_uret.py demo icerik uretici, Engelli cep ihlali tespiti (A02, 06 ENG 061), Uctan uca demo senaryosu (simulator.py --scenario full-demo, 26 kontrol) (+16 more)

### Community 82 - "postgres"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 83 - "UserControl"
Cohesion: 0.06
Nodes (32): ActiveRules, AddCommand, CalculateCommand, CanSchedule, Cap, EffectiveDate, EffectiveFrom, EffectiveHint (+24 more)

### Community 84 - "UserControl"
Cohesion: 0.08
Nodes (55): getAbandoned(), getAdminLots(), getAuditLogs(), getOccupancyReport(), getPermits(), getPrivacyRequests(), getRevenueReport(), qs() (+47 more)

### Community 85 - "operator.rs"
Cohesion: 0.09
Nodes (5): handle_window_event(), OperatorState, play_alert_sound(), start_audio_worker(), Tone

### Community 86 - "Program.cs"
Cohesion: 0.15
Nodes (3): SchemaInfo, ParkingHub, OtoparkSistemi.Api.Hubs

### Community 87 - "MjpegStreamService"
Cohesion: 0.12
Nodes (18): AnimatedNumber(), LiveLotCard(), OccupancyRing(), LIVE_STATUS, meterTone(), DRAWER_OFFSET, drawerSlide(), dropdownPop (+10 more)

### Community 89 - "StatTile"
Cohesion: 0.07
Nodes (24): Tag, Value, Root, UserControl, Detail, Title, StatTile, Detail (+16 more)

### Community 90 - "Database schema (EF Core Entities.cs, EnsureCreated)"
Cohesion: 0.17
Nodes (11): AppDbContext (UTC converters), DbSeeder + LotLayouts.Row (map generation), LotHelpers (LotDefaults.DefaultLotCode = GAZI), SchemaGuard (old schema detection), Seed lots (GAZI, MERKEZ, AVM, HASTANE), Database schema (EF Core Entities.cs, EnsureCreated), Tables (Users, Vehicles, Zones, ParkingSlots, ParkingSessions, Reservations, Payments, GateEvents, ...), Lot locations latitude/longitude (v3) (+3 more)

### Community 91 - "GateService (entry/exit decision)"
Cohesion: 0.20
Nodes (10): GateService (entry/exit decision), ParkingHub (SignalR /hubs/parking, operators group), ParkingService (occupancy/recommendation/locate), PermitService (+ PermitRules), Disabled-slot violation detection, DisabledPermit, MapDecor (road, entry, exit, building, elevator, label), Multi-lot and disabled parking (v2, section 11) (+2 more)

### Community 93 - "http"
Cohesion: 0.18
Nodes (10): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, launchUrl, profiles (+2 more)

### Community 94 - "server.rs"
Cohesion: 0.12
Nodes (12): check_server_health(), health_requires_the_service_response_instead_of_any_http_success(), mock_service(), read(), read_health(), server_url(), server_urls_accept_lan_and_reject_credentials_and_non_http(), ServerConfig (+4 more)

### Community 95 - "Task"
Cohesion: 0.04
Nodes (19): AbandonedSettings, ApiClient, ErrorResponse, LoginResponse, TariffSettings, ApiException, StatusCode, IApiClient (+11 more)

### Community 96 - "Lakebase Postgres Branching"
Cohesion: 0.08
Nodes (25): Beta Support Guidance (Mandatory), Branch Type Decision, Branching in CI/CD, CLI usage, Console and API usage, Create a Normal Branch (Preferred for Real-Data Migration Testing), Create a Schema-Only Branch (Beta, Sensitive Data), Example 1: Migration testing with realistic data (+17 more)

### Community 97 - "UserControl"
Cohesion: 0.08
Nodes (25): Amount, From, GotReport, IsCustom, LoadCommand, Options, PeakNote, Percent (+17 more)

### Community 98 - "UserControl"
Cohesion: 0.08
Nodes (18): Abandoned, Alerts, Alerts.Count, ChartDate, ChartNote, DataContext.OpenAlertCommand, FreeSpots, Occupancy (+10 more)

### Community 100 - "format.ts"
Cohesion: 0.06
Nodes (65): applySubscription(), getMySubscriptions(), getSubscriptionPlans(), getSubscriptionReport(), updateSubscription(), withdrawSubscription(), Abonelikler, PendingSubscriptions() (+57 more)

### Community 102 - "UserControl"
Cohesion: 0.08
Nodes (25): ApproveCommand, PlateImage, CreatedAt.LocalDateTime, Items, Items.Count, NewItemsNotice, PlateRead, RejectCommand (+17 more)

### Community 103 - "AggregateReport"
Cohesion: 0.07
Nodes (20): AggregateReport, DailyPlot, From, HourlyPlot, IsMock, Methods, Occupancy, PeriodLabel (+12 more)

### Community 104 - "auth.ts"
Cohesion: 0.25
Nodes (4): RegisterInput, LoginResponse, RegisterRequest, UserDto

### Community 105 - "Dashboard.jsx"
Cohesion: 0.11
Nodes (37): BlockOccupancy(), cellState(), groupByBlock(), naturalCode(), DateRangeBar(), presetRange(), PRESETS, LotCards() (+29 more)

### Community 106 - "Tanitim3D.jsx"
Cohesion: 0.29
Nodes (6): Backend xUnit tests (SQLite in-memory), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, POST /api/payments/pay (Mock iyzico sandbox)

### Community 107 - "SchemaGuard.EnsureDatabaseAsync"
Cohesion: 0.18
Nodes (3): DataRetentionWorker, ReservationExpiryWorker, SchemaGuard

### Community 108 - "Orange Rounded-Square Parking 'P' Badge"
Cohesion: 0.40
Nodes (5): Wordmark for Dark Chrome Surfaces (navbar/showcase), Orange Brand Accent Color, Orange Rounded-Square Parking 'P' Badge, White Wordmark Lettering on Transparent Background, Brand Wordmark Image (light-on-dark)

### Community 109 - "graphify knowledge graph (graphify-out/)"
Cohesion: 0.50
Nodes (3): graphify skill (/graphify trigger), graphify knowledge graph (graphify-out/), graphify update . (AST-only rebuild)

### Community 110 - "bridge.js"
Cohesion: 0.12
Nodes (17): APP_TARGET, desktopModules, emitConfigChange(), envConfig(), getServerConfig(), initPlatform(), LEVEL_TO_TOAST, normalizeConfig() (+9 more)

### Community 111 - "Favicon (Parking P Logo)"
Cohesion: 0.67
Nodes (4): Brand Red Rounded Square (#e0091f), C2PA Content Credentials Manifest (Claude-provided), Favicon (Parking P Logo), White Stroked 'P' Parking Glyph

### Community 112 - "steps"
Cohesion: 0.20
Nodes (5): SessionLoginRequest, VisionApiKeyAttribute, OtoparkSistemi.Api.Middleware, OtoparkSistemi.Api.Dtos, OtoparkSistemi.Api.Controllers

### Community 123 - "AjanOfisi.jsx"
Cohesion: 0.06
Nodes (64): request(), agentSnapshotUrl(), agentStreamUrl(), analyzeOccupancy(), assignAgent(), getOccupancyLayouts(), getOccupancySample(), getSlotConfig() (+56 more)

### Community 124 - "UserControl"
Cohesion: 0.15
Nodes (12): reactPlugins, reactRules, @eslint/js@^9.39.5, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.5.8, globals@^17.15.0, typescript-eslint@^8.74.0, @eslint/js (+4 more)

### Community 125 - "UserControl"
Cohesion: 0.07
Nodes (26): Floor, LotName, MapH, MapW, MapX, MapY, Types, Zone (+18 more)

### Community 126 - "UserControl"
Cohesion: 0.08
Nodes (24): ActiveSession, AssignCommand, CanUsePos, CashCommand, EnterCommand, ExitCommand, FindCommand, PosCommand (+16 more)

### Community 127 - "OtoparkSistemi.Desktop.csproj"
Cohesion: 0.09
Nodes (23): Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId, Note (+15 more)

### Community 128 - "compilerOptions"
Cohesion: 0.31
Nodes (6): ACCOUNTS, collectErrors(), login(), Role, @playwright/test@^1.65.2, @playwright/test

### Community 129 - "UserControl"
Cohesion: 0.22
Nodes (7): @tailwindcss/vite@^4.3.5, vite@^6.3.5, @vitejs/plugin-react@^4.5.0, CHUNK_BY_PACKAGE, @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 130 - "App.xaml.cs"
Cohesion: 0.07
Nodes (12): CurrentViewModel, Password, OtoparkSistemi.Desktop, OtoparkSistemi.Desktop.Services, OtoparkSistemi.Desktop.Core.Navigation, OtoparkSistemi.Desktop.Core.Camera, Window, Title (+4 more)

### Community 131 - "Zone"
Cohesion: 0.22
Nodes (10): LotLayouts, Zone, Code, Floor, Id, Lot, LotId, Name (+2 more)

### Community 132 - "TariffViewModel"
Cohesion: 0.14
Nodes (10): Tariff, TariffPricing, TariffDraft, Id, TariffHistoryRow, TariffViewModel, CanSchedule, EffectiveHint (+2 more)

### Community 133 - "CameraViewModel"
Cohesion: 0.17
Nodes (7): CameraChoice, CameraReading, LocalTime, CameraViewModel, Barriers, LastReading, Stream

### Community 134 - "UserControl"
Cohesion: 0.06
Nodes (32): ActiveTool, ConnectionLabel, ConnectionState, BooleanVisibility, DemoAccounts, DismissNoticeCommand, ErrorMessage, IsBusy (+24 more)

### Community 135 - "BarrierPanelViewModel"
Cohesion: 0.13
Nodes (13): BarrierPanelViewModel, CanOpenManually, Entry, Exit, BarrierPhase, Closed, Closing, Open (+5 more)

### Community 136 - "barrier.rs"
Cohesion: 0.14
Nodes (8): BarrierController, GateStatus, MockClosed, MockOpen, Unknown, tcp_skeleton_never_reports_a_physical_open(), TcpRelayBarrierController, validate_gate_id()

### Community 138 - "UserControl"
Cohesion: 0.11
Nodes (18): ActionHint, CanSimulate, Due, NotifyCommand, Overdue, SaveThresholdCommand, Threshold, Vehicle.LotCode (+10 more)

### Community 139 - "Lakebase Postgres"
Cohesion: 0.12
Nodes (17): Autoscaling, Branching, Computes, Connection Pooling, Egress Optimization, Free Plan Limits, Gotchas, Instant Restore (+9 more)

### Community 140 - "frontend/package.json"
Cohesion: 0.07
Nodes (27): devDependencies, eslint@^9.39.5, jsdom@^31.0.1, prettier@^3.10.1, tailwindcss@^4.3.5, @testing-library/dom@^10.4.2, @testing-library/jest-dom@^8.0.0, @testing-library/react@^16.3.3 (+19 more)

### Community 141 - "ObservableObject"
Cohesion: 0.23
Nodes (6): INavigationService, CurrentViewModel, NavigationService, CurrentViewModel, NavigationServiceTests, TestViewModel

### Community 142 - "ApiClientTests.CreateHttp"
Cohesion: 0.25
Nodes (4): ApiClientTests, TestHandler, TestTokenStore, RememberMe

### Community 143 - "tauri.conf.json"
Cohesion: 0.10
Nodes (19): app, windows, build, beforeBuildCommand, beforeDevCommand, devUrl, frontendDist, bundle (+11 more)

### Community 144 - "OtoparkSistemi.Desktop.csproj"
Cohesion: 0.12
Nodes (16): net10.0, Microsoft.NET.Sdk, Microsoft.NET.Sdk, OtoparkSistemi.Desktop.Tests, net10.0, Microsoft.NET.Test.Sdk (17.14.1), xunit (2.9.3), xunit.runner.visualstudio (3.1.4) (+8 more)

### Community 145 - "AppException"
Cohesion: 0.09
Nodes (15): AuthController, RefreshSessionRequest, LoginResponse, UserDto, AppException, StatusCode, JwtOptions, Audience (+7 more)

### Community 146 - "MockApiClient.GetRevenueReportAsync"
Cohesion: 0.19
Nodes (14): DemoPayment, PaymentMethod, Card, Cash, DailyOccupancy, HourlyOccupancy, OccupancyReport, ReportPeriod (+6 more)

### Community 147 - "UserControl"
Cohesion: 0.12
Nodes (16): Note, Request.FullName, Request.Id, Selected.Request.Email, Selected.Request.Message, Selected.Request.Plate, Statuses, UserControl (+8 more)

### Community 148 - "UserControl"
Cohesion: 0.12
Nodes (14): ExportFile, ExportStatus, UserControl, Action, Actor, At, Date, Details (+6 more)

### Community 149 - "CameraView"
Cohesion: 0.27
Nodes (4): MjpegStreamService, CameraTests, StreamHandler, Requests

### Community 150 - ".prettierrc.json"
Cohesion: 0.20
Nodes (9): arrowParens, bracketSpacing, endOfLine, jsxSingleQuote, printWidth, semi, singleQuote, tabWidth (+1 more)

### Community 151 - "receipt.rs"
Cohesion: 0.21
Nodes (9): EscPosReceiptPrinter, mock_validates_input_and_escpos_returns_bytes_without_printing(), MockReceiptPrinter, PrintResult, Mock, Prepared, receipt(), ReceiptPayload (+1 more)

### Community 152 - "Colors.xaml"
Cohesion: 0.14
Nodes (14): scripts, build, build:desktop, dev, format, format:check, gen:api-types, lint (+6 more)

### Community 153 - "desktop/package.json"
Cohesion: 0.14
Nodes (16): devDependencies, @tauri-apps/cli@^2.0.0, typescript@5.9, vitest@^3.2.7, engines, node, typescript, vitest (+8 more)

### Community 154 - "Action"
Cohesion: 0.17
Nodes (12): main(), Action, Kiosk, Live, ManualGate, Open, PlateSearch, build_tray() (+4 more)

### Community 155 - "UserControl"
Cohesion: 0.12
Nodes (15): Fee, Sources, Spot, UserControl, Actor, Date, Entry, Exit (+7 more)

### Community 156 - "RecentViewModel"
Cohesion: 0.30
Nodes (5): OperationRow, RecentViewModel, Sources, UseMock, SourceOption

### Community 157 - "ReportsViewModel"
Cohesion: 0.16
Nodes (13): ReportRange, Custom, Month, Today, Week, ReportRangeOption, ReportsViewModel, From (+5 more)

### Community 158 - "mod.rs"
Cohesion: 0.27
Nodes (11): MockBarrierController, get_gate_status(), HardwareConfig, HardwareMode, Mock, Serial, Tcp, open_gate() (+3 more)

### Community 159 - "prefersReducedMotion"
Cohesion: 0.19
Nodes (11): Logs: CLI, Loki, and SDK pagination, Loki-compatible read API, cardColor(), PanelBody(), RingMenu(), prefersReducedMotion(), query(), hasScrollableAncestor() (+3 more)

### Community 160 - "FeeCalculatorTests"
Cohesion: 0.16
Nodes (4): FeeCalculator, FeeCalculatorTests, PlateHelperTests, StaffWorkspaceTests

### Community 161 - "Layout.jsx"
Cohesion: 0.21
Nodes (9): SERVER_STATUS_EVENT, Layout(), BottomNav(), showsBottomNav(), ServerStatusBanner(), BACKOFF_BASE_MS, BACKOFF_MAX_MS, backoffDelay() (+1 more)

### Community 162 - "credentials.rs"
Cohesion: 0.20
Nodes (6): KEYRING_LOCK, secure_clear_token(), secure_get_token(), secure_set_token(), STORE_ERROR, with_entry()

### Community 163 - "Neon"
Cohesion: 0.14
Nodes (14): Architecture: How to Use Neon, Backend Primitives, Branch-First Dev Flow, Checkout, `neon.ts`, and local env files, Choosing the Right Skill, Convert an app onto Neon, Installing and Updating Skills, Manage Neon Resources (+6 more)

### Community 164 - "gen-api-types.mjs"
Cohesion: 0.15
Nodes (7): child, env, frontend, openapi-typescript@^7.13.0, OUT, root, openapi-typescript

### Community 165 - "ReportPlotControl"
Cohesion: 0.26
Nodes (5): Chart, UserControl, Title, ReportPlotControl, CartesianChart

### Community 166 - "TimeSpan"
Cohesion: 0.16
Nodes (5): BarrierTests, ManualClock, ManualTimer, DueTime, ScriptedRealtime

### Community 167 - "CityMap.jsx"
Cohesion: 0.43
Nodes (6): ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon

### Community 168 - "DisabledPermit"
Cohesion: 0.15
Nodes (13): DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate, ReviewedAt (+5 more)

### Community 169 - "compilerOptions"
Cohesion: 0.20
Nodes (9): compilerOptions, allowJs, checkJs, module, moduleResolution, noEmit, skipLibCheck, target (+1 more)

### Community 170 - "Otopark Sistemi masaüstü uygulaması"
Cohesion: 0.20
Nodes (8): Bağlantı, Masaüstü API entegrasyonu, Sözleşme farkları, Ayarlar, Derleme, test ve dağıtım, Ekranlar, Kurulum, Otopark Sistemi masaüstü uygulaması

### Community 171 - "SystemSettings"
Cohesion: 0.17
Nodes (12): SystemSettings, AbandonedThresholdHours, ConfidenceThreshold, DailyMaxFee, DataRetentionDays, FreeMinutes, GracePeriodMinutes, Id (+4 more)

### Community 172 - "UI modernizasyonu — frontend kuralları"
Cohesion: 0.25
Nodes (7): 1. Veri, canlı akış ve 3D mantığına dokunma, 2. Animasyonlar: tek kaynak `src/utils/motion.js`, 3. Açık ve koyu tema eksiksiz desteklenir, graphify, OtoparkSistemi çalışma kuralları, UI modernizasyonu — frontend kuralları, Windows masaüstü uygulaması

### Community 173 - "Postgres Egress Optimizer"
Cohesion: 0.18
Nodes (10): Check if pg_stat_statements is available, Diagnostic queries, Further Reading, Handle empty stats, Interpret the results, Neon Infrastructure as Code (`neon.ts`), Postgres Egress Optimizer, Step 1: Diagnose (+2 more)

### Community 174 - "UserControl"
Cohesion: 0.15
Nodes (12): GroupName, IsSelected, Root, UserControl, Icon, Label, SidebarItem, GroupName (+4 more)

### Community 175 - "Semantic Vector Search"
Cohesion: 0.18
Nodes (11): AI SDK (Recommended), Build the Index, Contents, Create the Extension, OpenAI SDK Alternative, Prepare Embeddings, Query, Semantic Vector Search (+3 more)

### Community 176 - "Violation"
Cohesion: 0.18
Nodes (11): Violation, DetectedAt, Id, Lot, LotId, Note, ResolvedAt, ResolvedBy (+3 more)

### Community 177 - "ResourceDictionary"
Cohesion: 0.29
Nodes (6): Busy, ResourceDictionary, Surface, Error, Label, Border

### Community 178 - "neon/SKILL.md"
Cohesion: 0.20
Nodes (5): Auth, Branch-first dev flow in depth, How checkout composes with neon.ts, Opting out of local env vars, Small static pages on a `public_read` bucket

### Community 179 - "Tauri masaüstü kabuğu"
Cohesion: 0.29
Nodes (6): Donanım köprüsü, Geliştirme ve paketleme, Kurulum paketlerinin dağıtımı, Sunucu adresleri, Tauri masaüstü kabuğu, Önkoşullar

### Community 180 - "Getting started with Neon: skills, CLI, MCP, and linking"
Cohesion: 0.20
Nodes (10): 1. Install the Neon CLI, 2. Install the Neon MCP Server, 3. Install Neon Agent Skills, 4. Link Your Project and Get Started, Bootstrap a New Project, Combined setup: `neon init`, Getting started with Neon: skills, CLI, MCP, and linking, Installing the Right Skill (+2 more)

### Community 182 - "DashboardViewModel"
Cohesion: 0.13
Nodes (13): DashboardAlert, DashboardDestination, Abandoned, Map, Queue, DashboardHour, DashboardViewModel, RefreshPart (+5 more)

### Community 183 - "RateLimitPolicies.cs"
Cohesion: 0.40
Nodes (4): FixedWindowLimitOptions, PermitLimit, WindowSeconds, RateLimitPolicies

### Community 184 - "neon-postgres/SKILL.md"
Cohesion: 0.36
Nodes (4): Adapt the Hybrid Search, Hybrid Search, Rerank with Jev, RRF Example

### Community 185 - "Managing Lakebase Search with Drizzle"
Cohesion: 0.25
Nodes (8): BM25 Index, Config, Extensions, Generate and Store Embeddings, Managing Lakebase Search with Drizzle, Query, Schema, Tune Per Query

### Community 186 - "PrivacyViewModel"
Cohesion: 0.14
Nodes (16): PrivacyRequest, PrivacyRequestStatus, Open, Rejected, Resolved, PrivacyRequestType, Delete, Info (+8 more)

### Community 188 - "DesktopPlatformAdapter"
Cohesion: 0.25
Nodes (3): DesktopPlatformAdapter, loadBridge(), sound

### Community 194 - "Claimable Neon"
Cohesion: 0.29
Nodes (6): Claim, Claimable Neon, If neon claim is missing, Path, With REST, With the CLI

### Community 195 - "Example `neon.ts`"
Cohesion: 0.29
Nodes (6): Branch configuration, Example `neon.ts`, Function env and `neon deploy`, `neon.ts` in depth, Provision services with neon config, Type-safe config: invalid setups don't compile

### Community 196 - "AbandonedRow"
Cohesion: 0.29
Nodes (5): TurkeyTime, AbandonedRow, Due, Entry, Overdue

### Community 197 - "UserControl"
Cohesion: 0.29
Nodes (6): IsRaised, TimingLabel, UserControl, StateLabel, Title, BarrierSimulatorControl

### Community 198 - "sound.js"
Cohesion: 0.43
Nodes (6): playAlertSound(), playAlertSound(), isSoundOn(), playAlert(), SOUND_KEY, TONES

### Community 199 - "Step 3: Fix"
Cohesion: 0.33
Nodes (6): Application-side aggregation, High-frequency queries on static data, JOIN duplication, Missing pagination, Step 3: Fix, Unused columns (SELECT \*)

### Community 200 - "Full-Text Search with BM25 Ranking"
Cohesion: 0.33
Nodes (6): Full-Text Search with BM25 Ranking, Prepare and Index Text, Query and Interpret Scores, Set Parameters at Build Time or Per Query, Set the Candidate Limit, Use Prefilter Selectively

### Community 201 - "Setup Flow"
Cohesion: 0.33
Nodes (6): 1. Select the organization and project, 2. Get the connection string, 3. Pick the connection method and driver, 4. Set up the schema, Setup Flow, When to use pooled vs direct connections

### Community 202 - "Troubleshooting and Neon-Specific Performance"
Cohesion: 0.33
Nodes (6): Choose CLI or MCP, Inspect Neon Cache Behavior Per Query, Interpret Results Safely, Performance Workflow, Pick the Diagnostic, Troubleshooting and Neon-Specific Performance

### Community 204 - "desktopAdapter.js"
Cohesion: 0.47
Nodes (5): SERVER_CONFIG_EVENT, createDesktopAdapter(), persist(), defaults, reportFailure()

### Community 205 - "ReadingOutcome"
Cohesion: 0.40
Nodes (5): ReadingOutcome, Denied, Open, Payment, Pending

### Community 207 - "Getting Started with Neon"
Cohesion: 0.67
Nodes (3): Check the CLI, then credentials, Getting Started with Neon, Set up agent tooling and link the project

### Community 208 - "Neon Documentation"
Cohesion: 0.67
Nodes (3): Fetching Docs as Markdown, Finding the Right Page, Neon Documentation

### Community 209 - "Neon Infrastructure as Code"
Cohesion: 0.67
Nodes (3): Function Triggers, Neon Infrastructure as Code, Type-safe env vars with parseEnv

## Knowledge Gaps
- **897 isolated node(s):** `Now`, `Users`, `Vehicles`, `ParkingLots`, `Zones` (+892 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1993 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **28 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Windows masaüstü uygulaması` connect `UI modernizasyonu — frontend kuralları` to `SignalRRealtimeService.WatchAsync`, `Task`?**
  _High betweenness centrality (0.304) - this node is a cross-community bridge._
- **Are the 16 inferred relationships involving `MockApiClient` (e.g. with `BarrierTests.LiveCommandUsesCaptureTimeAndOnlyOpensTheMatchingLaneAndLot()` and `BarrierTests.ManualOpeningRequiresAReasonAndRecordsAuditWithoutCreatingAPassage()`) actually correct?**
  _`MockApiClient` has 16 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Now`, `Users`, `Vehicles` to the rest of the system?**
  _897 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DateTime` be split into smaller, more focused modules?**
  _Cohesion score 0.054945054945054944 - nodes in this community are weakly interconnected._
- **Why does `UI modernizasyonu — frontend kuralları` connect `UI modernizasyonu — frontend kuralları` to `react`?**
  _High betweenness centrality (0.303) - this node is a cross-community bridge._
- **Should `Navbar.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `MockApiClient` be split into smaller, more focused modules?**
  _Cohesion score 0.11686274509803922 - nodes in this community are weakly interconnected._
# Graph Report - OtoparkSistemi  (2026-12-04)

## Corpus Check
- 537 files · ~283,024 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 39 file(s) not represented in the graph (top: (none) 14, .bat 12, .glb 3)

## Summary
- 5614 nodes · 14712 edges · 205 communities (180 shown, 25 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 1104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `25a63203`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- GateEvent
- client.ts
- react
- DpReleaseService
- Dtos.cs
- test_layouts.py
- QueueViewModel
- Task
- ErrorAlert
- AppException.NotFound
- DisabledPermit
- CameraTestPage.jsx
- ParkingSlot
- DateTimeOffset
- SubscriptionService
- PlateVoter
- db
- AgentManager
- TestDb
- Settings
- main.py
- UsersViewModel
- numpy
- ColorVehicleDetector
- Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)
- OtoparkSistemi.Api.Services
- Loading.jsx
- CancellationToken
- PrivacyRequest
- OtoparkSistemi.Desktop.Core.Api
- ParkingMap3D.jsx
- bridge.ts
- MapViewModel
- BaseCameraAgent
- API contract (single source of truth)
- AppDbContext
- App.jsx
- react
- with
- DateTime
- convert-polycars.mjs
- introScene.js
- UserControl
- UserControl
- AjanOfisi.jsx
- SchemaGuard.EnsureDatabaseAsync
- vision.js
- SignalRRealtimeService.WatchAsync
- with
- FullDemoScenario
- ParkingSession
- MockPaymentProvider.ChargeAsync
- YolTarifi.jsx
- sys
- AuditService.LogAsync
- main.jsx
- TimeSpan
- ColorVehicleDetector
- ParkingSlot
- OtoparkSistemi.Api.csproj
- UserControl
- CameraViewModel
- ShellViewModel
- LotStructureViewModel
- Acik ve koyu tema eksiksiz destegi
- theme.js
- Dtos.cs
- cameras
- ErrorHandlingMiddleware
- PlateAnonymizer
- Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme
- system_windows_controls
- karakter_okuma
- cameras
- SharedWebcamReader
- UserControl
- IReadOnlyList
- DriverControllers.cs
- ModelRegistry
- SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi
- Demo / Simulasyon Test Rehberi
- Rezervasyon.jsx
- postgres
- UserControl
- queries/admin.js
- operator.rs
- PlateBadge
- UserControl
- UserControl
- Database schema (EF Core Entities.cs, EnsureCreated)
- GateService (entry/exit decision)
- StatTile
- http
- server.rs
- carFleet.js
- Lakebase Postgres Branching
- UserControl
- UserControl
- SignalRRealtimeService.WatchAsync
- format.ts
- BackendClient
- UserControl
- AggregateReport
- auth.ts
- api/admin.js
- CameraTestPage.jsx
- RefreshPart
- Orange Rounded-Square Parking 'P' Badge
- graphify knowledge graph (graphify-out/)
- bridge.js
- Favicon (Parking P Logo)
- officeCommands.js
- AuditService
- .NET 8 downgrade procedure
- RealtimeNotifier
- ReservationExpiryWorker (per minute)
- TokenService (JWT)
- utils (plate.js, format.js, csv.js, sound.js, chartSetup.js)
- Seed giris hesaplari (Yonetici, Operator, Surucu)
- OccupancyTestCard.jsx
- DashboardDestination
- UserControl
- UserControl
- SnapshotPreview.jsx
- compilerOptions
- UserControl
- App.xaml.cs
- schemas.py
- TariffViewModel
- CameraViewModel
- UserControl
- Window
- barrier.rs
- eslint.config.js
- UserControl
- Lakebase Postgres
- frontend/package.json
- OccupancyTestCard.jsx
- ApiClient
- tauri.conf.json
- OtoparkSistemi.Desktop.csproj
- TokenService
- prefersReducedMotion
- UserControl
- UserControl
- ApiError
- .prettierrc.json
- receipt.rs
- Colors.xaml
- desktop/package.json
- Action
- UserControl
- RecentViewModel
- ReportRange
- mod.rs
- Payment
- FeeCalculatorTests
- UserControl
- credentials.rs
- Neon
- tr_plate.py
- ReportPlotControl
- CityMap.jsx
- TimeProvider
- compilerOptions
- Otopark Sistemi masaüstü uygulaması
- GateService.ProcessAsync
- Postgres Egress Optimizer
- Semantic Vector Search
- ResourceDictionary
- neon/SKILL.md
- Tauri masaüstü kabuğu
- Getting started with Neon: skills, CLI, MCP, and linking
- DashboardViewModel
- neon-postgres/SKILL.md
- Managing Lakebase Search with Drizzle
- PrivacyRequest
- CameraPreview
- EVENTS.md
- Colors.xaml
- Typography.xaml
- otopark-sistemi-desktop
- Claimable Neon
- Example `neon.ts`
- SidebarItem
- Step 3: Fix
- Full-Text Search with BM25 Ranking
- Setup Flow
- Troubleshooting and Neon-Specific Performance
- schemas.py
- Getting Started with Neon
- Neon Documentation
- Neon Infrastructure as Code
- function-triggers.md
- parse-env.md
- sdk.md
- UserControl
- query
- RealtimeNotifier.cs
- CreatedStaffCredential

## God Nodes (most connected - your core abstractions)
1. `MockApiClient` - 125 edges
2. `react` - 77 edges
3. `AppDbContext` - 72 edges
4. `ApiClient` - 68 edges
5. `ShellViewModel` - 64 edges
6. `ErrorAlert()` - 63 edges
7. `IApiClient` - 56 edges
8. `PlateBadge()` - 51 edges
9. `PageHeader()` - 51 edges
10. `ParkingLot` - 46 edges

## Surprising Connections (you probably didn't know these)
- `Windows masaüstü uygulaması` --references--> `IRealtimeService`  [INFERRED]
  AGENTS.md → desktop/OtoparkSistemi.Desktop.Core/Api/IRealtimeService.cs
- `4. Küçük bileşenler ve modüler CSS` --references--> `PlateBadge()`  [INFERRED]
  AGENTS.md → frontend/src/components/PlateBadge.jsx
- `2. Animasyonlar: tek kaynak `src/utils/motion.js`` --references--> `dur()`  [INFERRED]
  AGENTS.md → frontend/src/utils/motion.js
- `AI SDK (Recommended)` --references--> `query()`  [INFERRED]
  .agents/skills/neon-postgres/references/vector-search.md → frontend/src/utils/motion.js
- `Loki-compatible read API` --references--> `query()`  [INFERRED]
  .agents/skills/neon/references/logs-loki.md → frontend/src/utils/motion.js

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

## Communities (205 total, 25 thin omitted)

### Community 0 - "GateEvent"
Cohesion: 0.06
Nodes (36): GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee, FormatValid (+28 more)

### Community 1 - "client.ts"
Cohesion: 0.08
Nodes (30): API_URL, CONNECTION_RESTORED_EVENT, ConnectionRestoredDetail, emitServerStatus(), ErrorBody, extractMessage(), getToken(), HttpMethod (+22 more)

### Community 2 - "react"
Cohesion: 0.06
Nodes (59): getBackendAgents(), getGateEvents(), manualEntry(), resolveReview(), evKey(), GateRow(), isToday(), RecentGateEvents() (+51 more)

### Community 3 - "DpReleaseService"
Cohesion: 0.07
Nodes (15): ApiException, StatusCode, AdminUser, MockApiClient, Account, Now, TariffToday, TariffConfiguration (+7 more)

### Community 4 - "Dtos.cs"
Cohesion: 0.06
Nodes (31): VisionController, UserRole, Admin, Driver, Operator, AdminUserDto, AgentHeartbeat, AgentStatusDto (+23 more)

### Community 5 - "test_layouts.py"
Cohesion: 0.06
Nodes (17): OccupancyAgent, compute_slot_ratios(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotLayout (+9 more)

### Community 6 - "QueueViewModel"
Cohesion: 0.11
Nodes (10): AbandonedRow, Due, Entry, Overdue, AbandonedViewModel, ActionHint, CanSimulate, QueueViewModel (+2 more)

### Community 7 - "Task"
Cohesion: 0.06
Nodes (12): SessionsController, ParkingController, LayoutZoneDto, LotLayoutDto, LotSummaryDto, RecommendationDto, SessionDto, ZoneDto (+4 more)

### Community 8 - "ErrorAlert"
Cohesion: 0.09
Nodes (65): 4. Küçük bileşenler ve modüler CSS, updateLot(), updateSlot(), cashPayment(), manualExit(), Dashboard, BlockOccupancy(), cellState() (+57 more)

### Community 9 - "AppException.NotFound"
Cohesion: 0.19
Nodes (9): PaymentsController, PaymentResultDto, PayRequest, Money, TimeHelper, ChargeInfo, FeeContext, PaymentService (+1 more)

### Community 10 - "DisabledPermit"
Cohesion: 0.07
Nodes (31): VehiclesController, PermitsController, DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note (+23 more)

### Community 11 - "CameraTestPage.jsx"
Cohesion: 0.20
Nodes (12): CameraTestPage(), AgentTable(), ToggleButton(), AgentTarget(), FilePicker(), RecognizeResult(), RecognizeTestCard(), ModelFlag() (+4 more)

### Community 12 - "ParkingSlot"
Cohesion: 0.04
Nodes (43): ParkingSlot, Code, Confidence, Id, IsActive, IsOccupied, MapH, MapW (+35 more)

### Community 13 - "DateTimeOffset"
Cohesion: 0.05
Nodes (48): GateChanged, DemoPayment, AbandonedVehicle, BarrierCommand, Floor, GateDecision, Allowed, Denied (+40 more)

### Community 14 - "SubscriptionService"
Cohesion: 0.06
Nodes (39): SubscriptionsController, Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId (+31 more)

### Community 15 - "PlateVoter"
Cohesion: 0.06
Nodes (18): _banner(), GateAgent, AgentManager, load_camera_config(), PlateVoter, Reading, VoteResult, levenshtein() (+10 more)

### Community 16 - "db"
Cohesion: 0.04
Nodes (47): build, container_name, depends_on, environment, ports, profiles, condition, container_name (+39 more)

### Community 17 - "AgentManager"
Cohesion: 0.02
Nodes (87): AdminUserDto, AgentHeartbeat, AgentStatusDto, AssignSlotRequest, AuditLogDto, CardDto, CreatePrivacyRequest, CreateReservationRequest (+79 more)

### Community 18 - "TestDb"
Cohesion: 0.11
Nodes (10): LotLocationTests, TestDb, Clock, Db, Gate, Now, Parking, Payments (+2 more)

### Community 19 - "Settings"
Cohesion: 0.19
Nodes (4): _read_env_file(), Settings, _to_bool(), SettingsTests

### Community 20 - "main.py"
Cohesion: 0.05
Nodes (33): run_end_to_end(), utc_now_iso(), get_settings(), _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_layouts() (+25 more)

### Community 21 - "UsersViewModel"
Cohesion: 0.09
Nodes (19): CreateUser, UpdateUser, UserRole, Admin, Driver, Operator, StaffAccountRow, LoginLabel (+11 more)

### Community 22 - "numpy"
Cohesion: 0.05
Nodes (15): is_image_file(), assemble_characters(), choose_best(), group_lines(), OcrResult, preprocess_variants(), score_candidate(), decode_yolov8_output() (+7 more)

### Community 23 - "ColorVehicleDetector"
Cohesion: 0.06
Nodes (34): format_display(), DisplayTests, assign_cars(), _barrier_cabinet(), build_schedule(), car_sprite(), draw_barrier(), draw_car_front() (+26 more)

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.10
Nodes (21): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+13 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.17
Nodes (6): OtoparkSistemi.Api.Dtos, OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "Loading.jsx"
Cohesion: 0.09
Nodes (26): CarLoader(), SPOKES, Wheel(), Reveal(), RevealItem(), ReservationTicket(), sameDay(), toneOf() (+18 more)

### Community 27 - "CancellationToken"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, checkJs, isolatedModules, jsx, lib, module, moduleDetection (+14 more)

### Community 28 - "PrivacyRequest"
Cohesion: 0.08
Nodes (13): LayoutEntry, LayoutNotFound, LayoutRegistry, _lot_from_id(), ascii_text(), draw_car_top(), _polys(), render_background() (+5 more)

### Community 29 - "OtoparkSistemi.Desktop.Core.Api"
Cohesion: 0.09
Nodes (3): OtoparkSistemi.Desktop.Core.Api, OtoparkSistemi.Desktop.Core.ViewModels, OtoparkSistemi.Desktop.Tests

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.22
Nodes (19): hashSeed(), plateTexture(), randomSeed(), buildCars(), buildSlots(), buildStatic(), canvasTexture(), disposeGroup() (+11 more)

### Community 31 - "bridge.ts"
Cohesion: 0.07
Nodes (30): AlertSoundType, AppTarget, DesktopAdapterModule, DesktopPlatformAdapter, NotifyLevel, NotifyMessage, ServerConfig, ServerConfigInput (+22 more)

### Community 32 - "MapViewModel"
Cohesion: 0.11
Nodes (6): SpotDetail, MapViewModel, OverdueInfo, MapZone, SpotTile, Status

### Community 33 - "BaseCameraAgent"
Cohesion: 0.07
Nodes (7): BaseCameraAgent, is_file_source(), mask_source(), parse_source(), StillImageCapture, SourceTests, StillImageTests

### Community 34 - "API contract (single source of truth)"
Cohesion: 0.10
Nodes (24): AgentStatusStore, DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), ReportService, ReservationService, Project agents / module distribution, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting) (+16 more)

### Community 35 - "AppDbContext"
Cohesion: 0.03
Nodes (82): AppDbContext, AuditLogs, DisabledPermits, GateEvents, ParkingLots, ParkingSessions, ParkingSlots, Payments (+74 more)

### Community 36 - "App.jsx"
Cohesion: 0.04
Nodes (78): api, createPrivacyRequest(), Abonelikler, AktifAraclar, App(), CanliIzleme, DenetimKayitlari, DesktopHome() (+70 more)

### Community 37 - "react"
Cohesion: 0.07
Nodes (40): assignSlot(), getSlotDetail(), unassignSlot(), ErrorBoundary, ErrorFallback(), VARIANTS, ViewModeToggle(), CarShape() (+32 more)

### Community 38 - "with"
Cohesion: 0.05
Nodes (43): env, runs-on, steps, strategy, concurrency, group, needs, permissions (+35 more)

### Community 39 - "DateTime"
Cohesion: 0.14
Nodes (14): ReservationsController, SlotType, Disabled, Standard, CardDto, CreateReservationRequest, ReservationDto, ReservationQuoteDto (+6 more)

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.07
Nodes (18): child, env, frontend, CARS, decodePng(), findPalette(), flatten(), here (+10 more)

### Community 41 - "introScene.js"
Cohesion: 0.15
Nodes (24): loadFleet(), clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL (+16 more)

### Community 42 - "UserControl"
Cohesion: 0.07
Nodes (29): DataContext.InspectCommand, IsFlashing, IsOverdue, Spot.Code, Spot.IsOccupied, Spot.IsReserved, Spot.MapH, Spot.MapW (+21 more)

### Community 43 - "UserControl"
Cohesion: 0.06
Nodes (31): Account.Email, Account.FullName, CanEditStatus, FormTitle, FullName, IsNew, IsSelf, LoginLabel (+23 more)

### Community 44 - "AjanOfisi.jsx"
Cohesion: 0.18
Nodes (21): recognizePlate(), AjanOfisi, AgentScreen(), AjanOfisi(), bubbleText(), buildPersonas(), ChatLog(), CHIEF (+13 more)

### Community 45 - "SchemaGuard.EnsureDatabaseAsync"
Cohesion: 0.16
Nodes (4): SchemaGuard, SchemaInfo, SharedTestSettings, SharedTestSettingsTests

### Community 46 - "vision.js"
Cohesion: 0.34
Nodes (12): request(), assignAgent(), getOccupancyLayouts(), getSlotConfig(), getVisionAgents(), getVisionHealth(), opts, startAgent() (+4 more)

### Community 47 - "SignalRRealtimeService.WatchAsync"
Cohesion: 0.09
Nodes (23): AbandonedNotified, AgentsChanged, IRealtimeService, ParkingUpdate, RealtimeConnectionChanged, RealtimeState, Connected, Connecting (+15 more)

### Community 48 - "with"
Cohesion: 0.07
Nodes (38): runs-on, steps, run, name, runs-on, steps, runs-on, steps (+30 more)

### Community 49 - "FullDemoScenario"
Cohesion: 0.10
Nodes (7): FullDemoScenario, garble(), Http, LotState, now_iso(), random_plate(), Simulator

### Community 50 - "ParkingSession"
Cohesion: 0.04
Nodes (56): ParkingSession, EntryTime, ExitTime, Fee, Id, IsDisabledPermit, IsManualEntry, IsPaid (+48 more)

### Community 51 - "MockPaymentProvider.ChargeAsync"
Cohesion: 0.16
Nodes (9): CardHelper, CardInfo, IPaymentProvider, Name, MockPaymentProvider, Name, PaymentChargeRequest, PaymentProviderResult (+1 more)

### Community 52 - "YolTarifi.jsx"
Cohesion: 0.15
Nodes (22): ACTIVE_RES, hasLocation(), YolTarifi(), capitalize(), CurrentPosition, DEMO_STARTS, DemoStart, fetchRoute() (+14 more)

### Community 53 - "sys"
Cohesion: 0.06
Nodes (37): collect(), label_for(), main(), split_items(), char_accuracy(), main(), print_summary(), read_label_csv() (+29 more)

### Community 54 - "AuditService.LogAsync"
Cohesion: 0.06
Nodes (33): AdminController, Now, ReportsController, PrivacyController, AdminSubscriptionsController, PrivacyRequest, CreatedAt, Email (+25 more)

### Community 55 - "main.jsx"
Cohesion: 0.10
Nodes (15): bootstrap@^5.3.6, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, setUnauthorizedHandler(), AuthProvider(), ToastItem(), ToastProvider(), LotProvider() (+7 more)

### Community 56 - "TimeSpan"
Cohesion: 0.13
Nodes (6): AuditLog, AuditLogViewModel, AuditRow, ManualClock, ManualTimer, DueTime

### Community 57 - "ColorVehicleDetector"
Cohesion: 0.12
Nodes (6): ColorVehicleDetector, VehicleDetection, FakeVehicles, DemoContentTests, _load_demo_uret(), _detect()

### Community 58 - "ParkingSlot"
Cohesion: 0.07
Nodes (31): OccupancySnapshot, Disabled, Free, FreeForPermitHolders, Lot, OccupancyRate, Occupied, Reserved (+23 more)

### Community 59 - "OtoparkSistemi.Api.csproj"
Cohesion: 0.12
Nodes (15): net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), Microsoft.NET.Test.Sdk (17.14.1), xunit (2.9.3), xunit.runner.visualstudio (3.1.4), Microsoft.NET.Sdk (+7 more)

### Community 60 - "UserControl"
Cohesion: 0.05
Nodes (42): Camera.DataError, Camera.Stream, LastReading.Confidence, LastReading.LocalTime, LastReading.Plate, LastSearchedPlate, LastUpdatedAt, LastUpdatedAt.LocalDateTime (+34 more)

### Community 61 - "CameraViewModel"
Cohesion: 0.15
Nodes (12): components, $defs, operations, paths, webhooks, Assert, Check, DeepLoose (+4 more)

### Community 62 - "ShellViewModel"
Cohesion: 0.03
Nodes (35): LiveOperationsViewModel, Camera, LastReading, Map, Queue, LoginViewModel, HasQuickLoginAccounts, QuickLoginAccounts (+27 more)

### Community 63 - "LotStructureViewModel"
Cohesion: 0.18
Nodes (9): ParkingLayout, ParkingSpot, SlotType, Disabled, Standard, Zone, LotStructureViewModel, Types (+1 more)

### Community 64 - "Acik ve koyu tema eksiksiz destegi"
Cohesion: 0.14
Nodes (11): Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css), src/components/loader/CarLoader.css, frontend index.html uygulama kabugu (+3 more)

### Community 65 - "theme.js"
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

### Community 69 - "PlateAnonymizer"
Cohesion: 0.21
Nodes (12): AgentManager (cameras.yaml, heartbeat every 10s), Backend vision API (POST /api/vision/plate-events, occupancy, heartbeat; X-Api-Key), config/cameras.yaml (camera agents, lotCode, slotsFile), GateAgent (Entry/Exit plate voting), tools/kroki_to_slots.py (generate top-view slots from backend kroki), tests.mock_backend (fake backend :5080), Coklu otopark v2 (lotCode on camera events, ?lot= param), OccupancyAgent (slot polygon intersection + smoothing) (+4 more)

### Community 70 - "Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme"
Cohesion: 0.09
Nodes (23): dependencies, bootstrap-icons@^1.13.1, chart.js@^4.4.9, gsap@^3.13.0, @gsap/react@^2.1.2, lucide-react@^1.84.0, @microsoft/signalr@^8.0.7, motion@^14.14.0 (+15 more)

### Community 71 - "system_windows_controls"
Cohesion: 0.10
Nodes (3): OtoparkSistemi.Desktop.Controls, OtoparkSistemi.Desktop.Services, OtoparkSistemi.Desktop.Views

### Community 72 - "karakter_okuma"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 73 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 74 - "SharedWebcamReader"
Cohesion: 0.07
Nodes (7): _is_windows(), open_webcam(), SharedWebcam, SharedWebcamReader, FakeCap, SharedWebcamTests, wait_for()

### Community 75 - "UserControl"
Cohesion: 0.07
Nodes (30): Barriers, CanOpenManually, Confidence, DataError, Direction, Feedback, HasError, LastReading (+22 more)

### Community 76 - "IReadOnlyList"
Cohesion: 0.09
Nodes (8): AbandonedSettings, ApiClient, ErrorResponse, TariffSettings, CameraAgent, ParkingLotSummary, ParkingViolation, RecentOperation

### Community 77 - "DriverControllers.cs"
Cohesion: 0.16
Nodes (7): FixedWindowLimitOptions, PermitLimit, WindowSeconds, RateLimitPolicies, VisionApiKeyAttribute, OtoparkSistemi.Api.Middleware, OtoparkSistemi.Api.Controllers

### Community 78 - "ModelRegistry"
Cohesion: 0.05
Nodes (18): run_char_test(), _cuda_available(), ModelRegistry, BaseOcr, build_ocr(), EasyOcrEngine, load_char_classes(), NullOcr (+10 more)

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

### Community 84 - "queries/admin.js"
Cohesion: 0.06
Nodes (68): generateDemoData(), getAbandoned(), getAdminLots(), getAuditLogs(), getOccupancyReport(), getPermits(), getRevenueReport(), qs() (+60 more)

### Community 85 - "operator.rs"
Cohesion: 0.09
Nodes (5): handle_window_event(), OperatorState, play_alert_sound(), start_audio_worker(), Tone

### Community 87 - "PlateBadge"
Cohesion: 0.07
Nodes (60): checkPermit(), locateVehicle(), getPaymentQuote(), pay(), applySubscription(), getMySubscriptions(), getSubscriptionPlans(), getSubscriptionReport() (+52 more)

### Community 89 - "UserControl"
Cohesion: 0.13
Nodes (14): Tag, Badge, Root, UserControl, Status, BadgeStatus, Disabled, Free (+6 more)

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

### Community 95 - "carFleet.js"
Cohesion: 0.22
Nodes (9): three@^0.186.0, carIdentity(), CITIES_COMMON, GROUPS, MODEL_WEIGHTS, PAINT_TOTAL, PAINTS, rng() (+1 more)

### Community 96 - "Lakebase Postgres Branching"
Cohesion: 0.08
Nodes (25): Beta Support Guidance (Mandatory), Branch Type Decision, Branching in CI/CD, CLI usage, Console and API usage, Create a Normal Branch (Preferred for Real-Data Migration Testing), Create a Schema-Only Branch (Beta, Sensitive Data), Example 1: Migration testing with realistic data (+17 more)

### Community 97 - "UserControl"
Cohesion: 0.08
Nodes (25): Amount, From, GotReport, IsCustom, LoadCommand, Options, PeakNote, Percent (+17 more)

### Community 98 - "UserControl"
Cohesion: 0.09
Nodes (18): Abandoned, Alerts, Alerts.Count, ChartDate, ChartNote, DataContext.OpenAlertCommand, FreeSpots, Occupancy (+10 more)

### Community 100 - "format.ts"
Cohesion: 0.06
Nodes (66): createPermit(), getPrivacyRequests(), updatePermit(), updatePrivacyRequest(), addVehicle(), applyPermit(), cancelReservation(), createReservation() (+58 more)

### Community 101 - "BackendClient"
Cohesion: 0.09
Nodes (9): BackendClient, build_plate_event(), _error_message(), MockBackend, do_POST(), _json(), OccupancyAgentTests, BackendClientTests (+1 more)

### Community 102 - "UserControl"
Cohesion: 0.07
Nodes (28): ApproveCommand, Compact, PlateImage, CreatedAt.LocalDateTime, Items, Items.Count, NewItemsNotice, PlateRead (+20 more)

### Community 103 - "AggregateReport"
Cohesion: 0.06
Nodes (20): AggregateReport, DailyPlot, From, HourlyPlot, IsMock, Methods, Occupancy, PeriodLabel (+12 more)

### Community 104 - "auth.ts"
Cohesion: 0.25
Nodes (4): RegisterInput, LoginResponse, RegisterRequest, UserDto

### Community 105 - "api/admin.js"
Cohesion: 0.09
Nodes (34): createTariff(), createUser(), deleteTariff(), deleteUser(), getSettings(), getTariffs(), getUsers(), updateSettings() (+26 more)

### Community 106 - "CameraTestPage.jsx"
Cohesion: 0.29
Nodes (6): Backend xUnit tests (SQLite in-memory), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, POST /api/payments/pay (Mock iyzico sandbox)

### Community 107 - "RefreshPart"
Cohesion: 0.33
Nodes (6): RefreshPart, Alerts, All, Capacity, None, Reports

### Community 108 - "Orange Rounded-Square Parking 'P' Badge"
Cohesion: 0.40
Nodes (5): Wordmark for Dark Chrome Surfaces (navbar/showcase), Orange Brand Accent Color, Orange Rounded-Square Parking 'P' Badge, White Wordmark Lettering on Transparent Background, Brand Wordmark Image (light-on-dark)

### Community 109 - "graphify knowledge graph (graphify-out/)"
Cohesion: 0.50
Nodes (3): graphify skill (/graphify trigger), graphify knowledge graph (graphify-out/), graphify update . (AST-only rebuild)

### Community 110 - "bridge.js"
Cohesion: 0.10
Nodes (23): APP_TARGET, desktopModules, emitConfigChange(), envConfig(), getServerConfig(), initPlatform(), LEVEL_TO_TOAST, normalizeConfig() (+15 more)

### Community 111 - "Favicon (Parking P Logo)"
Cohesion: 0.67
Nodes (4): Brand Red Rounded Square (#e0091f), C2PA Content Credentials Manifest (Claude-provided), Favicon (Parking P Logo), White Stroked 'P' Parking Glyph

### Community 112 - "officeCommands.js"
Cohesion: 0.43
Nodes (7): findLot(), has(), HELP_TEXT, normalizeTr(), parseCommand(), parseFloor(), TR_MAP

### Community 123 - "OccupancyTestCard.jsx"
Cohesion: 0.18
Nodes (14): analyzeOccupancy(), getOccupancySample(), LayoutOptions(), OccupancyResult(), OccupancyTestCard(), AGENT_POLL_MS, DEFAULT_AGENT_LOT, useOccupancyTest() (+6 more)

### Community 124 - "DashboardDestination"
Cohesion: 0.50
Nodes (4): DashboardDestination, Abandoned, Map, Queue

### Community 125 - "UserControl"
Cohesion: 0.07
Nodes (26): Floor, LotName, MapH, MapW, MapX, MapY, Types, Zone (+18 more)

### Community 126 - "UserControl"
Cohesion: 0.08
Nodes (25): ActiveSession, AssignCommand, CanUsePos, CashCommand, EnterCommand, ExitCommand, FindCommand, PosCommand (+17 more)

### Community 127 - "SnapshotPreview.jsx"
Cohesion: 0.48
Nodes (5): agentSnapshotUrl(), agentStreamUrl(), streamBase(), LivePreviewCard(), SnapshotPreview()

### Community 128 - "compilerOptions"
Cohesion: 0.31
Nodes (6): ACCOUNTS, collectErrors(), login(), Role, @playwright/test@^1.65.2, @playwright/test

### Community 129 - "UserControl"
Cohesion: 0.22
Nodes (7): @tailwindcss/vite@^4.3.5, vite@^6.3.5, @vitejs/plugin-react@^4.5.0, CHUNK_BY_PACKAGE, @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 130 - "App.xaml.cs"
Cohesion: 0.09
Nodes (4): OtoparkSistemi.Desktop, OtoparkSistemi.Desktop.Core.Camera, Application, App

### Community 131 - "schemas.py"
Cohesion: 0.08
Nodes (30): DbSeeder, LotLayouts, ParkingLot, Address, Code, CreatedAt, DecorJson, Description (+22 more)

### Community 132 - "TariffViewModel"
Cohesion: 0.09
Nodes (15): graphify, OtoparkSistemi çalışma kuralları, Windows masaüstü uygulaması, IApiClient, SaveTariff, Tariff, TariffPricing, TariffDraft (+7 more)

### Community 133 - "CameraViewModel"
Cohesion: 0.09
Nodes (12): CameraChoice, CameraReading, LocalTime, CameraViewModel, Barriers, LastReading, Stream, ReadingOutcome (+4 more)

### Community 134 - "UserControl"
Cohesion: 0.11
Nodes (15): ActiveTool, ConnectionLabel, ConnectionState, DismissNoticeCommand, OperatorNotice, Pages, SelectedPage, SelectedPage.Label (+7 more)

### Community 135 - "Window"
Cohesion: 0.50
Nodes (3): CurrentViewModel, Window, Title

### Community 136 - "barrier.rs"
Cohesion: 0.14
Nodes (8): BarrierController, GateStatus, MockClosed, MockOpen, Unknown, tcp_skeleton_never_reports_a_physical_open(), TcpRelayBarrierController, validate_gate_id()

### Community 137 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): reactPlugins, reactRules, @eslint/js@^9.39.5, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.5.8, globals@^17.15.0, typescript-eslint@^8.74.0, @eslint/js (+4 more)

### Community 138 - "UserControl"
Cohesion: 0.11
Nodes (18): ActionHint, CanSimulate, Due, NotifyCommand, Overdue, SaveThresholdCommand, Threshold, Vehicle.LotCode (+10 more)

### Community 139 - "Lakebase Postgres"
Cohesion: 0.12
Nodes (17): Autoscaling, Branching, Computes, Connection Pooling, Egress Optimization, Free Plan Limits, Gotchas, Instant Restore (+9 more)

### Community 140 - "frontend/package.json"
Cohesion: 0.07
Nodes (36): description, devDependencies, eslint@^9.39.5, jsdom@^31.0.1, openapi-typescript@^7.13.0, prettier@^3.10.1, tailwindcss@^4.3.5, @testing-library/dom@^10.4.2 (+28 more)

### Community 141 - "OccupancyTestCard.jsx"
Cohesion: 0.10
Nodes (16): OtoparkSistemi.Desktop.Core.Navigation, INavigationService, CurrentViewModel, NavigationService, CurrentViewModel, BarrierPhase, Closed, Closing (+8 more)

### Community 142 - "ApiClient"
Cohesion: 0.08
Nodes (8): LoginResponse, IAccessTokenStore, User, DpapiTokenStore, ApiClientTests, TestHandler, TestTokenStore, RememberMe

### Community 143 - "tauri.conf.json"
Cohesion: 0.10
Nodes (19): app, windows, build, beforeBuildCommand, beforeDevCommand, devUrl, frontendDist, bundle (+11 more)

### Community 144 - "OtoparkSistemi.Desktop.csproj"
Cohesion: 0.12
Nodes (16): net10.0, Microsoft.NET.Sdk, Microsoft.NET.Sdk, OtoparkSistemi.Desktop.Tests, net10.0, Microsoft.NET.Test.Sdk (17.14.1), xunit (2.9.3), xunit.runner.visualstudio (3.1.4) (+8 more)

### Community 145 - "TokenService"
Cohesion: 0.07
Nodes (16): AuthController, RefreshSessionRequest, SessionLoginRequest, LoginResponse, RegisterRequest, UserDto, ClaimsPrincipalExtensions, JwtOptions (+8 more)

### Community 146 - "prefersReducedMotion"
Cohesion: 0.27
Nodes (8): 1. Veri, canlı akış ve 3D mantığına dokunma, 2. Animasyonlar: tek kaynak `src/utils/motion.js`, 3. Açık ve koyu tema eksiksiz desteklenir, UI modernizasyonu — frontend kuralları, cardColor(), PanelBody(), RingMenu(), prefersReducedMotion()

### Community 147 - "UserControl"
Cohesion: 0.12
Nodes (16): Note, Request.FullName, Request.Id, Selected.Request.Email, Selected.Request.Message, Selected.Request.Plate, Statuses, UserControl (+8 more)

### Community 148 - "UserControl"
Cohesion: 0.12
Nodes (14): ExportFile, ExportStatus, UserControl, Action, Actor, At, Date, Details (+6 more)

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

### Community 157 - "ReportRange"
Cohesion: 0.16
Nodes (13): ReportRange, Custom, Month, Today, Week, ReportRangeOption, ReportsViewModel, From (+5 more)

### Community 158 - "mod.rs"
Cohesion: 0.27
Nodes (11): MockBarrierController, get_gate_status(), HardwareConfig, HardwareMode, Mock, Serial, Tcp, open_gate() (+3 more)

### Community 159 - "Payment"
Cohesion: 0.29
Nodes (4): Payment, PaymentStatus, Failed, Success

### Community 160 - "FeeCalculatorTests"
Cohesion: 0.19
Nodes (3): FeeCalculator, FeeCalculatorTests, PlateHelperTests

### Community 161 - "UserControl"
Cohesion: 0.10
Nodes (19): BooleanVisibility, ErrorMessage, HasQuickLoginAccounts, IsBusy, QuickLoginAccounts, RememberMe, ViewportHeight, EmailInput (+11 more)

### Community 162 - "credentials.rs"
Cohesion: 0.20
Nodes (6): KEYRING_LOCK, secure_clear_token(), secure_get_token(), secure_set_token(), STORE_ERROR, with_entry()

### Community 163 - "Neon"
Cohesion: 0.14
Nodes (14): Architecture: How to Use Neon, Backend Primitives, Branch-First Dev Flow, Checkout, `neon.ts`, and local env files, Choosing the Right Skill, Convert an app onto Neon, Installing and Updating Skills, Manage Neon Resources (+6 more)

### Community 164 - "tr_plate.py"
Cohesion: 0.07
Nodes (12): candidates(), _convert(), correct(), is_valid(), iter_all_city_codes(), normalize(), PlateCorrection, split_plate() (+4 more)

### Community 165 - "ReportPlotControl"
Cohesion: 0.19
Nodes (5): Chart, UserControl, Title, ReportPlotControl, CartesianChart

### Community 167 - "CityMap.jsx"
Cohesion: 0.24
Nodes (10): leaflet@^1.9.4, react-leaflet@^5.0.0, ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon (+2 more)

### Community 168 - "TimeProvider"
Cohesion: 0.19
Nodes (5): DataRetentionWorker, ReservationExpiryWorker, DemoDataResultDto, DemoDataService, ManualTimeProvider

### Community 169 - "compilerOptions"
Cohesion: 0.20
Nodes (9): compilerOptions, allowJs, checkJs, module, moduleResolution, noEmit, skipLibCheck, target (+1 more)

### Community 170 - "Otopark Sistemi masaüstü uygulaması"
Cohesion: 0.20
Nodes (8): Bağlantı, Masaüstü API entegrasyonu, Sözleşme farkları, Ayarlar, Derleme, test ve dağıtım, Ekranlar, Kurulum, Otopark Sistemi masaüstü uygulaması

### Community 171 - "GateService.ProcessAsync"
Cohesion: 0.09
Nodes (20): OperatorController, GateDecision, Allowed, Denied, PendingReview, GateType, Entry, Exit (+12 more)

### Community 173 - "Postgres Egress Optimizer"
Cohesion: 0.18
Nodes (10): Check if pg_stat_statements is available, Diagnostic queries, Further Reading, Handle empty stats, Interpret the results, Neon Infrastructure as Code (`neon.ts`), Postgres Egress Optimizer, Step 1: Diagnose (+2 more)

### Community 175 - "Semantic Vector Search"
Cohesion: 0.25
Nodes (8): Build the Index, Contents, Create the Extension, Query, Semantic Vector Search, Tune Search, Tune the Index, Use Prefilter Selectively

### Community 177 - "ResourceDictionary"
Cohesion: 0.29
Nodes (6): ResourceDictionary, Surface, Busy, Error, Label, Border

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
Cohesion: 0.16
Nodes (7): DashboardAlert, DashboardHour, DashboardViewModel, OperatorTool, SessionToken, DashboardTests, FixedClock

### Community 184 - "neon-postgres/SKILL.md"
Cohesion: 0.36
Nodes (4): Adapt the Hybrid Search, Hybrid Search, Rerank with Jev, RRF Example

### Community 185 - "Managing Lakebase Search with Drizzle"
Cohesion: 0.25
Nodes (8): BM25 Index, Config, Extensions, Generate and Store Embeddings, Managing Lakebase Search with Drizzle, Query, Schema, Tune Per Query

### Community 186 - "PrivacyRequest"
Cohesion: 0.13
Nodes (16): PrivacyRequest, PrivacyRequestStatus, Open, Rejected, Resolved, PrivacyRequestType, Delete, Info (+8 more)

### Community 187 - "CameraPreview"
Cohesion: 0.13
Nodes (11): PreviewImage, PreviewMessage, PreviewPlaceholder, UserControl, CameraPreview, CameraId, NoCameraMessage, Stream (+3 more)

### Community 194 - "Claimable Neon"
Cohesion: 0.29
Nodes (6): Claim, Claimable Neon, If neon claim is missing, Path, With REST, With the CLI

### Community 195 - "Example `neon.ts`"
Cohesion: 0.29
Nodes (6): Branch configuration, Example `neon.ts`, Function env and `neon deploy`, `neon.ts` in depth, Provision services with neon config, Type-safe config: invalid setups don't compile

### Community 197 - "SidebarItem"
Cohesion: 0.07
Nodes (24): GroupName, IsSelected, Value, Root, UserControl, Icon, Label, SidebarItem (+16 more)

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

### Community 205 - "schemas.py"
Cohesion: 0.18
Nodes (12): AgentInfo, CamelModel, ErrorResponse, HealthResponse, LayoutSummary, ModelsHealth, OccupancyAnalyzeResponse, OccupancyPayload (+4 more)

### Community 207 - "Getting Started with Neon"
Cohesion: 0.67
Nodes (3): Check the CLI, then credentials, Getting Started with Neon, Set up agent tooling and link the project

### Community 208 - "Neon Documentation"
Cohesion: 0.67
Nodes (3): Fetching Docs as Markdown, Finding the Right Page, Neon Documentation

### Community 209 - "Neon Infrastructure as Code"
Cohesion: 0.67
Nodes (3): Function Triggers, Neon Infrastructure as Code, Type-safe env vars with parseEnv

### Community 213 - "UserControl"
Cohesion: 0.06
Nodes (28): ActivateCommand, Detail.EntryTime.LocalDateTime, Detail.Plate, IsRaised, OverdueInfo, SelectedSpot.Spot.Code, SelectedSpot.Status, TimingLabel (+20 more)

### Community 218 - "query"
Cohesion: 0.33
Nodes (6): AI SDK (Recommended), OpenAI SDK Alternative, Prepare Embeddings, Logs: CLI, Loki, and SDK pagination, Loki-compatible read API, query()

### Community 222 - "CreatedStaffCredential"
Cohesion: 0.67
Nodes (3): CreatedStaffCredential, Email, Password

## Knowledge Gaps
- **943 isolated node(s):** `UseMock`, `QuickLoginAccounts`, `HasQuickLoginAccounts`, `ViewportHeight`, `IsBusy` (+938 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 2099 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `OtoparkSistemi çalışma kuralları` connect `TariffViewModel` to `prefersReducedMotion`?**
  _High betweenness centrality (0.346) - this node is a cross-community bridge._
- **Are the 18 inferred relationships involving `MockApiClient` (e.g. with `BarrierTests.LiveCommandUsesCaptureTimeAndOnlyOpensTheMatchingLaneAndLot()` and `BarrierTests.ManualOpeningRequiresAReasonAndRecordsAuditWithoutCreatingAPassage()`) actually correct?**
  _`MockApiClient` has 18 INFERRED edges - model-reasoned connections that need verification._
- **What connects `UseMock`, `QuickLoginAccounts`, `HasQuickLoginAccounts` to the rest of the system?**
  _943 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `GateEvent` be split into smaller, more focused modules?**
  _Cohesion score 0.05555555555555555 - nodes in this community are weakly interconnected._
- **Why does `Windows masaüstü uygulaması` connect `TariffViewModel` to `SignalRRealtimeService.WatchAsync`?**
  _High betweenness centrality (0.346) - this node is a cross-community bridge._
- **Should `client.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07563025210084033 - nodes in this community are weakly interconnected._
- **Why does `UI modernizasyonu — frontend kuralları` connect `prefersReducedMotion` to `ErrorAlert`, `TariffViewModel`?**
  _High betweenness centrality (0.345) - this node is a cross-community bridge._
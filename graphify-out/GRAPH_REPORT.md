# Graph Report - OtoparkSistemi  (2026-11-30)

## Corpus Check
- 294 files · ~175,487 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 61 file(s) not represented in the graph (top: .css 33, (none) 11, .bat 10)

## Summary
- 3436 nodes · 10374 edges · 126 communities (108 shown, 18 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 800 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6ff0f617`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DateTime
- Task
- test_agents.py
- test_ocr_utils.py
- AjanOfisi.jsx
- occupancy.py
- prefersReducedMotion
- CancellationToken
- PlateBadge
- GateService.ProcessAsync
- AppException.BadRequest
- Rezervasyon.jsx
- ParkingService
- ErrorAlert
- SubscriptionService
- PlateVoter
- db
- AgentManager
- AracimNerede.jsx
- ModelRegistry
- main.py
- CancellationToken
- BackendClient
- ColorVehicleDetector
- Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)
- OtoparkSistemi.Api.Services
- Panel.jsx
- MockPaymentProvider.ChargeAsync
- LayoutRegistry
- Violation
- ParkingMap3D.jsx
- YolTarifi.jsx
- OccupancyAgent
- SharedWebcamReader
- API contract (single source of truth)
- User
- Navbar.jsx
- format.js
- tr_plate.py
- Zone
- convert-polycars.mjs
- introScene.js
- ParkingView.jsx
- ortak.py
- Subscription
- AppDbContext
- GateEvent
- SignalRRealtimeService.WatchAsync
- Enums.cs
- FullDemoScenario
- ParkingSession
- Tariff
- INavigationService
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
- AppException.NotFound
- cameras
- Helpers.cs
- ApiClientTests.CreateHttp
- useAuth
- NasilCalisir.jsx
- karakter_okuma
- cameras
- OtoparkSistemi.Api.Dtos
- User
- OtoparkSistemi.Desktop.Core.Api
- ParkingSlot
- UserControl
- SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi
- Demo / Simulasyon Test Rehberi
- IAccessTokenStore
- postgres
- DisabledPermit
- Editor
- AuthContext.jsx
- PlateResult
- ThemePreviewViewModel
- ErrorBoundary
- StatTile
- Database schema (EF Core Entities.cs, EnsureCreated)
- GateService (entry/exit decision)
- package.json
- http
- Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)
- Layout.jsx
- App.xaml.cs
- scripts
- theme.js
- StillImageCapture
- officeCommands.js
- UserControl
- UserControl
- PrivacyRequestType
- FeeCalculator (pure fee calculation)
- Dashboard.jsx
- RealtimeNotifier.cs
- CarLoader.jsx
- Orange Rounded-Square Parking 'P' Badge
- graphify knowledge graph (graphify-out/)
- Favicon (Parking P Logo)
- .__init__
- AuditService
- .NET 8 downgrade procedure
- RealtimeNotifier
- ReservationExpiryWorker (per minute)
- TokenService (JWT)
- utils (plate.js, format.js, csv.js, sound.js, chartSetup.js)
- Seed giris hesaplari (Yonetici, Operator, Surucu)
- ResourceDictionary
- scripts
- Colors.xaml
- Typography.xaml

## God Nodes (most connected - your core abstractions)
1. `MockApiClient` - 75 edges
2. `AppDbContext` - 72 edges
3. `react` - 71 edges
4. `ErrorAlert()` - 59 edges
5. `ApiClient` - 50 edges
6. `PageHeader()` - 50 edges
7. `PlateBadge()` - 50 edges
8. `ParkingLot` - 46 edges
9. `ParkingService` - 44 edges
10. `useToast()` - 44 edges

## Surprising Connections (you probably didn't know these)
- `Windows masaüstü uygulaması` --references--> `IApiClient`  [INFERRED]
  AGENTS.md → desktop/OtoparkSistemi.Desktop.Core/Api/IApiClient.cs
- `Windows masaüstü uygulaması` --references--> `IRealtimeService`  [INFERRED]
  AGENTS.md → desktop/OtoparkSistemi.Desktop.Core/Api/IRealtimeService.cs
- `4. Küçük bileşenler ve modüler CSS` --references--> `MeterBar()`  [INFERRED]
  AGENTS.md → frontend/src/components/MeterBar.jsx
- `4. Küçük bileşenler ve modüler CSS` --references--> `Modal()`  [INFERRED]
  AGENTS.md → frontend/src/components/Modal.jsx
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

## Communities (126 total, 18 thin omitted)

### Community 0 - "DateTime"
Cohesion: 0.07
Nodes (34): ReportsController, GateType, Entry, Exit, SlotType, Disabled, Standard, AssignSlotRequest (+26 more)

### Community 1 - "Task"
Cohesion: 0.06
Nodes (26): PaymentsController, CardDto, CreateReservationRequest, PaymentResultDto, PayRequest, GateInput, AppException, StatusCode (+18 more)

### Community 2 - "test_agents.py"
Cohesion: 0.08
Nodes (5): parse_source(), is_image_file(), VoteResult, LayoutNotFound, SourceTests

### Community 3 - "test_ocr_utils.py"
Cohesion: 0.04
Nodes (26): assemble_characters(), BaseOcr, build_ocr(), choose_best(), EasyOcrEngine, group_lines(), load_char_classes(), NullOcr (+18 more)

### Community 4 - "AjanOfisi.jsx"
Cohesion: 0.09
Nodes (52): api, ApiError, emitServerStatus(), extractMessage(), parseBody(), qs(), request(), VISION_URL (+44 more)

### Community 5 - "occupancy.py"
Cohesion: 0.11
Nodes (12): compute_slot_ratios(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotLayout, EvaluateTests (+4 more)

### Community 6 - "prefersReducedMotion"
Cohesion: 0.24
Nodes (9): cardColor(), PanelBody(), RingMenu(), prefersReducedMotion(), query(), hasScrollableAncestor(), initSmoothScroll(), maxScroll() (+1 more)

### Community 7 - "CancellationToken"
Cohesion: 0.05
Nodes (33): AdminController, Now, AuthController, PrivacyController, ReservationsController, VehiclesController, OperatorController, ParkingController (+25 more)

### Community 8 - "PlateBadge"
Cohesion: 0.05
Nodes (55): manualEntry(), createPrivacyRequest(), evKey(), GateRow(), isToday(), RecentGateEvents(), AnimatedNumber(), BarrierIndicator() (+47 more)

### Community 9 - "GateService.ProcessAsync"
Cohesion: 0.15
Nodes (8): SessionsController, LocateDto, PaymentQuoteDto, SessionDto, GateService, Outcome, ChargeInfo, FeeContext

### Community 10 - "AppException.BadRequest"
Cohesion: 0.16
Nodes (9): PermitsController, AdminCreatePermitRequest, CreatePermitRequest, DisabledPermitDto, PermitCheckDto, UpdatePermitRequest, PermitRules, PermitService (+1 more)

### Community 11 - "Rezervasyon.jsx"
Cohesion: 0.11
Nodes (39): addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits(), getMyReservations(), getMySessions() (+31 more)

### Community 12 - "ParkingService"
Cohesion: 0.07
Nodes (19): VisionController, AgentHeartbeat, AgentStatusDto, GateEventBroadcastDto, HeartbeatRequest, OccupancyRequest, OccupancySlotRequest, SlotDto (+11 more)

### Community 13 - "ErrorAlert"
Cohesion: 0.10
Nodes (71): 4. Küçük bileşenler ve modüler CSS, createTariff(), createUser(), deleteTariff(), deleteUser(), getAdminLots(), getAuditLogs(), getSettings() (+63 more)

### Community 14 - "SubscriptionService"
Cohesion: 0.13
Nodes (9): SubscriptionsController, CreateSubscriptionRequest, SubscriptionDto, SubscriptionPlanDto, UpdateSubscriptionRequest, LotDefaults, SubscriptionService, Now (+1 more)

### Community 15 - "PlateVoter"
Cohesion: 0.12
Nodes (10): _banner(), GateAgent, PlateVoter, Reading, GateAgentTests, VideoLoopTests, VideoLoopTests, GateSwitchTests (+2 more)

### Community 16 - "db"
Cohesion: 0.04
Nodes (47): build, container_name, depends_on, environment, ports, profiles, condition, container_name (+39 more)

### Community 17 - "AgentManager"
Cohesion: 0.07
Nodes (7): BaseCameraAgent, is_file_source(), mask_source(), AgentManager, load_camera_config(), ManagerTests, DemoConfigTests

### Community 18 - "AracimNerede.jsx"
Cohesion: 0.23
Nodes (16): getLotLayout(), getLots(), getRecommendation(), getSlots(), getSummary(), getZones(), locateVehicle(), Reveal() (+8 more)

### Community 19 - "ModelRegistry"
Cohesion: 0.07
Nodes (9): _read_env_file(), Settings, _to_bool(), _cuda_available(), ModelRegistry, PlateDetector, VehicleDetector, SettingsTests (+1 more)

### Community 20 - "main.py"
Cohesion: 0.05
Nodes (36): run_end_to_end(), _is_windows(), open_webcam(), utc_now_iso(), get_settings(), _agent_or_404(), agent_snapshot(), agent_stream() (+28 more)

### Community 21 - "CancellationToken"
Cohesion: 0.03
Nodes (76): ManualTimeProvider, ApiClient, ErrorResponse, LoginResponse, ApiException, StatusCode, IApiClient, AdminUser (+68 more)

### Community 22 - "BackendClient"
Cohesion: 0.11
Nodes (8): BackendClient, build_plate_event(), _error_message(), MockBackend, OccupancyAgentTests, wait_for(), BackendClientTests, ApiTests

### Community 23 - "ColorVehicleDetector"
Cohesion: 0.08
Nodes (12): ColorVehicleDetector, ascii_text(), draw_car_top(), _polys(), render_background(), render_sample(), VehicleDetection, FakeVehicles (+4 more)

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.07
Nodes (33): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+25 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.18
Nodes (6): OtoparkSistemi.Api.Dtos, OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "Panel.jsx"
Cohesion: 0.12
Nodes (33): applySubscription(), getMySubscriptions(), getSubscriptionPlans(), getSubscriptionReport(), getSubscriptions(), updateSubscription(), withdrawSubscription(), PendingSubscriptions() (+25 more)

### Community 27 - "MockPaymentProvider.ChargeAsync"
Cohesion: 0.16
Nodes (9): CardHelper, CardInfo, IPaymentProvider, Name, MockPaymentProvider, Name, PaymentChargeRequest, PaymentProviderResult (+1 more)

### Community 28 - "LayoutRegistry"
Cohesion: 0.14
Nodes (6): LayoutEntry, LayoutRegistry, _lot_from_id(), KrokiToolTests, RegistryTests, _tool()

### Community 29 - "Violation"
Cohesion: 0.12
Nodes (16): Violation, DetectedAt, Id, Lot, LotId, Note, ResolvedAt, ResolvedBy (+8 more)

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.13
Nodes (29): carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), loadFleet(), MODEL_WEIGHTS, PAINT_TOTAL, PAINTS (+21 more)

### Community 31 - "YolTarifi.jsx"
Cohesion: 0.18
Nodes (19): ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon, ACTIVE_RES, hasLocation() (+11 more)

### Community 32 - "OccupancyAgent"
Cohesion: 0.15
Nodes (5): OccupancyAgent, SlotObservation, SlotSmoother, AgentAssignTests, SmootherTests

### Community 33 - "SharedWebcamReader"
Cohesion: 0.09
Nodes (4): SharedWebcam, SharedWebcamReader, FakeCap, SharedWebcamTests

### Community 34 - "API contract (single source of truth)"
Cohesion: 0.10
Nodes (24): AgentStatusStore, DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), ReportService, ReservationService, Project agents / module distribution, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting) (+16 more)

### Community 35 - "User"
Cohesion: 0.07
Nodes (26): AuditLog, Action, CreatedAt, Details, Id, IpAddress, UserEmail, SystemSettings (+18 more)

### Community 36 - "Navbar.jsx"
Cohesion: 0.15
Nodes (20): CountBadge(), buildMenu(), groupBadgeTotal(), userInitials(), DrawerLink(), MobileDrawer(), panel, ActiveIndicator() (+12 more)

### Community 37 - "format.js"
Cohesion: 0.07
Nodes (42): createPermit(), getPermits(), getPrivacyRequests(), updatePermit(), updatePrivacyRequest(), API_URL, getToken(), useOpsBadges() (+34 more)

### Community 38 - "tr_plate.py"
Cohesion: 0.13
Nodes (6): format_display(), levenshtein(), normalize(), DisplayTests, LevenshteinTests, NormalizeTests

### Community 39 - "Zone"
Cohesion: 0.09
Nodes (29): DbSeeder, LotLayouts, ParkingLot, Address, Code, CreatedAt, DecorJson, Description (+21 more)

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.09
Nodes (13): CARS, decodePng(), findPalette(), flatten(), here, HEROES, loader, manifest (+5 more)

### Community 41 - "introScene.js"
Cohesion: 0.16
Nodes (23): clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL, HERO_PLATE (+15 more)

### Community 42 - "ParkingView.jsx"
Cohesion: 0.18
Nodes (20): ViewModeToggle(), CarShape(), clamp(), Decor(), fallbackDecor(), isDisabledSlot(), ParkingMap(), ROW_Y (+12 more)

### Community 43 - "ortak.py"
Cohesion: 0.06
Nodes (37): collect(), label_for(), main(), split_items(), char_accuracy(), main(), print_summary(), read_label_csv() (+29 more)

### Community 44 - "Subscription"
Cohesion: 0.08
Nodes (24): Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId, Note (+16 more)

### Community 45 - "AppDbContext"
Cohesion: 0.08
Nodes (21): DataRetentionWorker, ReservationExpiryWorker, AppDbContext, AuditLogs, DisabledPermits, GateEvents, ParkingLots, ParkingSessions (+13 more)

### Community 46 - "GateEvent"
Cohesion: 0.09
Nodes (22): GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee, FormatValid (+14 more)

### Community 47 - "SignalRRealtimeService.WatchAsync"
Cohesion: 0.17
Nodes (10): AgentsChanged, IRealtimeService, ParkingUpdate, RealtimeReconnected, ReviewQueueChanged, SlotsChanged, SummaryChanged, MockRealtimeService (+2 more)

### Community 48 - "Enums.cs"
Cohesion: 0.10
Nodes (19): GateDecision, Allowed, Denied, PendingReview, PaymentMethod, Card, Cash, ReservationStatus (+11 more)

### Community 49 - "FullDemoScenario"
Cohesion: 0.05
Nodes (17): candidates(), _convert(), correct(), is_valid(), iter_all_city_codes(), PlateCorrection, split_plate(), CorrectionTests (+9 more)

### Community 50 - "ParkingSession"
Cohesion: 0.08
Nodes (24): ParkingSession, EntryTime, ExitTime, Fee, Id, IsDisabledPermit, IsManualEntry, IsPaid (+16 more)

### Community 51 - "Tariff"
Cohesion: 0.08
Nodes (13): Tariff, Id, IsActive, MaxMinutes, MinMinutes, Name, Price, DemoDataResultDto (+5 more)

### Community 52 - "INavigationService"
Cohesion: 0.12
Nodes (12): CurrentViewModel, OtoparkSistemi.Desktop, OtoparkSistemi.Desktop.Core.Navigation, INavigationService, CurrentViewModel, NavigationService, CurrentViewModel, Window (+4 more)

### Community 53 - "SidebarItem"
Cohesion: 0.12
Nodes (15): OtoparkSistemi.Desktop.Controls, OtoparkSistemi.Desktop.Views, Card, SidebarItem, GroupName, Icon, IsSelected, Label (+7 more)

### Community 54 - "PrivacyRequest"
Cohesion: 0.10
Nodes (21): PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note, Plate (+13 more)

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
Cohesion: 0.14
Nodes (13): net10.0, Microsoft.NET.Sdk, Microsoft.NET.Sdk, OtoparkSistemi.Desktop.Tests, net10.0, Microsoft.NET.Test.Sdk (17.14.1), xunit (2.9.3), xunit.runner.visualstudio (3.1.4) (+5 more)

### Community 61 - "demo_uret.py"
Cohesion: 0.08
Nodes (29): assign_cars(), _barrier_cabinet(), build_schedule(), car_sprite(), draw_barrier(), draw_car_front(), draw_sprite(), _font() (+21 more)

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
Cohesion: 0.18
Nodes (11): 1. Veri, canlı akış ve 3D mantığına dokunma, 2. Animasyonlar: tek kaynak `src/utils/motion.js`, 3. Açık ve koyu tema eksiksiz desteklenir, graphify, OtoparkSistemi çalışma kuralları, UI modernizasyonu — frontend kuralları, Windows masaüstü uygulaması, cssToken() (+3 more)

### Community 66 - "AppException.NotFound"
Cohesion: 0.42
Nodes (3): SlotDetailDto, SlotAssignmentService, UtcNow

### Community 67 - "cameras"
Cohesion: 0.11
Nodes (17): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+9 more)

### Community 68 - "Helpers.cs"
Cohesion: 0.09
Nodes (8): ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyAttribute, VisionApiKeyFilter, Money, Passwords, TimeHelper, OtoparkSistemi.Api.Middleware

### Community 69 - "ApiClientTests.CreateHttp"
Cohesion: 0.22
Nodes (4): ApiClientTests, TestHandler, TestTokenStore, RememberMe

### Community 70 - "useAuth"
Cohesion: 0.24
Nodes (10): useAuth(), ProtectedRoute(), canAccessPath(), homePathForRole(), ROLES, BrandLogo(), DEMO_ACCOUNTS, Giris() (+2 more)

### Community 71 - "NasilCalisir.jsx"
Cohesion: 0.35
Nodes (9): Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText(), Status(), NasilCalisir(), Tanitim3D (+1 more)

### Community 72 - "karakter_okuma"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 73 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 75 - "User"
Cohesion: 0.15
Nodes (13): User, CreatedAt, Email, FullName, Id, IsActive, KvkkAccepted, KvkkAcceptedAt (+5 more)

### Community 76 - "OtoparkSistemi.Desktop.Core.Api"
Cohesion: 0.10
Nodes (3): OtoparkSistemi.Desktop.Services, OtoparkSistemi.Desktop.Core.Api, OtoparkSistemi.Desktop.Tests

### Community 77 - "ParkingSlot"
Cohesion: 0.14
Nodes (14): ParkingSlot, Code, Confidence, Id, IsActive, IsOccupied, MapH, MapW (+6 more)

### Community 78 - "UserControl"
Cohesion: 0.13
Nodes (14): Code, ParkingLots, PreviewStatus, SetPreviewStatusCommand, Spaces, Zone, EmailInput, LotSelector (+6 more)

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

### Community 85 - "AuthContext.jsx"
Cohesion: 0.21
Nodes (7): setUnauthorizedHandler(), TOKEN_KEY, USER_KEY, AuthContext, AuthProvider(), isTokenExpired(), loadStored()

### Community 86 - "PlateResult"
Cohesion: 0.20
Nodes (4): crop_plate(), PlateDetection, PlateResult, FakeRecognizer

### Community 87 - "ThemePreviewViewModel"
Cohesion: 0.16
Nodes (11): OtoparkSistemi.Desktop.ViewModels, BadgeStatus, Disabled, Free, Occupied, PendingReview, PreviewParkingSpace, ThemePreviewViewModel (+3 more)

### Community 88 - "ErrorBoundary"
Cohesion: 0.22
Nodes (3): ErrorBoundary, ErrorFallback(), VARIANTS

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
Nodes (41): dependencies, bootstrap@^5.3.6, bootstrap-icons@^1.13.1, chart.js@^4.4.9, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, gsap@^3.13.0, @gsap/react@^2.1.2 (+33 more)

### Community 93 - "http"
Cohesion: 0.18
Nodes (10): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, launchUrl, profiles (+2 more)

### Community 94 - "Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)"
Cohesion: 0.22
Nodes (9): src/api/*.js cagrilari, ParkingMap3D / introScene / carFleet 3D sahne, useParkingHub / useParkingLive hooks, api/client.js fetch sarmalayici (JWT, 401 -> cikis), AuthContext / ProtectedRoute (rol bazli), LotContext (secili otopark, akillipark_lot), Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16), ParkingMap SVG kroki (cok otopark/kat, zoom) (+1 more)

### Community 95 - "Layout.jsx"
Cohesion: 0.13
Nodes (15): SERVER_STATUS_EVENT, Layout(), BottomNav(), showsBottomNav(), ADMIN_LINKS, ADMIN_MANAGE_LINKS, ADMIN_REPORT_LINKS, DRIVER_BOTTOM_LINKS (+7 more)

### Community 97 - "scripts"
Cohesion: 0.40
Nodes (5): devDependencies, vite@^6.3.5, @vitejs/plugin-react@^4.5.0, vite, @vitejs/plugin-react

### Community 98 - "theme.js"
Cohesion: 0.36
Nodes (6): applyTheme(), currentTheme(), DEFAULT_THEME, storedTheme(), THEME_KEY, useTheme()

### Community 100 - "officeCommands.js"
Cohesion: 0.43
Nodes (7): findLot(), has(), HELP_TEXT, normalizeTr(), parseCommand(), parseFloor(), TR_MAP

### Community 101 - "UserControl"
Cohesion: 0.25
Nodes (7): GroupName, Icon, IsSelected, Label, Root, UserControl, UserControl

### Community 102 - "UserControl"
Cohesion: 0.25
Nodes (7): Tag, Badge, Root, UserControl, Status, Border, UserControl

### Community 103 - "PrivacyRequestType"
Cohesion: 0.50
Nodes (4): PrivacyRequestType, Delete, Info, Objection

### Community 104 - "FeeCalculator (pure fee calculation)"
Cohesion: 0.29
Nodes (6): Backend xUnit tests (SQLite in-memory), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, POST /api/payments/pay (Mock iyzico sandbox)

### Community 105 - "Dashboard.jsx"
Cohesion: 0.09
Nodes (42): generateDemoData(), getAbandoned(), getOccupancyReport(), getRevenueReport(), assignSlot(), checkPermit(), getActiveSessions(), getBackendAgents() (+34 more)

### Community 106 - "RealtimeNotifier.cs"
Cohesion: 0.17
Nodes (3): SchemaInfo, ParkingHub, OtoparkSistemi.Api.Hubs

### Community 107 - "CarLoader.jsx"
Cohesion: 0.67
Nodes (3): CarLoader(), SPOKES, Wheel()

### Community 108 - "Orange Rounded-Square Parking 'P' Badge"
Cohesion: 0.40
Nodes (5): Wordmark for Dark Chrome Surfaces (navbar/showcase), Orange Brand Accent Color, Orange Rounded-Square Parking 'P' Badge, White Wordmark Lettering on Transparent Background, Brand Wordmark Image (light-on-dark)

### Community 109 - "graphify knowledge graph (graphify-out/)"
Cohesion: 0.50
Nodes (3): graphify skill (/graphify trigger), graphify knowledge graph (graphify-out/), graphify update . (AST-only rebuild)

### Community 111 - "Favicon (Parking P Logo)"
Cohesion: 0.67
Nodes (4): Brand Red Rounded Square (#e0091f), C2PA Content Credentials Manifest (Claude-provided), Favicon (Parking P Logo), White Stroked 'P' Parking Glyph

### Community 124 - "ResourceDictionary"
Cohesion: 0.50
Nodes (3): ResourceDictionary, Surface, Border

### Community 125 - "scripts"
Cohesion: 0.50
Nodes (4): scripts, build, dev, preview

## Knowledge Gaps
- **472 isolated node(s):** `Now`, `Users`, `Vehicles`, `ParkingLots`, `Zones` (+467 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1069 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Windows masaüstü uygulaması` connect `theme.js` to `CancellationToken`, `SignalRRealtimeService.WatchAsync`?**
  _High betweenness centrality (0.274) - this node is a cross-community bridge._
- **What connects `Now`, `Users`, `Vehicles` to the rest of the system?**
  _472 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DateTime` be split into smaller, more focused modules?**
  _Cohesion score 0.0716297786720322 - nodes in this community are weakly interconnected._
- **Why does `UI modernizasyonu — frontend kuralları` connect `theme.js` to `ErrorAlert`?**
  _High betweenness centrality (0.274) - this node is a cross-community bridge._
- **Should `Task` be split into smaller, more focused modules?**
  _Cohesion score 0.05696969696969697 - nodes in this community are weakly interconnected._
- **Should `test_agents.py` be split into smaller, more focused modules?**
  _Cohesion score 0.08499743983614952 - nodes in this community are weakly interconnected._
- **Should `test_ocr_utils.py` be split into smaller, more focused modules?**
  _Cohesion score 0.0398019801980198 - nodes in this community are weakly interconnected._
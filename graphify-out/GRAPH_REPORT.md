# Graph Report - OtoparkSistemi  (2026-11-30)

## Corpus Check
- 277 files · ~169,103 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 61 file(s) not represented in the graph (top: .css 33, (none) 11, .bat 10)

## Summary
- 3151 nodes · 9270 edges · 128 communities (101 shown, 27 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 623 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2efaba59`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DateTime
- Task
- test_agents.py
- test_ocr_utils.py
- AjanOfisi.jsx
- occupancy.py
- motion.js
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
- Dashboard.jsx
- test_model_smoke.py
- main.py
- BaseCameraAgent
- BackendClient
- ColorVehicleDetector
- Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)
- OtoparkSistemi.Api.Services
- Panel.jsx
- package.json
- LayoutRegistry
- Dtos.cs
- ParkingMap3D.jsx
- App.jsx
- OccupancyAgent
- SharedWebcamReader
- API contract (single source of truth)
- User
- Navbar.jsx
- format.js
- TimeProvider
- Zone
- convert-polycars.mjs
- introScene.js
- ParkingView.jsx
- ortak.py
- Subscription
- AppDbContext
- GateEvent
- ParkingLot
- CityMap.jsx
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
- ErrorHandlingMiddleware
- sys
- TestDb
- NasilCalisir.jsx
- karakter_okuma
- cameras
- OtoparkSistemi.Api.Dtos
- correct
- Helpers.cs
- ParkingSlot
- UserControl
- SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi
- Demo / Simulasyon Test Rehberi
- polycar_render.py
- postgres
- DisabledPermit
- Editor
- SystemSettings
- Program.cs
- ThemePreviewViewModel
- dependencies
- StatTile
- Database schema (EF Core Entities.cs, EnsureCreated)
- GateService (entry/exit decision)
- main.jsx
- http
- Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)
- Layout.jsx
- App.xaml.cs
- scripts
- SharedWebcam
- StillImageCapture
- ._open
- UserControl
- UserControl
- DemoDataService.GenerateAsync
- FeeCalculator (pure fee calculation)
- CanliIzleme.jsx
- RealtimeNotifier.cs
- Window
- Orange Rounded-Square Parking 'P' Badge
- graphify knowledge graph (graphify-out/)
- OtoparkSistemi.Desktop.Core.Navigation
- Favicon (Parking P Logo)
- .__init__
- AuditService
- .NET 8 downgrade procedure
- RealtimeNotifier
- ReservationExpiryWorker (per minute)
- TokenService (JWT)
- utils (plate.js, format.js, csv.js, sound.js, chartSetup.js)
- Seed giris hesaplari (Yonetici, Operator, Surucu)
- FakeCap
- ResourceDictionary
- scripts
- Colors.xaml
- Typography.xaml

## God Nodes (most connected - your core abstractions)
1. `AppDbContext` - 72 edges
2. `react` - 71 edges
3. `ErrorAlert()` - 59 edges
4. `PageHeader()` - 50 edges
5. `PlateBadge()` - 50 edges
6. `ParkingLot` - 46 edges
7. `ParkingService` - 44 edges
8. `useToast()` - 44 edges
9. `useLot()` - 41 edges
10. `PlateVoter` - 39 edges

## Surprising Connections (you probably didn't know these)
- `4. Küçük bileşenler ve modüler CSS` --references--> `MeterBar()`  [INFERRED]
  AGENTS.md → frontend/src/components/MeterBar.jsx
- `4. Küçük bileşenler ve modüler CSS` --references--> `PlateBadge()`  [INFERRED]
  AGENTS.md → frontend/src/components/PlateBadge.jsx
- `4. Küçük bileşenler ve modüler CSS` --references--> `StatCard()`  [INFERRED]
  AGENTS.md → frontend/src/components/StatCard.jsx
- `2. Animasyonlar: tek kaynak `src/utils/motion.js`` --references--> `prefersReducedMotion()`  [INFERRED]
  AGENTS.md → frontend/src/utils/motion.js
- `2. Animasyonlar: tek kaynak `src/utils/motion.js`` --references--> `dur()`  [INFERRED]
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

## Communities (128 total, 27 thin omitted)

### Community 0 - "DateTime"
Cohesion: 0.11
Nodes (18): ReportsController, ReservationsController, SlotType, Disabled, Standard, DailyOccupancyDto, HourlyOccupancyDto, OccupancyReportDto (+10 more)

### Community 1 - "Task"
Cohesion: 0.09
Nodes (13): CardDto, CreateReservationRequest, PayRequest, GateInput, AppException, StatusCode, GateServiceTests, GoodCard (+5 more)

### Community 2 - "test_agents.py"
Cohesion: 0.08
Nodes (11): mask_source(), parse_source(), is_image_file(), _is_windows(), open_webcam(), SourceTests, wait_for(), wait_for() (+3 more)

### Community 3 - "test_ocr_utils.py"
Cohesion: 0.03
Nodes (30): _cuda_available(), assemble_characters(), BaseOcr, build_ocr(), choose_best(), EasyOcrEngine, group_lines(), load_char_classes() (+22 more)

### Community 4 - "AjanOfisi.jsx"
Cohesion: 0.06
Nodes (66): API_URL, ApiError, emitServerStatus(), extractMessage(), getToken(), parseBody(), request(), SERVER_STATUS_EVENT (+58 more)

### Community 5 - "occupancy.py"
Cohesion: 0.07
Nodes (20): compute_slot_ratios(), draw_layout(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotLayout (+12 more)

### Community 6 - "motion.js"
Cohesion: 0.09
Nodes (27): AnimatedNumber(), HomeHero(), LiveLotCard(), OccupancyRing(), LIVE_STATUS, meterTone(), DRAWER_OFFSET, drawerSlide() (+19 more)

### Community 7 - "CancellationToken"
Cohesion: 0.08
Nodes (21): AdminController, Now, OperatorController, ParkingController, AdminUserDto, CreatePrivacyRequest, GateDecisionResponse, LocateDto (+13 more)

### Community 8 - "PlateBadge"
Cohesion: 0.08
Nodes (51): assignSlot(), checkPermit(), getActiveSessions(), getSlotDetail(), manualEntry(), resolveReview(), unassignSlot(), getPaymentQuote() (+43 more)

### Community 10 - "AppException.BadRequest"
Cohesion: 0.12
Nodes (15): PermitsController, PermitStatus, Approved, Pending, Rejected, Revoked, AdminCreatePermitRequest, CreatePermitRequest (+7 more)

### Community 11 - "Rezervasyon.jsx"
Cohesion: 0.11
Nodes (33): addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits(), getMyReservations(), getMySessions() (+25 more)

### Community 12 - "ParkingService"
Cohesion: 0.07
Nodes (17): VisionController, AgentHeartbeat, AgentStatusDto, HeartbeatRequest, OccupancyRequest, OccupancySlotRequest, SlotDto, SummaryDto (+9 more)

### Community 13 - "ErrorAlert"
Cohesion: 0.09
Nodes (62): 4. Küçük bileşenler ve modüler CSS, createTariff(), createUser(), deleteTariff(), deleteUser(), getAdminLots(), getAuditLogs(), getPrivacyRequests() (+54 more)

### Community 14 - "SubscriptionService"
Cohesion: 0.09
Nodes (19): SessionsController, AdminSubscriptionsController, SubscriptionsController, SubscriptionPlan, Monthly, Yearly, CreateSubscriptionRequest, SubscriptionDto (+11 more)

### Community 15 - "PlateVoter"
Cohesion: 0.10
Nodes (12): _banner(), GateAgent, PlateVoter, Reading, VoteResult, FakeRecognizer, GateAgentTests, VideoLoopTests (+4 more)

### Community 16 - "db"
Cohesion: 0.04
Nodes (47): build, container_name, depends_on, environment, ports, profiles, condition, container_name (+39 more)

### Community 17 - "AgentManager"
Cohesion: 0.07
Nodes (11): AgentManager, load_camera_config(), OccupancyAgent, _read_env_file(), Settings, _to_bool(), ModelRegistry, ManagerTests (+3 more)

### Community 18 - "Dashboard.jsx"
Cohesion: 0.11
Nodes (42): generateDemoData(), getAbandoned(), getOccupancyReport(), getRevenueReport(), manualExit(), getLots(), BlockOccupancy(), cellState() (+34 more)

### Community 20 - "main.py"
Cohesion: 0.05
Nodes (30): get_settings(), _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_layouts(), config_slots(), health() (+22 more)

### Community 22 - "BackendClient"
Cohesion: 0.11
Nodes (8): BackendClient, build_plate_event(), _error_message(), utc_now_iso(), MockBackend, OccupancyAgentTests, BackendClientTests, ApiTests

### Community 23 - "ColorVehicleDetector"
Cohesion: 0.14
Nodes (5): ColorVehicleDetector, VehicleDetection, FakeVehicles, DemoContentTests, _load_demo_uret()

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.07
Nodes (32): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+24 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.17
Nodes (5): OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "Panel.jsx"
Cohesion: 0.11
Nodes (30): applySubscription(), getMySubscriptions(), getSubscriptionPlans(), getSubscriptionReport(), getSubscriptions(), updateSubscription(), withdrawSubscription(), QUICK_REASONS (+22 more)

### Community 27 - "package.json"
Cohesion: 0.17
Nodes (11): chart.js@^4.4.9, @gsap/react@^2.1.2, description, engines, node, name, private, type (+3 more)

### Community 28 - "LayoutRegistry"
Cohesion: 0.14
Nodes (6): LayoutEntry, LayoutRegistry, _lot_from_id(), KrokiToolTests, RegistryTests, _tool()

### Community 29 - "Dtos.cs"
Cohesion: 0.07
Nodes (34): GateDecision, Allowed, Denied, PendingReview, GateType, Entry, Exit, UserRole (+26 more)

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.13
Nodes (28): three@^0.186.0, carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), MODEL_WEIGHTS, PAINT_TOTAL, PAINTS (+20 more)

### Community 31 - "App.jsx"
Cohesion: 0.11
Nodes (35): api, setUnauthorizedHandler(), createPrivacyRequest(), App(), NotFound(), AuthContext, AuthProvider(), isTokenExpired() (+27 more)

### Community 32 - "OccupancyAgent"
Cohesion: 0.22
Nodes (3): SlotObservation, SlotSmoother, SmootherTests

### Community 34 - "API contract (single source of truth)"
Cohesion: 0.10
Nodes (24): AgentStatusStore, DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), ReportService, ReservationService, Project agents / module distribution, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting) (+16 more)

### Community 35 - "User"
Cohesion: 0.07
Nodes (27): AuditLog, Action, CreatedAt, Details, Id, IpAddress, UserEmail, User (+19 more)

### Community 36 - "Navbar.jsx"
Cohesion: 0.15
Nodes (19): BrandLogo(), CountBadge(), buildMenu(), groupBadgeTotal(), userInitials(), DrawerLink(), MobileDrawer(), panel (+11 more)

### Community 37 - "format.js"
Cohesion: 0.12
Nodes (25): createPermit(), getPermits(), updatePermit(), ACTION_INFO, dateToIso(), EngelliIzinleri(), isoToDate(), TABS (+17 more)

### Community 38 - "TimeProvider"
Cohesion: 0.11
Nodes (11): DataRetentionWorker, ReservationExpiryWorker, AuthController, PrivacyController, VehiclesController, LoginRequest, LoginResponse, RegisterRequest (+3 more)

### Community 39 - "Zone"
Cohesion: 0.18
Nodes (11): DbSeeder, LotLayouts, Zone, Code, Floor, Id, Lot, LotId (+3 more)

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.09
Nodes (13): CARS, decodePng(), findPalette(), flatten(), here, HEROES, loader, manifest (+5 more)

### Community 41 - "introScene.js"
Cohesion: 0.15
Nodes (24): loadFleet(), clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL (+16 more)

### Community 42 - "ParkingView.jsx"
Cohesion: 0.16
Nodes (20): ViewModeToggle(), CarShape(), clamp(), Decor(), fallbackDecor(), isDisabledSlot(), ParkingMap(), ROW_Y (+12 more)

### Community 43 - "ortak.py"
Cohesion: 0.10
Nodes (21): collect(), label_for(), main(), split_items(), main(), make_single_class(), main(), write_classes() (+13 more)

### Community 44 - "Subscription"
Cohesion: 0.09
Nodes (23): Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId, Note (+15 more)

### Community 45 - "AppDbContext"
Cohesion: 0.09
Nodes (19): AppDbContext, AuditLogs, DisabledPermits, GateEvents, ParkingLots, ParkingSessions, ParkingSlots, Payments (+11 more)

### Community 46 - "GateEvent"
Cohesion: 0.09
Nodes (22): GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee, FormatValid (+14 more)

### Community 47 - "ParkingLot"
Cohesion: 0.12
Nodes (16): ParkingLot, Address, Code, CreatedAt, DecorJson, Description, FloorsJson, Id (+8 more)

### Community 48 - "CityMap.jsx"
Cohesion: 0.24
Nodes (10): leaflet@^1.9.4, react-leaflet@^5.0.0, ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon (+2 more)

### Community 49 - "FullDemoScenario"
Cohesion: 0.09
Nodes (9): is_valid(), ValidityTests, FullDemoScenario, garble(), Http, LotState, now_iso(), random_plate() (+1 more)

### Community 50 - "ParkingSession"
Cohesion: 0.09
Nodes (23): ParkingSession, EntryTime, ExitTime, Fee, Id, IsDisabledPermit, IsManualEntry, IsPaid (+15 more)

### Community 51 - "Tariff"
Cohesion: 0.06
Nodes (21): Tariff, Id, IsActive, MaxMinutes, MinMinutes, Name, Price, FeeCalculator (+13 more)

### Community 52 - "INavigationService"
Cohesion: 0.26
Nodes (6): INavigationService, CurrentViewModel, NavigationService, CurrentViewModel, NavigationServiceTests, TestViewModel

### Community 53 - "SidebarItem"
Cohesion: 0.15
Nodes (11): OtoparkSistemi.Desktop.Controls, OtoparkSistemi.Desktop.Views, Card, SidebarItem, GroupName, Icon, IsSelected, Label (+3 more)

### Community 54 - "PrivacyRequest"
Cohesion: 0.09
Nodes (22): PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note, Plate (+14 more)

### Community 55 - "Payment"
Cohesion: 0.11
Nodes (18): Payment, Amount, CardLast4, CreatedAt, CreatedBy, Id, Message, Method (+10 more)

### Community 56 - "PlateReview"
Cohesion: 0.11
Nodes (18): PlateReview, CameraId, Confidence, CorrectedPlate, CreatedAt, Gate, GateEvent, GateEventId (+10 more)

### Community 57 - "Reservation"
Cohesion: 0.08
Nodes (25): Reservation, Amount, CreatedAt, EndTime, Id, PaidAt, Plate, Slot (+17 more)

### Community 58 - "OccupancySnapshot"
Cohesion: 0.06
Nodes (31): OccupancySnapshot, Disabled, Free, FreeForPermitHolders, Lot, OccupancyRate, Occupied, Reserved (+23 more)

### Community 59 - "OtoparkSistemi.Api.csproj"
Cohesion: 0.12
Nodes (15): net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), Microsoft.NET.Test.Sdk (17.14.1), xunit (2.9.3), xunit.runner.visualstudio (3.1.4), Microsoft.NET.Sdk (+7 more)

### Community 60 - "OtoparkSistemi.Desktop.Tests"
Cohesion: 0.14
Nodes (13): net10.0, Microsoft.NET.Sdk, Microsoft.NET.Sdk, OtoparkSistemi.Desktop.Tests, net10.0, Microsoft.NET.Test.Sdk (17.14.1), xunit (2.9.3), xunit.runner.visualstudio (3.1.4) (+5 more)

### Community 61 - "demo_uret.py"
Cohesion: 0.07
Nodes (28): format_display(), levenshtein(), normalize(), split_plate(), DisplayTests, LevenshteinTests, NormalizeTests, assign_cars() (+20 more)

### Community 62 - "TokenService.cs"
Cohesion: 0.14
Nodes (6): ClaimsPrincipalExtensions, JwtOptions, Audience, ExpiresMinutes, Issuer, Key

### Community 63 - "schemas.py"
Cohesion: 0.18
Nodes (12): AgentInfo, CamelModel, ErrorResponse, HealthResponse, LayoutSummary, ModelsHealth, OccupancyAnalyzeResponse, OccupancyPayload (+4 more)

### Community 64 - "Acik ve koyu tema eksiksiz destegi"
Cohesion: 0.13
Nodes (11): Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css), src/components/loader/CarLoader.css, frontend index.html uygulama kabugu (+3 more)

### Community 65 - "theme.js"
Cohesion: 0.12
Nodes (19): 1. Veri, canlı akış ve 3D mantığına dokunma, 2. Animasyonlar: tek kaynak `src/utils/motion.js`, 3. Açık ve koyu tema eksiksiz desteklenir, graphify, OtoparkSistemi çalışma kuralları, UI modernizasyonu — frontend kuralları, Windows masaüstü uygulaması, STEPS (+11 more)

### Community 66 - "AppException.NotFound"
Cohesion: 0.27
Nodes (3): SlotDetailDto, SlotAssignmentService, UtcNow

### Community 67 - "cameras"
Cohesion: 0.11
Nodes (17): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+9 more)

### Community 68 - "ErrorHandlingMiddleware"
Cohesion: 0.21
Nodes (3): ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyFilter

### Community 69 - "sys"
Cohesion: 0.08
Nodes (20): char_accuracy(), main(), print_summary(), read_label_csv(), run_char_test(), run_detection_test(), run_end_to_end(), summarize() (+12 more)

### Community 70 - "TestDb"
Cohesion: 0.12
Nodes (14): PaymentsController, PaymentQuoteDto, ChargeInfo, PaymentService, Now, TestDb, Clock, Db (+6 more)

### Community 71 - "NasilCalisir.jsx"
Cohesion: 0.14
Nodes (13): ErrorBoundary, ErrorFallback(), VARIANTS, Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText() (+5 more)

### Community 72 - "karakter_okuma"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 73 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 75 - "correct"
Cohesion: 0.16
Nodes (6): candidates(), _convert(), correct(), iter_all_city_codes(), PlateCorrection, CorrectionTests

### Community 76 - "Helpers.cs"
Cohesion: 0.15
Nodes (5): VisionApiKeyAttribute, Money, Passwords, TimeHelper, TurkeyTime

### Community 77 - "ParkingSlot"
Cohesion: 0.08
Nodes (25): ParkingSlot, Code, Confidence, Id, IsActive, IsOccupied, MapH, MapW (+17 more)

### Community 78 - "UserControl"
Cohesion: 0.13
Nodes (14): Code, ParkingLots, PreviewStatus, SetPreviewStatusCommand, Spaces, Zone, EmailInput, LotSelector (+6 more)

### Community 79 - "SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi"
Cohesion: 0.18
Nodes (14): Training agent (Roboflow, YOLOv8, ONNX, B1), Sayfa -> use-case eslemesi (UC-01..UC-17), Vite proxy (/api, /hubs, /vision), SharkPark Web Arayuzu (frontend README), docs/AJANLAR.md (modul/ekip dagilimi), docs/API_SOZLESMESI.md (tek dogru kaynak), backend (ASP.NET Core 10, EF Core, SignalR, JWT), Veritabani: SQLite varsayilan / PostgreSQL 17 (+6 more)

### Community 80 - "Demo / Simulasyon Test Rehberi"
Cohesion: 0.16
Nodes (15): DbSeeder.cs (GAZI cep kodlari A01-C08), Demo kameralari (6_demo_baslat.bat, cameras.demo.yaml, CAMERAS_FILE), tools/demo_uret.py demo icerik uretici, Engelli cep ihlali tespiti (A02, 06 ENG 061), Uctan uca demo senaryosu (simulator.py --scenario full-demo, 26 kontrol), Demo / Simulasyon Test Rehberi, Kamera Testi plaka tanima testi (fotograf yukleme), Plakayla giris-cikis LPR zinciri (POST /api/vision/plate-events) (+7 more)

### Community 81 - "polycar_render.py"
Cohesion: 0.20
Nodes (6): _lin_to_srgb(), load_model(), manifest(), pick_car(), render(), _srgb_to_lin()

### Community 82 - "postgres"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 83 - "DisabledPermit"
Cohesion: 0.15
Nodes (13): DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate, ReviewedAt (+5 more)

### Community 85 - "SystemSettings"
Cohesion: 0.17
Nodes (12): SystemSettings, AbandonedThresholdHours, ConfidenceThreshold, DailyMaxFee, DataRetentionDays, FreeMinutes, GracePeriodMinutes, Id (+4 more)

### Community 87 - "ThemePreviewViewModel"
Cohesion: 0.18
Nodes (10): BadgeStatus, Disabled, Free, Occupied, PendingReview, PreviewParkingSpace, ThemePreviewViewModel, ParkingLots (+2 more)

### Community 88 - "dependencies"
Cohesion: 0.17
Nodes (12): dependencies, @fontsource-variable/inter@^5.3.0, gsap@^3.13.0, lucide-react@^1.84.0, @microsoft/signalr@^8.0.7, motion@^14.14.0, react@^19.1.0, react-chartjs-2@^5.3.0 (+4 more)

### Community 89 - "StatTile"
Cohesion: 0.18
Nodes (10): Detail, Value, Root, UserControl, Title, StatTile, Detail, Title (+2 more)

### Community 90 - "Database schema (EF Core Entities.cs, EnsureCreated)"
Cohesion: 0.17
Nodes (11): AppDbContext (UTC converters), DbSeeder + LotLayouts.Row (map generation), LotHelpers (LotDefaults.DefaultLotCode = GAZI), SchemaGuard (old schema detection), Seed lots (GAZI, MERKEZ, AVM, HASTANE), Database schema (EF Core Entities.cs, EnsureCreated), Tables (Users, Vehicles, Zones, ParkingSlots, ParkingSessions, Reservations, Payments, GateEvents, ...), Lot locations latitude/longitude (v3) (+3 more)

### Community 91 - "GateService (entry/exit decision)"
Cohesion: 0.20
Nodes (10): GateService (entry/exit decision), ParkingHub (SignalR /hubs/parking, operators group), ParkingService (occupancy/recommendation/locate), PermitService (+ PermitRules), Disabled-slot violation detection, DisabledPermit, MapDecor (road, entry, exit, building, elevator, label), Multi-lot and disabled parking (v2, section 11) (+2 more)

### Community 92 - "main.jsx"
Cohesion: 0.13
Nodes (11): bootstrap@^5.3.6, bootstrap-icons@^1.13.1, @fontsource-variable/jetbrains-mono@^5.3.0, react-dom@^19.1.0, ToastItem(), ToastProvider(), splash, bootstrap (+3 more)

### Community 93 - "http"
Cohesion: 0.18
Nodes (10): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, launchUrl, profiles (+2 more)

### Community 94 - "Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)"
Cohesion: 0.22
Nodes (10): src/api/*.js cagrilari, ParkingMap3D / introScene / carFleet 3D sahne, useParkingHub / useParkingLive hooks, api/client.js fetch sarmalayici (JWT, 401 -> cikis), AuthContext / ProtectedRoute (rol bazli), LotContext (secili otopark, akillipark_lot), Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16), ParkingMap SVG kroki (cok otopark/kat, zoom) (+2 more)

### Community 95 - "Layout.jsx"
Cohesion: 0.14
Nodes (14): Layout(), BottomNav(), showsBottomNav(), ADMIN_LINKS, ADMIN_MANAGE_LINKS, ADMIN_REPORT_LINKS, DRIVER_BOTTOM_LINKS, DRIVER_LINKS (+6 more)

### Community 96 - "App.xaml.cs"
Cohesion: 0.20
Nodes (3): OtoparkSistemi.Desktop.ViewModels, Application, App

### Community 97 - "scripts"
Cohesion: 0.40
Nodes (5): devDependencies, vite@^6.3.5, @vitejs/plugin-react@^4.5.0, vite, @vitejs/plugin-react

### Community 101 - "UserControl"
Cohesion: 0.25
Nodes (7): GroupName, Icon, IsSelected, Label, Root, UserControl, UserControl

### Community 102 - "UserControl"
Cohesion: 0.25
Nodes (7): Tag, Badge, Root, UserControl, Status, Border, UserControl

### Community 104 - "FeeCalculator (pure fee calculation)"
Cohesion: 0.29
Nodes (6): Backend xUnit tests (SQLite in-memory), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, POST /api/payments/pay (Mock iyzico sandbox)

### Community 105 - "CanliIzleme.jsx"
Cohesion: 0.13
Nodes (30): qs(), getBackendAgents(), getGateEvents(), getReviewQueue(), getViolations(), overrideSlot(), getLotLayout(), getRecommendation() (+22 more)

### Community 107 - "Window"
Cohesion: 0.29
Nodes (5): CurrentViewModel, OtoparkSistemi.Desktop, Window, Title, MainWindow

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
- **444 isolated node(s):** `Now`, `Users`, `Vehicles`, `ParkingLots`, `Zones` (+439 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1036 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **27 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ThemePreviewViewModel` connect `ThemePreviewViewModel` to `INavigationService`, `ParkingService`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **What connects `Now`, `Users`, `Vehicles` to the rest of the system?**
  _444 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DateTime` be split into smaller, more focused modules?**
  _Cohesion score 0.11170212765957446 - nodes in this community are weakly interconnected._
- **Why does `BadgeStatus` connect `ThemePreviewViewModel` to `SidebarItem`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `Task` be split into smaller, more focused modules?**
  _Cohesion score 0.08524808524808525 - nodes in this community are weakly interconnected._
- **Why does `StatusBadge` connect `SidebarItem` to `UserControl`, `ThemePreviewViewModel`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Should `test_agents.py` be split into smaller, more focused modules?**
  _Cohesion score 0.07562136435748282 - nodes in this community are weakly interconnected._
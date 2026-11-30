# Graph Report - OtoparkSistemi  (2026-11-30)

## Corpus Check
- 265 files · ~167,511 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 61 file(s) not represented in the graph (top: .css 33, (none) 11, .bat 10)

## Summary
- 3069 nodes · 9172 edges · 118 communities (104 shown, 14 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 624 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fb2b2bf0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DateTime
- Task
- pathlib
- test_ocr_utils.py
- AjanOfisi.jsx
- occupancy.py
- AnimatedNumber.jsx
- CancellationToken
- PlateBadge
- GateService.ProcessAsync
- AppException.BadRequest
- Rezervasyon.jsx
- ParkingService
- useToast
- SubscriptionService
- PlateVoter
- db
- AgentManager
- App.jsx
- ocr.py
- main.py
- BaseCameraAgent
- BackendClient
- cv2
- Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)
- OtoparkSistemi.Api.Services
- Panel.jsx
- package.json
- LayoutRegistry
- AgentStatusDto
- ParkingMap3D.jsx
- App.jsx
- OccupancyAgent
- SharedWebcamReader
- API contract (single source of truth)
- User
- Navbar.jsx
- format.js
- AuditService.LogAsync
- Zone
- convert-polycars.mjs
- introScene.js
- ParkingView.jsx
- ortak.py
- Subscription
- AppDbContext
- GateEvent
- ParkingLot
- YolTarifi.jsx
- Simulator
- ParkingSession
- Tariff
- App.xaml.cs
- react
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
- Enums.cs
- cameras
- ErrorHandlingMiddleware
- degerlendir.py
- FullDemoScenario
- NasilCalisir.jsx
- karakter_okuma
- cameras
- OtoparkSistemi.Api.Dtos
- correct
- Helpers.cs
- ParkingSlot
- sys
- SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi
- Demo / Simulasyon Test Rehberi
- bolme.py
- postgres
- DisabledPermit
- Editor
- SystemSettings
- Program.cs
- prefersReducedMotion
- format_display
- simulator.py
- Database schema (EF Core Entities.cs, EnsureCreated)
- GateService (entry/exit decision)
- main.jsx
- http
- Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)
- Layout.jsx
- kroki_to_slots.py
- scripts
- is_valid
- menuConfig.js
- shutil
- Skeleton.jsx
- FeeCalculator (pure fee calculation)
- CanliIzleme.jsx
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
- `4. Küçük bileşenler ve modüler CSS` --references--> `ErrorAlert()`  [INFERRED]
  AGENTS.md → frontend/src/components/ErrorAlert.jsx
- `4. Küçük bileşenler ve modüler CSS` --references--> `MeterBar()`  [INFERRED]
  AGENTS.md → frontend/src/components/MeterBar.jsx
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

## Communities (118 total, 14 thin omitted)

### Community 0 - "DateTime"
Cohesion: 0.07
Nodes (39): GateDecision, Allowed, Denied, PendingReview, GateType, Entry, Exit, SlotType (+31 more)

### Community 1 - "Task"
Cohesion: 0.06
Nodes (22): CardDto, CreateReservationRequest, PaymentResultDto, PayRequest, ReservationQuoteDto, GateInput, GateServiceTests, GoodCard (+14 more)

### Community 2 - "pathlib"
Cohesion: 0.06
Nodes (17): run_end_to_end(), is_image_file(), _is_windows(), open_webcam(), VoteResult, utc_now_iso(), get_settings(), recognize() (+9 more)

### Community 3 - "test_ocr_utils.py"
Cohesion: 0.04
Nodes (27): assemble_characters(), BaseOcr, build_ocr(), choose_best(), EasyOcrEngine, group_lines(), load_char_classes(), NullOcr (+19 more)

### Community 4 - "AjanOfisi.jsx"
Cohesion: 0.06
Nodes (65): API_URL, ApiError, emitServerStatus(), extractMessage(), getToken(), parseBody(), request(), TOKEN_KEY (+57 more)

### Community 5 - "occupancy.py"
Cohesion: 0.10
Nodes (12): compute_slot_ratios(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotLayout, EvaluateTests (+4 more)

### Community 6 - "AnimatedNumber.jsx"
Cohesion: 0.24
Nodes (7): AnimatedNumber(), LiveLotCard(), OccupancyRing(), meterTone(), DUR, dur(), EASE

### Community 7 - "CancellationToken"
Cohesion: 0.08
Nodes (18): AdminController, Now, ReportsController, PaymentsController, ReservationsController, OperatorController, ParkingController, AdminSubscriptionsController (+10 more)

### Community 8 - "PlateBadge"
Cohesion: 0.14
Nodes (36): assignSlot(), cashPayment(), checkPermit(), getActiveSessions(), getSlotDetail(), manualEntry(), manualExit(), resolveReview() (+28 more)

### Community 9 - "GateService.ProcessAsync"
Cohesion: 0.13
Nodes (10): SessionsController, LocateDto, PaymentQuoteDto, SessionDto, GateService, Outcome, ChargeInfo, FeeContext (+2 more)

### Community 10 - "AppException.BadRequest"
Cohesion: 0.10
Nodes (17): VehiclesController, PermitsController, PermitStatus, Approved, Pending, Rejected, Revoked, AdminCreatePermitRequest (+9 more)

### Community 11 - "Rezervasyon.jsx"
Cohesion: 0.11
Nodes (36): api, addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits(), getMyReservations() (+28 more)

### Community 12 - "ParkingService"
Cohesion: 0.07
Nodes (21): VisionController, ViolationStatus, FalseAlarm, Open, Resolved, LayoutZoneDto, LotLayoutDto, ResolveViolationRequest (+13 more)

### Community 13 - "useToast"
Cohesion: 0.21
Nodes (19): createTariff(), deleteTariff(), getAdminLots(), getSettings(), getTariffs(), updateLot(), updateSettings(), updateSlot() (+11 more)

### Community 14 - "SubscriptionService"
Cohesion: 0.10
Nodes (18): SubscriptionPlan, Monthly, Yearly, CreateSubscriptionRequest, SubscriptionDto, SubscriptionPlanDto, SubscriptionReportDto, SubscriptionReportMonthDto (+10 more)

### Community 15 - "PlateVoter"
Cohesion: 0.18
Nodes (6): PlateVoter, Reading, VideoLoopTests, GateSwitchTests, R(), VotingTests

### Community 16 - "db"
Cohesion: 0.04
Nodes (47): build, container_name, depends_on, environment, ports, profiles, condition, container_name (+39 more)

### Community 17 - "AgentManager"
Cohesion: 0.09
Nodes (8): AgentManager, load_camera_config(), _read_env_file(), Settings, _to_bool(), ManagerTests, SettingsTests, DemoConfigTests

### Community 18 - "App.jsx"
Cohesion: 0.13
Nodes (34): 4. Küçük bileşenler ve modüler CSS, getAuditLogs(), createPrivacyRequest(), DateRangeBar(), presetRange(), PRESETS, EmptyState(), CarLoader() (+26 more)

### Community 19 - "ocr.py"
Cohesion: 0.07
Nodes (6): _cuda_available(), ModelRegistry, PlateDetector, VehicleDetector, YoloModel, PlateModelSmokeTest

### Community 20 - "main.py"
Cohesion: 0.08
Nodes (19): _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_layouts(), config_slots(), health(), http_error_handler() (+11 more)

### Community 21 - "BaseCameraAgent"
Cohesion: 0.09
Nodes (5): BaseCameraAgent, is_file_source(), mask_source(), StillImageCapture, StillImageTests

### Community 22 - "BackendClient"
Cohesion: 0.08
Nodes (14): parse_source(), _banner(), GateAgent, BackendClient, build_plate_event(), _error_message(), MockBackend, FakeRecognizer (+6 more)

### Community 23 - "cv2"
Cohesion: 0.05
Nodes (23): occupancy_sample(), ColorVehicleDetector, decode_image(), ascii_text(), draw_car_top(), _polys(), render_background(), render_sample() (+15 more)

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.07
Nodes (33): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+25 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.18
Nodes (5): OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "Panel.jsx"
Cohesion: 0.08
Nodes (50): generateDemoData(), getAbandoned(), getOccupancyReport(), getPermits(), getRevenueReport(), qs(), getGateEvents(), getReviewQueue() (+42 more)

### Community 27 - "package.json"
Cohesion: 0.08
Nodes (32): dependencies, bootstrap@^5.3.6, bootstrap-icons@^1.13.1, chart.js@^4.4.9, @fontsource-variable/jetbrains-mono@^5.3.0, gsap@^3.13.0, @gsap/react@^2.1.2, leaflet@^1.9.4 (+24 more)

### Community 28 - "LayoutRegistry"
Cohesion: 0.12
Nodes (8): LayoutEntry, LayoutNotFound, LayoutRegistry, _lot_from_id(), KrokiToolTests, RegistryTests, SampleSceneTests, _tool()

### Community 29 - "AgentStatusDto"
Cohesion: 0.27
Nodes (4): AgentHeartbeat, AgentStatusDto, HeartbeatRequest, AgentStatusStore

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.13
Nodes (28): three@^0.186.0, carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), MODEL_WEIGHTS, PAINT_TOTAL, PAINTS (+20 more)

### Community 31 - "App.jsx"
Cohesion: 0.15
Nodes (26): createUser(), deleteUser(), getUsers(), updateUser(), setUnauthorizedHandler(), App(), NotFound(), AuthContext (+18 more)

### Community 32 - "OccupancyAgent"
Cohesion: 0.11
Nodes (6): OccupancyAgent, SlotObservation, SlotSmoother, AgentAssignTests, ApiTests, SmootherTests

### Community 33 - "SharedWebcamReader"
Cohesion: 0.09
Nodes (4): SharedWebcam, SharedWebcamReader, FakeCap, SharedWebcamTests

### Community 34 - "API contract (single source of truth)"
Cohesion: 0.10
Nodes (24): AgentStatusStore, DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), ReportService, ReservationService, Project agents / module distribution, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting) (+16 more)

### Community 35 - "User"
Cohesion: 0.07
Nodes (27): AuditLog, Action, CreatedAt, Details, Id, IpAddress, UserEmail, User (+19 more)

### Community 36 - "Navbar.jsx"
Cohesion: 0.16
Nodes (17): BrandLogo(), CountBadge(), buildMenu(), groupBadgeTotal(), userInitials(), DrawerLink(), MobileDrawer(), panel (+9 more)

### Community 37 - "format.js"
Cohesion: 0.11
Nodes (31): createPermit(), getPrivacyRequests(), updatePermit(), updatePrivacyRequest(), ACTION_INFO, dateToIso(), EngelliIzinleri(), isoToDate() (+23 more)

### Community 38 - "AuditService.LogAsync"
Cohesion: 0.07
Nodes (20): DataRetentionWorker, ReservationExpiryWorker, AuthController, PrivacyController, UserRole, Admin, Driver, Operator (+12 more)

### Community 39 - "Zone"
Cohesion: 0.19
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
Cohesion: 0.22
Nodes (9): run_char_test(), download_roboflow(), extract_zip(), main(), summarize(), find_split_dir(), fix_data_yaml(), list_images() (+1 more)

### Community 44 - "Subscription"
Cohesion: 0.11
Nodes (18): Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId, Note (+10 more)

### Community 45 - "AppDbContext"
Cohesion: 0.09
Nodes (19): AppDbContext, AuditLogs, DisabledPermits, GateEvents, ParkingLots, ParkingSessions, ParkingSlots, Payments (+11 more)

### Community 46 - "GateEvent"
Cohesion: 0.09
Nodes (22): GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee, FormatValid (+14 more)

### Community 47 - "ParkingLot"
Cohesion: 0.12
Nodes (16): ParkingLot, Address, Code, CreatedAt, DecorJson, Description, FloorsJson, Id (+8 more)

### Community 48 - "YolTarifi.jsx"
Cohesion: 0.18
Nodes (19): ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon, ACTIVE_RES, hasLocation() (+11 more)

### Community 49 - "Simulator"
Cohesion: 0.23
Nodes (3): LotState, now_iso(), Simulator

### Community 50 - "ParkingSession"
Cohesion: 0.10
Nodes (20): ParkingSession, EntryTime, ExitTime, Fee, Id, IsDisabledPermit, IsManualEntry, IsPaid (+12 more)

### Community 51 - "Tariff"
Cohesion: 0.07
Nodes (20): Tariff, Id, IsActive, MaxMinutes, MinMinutes, Name, Price, FeeCalculator (+12 more)

### Community 52 - "App.xaml.cs"
Cohesion: 0.08
Nodes (16): CurrentViewModel, Title, OtoparkSistemi.Desktop, OtoparkSistemi.Desktop.Core.Navigation, OtoparkSistemi.Desktop.Core.ViewModels, OtoparkSistemi.Desktop.Tests, Application, App (+8 more)

### Community 53 - "react"
Cohesion: 0.07
Nodes (35): evKey(), GateRow(), isToday(), RecentGateEvents(), HomeHero(), LIVE_STATUS, LiveFlash(), liveFlashHost (+27 more)

### Community 54 - "PrivacyRequest"
Cohesion: 0.11
Nodes (19): PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note, Plate (+11 more)

### Community 55 - "Payment"
Cohesion: 0.12
Nodes (16): Payment, Amount, CardLast4, CreatedAt, CreatedBy, Id, Message, Method (+8 more)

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
Cohesion: 0.12
Nodes (20): assign_cars(), _barrier_cabinet(), build_schedule(), car_sprite(), draw_barrier(), draw_car_front(), draw_sprite(), _font() (+12 more)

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
Cohesion: 0.13
Nodes (17): 1. Veri, canlı akış ve 3D mantığına dokunma, 2. Animasyonlar: tek kaynak `src/utils/motion.js`, 3. Açık ve koyu tema eksiksiz desteklenir, graphify, OtoparkSistemi çalışma kuralları, UI modernizasyonu — frontend kuralları, Windows masaüstü uygulaması, applyTheme() (+9 more)

### Community 66 - "Enums.cs"
Cohesion: 0.09
Nodes (21): PaymentMethod, Card, Cash, PaymentStatus, Failed, Success, ReservationStatus, Cancelled (+13 more)

### Community 67 - "cameras"
Cohesion: 0.11
Nodes (17): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+9 more)

### Community 68 - "ErrorHandlingMiddleware"
Cohesion: 0.18
Nodes (4): ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyFilter, OtoparkSistemi.Api.Middleware

### Community 69 - "degerlendir.py"
Cohesion: 0.24
Nodes (7): char_accuracy(), main(), print_summary(), read_label_csv(), run_detection_test(), summarize(), stats()

### Community 71 - "NasilCalisir.jsx"
Cohesion: 0.22
Nodes (3): ErrorBoundary, ErrorFallback(), VARIANTS

### Community 72 - "karakter_okuma"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 73 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 75 - "correct"
Cohesion: 0.16
Nodes (6): candidates(), _convert(), correct(), PlateCorrection, split_plate(), CorrectionTests

### Community 76 - "Helpers.cs"
Cohesion: 0.15
Nodes (5): VisionApiKeyAttribute, Money, Passwords, TimeHelper, TurkeyTime

### Community 77 - "ParkingSlot"
Cohesion: 0.08
Nodes (25): ParkingSlot, Code, Confidence, Id, IsActive, IsOccupied, MapH, MapW (+17 more)

### Community 78 - "sys"
Cohesion: 0.26
Nodes (6): main(), main(), write_classes(), _has_test(), main(), copy_to_vision()

### Community 79 - "SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi"
Cohesion: 0.18
Nodes (14): Training agent (Roboflow, YOLOv8, ONNX, B1), Sayfa -> use-case eslemesi (UC-01..UC-17), Vite proxy (/api, /hubs, /vision), SharkPark Web Arayuzu (frontend README), docs/AJANLAR.md (modul/ekip dagilimi), docs/API_SOZLESMESI.md (tek dogru kaynak), backend (ASP.NET Core 10, EF Core, SignalR, JWT), Veritabani: SQLite varsayilan / PostgreSQL 17 (+6 more)

### Community 80 - "Demo / Simulasyon Test Rehberi"
Cohesion: 0.16
Nodes (15): DbSeeder.cs (GAZI cep kodlari A01-C08), Demo kameralari (6_demo_baslat.bat, cameras.demo.yaml, CAMERAS_FILE), tools/demo_uret.py demo icerik uretici, Engelli cep ihlali tespiti (A02, 06 ENG 061), Uctan uca demo senaryosu (simulator.py --scenario full-demo, 26 kontrol), Demo / Simulasyon Test Rehberi, Kamera Testi plaka tanima testi (fotograf yukleme), Plakayla giris-cikis LPR zinciri (POST /api/vision/plate-events) (+7 more)

### Community 81 - "bolme.py"
Cohesion: 0.20
Nodes (7): collect(), label_for(), main(), split_items(), make_single_class(), names_list(), save_yaml()

### Community 82 - "postgres"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 83 - "DisabledPermit"
Cohesion: 0.15
Nodes (13): DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate, ReviewedAt (+5 more)

### Community 84 - "Editor"
Cohesion: 0.30
Nodes (3): Editor, load_frame(), main()

### Community 85 - "SystemSettings"
Cohesion: 0.17
Nodes (12): SystemSettings, AbandonedThresholdHours, ConfidenceThreshold, DailyMaxFee, DataRetentionDays, FreeMinutes, GracePeriodMinutes, Id (+4 more)

### Community 86 - "Program.cs"
Cohesion: 0.15
Nodes (3): SchemaInfo, ParkingHub, OtoparkSistemi.Api.Hubs

### Community 87 - "prefersReducedMotion"
Cohesion: 0.17
Nodes (14): cardColor(), PanelBody(), RingMenu(), NasilCalisir(), Tanitim3D, Tanitim(), prefersReducedMotion(), query() (+6 more)

### Community 88 - "format_display"
Cohesion: 0.21
Nodes (4): format_display(), normalize(), DisplayTests, NormalizeTests

### Community 89 - "simulator.py"
Cohesion: 0.18
Nodes (4): garble(), Http, parse_args(), random_plate()

### Community 90 - "Database schema (EF Core Entities.cs, EnsureCreated)"
Cohesion: 0.17
Nodes (11): AppDbContext (UTC converters), DbSeeder + LotLayouts.Row (map generation), LotHelpers (LotDefaults.DefaultLotCode = GAZI), SchemaGuard (old schema detection), Seed lots (GAZI, MERKEZ, AVM, HASTANE), Database schema (EF Core Entities.cs, EnsureCreated), Tables (Users, Vehicles, Zones, ParkingSlots, ParkingSessions, Reservations, Payments, GateEvents, ...), Lot locations latitude/longitude (v3) (+3 more)

### Community 91 - "GateService (entry/exit decision)"
Cohesion: 0.20
Nodes (10): GateService (entry/exit decision), ParkingHub (SignalR /hubs/parking, operators group), ParkingService (occupancy/recommendation/locate), PermitService (+ PermitRules), Disabled-slot violation detection, DisabledPermit, MapDecor (road, entry, exit, building, elevator, label), Multi-lot and disabled parking (v2, section 11) (+2 more)

### Community 92 - "main.jsx"
Cohesion: 0.18
Nodes (7): @fontsource-variable/inter@^5.3.0, react-dom@^19.1.0, ToastItem(), ToastProvider(), splash, @fontsource-variable/inter, react-dom

### Community 93 - "http"
Cohesion: 0.18
Nodes (10): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, launchUrl, profiles (+2 more)

### Community 94 - "Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)"
Cohesion: 0.22
Nodes (9): src/api/*.js cagrilari, ParkingMap3D / introScene / carFleet 3D sahne, useParkingHub / useParkingLive hooks, api/client.js fetch sarmalayici (JWT, 401 -> cikis), AuthContext / ProtectedRoute (rol bazli), LotContext (secili otopark, akillipark_lot), Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16), ParkingMap SVG kroki (cok otopark/kat, zoom) (+1 more)

### Community 95 - "Layout.jsx"
Cohesion: 0.23
Nodes (8): SERVER_STATUS_EVENT, Layout(), BottomNav(), showsBottomNav(), DRIVER_BOTTOM_LINKS, ServerStatusBanner(), pageTransition, SPRING

### Community 96 - "kroki_to_slots.py"
Cohesion: 0.27
Nodes (6): build_layouts(), fetch_json(), floor_tag(), main(), parse_args(), write_layout()

### Community 97 - "scripts"
Cohesion: 0.20
Nodes (9): devDependencies, vite@^6.3.5, @vitejs/plugin-react@^4.5.0, scripts, build, dev, preview, vite (+1 more)

### Community 98 - "is_valid"
Cohesion: 0.29
Nodes (3): is_valid(), iter_all_city_codes(), ValidityTests

### Community 99 - "menuConfig.js"
Cohesion: 0.22
Nodes (8): ADMIN_LINKS, ADMIN_MANAGE_LINKS, ADMIN_REPORT_LINKS, DRIVER_LINKS, OPERATOR_LINKS, PUBLIC_GROUP, PUBLIC_LINKS, SERVICES_GROUP

### Community 103 - "Skeleton.jsx"
Cohesion: 0.54
Nodes (6): Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText(), Status()

### Community 104 - "FeeCalculator (pure fee calculation)"
Cohesion: 0.29
Nodes (6): Backend xUnit tests (SQLite in-memory), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, POST /api/payments/pay (Mock iyzico sandbox)

### Community 105 - "CanliIzleme.jsx"
Cohesion: 0.10
Nodes (40): getBackendAgents(), overrideSlot(), resolveViolation(), getLotLayout(), getLots(), getPublicTariffs(), getRecommendation(), getSlots() (+32 more)

### Community 108 - "Orange Rounded-Square Parking 'P' Badge"
Cohesion: 0.40
Nodes (5): Wordmark for Dark Chrome Surfaces (navbar/showcase), Orange Brand Accent Color, Orange Rounded-Square Parking 'P' Badge, White Wordmark Lettering on Transparent Background, Brand Wordmark Image (light-on-dark)

### Community 109 - "graphify knowledge graph (graphify-out/)"
Cohesion: 0.50
Nodes (3): graphify skill (/graphify trigger), graphify knowledge graph (graphify-out/), graphify update . (AST-only rebuild)

### Community 111 - "Favicon (Parking P Logo)"
Cohesion: 0.67
Nodes (4): Brand Red Rounded Square (#e0091f), C2PA Content Credentials Manifest (Claude-provided), Favicon (Parking P Logo), White Stroked 'P' Parking Glyph

## Knowledge Gaps
- **405 isolated node(s):** `Now`, `Users`, `Vehicles`, `ParkingLots`, `Zones` (+400 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 985 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppDbContext` connect `AppDbContext` to `DateTime`, `Task`, `CancellationToken`, `GateService.ProcessAsync`, `AppException.BadRequest`, `ParkingService`, `SubscriptionService`, `OtoparkSistemi.Api.Services`, `User`, `AuditService.LogAsync`, `Zone`, `Subscription`, `GateEvent`, `ParkingLot`, `ParkingSession`, `Tariff`, `PrivacyRequest`, `Payment`, `PlateReview`, `Reservation`, `ParkingSlot`, `DisabledPermit`, `SystemSettings`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **What connects `Now`, `Users`, `Vehicles` to the rest of the system?**
  _405 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DateTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06621004566210045 - nodes in this community are weakly interconnected._
- **Why does `TestDb` connect `Task` to `DateTime`, `AuditService.LogAsync`, `Zone`, `GateService.ProcessAsync`, `AppException.BadRequest`, `ParkingService`, `AppDbContext`, `SubscriptionService`, `Tariff`, `OtoparkSistemi.Api.Services`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `Task` be split into smaller, more focused modules?**
  _Cohesion score 0.06498363721365123 - nodes in this community are weakly interconnected._
- **Why does `BackendClient` connect `BackendClient` to `OccupancyAgent`, `pathlib`, `AgentManager`, `ocr.py`, `main.py`, `cv2`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `pathlib` be split into smaller, more focused modules?**
  _Cohesion score 0.06296656929568321 - nodes in this community are weakly interconnected._
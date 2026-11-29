# Graph Report - OtoparkSistemi  (2026-11-29)

## Corpus Check
- 244 files · ~170,759 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 27 file(s) not represented in the graph (top: (none) 11, .bat 9, .example 2)

## Summary
- 2991 nodes · 8893 edges · 116 communities (106 shown, 10 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 651 edges (avg confidence: 0.86)
- Token cost: 291,012 input · 0 output

## Graph Freshness
- Built from commit: `516d76ce`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- test_agents.py
- Reports & Reservation Controllers
- OCR Engines
- Frontend API Client & Auth
- AppException.BadRequest
- GateService.ProcessAsync
- Violations & Agent Heartbeats
- Subscription Controllers
- Operator API (Frontend)
- Live UI Widgets
- PlateVoter
- Agent Manager
- Root Docker Compose
- Admin API (Frontend)
- package.json
- Task
- Backend HTTP Client (Vision)
- App.jsx
- Base Camera Agent
- Disabled Permits Backend
- TestDb
- Slot Occupancy Geometry
- LotContext.jsx
- CancellationToken
- Model Registry & Plate Detector
- Demo Video Generator
- AppDbContext
- Backend Service Files
- Tariff
- Subscription UI
- Layout Registry
- ErrorAlert
- introScene.js
- Vision FastAPI Endpoints
- Settings
- ParkingView.jsx
- format.js
- ParkingMap3D.jsx
- NasilCalisir.jsx
- Shared Webcam
- Audit Log & Tariff Entities
- FullDemoScenario
- Lot Layouts & Seeding
- Polycars Converter Script
- AgentStatusDto
- ParkingSession Entity
- Subscription
- GateEvent Entity
- Payment Entity
- ParkingLot Entity
- Reservation Entity
- Color Vehicle Detector
- Simulator
- Enums.cs
- PrivacyRequest Entity
- PlateReview Entity
- sys
- Solution & Project Files
- JWT Token Service
- Vision Pydantic Schemas
- Navbar.jsx
- Demo Camera Config
- Error Handling Middleware
- Training Dataset Config
- Camera Config
- ortak.py
- ParkingSlot Entity
- correct
- polycar_render.py
- degerlendir.py
- Postgres Compose
- Project Overview (Docs)
- Controller Files & DTOs
- DisabledPermit Entity
- theme.js
- SignalR Hub & Program
- OccupancySnapshot
- Agent Architecture (Docs)
- simulator.py
- tr_plate.py
- json
- System Settings Entity
- Violation Entity
- ErrorBoundary
- bolme.py
- Slot Editor Tool
- API Contract Concepts
- Vision API Key & Helpers
- Launch Settings
- Training Pipeline (Docs)
- is_valid
- DemoDataService.GenerateAsync
- Frontend Shell (Docs)
- Plate Accuracy & KVKK (Docs)
- http_error_handler
- Vision Event Rules (Docs)
- Database Schema (Docs)
- Fee & Payment Rules (Docs)
- Gate & Occupancy Rules (Docs)
- Multi-Lot v2 (Docs)
- City Map
- Vision Dependencies
- Frontend Architecture (Docs)
- Graphify Config
- Reports & Demo Data (Docs)
- SignalR & Violations (Docs)
- Demo Content (Docs)
- Camera Agents (Docs)
- Favicon
- AuditService (Docs)
- RealtimeNotifier (Docs)
- Reservation Expiry (Docs)
- TokenService (Docs)

## God Nodes (most connected - your core abstractions)
1. `AppDbContext` - 74 edges
2. `react` - 63 edges
3. `ErrorAlert()` - 58 edges
4. `PageHeader()` - 49 edges
5. `ParkingLot` - 47 edges
6. `PlateBadge()` - 47 edges
7. `ParkingService` - 46 edges
8. `useToast()` - 44 edges
9. `useLot()` - 41 edges
10. `PlateVoter` - 39 edges

## Surprising Connections (you probably didn't know these)
- `Coklu otopark v2 (lotCode on camera events, ?lot= param)` --semantically_similar_to--> `Coklu otopark ve engelli park yerleri (sozlesme bolum 11)`  [INFERRED] [semantically similar]
  vision-service/README.md → frontend/README.md
- `Training agent (Roboflow, YOLOv8, ONNX, B1)` --semantically_similar_to--> `training (Roboflow TR datasets, YOLOv8 training, ONNX)`  [INFERRED] [semantically similar]
  docs/AJANLAR.md → README.md
- `run_char_test()` --uses--> `YoloCharOcr`  [INFERRED]
  training/degerlendir.py → vision-service/app/pipeline/ocr.py
- `run_end_to_end()` --uses--> `ModelRegistry`  [INFERRED]
  training/degerlendir.py → vision-service/app/model_registry.py
- `run_end_to_end()` --calls--> `best_result()`  [INFERRED]
  training/degerlendir.py → vision-service/app/pipeline/recognizer.py

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Frontend multi-lot selection and live data** — frontend_readme_lotcontext, frontend_readme_lotselector, frontend_readme_parkingmap, frontend_readme_useparkinghub [EXTRACTED 1.00]
- **Camera agents reporting to backend vision API** — vision_service_readme_agentmanager, vision_service_readme_gateagent, vision_service_readme_occupancyagent, vision_service_readme_backend_vision_api, vision_service_readme_cameras_yaml [EXTRACTED 1.00]
- **Disabled parking enforcement** — docs_api_sozlesmesi_disabled_permit, docs_api_sozlesmesi_violation, docs_api_sozlesmesi_slot_type, backend_readme_capacity_separation, backend_readme_permitservice [INFERRED 0.85]
- **Payment stack (Mock/iyzico)** — backend_readme_paymentservice, backend_readme_ipaymentprovider, backend_readme_mockpaymentprovider, docs_api_sozlesmesi_payments_pay [INFERRED 0.85]
- **Plate-based entry/exit flow** — docs_ajanlar_gateagent, docs_api_sozlesmesi_plate_events, backend_readme_gateservice, backend_readme_feecalculator, docs_api_sozlesmesi_pending_review_rule [INFERRED 0.85]
- **Plate model train, evaluate, export, deploy lifecycle** — training_readme_egit_plaka_tespit, training_readme_egit_karakter_okuyucu, training_readme_degerlendir, training_readme_onnx_aktar, vision_service_readme_models [INFERRED 0.85]

## Communities (116 total, 10 thin omitted)

### Community 0 - "test_agents.py"
Cohesion: 0.09
Nodes (4): is_image_file(), VehicleDetection, FakeVehicles, wait_for()

### Community 1 - "Reports & Reservation Controllers"
Cohesion: 0.04
Nodes (36): SlotType, Disabled, Standard, AbandonedSessionDto, AssignSlotRequest, AuditLogDto, CreatePrivacyRequest, CreateVehicleRequest (+28 more)

### Community 2 - "OCR Engines"
Cohesion: 0.05
Nodes (19): assemble_characters(), choose_best(), EasyOcrEngine, group_lines(), load_char_classes(), preprocess_variants(), score_candidate(), decode_yolov8_output() (+11 more)

### Community 3 - "Frontend API Client & Auth"
Cohesion: 0.06
Nodes (71): getMe(), login(), register(), API_URL, ApiError, emitServerStatus(), extractMessage(), getToken() (+63 more)

### Community 4 - "AppException.BadRequest"
Cohesion: 0.05
Nodes (23): AuthController, PrivacyController, ReservationsController, VehiclesController, PermitsController, AdminSubscriptionsController, SubscriptionsController, VisionController (+15 more)

### Community 5 - "GateService.ProcessAsync"
Cohesion: 0.11
Nodes (15): OperatorController, GateDecision, Allowed, Denied, PendingReview, GateType, Entry, Exit (+7 more)

### Community 6 - "Violations & Agent Heartbeats"
Cohesion: 0.06
Nodes (19): SessionsController, ViolationStatus, FalseAlarm, Open, Resolved, GateEventBroadcastDto, LayoutZoneDto, LotLayoutDto (+11 more)

### Community 7 - "Subscription Controllers"
Cohesion: 0.09
Nodes (14): SubscriptionPlan, Monthly, Yearly, CreateSubscriptionRequest, SubscriptionDto, SubscriptionReportDto, SubscriptionReportMonthDto, UpdateSubscriptionRequest (+6 more)

### Community 8 - "Operator API (Frontend)"
Cohesion: 0.11
Nodes (43): assignSlot(), checkPermit(), getActiveSessions(), getBackendAgents(), getGateEvents(), getReviewQueue(), getSlotDetail(), manualEntry() (+35 more)

### Community 9 - "Live UI Widgets"
Cohesion: 0.13
Nodes (43): getAbandoned(), getOccupancyReport(), getRevenueReport(), cashPayment(), getPublicTariffs(), AnimatedNumber(), DateRangeBar(), presetRange() (+35 more)

### Community 10 - "PlateVoter"
Cohesion: 0.11
Nodes (12): _banner(), GateAgent, PlateVoter, Reading, VoteResult, FakeRecognizer, GateAgentTests, VideoLoopTests (+4 more)

### Community 11 - "Agent Manager"
Cohesion: 0.08
Nodes (10): AgentManager, load_camera_config(), OccupancyAgent, lifespan(), SlotObservation, SlotSmoother, ManagerTests, DemoConfigTests (+2 more)

### Community 12 - "Root Docker Compose"
Cohesion: 0.04
Nodes (47): build, container_name, depends_on, environment, ports, profiles, condition, container_name (+39 more)

### Community 13 - "Admin API (Frontend)"
Cohesion: 0.09
Nodes (45): createTariff(), createUser(), deleteTariff(), deleteUser(), getAdminLots(), getPrivacyRequests(), getSettings(), getTariffs() (+37 more)

### Community 14 - "package.json"
Cohesion: 0.05
Nodes (46): dependencies, bootstrap@^5.3.6, bootstrap-icons@^1.13.1, chart.js@^4.4.9, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, gsap@^3.13.0, @gsap/react@^2.1.2 (+38 more)

### Community 15 - "Task"
Cohesion: 0.09
Nodes (8): CardDto, CreateReservationRequest, PayRequest, GateServiceTests, GoodCard, LotLocationTests, MultiLotAndPermitTests, SlotAssignmentTests

### Community 16 - "Backend HTTP Client (Vision)"
Cohesion: 0.10
Nodes (10): BackendClient, build_plate_event(), _error_message(), MockBackend, do_POST(), _json(), OccupancyAgentTests, wait_for() (+2 more)

### Community 17 - "App.jsx"
Cohesion: 0.12
Nodes (28): App(), NotFound(), AuthContext, isTokenExpired(), loadStored(), useAuth(), ProtectedRoute(), canAccessPath() (+20 more)

### Community 18 - "Base Camera Agent"
Cohesion: 0.07
Nodes (7): BaseCameraAgent, is_file_source(), mask_source(), parse_source(), StillImageCapture, SourceTests, StillImageTests

### Community 19 - "Disabled Permits Backend"
Cohesion: 0.15
Nodes (7): AdminCreatePermitRequest, CreatePermitRequest, PermitCheckDto, UpdatePermitRequest, PermitRules, PermitService, Now

### Community 20 - "TestDb"
Cohesion: 0.07
Nodes (16): PaymentsController, PaymentQuoteDto, PaymentResultDto, ChargeInfo, PaymentService, Now, ManualTimeProvider, TestDb (+8 more)

### Community 21 - "Slot Occupancy Geometry"
Cohesion: 0.11
Nodes (12): compute_slot_ratios(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotLayout, EvaluateTests (+4 more)

### Community 22 - "LotContext.jsx"
Cohesion: 0.23
Nodes (17): qs(), getLotLayout(), getLots(), getRecommendation(), getSlots(), getSummary(), getZones(), locateVehicle() (+9 more)

### Community 23 - "CancellationToken"
Cohesion: 0.06
Nodes (19): AdminController, Now, ReportsController, ParkingController, PermitStatus, Approved, Pending, Rejected (+11 more)

### Community 24 - "Model Registry & Plate Detector"
Cohesion: 0.05
Nodes (15): health(), _cuda_available(), ModelRegistry, BaseOcr, build_ocr(), NullOcr, OcrResult, YoloCharOcr (+7 more)

### Community 25 - "Demo Video Generator"
Cohesion: 0.09
Nodes (29): ascii_text(), draw_car_top(), _polys(), render_background(), render_sample(), assign_cars(), _barrier_cabinet(), build_schedule() (+21 more)

### Community 26 - "AppDbContext"
Cohesion: 0.10
Nodes (12): DataRetentionWorker, ReservationExpiryWorker, AppDbContext, Tariffs, SchemaGuard, Tariff, Id, IsActive (+4 more)

### Community 27 - "Backend Service Files"
Cohesion: 0.17
Nodes (5): OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 28 - "Tariff"
Cohesion: 0.07
Nodes (13): FeeCalculator, CardHelper, PlateHelper, CardInfo, IPaymentProvider, Name, MockPaymentProvider, Name (+5 more)

### Community 29 - "Subscription UI"
Cohesion: 0.12
Nodes (37): generateDemoData(), getPermits(), getViolations(), applySubscription(), getMySubscriptions(), getSubscriptionPlans(), getSubscriptionReport(), getSubscriptions() (+29 more)

### Community 30 - "Layout Registry"
Cohesion: 0.12
Nodes (8): config_layouts(), LayoutEntry, LayoutRegistry, _lot_from_id(), KrokiToolTests, RegistryTests, SampleSceneTests, _tool()

### Community 31 - "ErrorAlert"
Cohesion: 0.14
Nodes (21): getAuditLogs(), api, getPaymentQuote(), pay(), createPrivacyRequest(), CardPaymentForm(), groupCard(), luhnValid() (+13 more)

### Community 32 - "introScene.js"
Cohesion: 0.16
Nodes (23): clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL, HERO_PLATE (+15 more)

### Community 33 - "Vision FastAPI Endpoints"
Cohesion: 0.07
Nodes (25): utc_now_iso(), get_settings(), _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_slots(), _layout_or_error() (+17 more)

### Community 34 - "Settings"
Cohesion: 0.19
Nodes (4): _read_env_file(), Settings, _to_bool(), SettingsTests

### Community 35 - "ParkingView.jsx"
Cohesion: 0.20
Nodes (19): CarShape(), clamp(), Decor(), fallbackDecor(), isDisabledSlot(), ParkingMap(), ROW_Y, SLOT_TYPE_LABEL (+11 more)

### Community 36 - "format.js"
Cohesion: 0.10
Nodes (44): createPermit(), updatePermit(), addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits() (+36 more)

### Community 37 - "ParkingMap3D.jsx"
Cohesion: 0.14
Nodes (27): carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), loadFleet(), MODEL_WEIGHTS, PAINT_TOTAL, PAINTS (+19 more)

### Community 38 - "NasilCalisir.jsx"
Cohesion: 0.18
Nodes (16): PanelBody(), RingMenu(), Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText(), Status() (+8 more)

### Community 39 - "Shared Webcam"
Cohesion: 0.07
Nodes (6): _is_windows(), open_webcam(), SharedWebcam, SharedWebcamReader, FakeCap, SharedWebcamTests

### Community 40 - "Audit Log & Tariff Entities"
Cohesion: 0.07
Nodes (30): AuditLogs, Users, Vehicles, AuditLog, Action, CreatedAt, Details, Id (+22 more)

### Community 42 - "Lot Layouts & Seeding"
Cohesion: 0.16
Nodes (12): Zones, DbSeeder, LotLayouts, Zone, Code, Floor, Id, Lot (+4 more)

### Community 43 - "Polycars Converter Script"
Cohesion: 0.09
Nodes (13): CARS, decodePng(), findPalette(), flatten(), here, HEROES, loader, manifest (+5 more)

### Community 44 - "AgentStatusDto"
Cohesion: 0.17
Nodes (5): AgentHeartbeat, AgentStatusDto, HeartbeatRequest, AgentStatusStore, LotDefaults

### Community 45 - "ParkingSession Entity"
Cohesion: 0.10
Nodes (21): ParkingSessions, ParkingSession, EntryTime, ExitTime, Fee, Id, IsDisabledPermit, IsManualEntry (+13 more)

### Community 46 - "Subscription"
Cohesion: 0.11
Nodes (19): Subscriptions, Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId (+11 more)

### Community 47 - "GateEvent Entity"
Cohesion: 0.09
Nodes (23): GateEvents, GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee (+15 more)

### Community 48 - "Payment Entity"
Cohesion: 0.11
Nodes (19): Payments, Payment, Amount, CardLast4, CreatedAt, CreatedBy, Id, Message (+11 more)

### Community 49 - "ParkingLot Entity"
Cohesion: 0.10
Nodes (19): ParkingLots, ParkingLot, Address, Code, CreatedAt, DecorJson, Description, FloorsJson (+11 more)

### Community 50 - "Reservation Entity"
Cohesion: 0.13
Nodes (15): Reservations, Reservation, Amount, CreatedAt, EndTime, Id, PaidAt, Plate (+7 more)

### Community 51 - "Color Vehicle Detector"
Cohesion: 0.18
Nodes (4): ColorVehicleDetector, DemoContentTests, _load_demo_uret(), _detect()

### Community 52 - "Simulator"
Cohesion: 0.23
Nodes (3): LotState, now_iso(), Simulator

### Community 53 - "Enums.cs"
Cohesion: 0.11
Nodes (18): PaymentMethod, Card, Cash, ReservationStatus, Cancelled, CheckedIn, Completed, Confirmed (+10 more)

### Community 54 - "PrivacyRequest Entity"
Cohesion: 0.10
Nodes (20): PrivacyRequests, PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note (+12 more)

### Community 55 - "PlateReview Entity"
Cohesion: 0.11
Nodes (19): PlateReviews, PlateReview, CameraId, Confidence, CorrectedPlate, CreatedAt, Gate, GateEvent (+11 more)

### Community 56 - "sys"
Cohesion: 0.16
Nodes (9): main(), make_single_class(), main(), write_classes(), _has_test(), main(), main(), verify() (+1 more)

### Community 57 - "Solution & Project Files"
Cohesion: 0.12
Nodes (15): net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), BCrypt.Net-Next (4.0.3), Microsoft.AspNetCore.Authentication.JwtBearer (10.0.0), Microsoft.EntityFrameworkCore (10.0.0), Microsoft.EntityFrameworkCore.Design (10.0.0) (+7 more)

### Community 58 - "JWT Token Service"
Cohesion: 0.13
Nodes (7): ClaimsPrincipalExtensions, JwtOptions, Audience, ExpiresMinutes, Issuer, Key, TokenService

### Community 59 - "Vision Pydantic Schemas"
Cohesion: 0.18
Nodes (12): AgentInfo, CamelModel, ErrorResponse, HealthResponse, LayoutSummary, ModelsHealth, OccupancyAnalyzeResponse, OccupancyPayload (+4 more)

### Community 60 - "Navbar.jsx"
Cohesion: 0.09
Nodes (37): Layout(), BottomNav(), showsBottomNav(), CountBadge(), ADMIN_LINKS, buildMenu(), DRIVER_BOTTOM_LINKS, DRIVER_LINKS (+29 more)

### Community 61 - "Demo Camera Config"
Cohesion: 0.11
Nodes (17): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+9 more)

### Community 62 - "Error Handling Middleware"
Cohesion: 0.15
Nodes (4): ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyFilter, OtoparkSistemi.Api.Middleware

### Community 63 - "Training Dataset Config"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 64 - "Camera Config"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 65 - "ortak.py"
Cohesion: 0.25
Nodes (9): download_roboflow(), extract_zip(), main(), summarize(), find_split_dir(), fix_data_yaml(), list_images(), load_yaml() (+1 more)

### Community 66 - "ParkingSlot Entity"
Cohesion: 0.13
Nodes (15): ParkingSlots, ParkingSlot, Code, Confidence, Id, IsActive, IsOccupied, MapH (+7 more)

### Community 67 - "correct"
Cohesion: 0.18
Nodes (5): candidates(), _convert(), correct(), split_plate(), CorrectionTests

### Community 68 - "polycar_render.py"
Cohesion: 0.20
Nodes (6): _lin_to_srgb(), load_model(), manifest(), pick_car(), render(), _srgb_to_lin()

### Community 69 - "degerlendir.py"
Cohesion: 0.21
Nodes (9): char_accuracy(), main(), print_summary(), read_label_csv(), run_char_test(), run_detection_test(), run_end_to_end(), summarize() (+1 more)

### Community 70 - "Postgres Compose"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 71 - "Project Overview (Docs)"
Cohesion: 0.14
Nodes (13): DataRetentionWorker (KVKK, hourly), .NET 8 downgrade procedure, Training agent (Roboflow, YOLOv8, ONNX, B1), AkilliPark - Image Processing Smart Parking System, B1 success criterion (plate read accuracy >= 90%), backend (ASP.NET Core 10, EF Core, SignalR, JWT), char_reader.pt (trained char reader replacing EasyOCR), docker-compose (PostgreSQL 17) (+5 more)

### Community 73 - "DisabledPermit Entity"
Cohesion: 0.14
Nodes (14): DisabledPermits, DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate (+6 more)

### Community 74 - "theme.js"
Cohesion: 0.28
Nodes (11): applyTheme(), cssToken(), currentTheme(), media(), storedTheme(), systemTheme(), THEME_EVENT, THEME_KEY (+3 more)

### Community 75 - "SignalR Hub & Program"
Cohesion: 0.15
Nodes (3): SchemaInfo, ParkingHub, OtoparkSistemi.Api.Hubs

### Community 76 - "OccupancySnapshot"
Cohesion: 0.06
Nodes (31): OccupancySnapshot, Disabled, Free, FreeForPermitHolders, Lot, OccupancyRate, Occupied, Reserved (+23 more)

### Community 77 - "Agent Architecture (Docs)"
Cohesion: 0.19
Nodes (12): AgentStatusStore, ReservationService, Project agents / module distribution, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting), OccupancyAgent (single wide-angle camera slot occupancy), Use-case to agent mapping (UC-01..UC-13), POST /api/vision/heartbeat (+4 more)

### Community 78 - "simulator.py"
Cohesion: 0.18
Nodes (4): garble(), Http, parse_args(), random_plate()

### Community 79 - "tr_plate.py"
Cohesion: 0.13
Nodes (7): format_display(), levenshtein(), normalize(), PlateCorrection, DisplayTests, LevenshteinTests, NormalizeTests

### Community 80 - "json"
Cohesion: 0.29
Nodes (6): build_layouts(), fetch_json(), floor_tag(), main(), parse_args(), write_layout()

### Community 81 - "System Settings Entity"
Cohesion: 0.17
Nodes (12): Settings, SystemSettings, AbandonedThresholdHours, ConfidenceThreshold, DailyMaxFee, DataRetentionDays, FreeMinutes, GracePeriodMinutes (+4 more)

### Community 82 - "Violation Entity"
Cohesion: 0.17
Nodes (12): Violations, Violation, DetectedAt, Id, Lot, LotId, Note, ResolvedAt (+4 more)

### Community 83 - "ErrorBoundary"
Cohesion: 0.22
Nodes (3): ErrorBoundary, ErrorFallback(), VARIANTS

### Community 84 - "bolme.py"
Cohesion: 0.27
Nodes (5): collect(), label_for(), main(), split_items(), names_list()

### Community 85 - "Slot Editor Tool"
Cohesion: 0.26
Nodes (3): Editor, load_frame(), main()

### Community 86 - "API Contract Concepts"
Cohesion: 0.20
Nodes (10): SchemaGuard (old schema detection), API contract (single source of truth), JWT auth and roles (Driver, Operator, Admin), Driver endpoints (vehicles, reservations, sessions), Lot locations latitude/longitude (v3), 3D (three.js) / 2D SVG parking map with FPS fallback, Public parking endpoints (summary, zones, slots, recommendation, locate), Route directions page (Leaflet + OSRM) (+2 more)

### Community 87 - "Vision API Key & Helpers"
Cohesion: 0.18
Nodes (3): VisionApiKeyAttribute, Money, Passwords

### Community 88 - "Launch Settings"
Cohesion: 0.18
Nodes (10): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, launchUrl, profiles (+2 more)

### Community 89 - "Training Pipeline (Docs)"
Cohesion: 0.22
Nodes (10): bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download), Model Egitimi (training/), onnx_aktar.py (ONNX export) (+2 more)

### Community 90 - "is_valid"
Cohesion: 0.29
Nodes (3): is_valid(), iter_all_city_codes(), ValidityTests

### Community 92 - "Frontend Shell (Docs)"
Cohesion: 0.20
Nodes (10): index.html app shell (#root, /src/main.jsx), Theme preload script (akillipark_theme, data-bs-theme), AkilliPark Web Arayuzu (React frontend), Excel-compatible CSV (UTF-8 BOM, ; separator), Page to use-case mapping (UC-01..UC-17), Seed roles (Yonetici, Otopark Gorevlisi, Surucu), Test cards (Mock / iyzico sandbox), UC-14/15/16 (lot layout mgmt, disabled permit, disabled spot violation) (+2 more)

### Community 93 - "Plate Accuracy & KVKK (Docs)"
Cohesion: 0.22
Nodes (7): API Sozlesmesi (docs/API_SOZLESMESI.md), Vite dev proxy (/api, /hubs, /vision), B1 requirement: daytime plate accuracy >= 90%, degerlendir.py (evaluation, B1 daytime >= 90%), tools/test_image.py (single image CLI test), Vision endpoints (/health, /agents, /recognize, /occupancy/analyze, /config/*), Goruntu Isleme Servisi (vision-service, FastAPI :8000)

### Community 94 - "http_error_handler"
Cohesion: 0.32
Nodes (3): http_error_handler(), unhandled_error_handler(), validation_error_handler()

### Community 97 - "Vision Event Rules (Docs)"
Cohesion: 0.25
Nodes (7): Operator endpoints (review queue, manual entry/exit, cash payment), POST /api/vision/plate-events, Vision service endpoints (:8000 /health, /agents, /recognize, /occupancy/analyze), Camera Test photo upload (plate recognition test), Demo / simulation test guide, End-to-end demo scenario (7_demo_senaryo.bat, 26 checks), simulator.py --scenario full-demo

### Community 98 - "Database Schema (Docs)"
Cohesion: 0.25
Nodes (8): AppDbContext (UTC converters), DbSeeder + LotLayouts.Row (map generation), LotHelpers (LotDefaults.DefaultLotCode = GAZI), Seed lots (GAZI, MERKEZ, AVM, HASTANE), Database schema (EF Core Entities.cs, EnsureCreated), Tables (Users, Vehicles, Zones, ParkingSlots, ParkingSessions, Reservations, Payments, GateEvents, ...), slot_editor.py (draw slot polygons), Camera connection (cameras.yaml, slots.json)

### Community 99 - "Fee & Payment Rules (Docs)"
Cohesion: 0.25
Nodes (7): Backend xUnit tests (SQLite in-memory), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, POST /api/payments/pay (Mock iyzico sandbox), Test suite (4_testler.bat: 77 dotnet tests, pytest demo mode)

### Community 100 - "Gate & Occupancy Rules (Docs)"
Cohesion: 0.29
Nodes (6): GateService (entry/exit decision), ParkingService (occupancy/recommendation/locate), PermitService (+ PermitRules), DisabledPermit, MapDecor (road, entry, exit, building, elevator, label), Multi-lot and disabled parking (v2, section 11)

### Community 101 - "Multi-Lot v2 (Docs)"
Cohesion: 0.29
Nodes (8): Coklu otopark ve engelli park yerleri (sozlesme bolum 11), ParkingMap SVG kroki component, config/cameras.yaml (camera agents, lotCode, slotsFile), tools/kroki_to_slots.py (generate top-view slots from backend kroki), Coklu otopark v2 (lotCode on camera events, ?lot= param), app/agents/shared_camera.py (single webcam shared across agents), tools/slot_editor.py (polygon drawing tool), config/slots.json and config/slots/*.json (slot polygons per lot)

### Community 102 - "City Map"
Cohesion: 0.43
Nodes (6): ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon

### Community 104 - "Vision Dependencies"
Cohesion: 0.29
Nodes (6): Licenses (ultralytics AGPL-3.0, Semihocakli Apache-2.0, EasyOCR, FastAPI MIT), vision-service Python dependencies, easyocr>=1.7 (fallback OCR), fastapi + uvicorn (web service), onnxruntime>=1.17 (optional torch-free inference), ultralytics>=8.3 (YOLOv8, AGPL-3.0)

### Community 105 - "Frontend Architecture (Docs)"
Cohesion: 0.33
Nodes (6): api/client.js fetch wrapper (JWT, 401 logout), AuthContext / ProtectedRoute (role based), LotContext (selected lot, localStorage akillipark_lot), LotSelector component, SignalR /hubs/parking hub events, useParkingHub / useParkingLive hooks

### Community 108 - "Graphify Config"
Cohesion: 0.50
Nodes (3): graphify skill (/graphify trigger), graphify knowledge graph (graphify-out/), graphify update . (AST-only rebuild)

### Community 109 - "Reports & Demo Data (Docs)"
Cohesion: 0.50
Nodes (4): DemoDataService (POST /api/admin/demo-data), ReportService, Admin endpoints (tariffs, settings, users, abandoned, reports), Occupancy and revenue reports (UC-10, UC-11)

### Community 110 - "SignalR & Violations (Docs)"
Cohesion: 0.67
Nodes (4): ParkingHub (SignalR /hubs/parking, operators group), Disabled-slot violation detection, SignalR /hubs/parking events, Violation (Open/Resolved/FalseAlarm)

### Community 111 - "Demo Content (Docs)"
Cohesion: 0.50
Nodes (3): Occupancy camera layouts per lot/floor (v3), demo_uret.py (generate demo content), Demo videos (6_demo_baslat.bat, cameras.demo.yaml)

### Community 112 - "Camera Agents (Docs)"
Cohesion: 0.83
Nodes (4): AgentManager (cameras.yaml, heartbeat every 10s), Backend vision API (POST /api/vision/plate-events, occupancy, heartbeat; X-Api-Key), GateAgent (Entry/Exit plate voting), OccupancyAgent (slot polygon intersection + smoothing)

### Community 114 - "Favicon"
Cohesion: 0.67
Nodes (3): Favicon (Parking P Icon), Parking 'P' Symbol, Red/Gray Brand Palette

## Knowledge Gaps
- **361 isolated node(s):** `Entry`, `Exit`, `Admin`, `Driver`, `Operator` (+356 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 964 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppDbContext` connect `AppDbContext` to `Reports & Reservation Controllers`, `AppException.BadRequest`, `GateService.ProcessAsync`, `Violations & Agent Heartbeats`, `Subscription Controllers`, `Task`, `Disabled Permits Backend`, `TestDb`, `CancellationToken`, `Backend Service Files`, `Audit Log & Tariff Entities`, `Lot Layouts & Seeding`, `ParkingSession Entity`, `Subscription`, `GateEvent Entity`, `Payment Entity`, `ParkingLot Entity`, `Reservation Entity`, `PrivacyRequest Entity`, `PlateReview Entity`, `ParkingSlot Entity`, `DisabledPermit Entity`, `System Settings Entity`, `Violation Entity`, `DemoDataService.GenerateAsync`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **What connects `Entry`, `Exit`, `Admin` to the rest of the system?**
  _361 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `test_agents.py` be split into smaller, more focused modules?**
  _Cohesion score 0.08892921960072596 - nodes in this community are weakly interconnected._
- **Why does `GateEvent` connect `GateEvent Entity` to `Reports & Reservation Controllers`, `GateService.ProcessAsync`, `Audit Log & Tariff Entities`, `ParkingSession Entity`, `PlateReview Entity`, `AppDbContext`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `Reports & Reservation Controllers` be split into smaller, more focused modules?**
  _Cohesion score 0.039950062421972535 - nodes in this community are weakly interconnected._
- **Why does `ParkingLot` connect `ParkingLot Entity` to `Reports & Reservation Controllers`, `AppException.BadRequest`, `GateService.ProcessAsync`, `Violations & Agent Heartbeats`, `Audit Log & Tariff Entities`, `Lot Layouts & Seeding`, `OccupancySnapshot`, `ParkingSession Entity`, `Subscription`, `Task`, `Violation Entity`, `CancellationToken`, `AppDbContext`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `OCR Engines` be split into smaller, more focused modules?**
  _Cohesion score 0.05174825174825175 - nodes in this community are weakly interconnected._
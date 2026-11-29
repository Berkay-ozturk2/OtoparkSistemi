# Graph Report - OtoparkSistemi  (2026-11-29)

## Corpus Check
- 266 files · ~173,862 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 27 file(s) not represented in the graph (top: (none) 11, .bat 9, .example 2)

## Summary
- 3039 nodes · 9067 edges · 120 communities (105 shown, 15 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 652 edges (avg confidence: 0.86)
- Token cost: 291,012 input · 0 output

## Graph Freshness
- Built from commit: `516d76ce`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- pathlib
- Reports & Reservation Controllers
- OCR Engines
- Frontend API Client & Auth
- SlotAssignmentService.AssignAsync
- GateService.ProcessAsync
- Violations & Agent Heartbeats
- Subscription Controllers
- Operator API (Frontend)
- Live UI Widgets
- PlateVoter
- AgentManager
- Root Docker Compose
- Admin API (Frontend)
- dependencies
- Fact
- Backend HTTP Client (Vision)
- YolTarifi.jsx
- Base Camera Agent
- Disabled Permits Backend
- TestDb
- Slot Occupancy Geometry
- Dashboard.jsx
- CancellationToken
- YoloModel
- Demo Video Generator
- AppDbContext
- Backend Service Files
- Tariff
- Subscription UI
- Layout Registry
- Rezervasyon.jsx
- introScene.js
- Vision FastAPI Endpoints
- Settings
- ParkingView.jsx
- format.js
- ParkingMap3D.jsx
- Skeleton.jsx
- Shared Webcam
- Audit Log & Tariff Entities
- react
- Lot Layouts & Seeding
- Polycars Converter Script
- test_agents.py
- ParkingSession Entity
- Subscription
- GateEvent Entity
- Payment Entity
- ParkingLot Entity
- Reservation Entity
- Color Vehicle Detector
- FullDemoScenario
- YoloCharOcr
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
- ReservationService.CreateAsync
- ParkingSlot Entity
- tr_plate.py
- numpy
- OccupancyAgent
- Postgres Compose
- Project Overview (Docs)
- Controller Files & DTOs
- DisabledPermit Entity
- theme.js
- Program.cs
- OccupancySnapshot
- Agent Architecture (Docs)
- main.jsx
- User
- package.json
- System Settings Entity
- Violation Entity
- ErrorBoundary
- officeCommands.js
- Slot Editor Tool
- API Contract Concepts
- Vision API Key & Helpers
- Launch Settings
- Training Pipeline (Docs)
- RealtimeNotifier.cs
- DemoDataService.GenerateAsync
- Frontend Shell (Docs)
- Plate Accuracy & KVKK (Docs)
- open_webcam
- kamera_bul.py
- scripts
- Vision Event Rules (Docs)
- Database Schema (Docs)
- Fee & Payment Rules (Docs)
- Gate & Occupancy Rules (Docs)
- Multi-Lot v2 (Docs)
- City Map
- ApiError
- Vision Dependencies
- Frontend Architecture (Docs)
- .__init__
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
2. `react` - 69 edges
3. `ErrorAlert()` - 58 edges
4. `PageHeader()` - 49 edges
5. `PlateBadge()` - 49 edges
6. `ParkingLot` - 47 edges
7. `ParkingService` - 46 edges
8. `useToast()` - 44 edges
9. `useLot()` - 41 edges
10. `PlateVoter` - 39 edges

## Surprising Connections (you probably didn't know these)
- `Coklu otopark v2 (lotCode on camera events, ?lot= param)` --semantically_similar_to--> `Coklu otopark ve engelli park yerleri (sozlesme bolum 11)`  [INFERRED] [semantically similar]
  vision-service/README.md → frontend/README.md
- `Training agent (Roboflow, YOLOv8, ONNX, B1)` --semantically_similar_to--> `training (Roboflow TR datasets, YOLOv8 training, ONNX)`  [INFERRED] [semantically similar]
  docs/AJANLAR.md → README.md
- `run_end_to_end()` --uses--> `ModelRegistry`  [INFERRED]
  training/degerlendir.py → vision-service/app/model_registry.py
- `run_char_test()` --uses--> `YoloCharOcr`  [INFERRED]
  training/degerlendir.py → vision-service/app/pipeline/ocr.py
- `run_char_test()` --calls--> `assemble_characters()`  [INFERRED]
  training/degerlendir.py → vision-service/app/pipeline/ocr.py

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Frontend multi-lot selection and live data** — frontend_readme_lotcontext, frontend_readme_lotselector, frontend_readme_parkingmap, frontend_readme_useparkinghub [EXTRACTED 1.00]
- **Camera agents reporting to backend vision API** — vision_service_readme_agentmanager, vision_service_readme_gateagent, vision_service_readme_occupancyagent, vision_service_readme_backend_vision_api, vision_service_readme_cameras_yaml [EXTRACTED 1.00]
- **Disabled parking enforcement** — docs_api_sozlesmesi_disabled_permit, docs_api_sozlesmesi_violation, docs_api_sozlesmesi_slot_type, backend_readme_capacity_separation, backend_readme_permitservice [INFERRED 0.85]
- **Payment stack (Mock/iyzico)** — backend_readme_paymentservice, backend_readme_ipaymentprovider, backend_readme_mockpaymentprovider, docs_api_sozlesmesi_payments_pay [INFERRED 0.85]
- **Plate-based entry/exit flow** — docs_ajanlar_gateagent, docs_api_sozlesmesi_plate_events, backend_readme_gateservice, backend_readme_feecalculator, docs_api_sozlesmesi_pending_review_rule [INFERRED 0.85]
- **Plate model train, evaluate, export, deploy lifecycle** — training_readme_egit_plaka_tespit, training_readme_egit_karakter_okuyucu, training_readme_degerlendir, training_readme_onnx_aktar, vision_service_readme_models [INFERRED 0.85]

## Communities (120 total, 15 thin omitted)

### Community 0 - "pathlib"
Cohesion: 0.08
Nodes (9): is_image_file(), ModelRegistry, BaseOcr, NullOcr, crop_plate(), PlateDetection, PlateDetector, PlateRecognizer (+1 more)

### Community 1 - "Reports & Reservation Controllers"
Cohesion: 0.04
Nodes (37): ReportsController, UserRole, Admin, Driver, Operator, AbandonedSessionDto, AdminUserDto, AgentHeartbeat (+29 more)

### Community 2 - "OCR Engines"
Cohesion: 0.07
Nodes (14): assemble_characters(), choose_best(), group_lines(), OcrResult, preprocess_variants(), score_candidate(), decode_yolov8_output(), letterbox() (+6 more)

### Community 3 - "Frontend API Client & Auth"
Cohesion: 0.08
Nodes (56): API_URL, emitServerStatus(), extractMessage(), getToken(), parseBody(), request(), SERVER_STATUS_EVENT, VISION_URL (+48 more)

### Community 4 - "SlotAssignmentService.AssignAsync"
Cohesion: 0.16
Nodes (7): AssignSlotRequest, SlotDetailDto, AppException, StatusCode, SlotAssignmentService, UtcNow, SlotAssignmentTests

### Community 5 - "GateService.ProcessAsync"
Cohesion: 0.10
Nodes (15): OperatorController, VisionController, GateType, Entry, Exit, GateDecisionResponse, ManualPlateRequest, PlateEventRequest (+7 more)

### Community 6 - "Violations & Agent Heartbeats"
Cohesion: 0.09
Nodes (14): ViolationStatus, FalseAlarm, Open, Resolved, GateEventBroadcastDto, ResolveViolationRequest, SlotDto, SummaryDto (+6 more)

### Community 7 - "Subscription Controllers"
Cohesion: 0.06
Nodes (19): AdminSubscriptionsController, SubscriptionsController, SubscriptionPlan, Monthly, Yearly, CreateSubscriptionRequest, LoginResponse, SubscriptionDto (+11 more)

### Community 8 - "Operator API (Frontend)"
Cohesion: 0.15
Nodes (32): assignSlot(), checkPermit(), getActiveSessions(), getSlotDetail(), manualEntry(), resolveReview(), unassignSlot(), getPaymentQuote() (+24 more)

### Community 9 - "Live UI Widgets"
Cohesion: 0.11
Nodes (58): getAdminLots(), getAuditLogs(), getPrivacyRequests(), updateLot(), updatePrivacyRequest(), updateSlot(), cashPayment(), manualExit() (+50 more)

### Community 10 - "PlateVoter"
Cohesion: 0.15
Nodes (6): PlateVoter, Reading, levenshtein(), LevenshteinTests, R(), VotingTests

### Community 11 - "AgentManager"
Cohesion: 0.13
Nodes (5): AgentManager, load_camera_config(), lifespan(), ManagerTests, DemoConfigTests

### Community 12 - "Root Docker Compose"
Cohesion: 0.04
Nodes (47): build, container_name, depends_on, environment, ports, profiles, condition, container_name (+39 more)

### Community 13 - "Admin API (Frontend)"
Cohesion: 0.13
Nodes (26): createTariff(), createUser(), deleteTariff(), deleteUser(), getSettings(), getTariffs(), getUsers(), updateSettings() (+18 more)

### Community 14 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, chart.js@^4.4.9, gsap@^3.13.0, @gsap/react@^2.1.2, lucide-react@^1.84.0, @microsoft/signalr@^8.0.7, motion@^14.14.0, react@^19.1.0 (+7 more)

### Community 15 - "Fact"
Cohesion: 0.09
Nodes (10): LotLocationTests, MultiLotAndPermitTests, TestDb, Clock, Db, Gate, Parking, Payments (+2 more)

### Community 16 - "Backend HTTP Client (Vision)"
Cohesion: 0.12
Nodes (6): BackendClient, build_plate_event(), _error_message(), MockBackend, BackendClientTests, ApiTests

### Community 17 - "YolTarifi.jsx"
Cohesion: 0.28
Nodes (13): ACTIVE_RES, hasLocation(), YolTarifi(), DEMO_STARTS, fetchRoute(), formatDistance(), formatTravelTime(), getCurrentPosition() (+5 more)

### Community 18 - "Base Camera Agent"
Cohesion: 0.13
Nodes (3): BaseCameraAgent, is_file_source(), mask_source()

### Community 19 - "Disabled Permits Backend"
Cohesion: 0.11
Nodes (14): PermitStatus, Approved, Pending, Rejected, Revoked, AdminCreatePermitRequest, CreatePermitRequest, DisabledPermitDto (+6 more)

### Community 20 - "TestDb"
Cohesion: 0.06
Nodes (15): AuthController, PaymentsController, PrivacyController, VehiclesController, PermitsController, CardDto, PaymentQuoteDto, PaymentResultDto (+7 more)

### Community 21 - "Slot Occupancy Geometry"
Cohesion: 0.11
Nodes (12): compute_slot_ratios(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotLayout, EvaluateTests (+4 more)

### Community 22 - "Dashboard.jsx"
Cohesion: 0.08
Nodes (52): generateDemoData(), getAbandoned(), getOccupancyReport(), getPermits(), getRevenueReport(), qs(), getBackendAgents(), getGateEvents() (+44 more)

### Community 23 - "CancellationToken"
Cohesion: 0.06
Nodes (17): AdminController, Now, SessionsController, ParkingController, LayoutZoneDto, LotLayoutDto, LotSummaryDto, RecommendationDto (+9 more)

### Community 24 - "YoloModel"
Cohesion: 0.10
Nodes (3): _cuda_available(), VehicleDetector, YoloModel

### Community 25 - "Demo Video Generator"
Cohesion: 0.11
Nodes (23): format_display(), DisplayTests, assign_cars(), _barrier_cabinet(), build_schedule(), car_sprite(), draw_barrier(), draw_car_front() (+15 more)

### Community 26 - "AppDbContext"
Cohesion: 0.15
Nodes (4): DataRetentionWorker, ReservationExpiryWorker, AppDbContext, SchemaGuard

### Community 27 - "Backend Service Files"
Cohesion: 0.16
Nodes (5): OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 28 - "Tariff"
Cohesion: 0.07
Nodes (12): FeeCalculator, CardHelper, CardInfo, IPaymentProvider, Name, MockPaymentProvider, Name, PaymentChargeRequest (+4 more)

### Community 29 - "Subscription UI"
Cohesion: 0.15
Nodes (24): applySubscription(), getMySubscriptions(), getSubscriptionPlans(), updateSubscription(), withdrawSubscription(), PendingSubscriptions(), QUICK_REASONS, RejectSubscriptionModal() (+16 more)

### Community 30 - "Layout Registry"
Cohesion: 0.12
Nodes (8): config_layouts(), LayoutEntry, LayoutRegistry, _lot_from_id(), KrokiToolTests, RegistryTests, SampleSceneTests, _tool()

### Community 31 - "Rezervasyon.jsx"
Cohesion: 0.13
Nodes (31): api, addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits(), getMyReservations() (+23 more)

### Community 32 - "introScene.js"
Cohesion: 0.16
Nodes (23): clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL, HERO_PLATE (+15 more)

### Community 33 - "Vision FastAPI Endpoints"
Cohesion: 0.05
Nodes (30): run_end_to_end(), utc_now_iso(), get_settings(), _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_slots() (+22 more)

### Community 34 - "Settings"
Cohesion: 0.19
Nodes (4): _read_env_file(), Settings, _to_bool(), SettingsTests

### Community 35 - "ParkingView.jsx"
Cohesion: 0.16
Nodes (20): ViewModeToggle(), CarShape(), clamp(), Decor(), fallbackDecor(), isDisabledSlot(), ParkingMap(), ROW_Y (+12 more)

### Community 36 - "format.js"
Cohesion: 0.12
Nodes (25): createPermit(), updatePermit(), ACTION_INFO, dateToIso(), EngelliIzinleri(), isoToDate(), TABS, addDays() (+17 more)

### Community 37 - "ParkingMap3D.jsx"
Cohesion: 0.13
Nodes (30): carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), loadFleet(), MODEL_WEIGHTS, PAINT_TOTAL, PAINTS (+22 more)

### Community 38 - "Skeleton.jsx"
Cohesion: 0.54
Nodes (6): Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText(), Status()

### Community 39 - "Shared Webcam"
Cohesion: 0.06
Nodes (7): SharedWebcam, SharedWebcamReader, StillImageCapture, FakeCap, SharedWebcamTests, StillImageTests, wait_for()

### Community 40 - "Audit Log & Tariff Entities"
Cohesion: 0.08
Nodes (24): AuditLogs, Tariffs, Vehicles, AuditLog, Action, CreatedAt, Details, Id (+16 more)

### Community 41 - "react"
Cohesion: 0.07
Nodes (35): evKey(), GateRow(), isToday(), RecentGateEvents(), LiveFlash(), liveFlashHost, meterTone(), Reveal() (+27 more)

### Community 42 - "Lot Layouts & Seeding"
Cohesion: 0.16
Nodes (12): Zones, DbSeeder, LotLayouts, Zone, Code, Floor, Id, Lot (+4 more)

### Community 43 - "Polycars Converter Script"
Cohesion: 0.09
Nodes (13): CARS, decodePng(), findPalette(), flatten(), here, HEROES, loader, manifest (+5 more)

### Community 44 - "test_agents.py"
Cohesion: 0.08
Nodes (13): parse_source(), _banner(), GateAgent, VoteResult, VehicleDetection, FakeRecognizer, FakeVehicles, GateAgentTests (+5 more)

### Community 45 - "ParkingSession Entity"
Cohesion: 0.10
Nodes (21): ParkingSessions, ParkingSession, EntryTime, ExitTime, Fee, Id, IsDisabledPermit, IsManualEntry (+13 more)

### Community 46 - "Subscription"
Cohesion: 0.11
Nodes (19): Subscriptions, Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId (+11 more)

### Community 47 - "GateEvent Entity"
Cohesion: 0.07
Nodes (28): GateEvents, GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee (+20 more)

### Community 48 - "Payment Entity"
Cohesion: 0.11
Nodes (19): Payments, Payment, Amount, CardLast4, CreatedAt, CreatedBy, Id, Message (+11 more)

### Community 49 - "ParkingLot Entity"
Cohesion: 0.10
Nodes (19): ParkingLots, ParkingLot, Address, Code, CreatedAt, DecorJson, Description, FloorsJson (+11 more)

### Community 50 - "Reservation Entity"
Cohesion: 0.09
Nodes (22): Reservations, Reservation, Amount, CreatedAt, EndTime, Id, PaidAt, Plate (+14 more)

### Community 51 - "Color Vehicle Detector"
Cohesion: 0.13
Nodes (4): ColorVehicleDetector, DemoContentTests, _load_demo_uret(), _detect()

### Community 52 - "FullDemoScenario"
Cohesion: 0.10
Nodes (7): FullDemoScenario, garble(), Http, LotState, now_iso(), random_plate(), Simulator

### Community 53 - "YoloCharOcr"
Cohesion: 0.10
Nodes (8): build_ocr(), EasyOcrEngine, load_char_classes(), YoloCharOcr, ClassesTests, EasyOcrJoinTests, FakeEasyReader, quad()

### Community 54 - "PrivacyRequest Entity"
Cohesion: 0.06
Nodes (31): PrivacyRequests, PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note (+23 more)

### Community 55 - "PlateReview Entity"
Cohesion: 0.11
Nodes (19): PlateReviews, PlateReview, CameraId, Confidence, CorrectedPlate, CreatedAt, Gate, GateEvent (+11 more)

### Community 56 - "sys"
Cohesion: 0.06
Nodes (38): collect(), label_for(), main(), split_items(), char_accuracy(), main(), print_summary(), read_label_csv() (+30 more)

### Community 57 - "Solution & Project Files"
Cohesion: 0.12
Nodes (15): net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), BCrypt.Net-Next (4.0.3), Microsoft.AspNetCore.Authentication.JwtBearer (10.0.0), Microsoft.EntityFrameworkCore (10.0.0), Microsoft.EntityFrameworkCore.Design (10.0.0) (+7 more)

### Community 58 - "JWT Token Service"
Cohesion: 0.12
Nodes (7): ClaimsPrincipalExtensions, JwtOptions, Audience, ExpiresMinutes, Issuer, Key, TokenService

### Community 59 - "Vision Pydantic Schemas"
Cohesion: 0.18
Nodes (12): AgentInfo, CamelModel, ErrorResponse, HealthResponse, LayoutSummary, ModelsHealth, OccupancyAnalyzeResponse, OccupancyPayload (+4 more)

### Community 60 - "Navbar.jsx"
Cohesion: 0.07
Nodes (51): getMe(), login(), register(), setUnauthorizedHandler(), TOKEN_KEY, USER_KEY, createPrivacyRequest(), App() (+43 more)

### Community 61 - "Demo Camera Config"
Cohesion: 0.11
Nodes (17): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+9 more)

### Community 62 - "Error Handling Middleware"
Cohesion: 0.18
Nodes (3): ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyFilter

### Community 63 - "Training Dataset Config"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 64 - "Camera Config"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 65 - "ReservationService.CreateAsync"
Cohesion: 0.15
Nodes (6): ReservationsController, CreateReservationRequest, ReservationDto, ReservationQuoteDto, ReservationService, Now

### Community 66 - "ParkingSlot Entity"
Cohesion: 0.13
Nodes (15): ParkingSlots, ParkingSlot, Code, Confidence, Id, IsActive, IsOccupied, MapH (+7 more)

### Community 67 - "tr_plate.py"
Cohesion: 0.08
Nodes (11): candidates(), _convert(), correct(), is_valid(), iter_all_city_codes(), normalize(), PlateCorrection, split_plate() (+3 more)

### Community 68 - "numpy"
Cohesion: 0.11
Nodes (13): ascii_text(), draw_car_top(), _polys(), render_background(), render_sample(), _lin_to_srgb(), load_model(), manifest() (+5 more)

### Community 69 - "OccupancyAgent"
Cohesion: 0.16
Nodes (6): OccupancyAgent, SlotObservation, SlotSmoother, OccupancyAgentTests, AgentAssignTests, SmootherTests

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
Cohesion: 0.21
Nodes (13): STEPS, Tanitim(), applyTheme(), cssToken(), currentTheme(), media(), storedTheme(), systemTheme() (+5 more)

### Community 76 - "OccupancySnapshot"
Cohesion: 0.06
Nodes (34): SlotType, Disabled, Standard, OccupancySnapshot, Disabled, Free, FreeForPermitHolders, Lot (+26 more)

### Community 77 - "Agent Architecture (Docs)"
Cohesion: 0.19
Nodes (12): AgentStatusStore, ReservationService, Project agents / module distribution, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting), OccupancyAgent (single wide-angle camera slot occupancy), Use-case to agent mapping (UC-01..UC-13), POST /api/vision/heartbeat (+4 more)

### Community 78 - "main.jsx"
Cohesion: 0.12
Nodes (12): bootstrap@^5.3.6, bootstrap-icons@^1.13.1, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, react-dom@^19.1.0, ToastItem(), ToastProvider(), bootstrap (+4 more)

### Community 79 - "User"
Cohesion: 0.14
Nodes (14): Users, User, CreatedAt, Email, FullName, Id, IsActive, KvkkAccepted (+6 more)

### Community 80 - "package.json"
Cohesion: 0.18
Nodes (12): description, devDependencies, vite@^6.3.5, @vitejs/plugin-react@^4.5.0, engines, node, name, private (+4 more)

### Community 81 - "System Settings Entity"
Cohesion: 0.17
Nodes (12): Settings, SystemSettings, AbandonedThresholdHours, ConfidenceThreshold, DailyMaxFee, DataRetentionDays, FreeMinutes, GracePeriodMinutes (+4 more)

### Community 82 - "Violation Entity"
Cohesion: 0.17
Nodes (12): Violations, Violation, DetectedAt, Id, Lot, LotId, Note, ResolvedAt (+4 more)

### Community 83 - "ErrorBoundary"
Cohesion: 0.18
Nodes (7): ErrorBoundary, ErrorFallback(), VARIANTS, NasilCalisir(), Tanitim3D, isLowEndDevice(), webglAvailable()

### Community 84 - "officeCommands.js"
Cohesion: 0.43
Nodes (7): findLot(), has(), HELP_TEXT, normalizeTr(), parseCommand(), parseFloor(), TR_MAP

### Community 86 - "API Contract Concepts"
Cohesion: 0.20
Nodes (10): SchemaGuard (old schema detection), API contract (single source of truth), JWT auth and roles (Driver, Operator, Admin), Driver endpoints (vehicles, reservations, sessions), Lot locations latitude/longitude (v3), 3D (three.js) / 2D SVG parking map with FPS fallback, Public parking endpoints (summary, zones, slots, recommendation, locate), Route directions page (Leaflet + OSRM) (+2 more)

### Community 87 - "Vision API Key & Helpers"
Cohesion: 0.16
Nodes (4): VisionApiKeyAttribute, Money, TimeHelper, TurkeyTime

### Community 88 - "Launch Settings"
Cohesion: 0.18
Nodes (10): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, launchUrl, profiles (+2 more)

### Community 89 - "Training Pipeline (Docs)"
Cohesion: 0.22
Nodes (10): bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download), Model Egitimi (training/), onnx_aktar.py (ONNX export) (+2 more)

### Community 92 - "Frontend Shell (Docs)"
Cohesion: 0.20
Nodes (10): index.html app shell (#root, /src/main.jsx), Theme preload script (akillipark_theme, data-bs-theme), AkilliPark Web Arayuzu (React frontend), Excel-compatible CSV (UTF-8 BOM, ; separator), Page to use-case mapping (UC-01..UC-17), Seed roles (Yonetici, Otopark Gorevlisi, Surucu), Test cards (Mock / iyzico sandbox), UC-14/15/16 (lot layout mgmt, disabled permit, disabled spot violation) (+2 more)

### Community 93 - "Plate Accuracy & KVKK (Docs)"
Cohesion: 0.22
Nodes (7): API Sozlesmesi (docs/API_SOZLESMESI.md), Vite dev proxy (/api, /hubs, /vision), B1 requirement: daytime plate accuracy >= 90%, degerlendir.py (evaluation, B1 daytime >= 90%), tools/test_image.py (single image CLI test), Vision endpoints (/health, /agents, /recognize, /occupancy/analyze, /config/*), Goruntu Isleme Servisi (vision-service, FastAPI :8000)

### Community 95 - "kamera_bul.py"
Cohesion: 0.60
Nodes (3): backends(), main(), try_camera()

### Community 96 - "scripts"
Cohesion: 0.50
Nodes (4): scripts, build, dev, preview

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
Cohesion: 0.24
Nodes (10): leaflet@^1.9.4, react-leaflet@^5.0.0, ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon (+2 more)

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
- **361 isolated node(s):** `Disabled`, `Standard`, `Now`, `GoodCard`, `Now` (+356 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 980 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppDbContext` connect `AppDbContext` to `Reports & Reservation Controllers`, `SlotAssignmentService.AssignAsync`, `GateService.ProcessAsync`, `Subscription Controllers`, `Fact`, `Disabled Permits Backend`, `TestDb`, `CancellationToken`, `Backend Service Files`, `Audit Log & Tariff Entities`, `Lot Layouts & Seeding`, `ParkingSession Entity`, `Subscription`, `GateEvent Entity`, `Payment Entity`, `ParkingLot Entity`, `Reservation Entity`, `PrivacyRequest Entity`, `PlateReview Entity`, `ReservationService.CreateAsync`, `ParkingSlot Entity`, `DisabledPermit Entity`, `User`, `System Settings Entity`, `Violation Entity`, `DemoDataService.GenerateAsync`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **What connects `Disabled`, `Standard`, `Now` to the rest of the system?**
  _361 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `pathlib` be split into smaller, more focused modules?**
  _Cohesion score 0.07922077922077922 - nodes in this community are weakly interconnected._
- **Why does `BaseCameraAgent` connect `Base Camera Agent` to `pathlib`, `OccupancyAgent`, `Shared Webcam`, `AgentManager`, `test_agents.py`, `Color Vehicle Detector`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `Reports & Reservation Controllers` be split into smaller, more focused modules?**
  _Cohesion score 0.03833943833943834 - nodes in this community are weakly interconnected._
- **Why does `PlateReview` connect `PlateReview Entity` to `Reports & Reservation Controllers`, `GateService.ProcessAsync`, `Audit Log & Tariff Entities`, `GateEvent Entity`, `AppDbContext`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `OCR Engines` be split into smaller, more focused modules?**
  _Cohesion score 0.06988120195667366 - nodes in this community are weakly interconnected._
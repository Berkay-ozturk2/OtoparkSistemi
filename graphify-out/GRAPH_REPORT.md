# Graph Report - OtoparkSistemi  (2026-12-25)

## Corpus Check
- 560 files · ~308,099 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 49 file(s) not represented in the graph (top: (none) 18, .bat 17, .example 4)

## Summary
- 5523 nodes · 15555 edges · 211 communities (177 shown, 34 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 1103 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ab29b8a3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DateTime
- react
- useToast
- App.jsx
- User
- json
- test_agents.py
- AuditService.LogAsync
- VeriMahremiyeti.jsx
- Task
- CancellationToken
- ref_vitest
- AuthRefreshTests
- RelayCommand
- Subscription
- PlateVoter
- db
- AgentManager
- format.ts
- Settings
- vision-service/app/main.py
- ErrorAlert
- AgentManager
- numpy
- Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)
- OtoparkSistemi.Api.Services
- Loading.jsx
- CancellationToken
- LayoutRegistry
- girisSecurity.test.jsx
- ParkingMap3D.jsx
- bridge.ts
- API contract (single source of truth)
- BaseCameraAgent
- BaseCameraAgent
- Loading
- TestDb
- client.ts
- with
- GateService.ProcessAsync
- convert-polycars.mjs
- IRealtimeNotifier
- hubQuerySync.js
- numpy
- Ihlaller.jsx
- AppDbContext
- User
- useCameraTest.js
- with
- FullDemoScenario
- ParkingSession
- egit_tahmin.py
- CanliIzleme.jsx
- argparse
- Tariff
- SavedQuickLogin.jsx
- PlateBadge
- ColorVehicleDetector
- ZoneState
- OtoparkSistemi.Api.csproj
- AppException
- CameraViewModel
- officeCommands.js
- Violation
- Acik ve koyu tema eksiksiz destegi
- HeroStage.jsx
- SlotDetailCard.jsx
- cameras
- ErrorHandlingMiddleware
- pandas
- main.jsx
- system_windows_controls
- karakter_okuma
- cameras
- qs
- GateService.ProcessAsync
- Task
- ParkingSlot
- HttpPost
- SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi
- Demo / Simulasyon Test Rehberi
- Rezervasyon.jsx
- postgres
- ForecastService.cs
- AgentManager (cameras.yaml, heartbeat every 10s)
- operator.rs
- RealtimeNotifier.cs
- PlateBadge
- NasilCalisir.jsx
- StillImageCapture
- Database schema (EF Core Entities.cs, EnsureCreated)
- GateService (entry/exit decision)
- StatTile
- http
- server.rs
- HttpPost
- egit_karakter_okuyucu.py (char reader training)
- Tauri masaüstü kabuğu
- OccupancySnapshot
- ParkingLot
- format.ts
- YoloModel
- motion.js
- DpReleaseService
- roles.ts
- ImpactAssumptions
- CameraTestPage.jsx
- Enums.cs
- Orange Rounded-Square Parking 'P' Badge
- graphify knowledge graph (graphify-out/)
- bridge.js
- Favicon (Parking P Logo)
- DifferentialPrivacyOptions
- AuditService
- .NET 8 downgrade procedure
- RealtimeNotifier
- ReservationExpiryWorker (per minute)
- TokenService (JWT)
- utils (plate.js, format.js, csv.js, sound.js, chartSetup.js)
- Seed giris hesaplari (Yonetici, Operator, Surucu)
- AjanOfisi.jsx
- ReportService
- UserControl
- test_agents.py
- agentStatusInfo
- compilerOptions
- SlotType
- HeroStage.jsx
- Zone
- .__init__
- .__init__
- ChargeInfo
- ParkingView.jsx
- barrier.rs
- formatPercent
- LoginThrottle
- frontend/package.json
- OccupancyTestCard.jsx
- AppDbContext.OnModelCreating
- tauri.conf.json
- Passwords
- .prettierrc.json
- receipt.rs
- Colors.xaml
- desktop/package.json
- MobilityPage.jsx
- NasilCalisir.jsx
- Dtos.cs
- mod.rs
- synthetic.py
- FeeCalculatorTests
- MobilityImpactService
- credentials.rs
- Neon
- PermitStatus
- useCameraTest.js
- CityMap.jsx
- AuditService.LogAsync
- compilerOptions
- AuthRefreshTests
- Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme
- SubscriptionStatus
- Semantic Vector Search
- Passwords
- desktop.md
- TokenService.cs
- UI modernizasyonu — frontend kuralları
- PaymentStatus
- AuditLogViewModel
- Program.cs
- Giris.jsx
- tr_plate.py
- SettingsTests
- PrivacyRequestStatus
- otopark-sistemi-desktop
- PrivacyRequestType
- ReviewStatus
- TypeCounts
- PrivacyOptions
- CameraTests.MultipartReaderUsesCameraEndpointAndRetriesAfterEndOfStream
- ViolationStatus
- TokenStore
- DesktopOccupancySummary.jsx
- ReservationStatus
- DiscreteLaplaceSampler
- JwtOptions
- UserRole
- query
- Dtos.cs
- AppDbContext
- UsersViewModel.SaveAsync
- GuidanceEvent
- forecast
- vision
- backend
- environment
- Veri, canli akis ve 3D mantigina dokunma kurali
- frontend
- services
- healthcheck

## God Nodes (most connected - your core abstractions)
1. `AppDbContext` - 109 edges
2. `react` - 102 edges
3. `ErrorAlert()` - 79 edges
4. `PlateBadge()` - 70 edges
5. `OtoparkSistemi.Api.Services` - 65 edges
6. `ParkingLot` - 60 edges
7. `useToast()` - 60 edges
8. `PageHeader()` - 59 edges
9. `formatDateTime()` - 58 edges
10. `ParkingSession` - 55 edges

## Surprising Connections (you probably didn't know these)
- `1. API servisi (`sharkpark-api-test`) her zaman `main`'den yayımlansın` --references--> `SchemaGuard`  [INFERRED]
  docs/BULUT.md → backend/src/OtoparkSistemi.Api/Data/SchemaGuard.cs
- `dp_deney.py — Konu 3: ε – hata deneyi` --references--> `DpReleaseService`  [INFERRED]
  analytics/README.md → backend/src/OtoparkSistemi.Api/Services/Privacy/DpReleaseService.cs
- `Sözleşme sınırları ve masaüstü davranışı` --references--> `GateEvent`  [INFERRED]
  docs/desktop-api-notes.md → backend/src/OtoparkSistemi.Api/Domain/Entities.cs
- `2. Tehdit modeli` --references--> `mask()`  [INFERRED]
  docs/MAHREMIYET.md → vision-service/app/pipeline/tr_plate.py
- `3.2 Düzeltme` --references--> `DisabledPermit`  [INFERRED]
  docs/MAHREMIYET.md → backend/src/OtoparkSistemi.Api/Domain/Entities.cs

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

## Communities (211 total, 34 thin omitted)

### Community 0 - "DateTime"
Cohesion: 0.08
Nodes (17): CardDto, CreateReservationRequest, PaymentQuoteDto, PaymentResultDto, PayRequest, ReservationDto, ReservationQuoteDto, ReservationQuoteRequest (+9 more)

### Community 1 - "react"
Cohesion: 0.06
Nodes (40): getFeeRules(), getPublicTariffs(), evKey(), GateRow(), isToday(), RecentGateEvents(), AnimatedNumber(), HomeHero() (+32 more)

### Community 2 - "useToast"
Cohesion: 0.07
Nodes (61): completeEvChargers(), createTariff(), createUser(), deleteTariff(), deleteUser(), getAdminLots(), getAuditLogs(), getPrivacyRequests() (+53 more)

### Community 3 - "App.jsx"
Cohesion: 0.12
Nodes (25): createPrivacyRequest(), App(), CanliIzleme, CanliKamera, CanliOperasyon, Dashboard, DesktopHome(), NotFound() (+17 more)

### Community 4 - "User"
Cohesion: 0.08
Nodes (24): Users, Vehicles, User, CreatedAt, Email, FullName, Id, IsActive (+16 more)

### Community 5 - "json"
Cohesion: 0.07
Nodes (14): compute_slot_ratios(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotObservation, SlotSmoother (+6 more)

### Community 6 - "test_agents.py"
Cohesion: 0.04
Nodes (20): get_settings(), _load_dotenv(), Settings, ColorVehicleDetector, LayoutNotFound, VehicleDetection, FakeVehicles, SourceTests (+12 more)

### Community 7 - "AuditService.LogAsync"
Cohesion: 0.06
Nodes (17): VisionController, AgentStatusDto, LayoutZoneDto, LotLayoutDto, RecommendationDto, ResolveViolationRequest, SlotDto, SummaryDto (+9 more)

### Community 8 - "VeriMahremiyeti.jsx"
Cohesion: 0.08
Nodes (50): getOccupancyReport(), getOpenHourlyEntries(), getPrivacyStatus(), getRevenueReport(), migrateLegacyPlates(), publishDpReleases(), manualExit(), DolulukRaporu (+42 more)

### Community 9 - "Task"
Cohesion: 0.05
Nodes (12): LoginResponse, AuthRefreshTests, ConcurrencyTests, LoginSecurityTests, LotLocationTests, MobilityTests, FakeHandler, Bodies (+4 more)

### Community 10 - "CancellationToken"
Cohesion: 0.04
Nodes (27): AdminController, Now, ReportsController, PaymentsController, PrivacyController, ReservationsController, MobilityController, OperatorController (+19 more)

### Community 11 - "ref_vitest"
Cohesion: 0.07
Nodes (30): @testing-library/jest-dom@^8.0.0, @testing-library/react@^16.3.3, @testing-library/user-event@^14.6.14, ToastItem(), ToastProvider(), initPlatform(), registerDesktopAdapter(), setWebNotifier() (+22 more)

### Community 12 - "AuthRefreshTests"
Cohesion: 0.12
Nodes (9): LoginThrottle, Entry, Failures, WindowStart, MaxFailures, Window, LoginThrottleOptions, MaxFailures (+1 more)

### Community 13 - "RelayCommand"
Cohesion: 0.12
Nodes (28): getLotForecast(), postGuidance(), ArrivalForecast(), STATUS, useLotForecast(), useLotForecasts(), roundTo100(), useSmartGuidance() (+20 more)

### Community 14 - "Subscription"
Cohesion: 0.09
Nodes (12): CreateSubscriptionRequest, SubscriptionDto, SubscriptionReportDto, SubscriptionReportMonthDto, UpdateSubscriptionRequest, LotDefaults, SubscriptionPricing, MonthlyPrice (+4 more)

### Community 15 - "PlateVoter"
Cohesion: 0.06
Nodes (18): _banner(), _draw_tracks(), GateAgent, _shift(), _confidence(), PlateTracker, VoteResult, PlateResult (+10 more)

### Community 16 - "db"
Cohesion: 0.18
Nodes (11): container_name, environment, image, ports, restart, volumes, POSTGRES_DB, POSTGRES_PASSWORD (+3 more)

### Community 17 - "AgentManager"
Cohesion: 0.02
Nodes (90): AbandonedSessionDto, AdminUserDto, AgentHeartbeat, AgentStatusDto, AssignSlotRequest, AuditLogDto, CardDto, CreatePrivacyRequest (+82 more)

### Community 18 - "format.ts"
Cohesion: 0.08
Nodes (30): ReservationTicket(), sameDay(), toneOf(), CANCELLABLE, MyReservations(), ROUTABLE, TimeRangeFields(), currencyFmt (+22 more)

### Community 19 - "Settings"
Cohesion: 0.12
Nodes (33): decode_index(), normalize_email(), active_api_url(), delete_secret(), entry(), error_message(), error_messages_prefer_the_server_text(), forget_account() (+25 more)

### Community 20 - "vision-service/app/main.py"
Cohesion: 0.08
Nodes (19): _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_slots(), http_error_handler(), _layout_or_error(), list_agents() (+11 more)

### Community 21 - "ErrorAlert"
Cohesion: 0.08
Nodes (49): api, getPaymentQuote(), paySubscription(), applySubscription(), getMySubscriptions(), getSubscriptionPlans(), getSubscriptionReport(), getSubscriptions() (+41 more)

### Community 22 - "AgentManager"
Cohesion: 0.05
Nodes (17): AgentManager, load_camera_config(), OccupancyAgent, BackendClient, build_plate_event(), _error_message(), utc_now_iso(), lifespan() (+9 more)

### Community 23 - "numpy"
Cohesion: 0.08
Nodes (32): draw_layout(), SlotLayout, annotate_plates(), decode_image(), ascii_text(), draw_car_top(), _polys(), render_background() (+24 more)

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.13
Nodes (12): B1 requirement: daytime plate accuracy >= 90%, degerlendir.py (evaluation, B1 daytime >= 90%), onnx_aktar.py (ONNX export), Licenses (ultralytics AGPL-3.0, Semihocakli Apache-2.0, EasyOCR, FastAPI MIT), tools/test_image.py (single image CLI test), Vision endpoints (/health, /agents, /recognize, /occupancy/analyze, /config/*), Goruntu Isleme Servisi (vision-service, FastAPI :8000), vision-service Python dependencies (+4 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.13
Nodes (5): OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "Loading.jsx"
Cohesion: 0.09
Nodes (20): ExportKind, Csv, Pdf, FORBIDDEN, MAX_EXPORT_BYTES, MAX_STEM_CHARS, payload_must_match_its_kind(), scratch() (+12 more)

### Community 27 - "CancellationToken"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, checkJs, isolatedModules, jsx, lib, module, moduleDetection (+14 more)

### Community 28 - "LayoutRegistry"
Cohesion: 0.12
Nodes (8): config_layouts(), LayoutEntry, LayoutRegistry, _lot_from_id(), KrokiToolTests, RegistryTests, SampleSceneTests, _tool()

### Community 29 - "girisSecurity.test.jsx"
Cohesion: 0.05
Nodes (14): health(), ModelRegistry, auto_device(), limit_cpu_threads(), nvidia_gpu_present(), PlateReader, to_plate_result(), VehicleDetector (+6 more)

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.13
Nodes (30): three@^0.186.0, carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), loadFleet(), MODEL_WEIGHTS, PAINT_TOTAL (+22 more)

### Community 31 - "bridge.ts"
Cohesion: 0.06
Nodes (44): SunucuAyarlari, BarrierPanel(), isOpenStatus(), HealthBadge(), SERVER_PRESETS, SunucuAyarlari(), AlertSoundType, AppTarget (+36 more)

### Community 32 - "API contract (single source of truth)"
Cohesion: 0.13
Nodes (16): AgentStatusStore, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting), OccupancyAgent (single wide-angle camera slot occupancy), API contract (single source of truth), JWT auth and roles (Driver, Operator, Admin), Driver endpoints (vehicles, reservations, sessions), 3D (three.js) / 2D SVG parking map with FPS fallback (+8 more)

### Community 33 - "BaseCameraAgent"
Cohesion: 0.06
Nodes (12): _is_windows(), open_webcam(), _probe_result(), probe_webcams(), SharedWebcam, SharedWebcamReader, FakeCap, fake_open() (+4 more)

### Community 34 - "BaseCameraAgent"
Cohesion: 0.04
Nodes (26): BaseCameraAgent, is_camera_source(), is_file_source(), mask_source(), parse_source(), _dshow_device_names(), call(), release() (+18 more)

### Community 35 - "Loading"
Cohesion: 0.08
Nodes (40): cancelReservation(), createReservation(), getMyPermits(), getMyReservations(), getMyVehicles(), getReservationSlots(), quoteReservation(), getLotLayout() (+32 more)

### Community 36 - "TestDb"
Cohesion: 0.05
Nodes (16): SessionsController, AccessControlTests, OwnerId, Now, ManualTimeProvider, TestDb, Anonymizer, Audit (+8 more)

### Community 37 - "client.ts"
Cohesion: 0.08
Nodes (22): API_URL, ApiError, ConnectionRestoredDetail, emitServerStatus(), ErrorBody, extractMessage(), HttpMethod, lastOnline (+14 more)

### Community 38 - "with"
Cohesion: 0.05
Nodes (43): env, runs-on, steps, strategy, concurrency, group, needs, permissions (+35 more)

### Community 39 - "GateService.ProcessAsync"
Cohesion: 0.10
Nodes (13): GateType, Entry, Exit, GateDecisionResponse, GateEventBroadcastDto, GateEventDto, ManualPlateRequest, PlateEventRequest (+5 more)

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.06
Nodes (25): child, env, frontend, DEFAULT_PATTERNS, devSecretsFromEnvFile(), main(), scanForSecrets(), TEXT_EXTENSIONS (+17 more)

### Community 41 - "IRealtimeNotifier"
Cohesion: 0.11
Nodes (4): decode_yolov8_output(), letterbox(), nms(), YoloModel

### Community 42 - "hubQuerySync.js"
Cohesion: 0.28
Nodes (15): assumptionsDiffer(), avoidedKmPerTrip(), clockLabel(), co2ToLiters(), dailySeries(), freeTrend(), lotFlowSeries(), modelRows() (+7 more)

### Community 44 - "Ihlaller.jsx"
Cohesion: 0.08
Nodes (34): CONNECTION_RESTORED_EVENT, getToken(), resolveViolation(), Ihlaller, OnayKuyrugu, AllLotsSwitch(), ReviewQueueList(), ViolationResolveModal() (+26 more)

### Community 45 - "AppDbContext"
Cohesion: 0.11
Nodes (18): beklenen_mae(), ciz(), csv_oturumlari(), db_oturumlari(), deney(), donem_hatasi(), gecen_hafta_tahmini(), GurultuKaynagi (+10 more)

### Community 46 - "User"
Cohesion: 0.08
Nodes (23): GateEvents, GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee (+15 more)

### Community 47 - "useCameraTest.js"
Cohesion: 0.40
Nodes (4): Doğrulama, graphify, Mimari, OtoparkSistemi çalışma kuralları

### Community 48 - "with"
Cohesion: 0.07
Nodes (37): runs-on, steps, run, name, runs-on, steps, defaults, name (+29 more)

### Community 49 - "FullDemoScenario"
Cohesion: 0.10
Nodes (7): FullDemoScenario, garble(), Http, LotState, now_iso(), random_plate(), Simulator

### Community 50 - "ParkingSession"
Cohesion: 0.08
Nodes (23): ParkingSessions, ParkingSession, DailyEntryRank, EntryTime, ExitTime, Fee, Id, IsDisabledPermit (+15 more)

### Community 51 - "egit_tahmin.py"
Cohesion: 0.15
Nodes (9): CardHelper, CardInfo, IPaymentProvider, Name, MockPaymentProvider, Name, PaymentChargeRequest, PaymentProviderResult (+1 more)

### Community 52 - "CanliIzleme.jsx"
Cohesion: 0.05
Nodes (95): generateDemoData(), getAbandoned(), getPermits(), getActiveSessions(), getBackendAgents(), getGateEvents(), getReviewQueue(), getViolations() (+87 more)

### Community 53 - "argparse"
Cohesion: 0.05
Nodes (41): collect(), label_for(), main(), split_items(), char_accuracy(), main(), print_summary(), read_label_csv() (+33 more)

### Community 54 - "Tariff"
Cohesion: 0.15
Nodes (10): Tariffs, Tariff, Id, IsActive, MaxMinutes, MinMinutes, Name, Price (+2 more)

### Community 55 - "SavedQuickLogin.jsx"
Cohesion: 0.10
Nodes (18): Payments, Payment, Amount, CardLast4, CreatedAt, CreatedBy, Id, Message (+10 more)

### Community 56 - "PlateBadge"
Cohesion: 0.07
Nodes (70): createPermit(), updatePermit(), addVehicle(), applyPermit(), deleteVehicle(), getMySessions(), checkPermit(), getVehicleOwners() (+62 more)

### Community 57 - "ColorVehicleDetector"
Cohesion: 0.16
Nodes (23): clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL, HERO_PLATE (+15 more)

### Community 58 - "ZoneState"
Cohesion: 0.14
Nodes (13): ZoneState, ActiveSessions, Disabled, EvFree, EvTotal, Free, Occupied, Reserved (+5 more)

### Community 59 - "OtoparkSistemi.Api.csproj"
Cohesion: 0.11
Nodes (17): net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), BCrypt.Net-Next (4.0.3), Microsoft.AspNetCore.Authentication.JwtBearer (10.0.0), Microsoft.EntityFrameworkCore (10.0.0), Microsoft.EntityFrameworkCore.Design (10.0.0) (+9 more)

### Community 60 - "AppException"
Cohesion: 0.05
Nodes (24): _arac_pencereleri(), _cakisanlari_ele(), _duzenleme_mesafesi(), _eksik_suphesi(), goruntu_iyilestir(), _harfe(), _hizala(), _iou() (+16 more)

### Community 61 - "CameraViewModel"
Cohesion: 0.15
Nodes (12): components, $defs, operations, paths, webhooks, Assert, Check, DeepLoose (+4 more)

### Community 62 - "officeCommands.js"
Cohesion: 0.21
Nodes (9): _al(), donustur(), Kayit, _liste_bul(), main(), oku(), _sayi(), tur() (+1 more)

### Community 63 - "Violation"
Cohesion: 0.11
Nodes (17): GateDecision, Allowed, Denied, PendingReview, PaymentMethod, Card, Cash, SessionStatus (+9 more)

### Community 64 - "Acik ve koyu tema eksiksiz destegi"
Cohesion: 0.12
Nodes (12): Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css), src/components/loader/CarLoader.css, frontend index.html uygulama kabugu (+4 more)

### Community 65 - "HeroStage.jsx"
Cohesion: 0.16
Nodes (17): MODES, RedirectByLotChart(), TypicalDayChart(), peakHour(), STEPS, Tanitim(), applyTheme(), cssToken() (+9 more)

### Community 66 - "SlotDetailCard.jsx"
Cohesion: 0.21
Nodes (11): assignSlot(), getSlotDetail(), unassignSlot(), EvCompliance(), EvChip(), slotState(), DISABLED_RULE_TITLE, DisabledRuleAlert() (+3 more)

### Community 67 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+8 more)

### Community 68 - "ErrorHandlingMiddleware"
Cohesion: 0.14
Nodes (4): SharedTestSettings, ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyFilter

### Community 69 - "pandas"
Cohesion: 0.03
Nodes (43): birmingham(), main(), rapor_md(), _seri_ekle(), toplanan(), veritabani(), baseline_last(), baseline_last_week() (+35 more)

### Community 70 - "main.jsx"
Cohesion: 0.05
Nodes (37): dependencies, bootstrap@^5.3.6, bootstrap-icons@^1.13.1, chart.js@^4.4.9, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, gsap@^3.13.0, @gsap/react@^2.1.2 (+29 more)

### Community 71 - "system_windows_controls"
Cohesion: 0.13
Nodes (21): classify_status(), emails_are_normalized_like_the_server(), encode_index(), fallback_message(), index_add_remove_and_limits(), index_round_trips_and_drops_invalid_lines(), is_staff_role(), LoginStatus (+13 more)

### Community 72 - "karakter_okuma"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 73 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 74 - "qs"
Cohesion: 0.30
Nodes (14): qs(), request(), agentStreamUrl(), analyzeOccupancy(), assignAgent(), getOccupancyLayouts(), getOccupancySample(), getSlotConfig() (+6 more)

### Community 75 - "GateService.ProcessAsync"
Cohesion: 0.25
Nodes (16): startAgent(), WebcamPicker(), usePlateCameras(), entry, exit, occ, isCameraActive(), isCameraRunning() (+8 more)

### Community 76 - "Task"
Cohesion: 0.11
Nodes (23): jspdf@^4.2.1, jspdf-autotable@^5.0.9, browserDownload(), saveFile(), toBytes(), bridge, doc, pageCount() (+15 more)

### Community 77 - "ParkingSlot"
Cohesion: 0.09
Nodes (19): ParkingSlots, DbSeeder, ParkingSlot, Code, Confidence, HasCharger, Id, IsActive (+11 more)

### Community 78 - "HttpPost"
Cohesion: 0.11
Nodes (6): AuthController, RefreshSessionRequest, UserDto, RefreshableLoginResponse, TokenService, RefreshSessionRow

### Community 79 - "SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi"
Cohesion: 0.18
Nodes (14): Training agent (Roboflow, YOLOv8, ONNX, B1), Sayfa -> use-case eslemesi (UC-01..UC-17), Vite proxy (/api, /hubs, /vision), SharkPark Web Arayuzu (frontend README), docs/AJANLAR.md (modul/ekip dagilimi), docs/API_SOZLESMESI.md (tek dogru kaynak), backend (ASP.NET Core 10, EF Core, SignalR, JWT), Veritabani: SQLite varsayilan / PostgreSQL 17 (+6 more)

### Community 80 - "Demo / Simulasyon Test Rehberi"
Cohesion: 0.14
Nodes (18): DbSeeder.cs (GAZI cep kodlari A01-C08), Demo kameralari (6_demo_baslat.bat, cameras.demo.yaml, CAMERAS_FILE), tools/demo_uret.py demo icerik uretici, Engelli cep ihlali tespiti (A02, 06 ENG 061), Uctan uca demo senaryosu (simulator.py --scenario full-demo, 26 kontrol), Demo / Simulasyon Test Rehberi, Kamera Testi plaka tanima testi (fotograf yukleme), Plakayla giris-cikis LPR zinciri (POST /api/vision/plate-events) (+10 more)

### Community 82 - "postgres"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 84 - "AgentManager (cameras.yaml, heartbeat every 10s)"
Cohesion: 0.21
Nodes (12): AgentManager (cameras.yaml, heartbeat every 10s), Backend vision API (POST /api/vision/plate-events, occupancy, heartbeat; X-Api-Key), config/cameras.yaml (camera agents, lotCode, slotsFile), GateAgent (Entry/Exit plate voting), tools/kroki_to_slots.py (generate top-view slots from backend kroki), tests.mock_backend (fake backend :5080), Coklu otopark v2 (lotCode on camera events, ?lot= param), OccupancyAgent (slot polygon intersection + smoothing) (+4 more)

### Community 85 - "operator.rs"
Cohesion: 0.07
Nodes (17): main(), Action, Kiosk, Live, ManualGate, Open, PlateSearch, build_tray() (+9 more)

### Community 86 - "RealtimeNotifier.cs"
Cohesion: 0.20
Nodes (3): HubConnectionRegistry, ParkingHub, OtoparkSistemi.Api.Hubs

### Community 87 - "PlateBadge"
Cohesion: 0.17
Nodes (12): PrivacyRequests, PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note (+4 more)

### Community 88 - "NasilCalisir.jsx"
Cohesion: 0.22
Nodes (11): canUseWebGL(), HeroStage(), saveData(), sceneColors(), currentTheme(), prefersReducedMotion(), query(), hasScrollableAncestor() (+3 more)

### Community 89 - "StillImageCapture"
Cohesion: 0.14
Nodes (14): Settings, SystemSettings, AbandonedThresholdHours, ConfidenceThreshold, DailyMaxFee, DataRetentionDays, EvPolicyVersion, FreeMinutes (+6 more)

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
Cohesion: 0.14
Nodes (10): check_server_health(), health_requires_the_service_response_instead_of_any_http_success(), mock_service(), read(), read_health(), ServerConfig, ServerHealth, set_server_config() (+2 more)

### Community 95 - "HttpPost"
Cohesion: 0.40
Nodes (7): buildExitReceipt(), buildPaymentReceipt(), cleanReceiptLine(), duration(), receipt(), receiptMoney(), stamp()

### Community 96 - "egit_karakter_okuyucu.py (char reader training)"
Cohesion: 0.28
Nodes (9): bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download), Model Egitimi (training/), Roboflow datasets (plate-detection-vh2rk v2, plaka-cript v1) (+1 more)

### Community 97 - "Tauri masaüstü kabuğu"
Cohesion: 0.25
Nodes (8): Donanım köprüsü, Dosya kaydetme, Geliştirme ve paketleme, Kurulum paketlerinin dağıtımı, Oturum ve kayıtlı hızlı giriş, Sunucu adresleri, Tauri masaüstü kabuğu, Önkoşullar

### Community 98 - "OccupancySnapshot"
Cohesion: 0.14
Nodes (3): JwtKeyProvider, JwtKeyProviderTests, PlateHelperTests

### Community 99 - "ParkingLot"
Cohesion: 0.12
Nodes (15): PlateReviews, PlateReview, CameraId, Confidence, CorrectedPlate, CreatedAt, Gate, GateEvent (+7 more)

### Community 100 - "format.ts"
Cohesion: 0.10
Nodes (20): Reservations, Reservation, Amount, CreatedAt, EndTime, Id, PaidAt, Plate (+12 more)

### Community 101 - "YoloModel"
Cohesion: 0.10
Nodes (20): Subscriptions, Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId (+12 more)

### Community 102 - "motion.js"
Cohesion: 0.09
Nodes (33): BrandLogo(), Layout(), BottomNav(), showsBottomNav(), CountBadge(), ADMIN_LINKS, ADMIN_MANAGE_LINKS, ADMIN_REPORT_LINKS (+25 more)

### Community 103 - "DpReleaseService"
Cohesion: 0.06
Nodes (17): AdminPrivacyController, OpenDataController, DailyOccupancyDto, DemoDataResultDto, DpPublishResultDto, HourlyOccupancyDto, LegacyMigrationResultDto, OpenHourlyEntriesResponse (+9 more)

### Community 104 - "roles.ts"
Cohesion: 0.32
Nodes (6): MaybeRole, ROLES, focusPlateSearch(), SHORTCUT_EVENTS, useDesktopShortcuts(), UserRole

### Community 105 - "ImpactAssumptions"
Cohesion: 0.10
Nodes (18): ImpactTotals, ForecastOptions, BaseUrl, Enabled, HistoryDays, RetryAfterSeconds, TimeoutSeconds, UtcOffsetMinutes (+10 more)

### Community 106 - "CameraTestPage.jsx"
Cohesion: 0.21
Nodes (13): bodyBox(), CAR_POS, CAR_YAW, contactShadow(), createHeroScene(), applyLights(), loadCar(), loadGarage() (+5 more)

### Community 107 - "Enums.cs"
Cohesion: 0.34
Nodes (4): IDiscreteNoise, DpReleaseTests, ConstantNoise, ZeroNoise

### Community 108 - "Orange Rounded-Square Parking 'P' Badge"
Cohesion: 0.40
Nodes (5): Wordmark for Dark Chrome Surfaces (navbar/showcase), Orange Brand Accent Color, Orange Rounded-Square Parking 'P' Badge, White Wordmark Lettering on Transparent Background, Brand Wordmark Image (light-on-dark)

### Community 110 - "bridge.js"
Cohesion: 0.06
Nodes (40): APP_TARGET, browserDownload(), canCheckServerHealth(), canControlGate(), canPrintReceipt(), canQuickLogin(), checkServerHealth(), desktopModules (+32 more)

### Community 111 - "Favicon (Parking P Logo)"
Cohesion: 0.67
Nodes (4): Brand Red Rounded Square (#e0091f), C2PA Content Credentials Manifest (Claude-provided), Favicon (Parking P Logo), White Stroked 'P' Parking Glyph

### Community 112 - "DifferentialPrivacyOptions"
Cohesion: 0.33
Nodes (6): DifferentialPrivacyOptions, BackfillDays, ContributionBound, Enabled, Epsilon, PublishDelayMinutes

### Community 123 - "AjanOfisi.jsx"
Cohesion: 0.18
Nodes (21): agentSnapshotUrl(), AjanOfisi, AgentScreen(), AjanOfisi(), bubbleText(), buildPersonas(), ChatLog(), CHIEF (+13 more)

### Community 124 - "ReportService"
Cohesion: 0.50
Nodes (4): DemoDataService (POST /api/admin/demo-data), ReportService, Admin endpoints (tariffs, settings, users, abandoned, reports), Occupancy and revenue reports (UC-10, UC-11)

### Community 125 - "UserControl"
Cohesion: 0.14
Nodes (14): DisabledPermits, DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate (+6 more)

### Community 127 - "agentStatusInfo"
Cohesion: 0.14
Nodes (14): 2. Mimari, 3.1 Kaynaklar ve lisanslar, 3.2 Örnek veri etiketi, 3.3 Mahremiyet, 3. Veri, 4.1 Temel yöntemler ve değerlendirme, 4.2 Modeli eğitmek, 4. Model (+6 more)

### Community 128 - "compilerOptions"
Cohesion: 0.31
Nodes (6): ACCOUNTS, collectErrors(), login(), Role, @playwright/test@^1.65.2, @playwright/test

### Community 129 - "SlotType"
Cohesion: 0.32
Nodes (4): SlotType, Disabled, Standard, ZoneRecommendation

### Community 130 - "HeroStage.jsx"
Cohesion: 0.19
Nodes (14): getAllForecasts(), getForecastModel(), getLotOutlook(), getMobilityImpact(), AkilliUlasim, DEFAULT_IMPACT_DAYS, FALLBACK_ASSUMPTIONS, pickAssumptions() (+6 more)

### Community 131 - "Zone"
Cohesion: 0.08
Nodes (28): ParkingLots, Zones, LotLayouts, ParkingLot, Address, Code, CreatedAt, DecorJson (+20 more)

### Community 132 - ".__init__"
Cohesion: 0.20
Nodes (9): 1. UI işinde veri, canlı akış ve 3D mantığı değişmez, 2. Animasyonlar: tek kaynak `src/utils/motion.js`, 3. Açık ve koyu tema eksiksiz desteklenir, 4. Küçük bileşenler ve modüler CSS, 5. Özellik bazlı modüller (`src/features/`), 6. Platform köprüsü, 7. Testler, Frontend kuralları (+1 more)

### Community 135 - "ParkingView.jsx"
Cohesion: 0.13
Nodes (26): BoltIcon(), EV_LABEL, EV_SHORT, evClass, EvLegendItem(), EvSlotMarks(), isEvSlot(), ViewModeToggle() (+18 more)

### Community 136 - "barrier.rs"
Cohesion: 0.14
Nodes (8): BarrierController, GateStatus, MockClosed, MockOpen, Unknown, tcp_skeleton_never_reports_a_physical_open(), TcpRelayBarrierController, validate_gate_id()

### Community 137 - "formatPercent"
Cohesion: 0.11
Nodes (26): BlockOccupancy(), cellState(), groupByBlock(), naturalCode(), CameraTestPage(), FilePicker(), LayoutOptions(), LivePreviewCard() (+18 more)

### Community 138 - "LoginThrottle"
Cohesion: 0.12
Nodes (5): AccessGuard, _hostname(), _is_loopback(), AccessGuardTests, call()

### Community 140 - "frontend/package.json"
Cohesion: 0.06
Nodes (49): reactPlugins, reactRules, description, devDependencies, eslint@^9.39.5, @eslint/js@^9.39.5, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.5.8 (+41 more)

### Community 141 - "OccupancyTestCard.jsx"
Cohesion: 0.25
Nodes (7): 1. API servisi (`sharkpark-api-test`) her zaman `main`'den yayımlansın, 2. Ortam değişkenleri, 3. Tahmin servisi (`sharkpark-forecast`), 4. Doğrulama, Bulutu güncelleme (Render hesabının sahibi yapar), Güvenlik notu, Yerel ve bulut çalıştırma

### Community 142 - "AppDbContext.OnModelCreating"
Cohesion: 0.06
Nodes (31): AuditLogs, OccupancyObservations, Violations, AuditLog, Action, CreatedAt, Details, Id (+23 more)

### Community 143 - "tauri.conf.json"
Cohesion: 0.10
Nodes (19): app, windows, build, beforeBuildCommand, beforeDevCommand, devUrl, frontendDist, bundle (+11 more)

### Community 150 - ".prettierrc.json"
Cohesion: 0.20
Nodes (9): arrowParens, bracketSpacing, endOfLine, jsxSingleQuote, printWidth, semi, singleQuote, tabWidth (+1 more)

### Community 151 - "receipt.rs"
Cohesion: 0.23
Nodes (9): EscPosReceiptPrinter, mock_validates_input_and_escpos_returns_bytes_without_printing(), MockReceiptPrinter, PrintResult, Mock, Prepared, receipt(), ReceiptPayload (+1 more)

### Community 152 - "Colors.xaml"
Cohesion: 0.13
Nodes (15): scripts, build, build:desktop, check:dist-secrets, dev, format, format:check, gen:api-types (+7 more)

### Community 153 - "desktop/package.json"
Cohesion: 0.14
Nodes (16): devDependencies, @tauri-apps/cli@^2.0.0, typescript@5.9, vitest@^3.2.7, engines, node, typescript, vitest (+8 more)

### Community 155 - "MobilityPage.jsx"
Cohesion: 0.16
Nodes (18): ForecastNowCard(), Trend(), ImpactCalculator(), ImpactTrendChart(), LotOutlookCard(), fmt(), ModelCard(), STATE_TEXT (+10 more)

### Community 156 - "NasilCalisir.jsx"
Cohesion: 0.14
Nodes (13): ErrorBoundary, ErrorFallback(), VARIANTS, Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText() (+5 more)

### Community 157 - "Dtos.cs"
Cohesion: 0.04
Nodes (31): AgentHeartbeat, AssignSlotRequest, CreatePrivacyRequest, CreateVehicleRequest, FloorDto, GuidanceRequest, GuidanceResultDto, HeartbeatRequest (+23 more)

### Community 158 - "mod.rs"
Cohesion: 0.23
Nodes (11): MockBarrierController, get_gate_status(), HardwareConfig, HardwareMode, Mock, Serial, Tcp, open_gate() (+3 more)

### Community 159 - "synthetic.py"
Cohesion: 0.12
Nodes (14): OccupancySnapshot, Disabled, EvFree, EvTotal, Free, FreeForPermitHolders, Lot, OccupancyRate (+6 more)

### Community 160 - "FeeCalculatorTests"
Cohesion: 0.19
Nodes (4): PlateAnonymizer, KeyIsEphemeral, Mode, PlateAnonymizerTests

### Community 161 - "MobilityImpactService"
Cohesion: 0.18
Nodes (12): getMe(), login(), register(), RegisterInput, setUnauthorizedHandler(), AuthProvider(), isTokenExpired(), loadStored() (+4 more)

### Community 162 - "credentials.rs"
Cohesion: 0.19
Nodes (8): KEYRING_LOCK, secure_clear_token(), secure_get_token(), secure_set_token(), STORE_ERROR, with_entry(), server_url(), server_urls_accept_lan_and_reject_credentials_and_non_http()

### Community 164 - "PermitStatus"
Cohesion: 0.40
Nodes (5): PermitStatus, Approved, Pending, Rejected, Revoked

### Community 166 - "useCameraTest.js"
Cohesion: 0.24
Nodes (8): getVisionAgents(), getVisionHealth(), stopAgent(), KameraTesti, AGENT_POLL_MS, DEFAULT_AGENT_LOT, useCameraTest(), toAgentList()

### Community 167 - "CityMap.jsx"
Cohesion: 0.11
Nodes (28): ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon, ACTIVE_RES, hasLocation() (+20 more)

### Community 168 - "AuditService.LogAsync"
Cohesion: 0.05
Nodes (22): VehiclesController, AdminCreatePermitRequest, AdminUserDto, CreatePermitRequest, CreateUserRequest, DisabledPermitDto, PermitCheckDto, SlotDetailDto (+14 more)

### Community 169 - "compilerOptions"
Cohesion: 0.20
Nodes (9): compilerOptions, allowJs, checkJs, module, moduleResolution, noEmit, skipLibCheck, target (+1 more)

### Community 170 - "AuthRefreshTests"
Cohesion: 0.18
Nodes (10): Backend xUnit tests (SQLite in-memory), DataRetentionWorker (KVKK, hourly), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, ReservationService, Project agents / module distribution (+2 more)

### Community 172 - "Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme"
Cohesion: 0.12
Nodes (17): 2. Tehdit modeli, 3.1 Açık, 3.3 Anahtar yönetimi, 3.4 KVKK notu, 3. Adım 1 — Mevcut açığın kapatılması, 4.1 Tanım, 4.3 Uç noktalar, 4.4 Masaüstü uygulaması (+9 more)

### Community 174 - "SubscriptionStatus"
Cohesion: 0.40
Nodes (5): SubscriptionStatus, Active, Cancelled, Pending, Rejected

### Community 176 - "Passwords"
Cohesion: 0.43
Nodes (7): findLot(), has(), HELP_TEXT, normalizeTr(), parseCommand(), parseFloor(), TR_MAP

### Community 179 - "desktop.md"
Cohesion: 0.14
Nodes (10): Masaüstü operatör olayları, Bağlantı, Masaüstü API entegrasyonu, Oturum, Sözleşme sınırları ve masaüstü davranışı, Ekranlar, Geliştirme, test ve dağıtım, Kurulum (+2 more)

### Community 181 - "TokenService.cs"
Cohesion: 0.10
Nodes (7): VisionApiKeyAttribute, ClaimsPrincipalExtensions, JwtOptions, Audience, ExpiresMinutes, Issuer, Key

### Community 183 - "UI modernizasyonu — frontend kuralları"
Cohesion: 0.25
Nodes (4): SessionLoginRequest, OtoparkSistemi.Api.Middleware, OtoparkSistemi.Api.Dtos, OtoparkSistemi.Api.Controllers

### Community 185 - "PaymentStatus"
Cohesion: 0.50
Nodes (4): PaymentStatus, Failed, Refunded, Success

### Community 186 - "AuditLogViewModel"
Cohesion: 0.40
Nodes (4): FixedWindowLimitOptions, PermitLimit, WindowSeconds, RateLimitPolicies

### Community 188 - "Giris.jsx"
Cohesion: 0.16
Nodes (14): canAccessPath(), SavedQuickLogin(), ACCOUNTS, Giris(), finish(), STAFF_ROLES, QuickLoginBridge, canQuickLogin() (+6 more)

### Community 189 - "tr_plate.py"
Cohesion: 0.07
Nodes (13): candidates(), _convert(), correct(), is_valid(), iter_all_city_codes(), mask(), normalize(), PlateCorrection (+5 more)

### Community 191 - "PrivacyRequestStatus"
Cohesion: 0.50
Nodes (4): PrivacyRequestStatus, Open, Rejected, Resolved

### Community 195 - "PrivacyRequestType"
Cohesion: 0.50
Nodes (4): PrivacyRequestType, Delete, Info, Objection

### Community 197 - "ReviewStatus"
Cohesion: 0.50
Nodes (4): ReviewStatus, Approved, Pending, Rejected

### Community 199 - "TypeCounts"
Cohesion: 0.25
Nodes (7): TypeCounts, CameraOccupied, Free, Occupied, Reserved, Sessions, Total

### Community 200 - "PrivacyOptions"
Cohesion: 0.24
Nodes (6): PlateAnonymizationMode, Delete, Hmac, PrivacyOptions, Mode, PlateHmacKey

### Community 204 - "CameraTests.MultipartReaderUsesCameraEndpointAndRetriesAfterEndOfStream"
Cohesion: 0.19
Nodes (8): SERVER_CONFIG_EVENT, createDesktopAdapter(), persist(), defaults, reportFailure(), base, loadBridge(), sound

### Community 205 - "ViolationStatus"
Cohesion: 0.50
Nodes (4): ViolationStatus, FalseAlarm, Open, Resolved

### Community 210 - "ReservationStatus"
Cohesion: 0.29
Nodes (7): ReservationStatus, Cancelled, CheckedIn, Completed, Confirmed, Expired, PendingPayment

### Community 213 - "DiscreteLaplaceSampler"
Cohesion: 0.19
Nodes (4): OpenHourlyEntriesDto, DiscreteLaplaceSampler, DiscreteLaplaceSamplerTests, 1. TÜBİTAK 2026–2028 öncelikli konusu ile eşleme

### Community 214 - "JwtOptions"
Cohesion: 0.26
Nodes (4): get_settings(), _read_env_file(), Settings, _to_bool()

### Community 215 - "UserRole"
Cohesion: 0.10
Nodes (19): ForecastRequest, ForecastResponse, HealthResponse, _Model, Observation, Prediction, AgentInfo, CamelModel (+11 more)

### Community 218 - "query"
Cohesion: 0.13
Nodes (15): DpReleases, DpRelease, ContributionBound, CreatedAt, DayStartUtc, Epsilon, Id, LocalDate (+7 more)

### Community 219 - "Dtos.cs"
Cohesion: 0.07
Nodes (15): ForecastDto, LotOutlookDto, OutlookForecastPointDto, OutlookPointDto, TypicalHourDto, ForecastCircuit, ForecastService, LotContext (+7 more)

### Community 221 - "AppDbContext"
Cohesion: 0.09
Nodes (9): DataRetentionWorker, OccupancyRecorderWorker, ReservationExpiryWorker, AppDbContext, SchemaGuard, WriteLock, OccupancyRecorder, PrivacyMaintenance (+1 more)

### Community 222 - "UsersViewModel.SaveAsync"
Cohesion: 0.15
Nodes (9): analytics/, dp_deney.py — Konu 3: ε – hata deneyi, egit_tahmin.py — Konu 1: doluluk tahmin modeli, veri_topla.py — Konu 1: açık veri doluluk toplayıcı, Ayarlar (`.env`, örnek: `.env.example`), forecast-service — Doluluk tahmin servisi (Konu 1), Gerçek veriyle model, Kod (+1 more)

### Community 223 - "GuidanceEvent"
Cohesion: 0.15
Nodes (13): GuidanceEvents, GuidanceEvent, ChosenLotCode, ChosenPredictedFree, CreatedAt, DetourMeters, EtaMinutes, Id (+5 more)

### Community 230 - "forecast"
Cohesion: 0.20
Nodes (10): FORECAST_AUTO_TRAIN, FORECAST_MODEL_DIR, FORECAST_UTC_OFFSET_MINUTES, build, container_name, environment, ports, profiles (+2 more)

### Community 233 - "vision"
Cohesion: 0.20
Nodes (10): BACKEND_URL, LOCAL_ONLY, VISION_API_KEY, vision, build, container_name, depends_on, environment (+2 more)

### Community 238 - "backend"
Cohesion: 0.25
Nodes (8): build, container_name, depends_on, ports, profiles, condition, db, backend

### Community 240 - "environment"
Cohesion: 0.25
Nodes (8): environment, ConnectionStrings__PostgreSQL, Cors__Origins__0, Database__Provider, Forecast__BaseUrl, Jwt__Key, Privacy__PlateHmacKey, Urls

### Community 241 - "Veri, canli akis ve 3D mantigina dokunma kurali"
Cohesion: 0.33
Nodes (5): src/api/*.js cagrilari, ParkingMap3D / introScene / carFleet 3D sahne, useParkingHub / useParkingLive hooks, api/client.js fetch sarmalayici (JWT, 401 -> cikis), AuthContext / ProtectedRoute (rol bazli)

### Community 242 - "frontend"
Cohesion: 0.33
Nodes (6): build, container_name, depends_on, ports, profiles, frontend

### Community 244 - "services"
Cohesion: 0.40
Nodes (4): services, volumes, otopark-forecast-models, otopark-pgdata

### Community 245 - "healthcheck"
Cohesion: 0.40
Nodes (5): healthcheck, interval, retries, test, timeout

## Knowledge Gaps
- **488 isolated node(s):** `Now`, `Now`, `UtcNow`, `Amount`, `CreatedAt` (+483 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1796 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **34 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `1. Kısaca` connect `AppDbContext` to `RelayCommand`, `Dtos.cs`, `agentStatusInfo`?**
  _High betweenness centrality (0.415) - this node is a cross-community bridge._
- **What connects `Now`, `Now`, `UtcNow` to the rest of the system?**
  _488 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DateTime` be split into smaller, more focused modules?**
  _Cohesion score 0.07552973342447027 - nodes in this community are weakly interconnected._
- **Why does `useSmartGuidance()` connect `RelayCommand` to `AppDbContext`, `CityMap.jsx`?**
  _High betweenness centrality (0.412) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.05974124809741248 - nodes in this community are weakly interconnected._
- **Why does `MobilityImpactService` connect `Dtos.cs` to `DateTime`, `DpReleaseService`, `AuditService.LogAsync`, `ImpactAssumptions`, `CancellationToken`, `ForecastService.cs`, `AppDbContext`?**
  _High betweenness centrality (0.353) - this node is a cross-community bridge._
- **Should `useToast` be split into smaller, more focused modules?**
  _Cohesion score 0.06918918918918919 - nodes in this community are weakly interconnected._
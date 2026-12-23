# Graph Report - otoparksistemi  (2026-12-23)

## Corpus Check
- 534 files · ~299,129 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 48 file(s) not represented in the graph (top: (none) 18, .bat 16, .example 4)

## Summary
- 5361 nodes · 15041 edges · 212 communities (183 shown, 29 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 1016 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `29f1b270`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- CancellationToken
- AgentManager
- useToast
- App.jsx
- ErrorAlert
- occupancy.py
- Toast.jsx
- GateService.ProcessAsync
- VeriMahremiyeti.jsx
- Task
- ActionResult
- PlateBadge
- LoginThrottle
- lotScoring.ts
- AppException
- PlateTracker
- db
- domain.ts
- AuthContext.jsx
- quick_login/mod.rs
- vision-service/app/main.py
- Abonelik.jsx
- BackendClient
- cv2
- Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)
- OtoparkSistemi.Api.Services
- file.rs
- compilerOptions
- LayoutRegistry
- typing
- ParkingMap3D.jsx
- bridge.ts
- format.ts
- shared_camera.py
- Project agents / module distribution
- Loading
- Navbar.jsx
- client.ts
- with
- ParkingService.ComputeCharge
- convert-polycars.mjs
- Tariff
- mobility/utils.js
- base_agent.py
- PageHeader
- dp_deney.py
- GateEvent
- OtoparkSistemi çalışma kuralları
- with
- simulator.py
- ParkingSession
- MockPaymentProvider
- CanliIzleme.jsx
- ortak.py
- argparse
- Payment
- react
- introScene.js
- OccupancySnapshot
- OtoparkSistemi.Api.csproj
- plaka_okuyucu.py
- contract.ts
- veri_topla.py
- Enums.cs
- Acik ve koyu tema eksiksiz destegi
- theme.js
- User
- cameras
- SharedTestSettings
- numpy
- dependencies
- logic.rs
- karakter_okuma
- cameras
- qs
- plateCamera.js
- pdfDocument.js
- ParkingLot
- MobilityTests
- SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi
- Demo / Simulasyon Test Rehberi
- vite-env.d.ts
- postgres
- degerlendir.py
- api/admin.js
- operator.rs
- Program.cs
- PrivacyRequest
- ZoneState
- SystemSettings
- Database schema (EF Core Entities.cs, EnsureCreated)
- GateService (entry/exit decision)
- AdminCreatePermitRequest
- http
- server.rs
- receipt.js
- kroki_to_slots.py
- MockPaymentProviderTests.Charge
- InlineData
- PlateReview
- Reservation
- Subscription
- Layout.jsx
- RecognizeTestCard.jsx
- hubQuerySync.js
- ImpactAssumptions
- heroScene.js
- DpReleaseTests
- Orange Rounded-Square Parking 'P' Badge
- graphify knowledge graph (graphify-out/)
- bridge.js
- Favicon (Parking P Logo)
- ParkingSlot
- AuditService
- .NET 8 downgrade procedure
- RealtimeNotifier
- ReservationExpiryWorker (per minute)
- TokenService (JWT)
- utils (plate.js, format.js, csv.js, sound.js, chartSetup.js)
- Seed giris hesaplari (Yonetici, Operator, Surucu)
- AjanOfisi.jsx
- eslint.config.js
- DisabledPermit
- Editor
- Akıllı Ulaşım (Konu 1): doluluk tahmini, akıllı yönlendirme ve tahmini etki
- fixtures.ts
- vite.config.js
- queries/mobility.js
- Zone
- Frontend kuralları
- DemoDataService.GenerateAsync
- Giris.jsx
- ParkingView.jsx
- barrier.rs
- OccupancyTestCard.jsx
- DifferentialPrivacyOptions
- TypeCounts
- frontend/package.json
- Bulutu güncelleme (Render hesabının sahibi yapar)
- AppDbContext.OnModelCreating
- tauri.conf.json
- forecast-service/app/schemas.py
- indir_veri.py
- roles.ts
- forecast-service/app/config.py
- saveFile
- ForecastService
- .prettierrc.json
- receipt.rs
- scripts
- desktop/package.json
- CityMap.jsx
- MobilityPage.jsx
- NasilCalisir.jsx
- AgentManager (cameras.yaml, heartbeat every 10s)
- hardware/mod.rs
- CardHelper
- PlateAnonymizer
- auth.ts
- credentials.rs
- PrivacyMaintenance.cs
- ForecastNowCard.jsx
- CameraTestPage.jsx
- egit_karakter_okuyucu.py (char reader training)
- YolTarifi.jsx
- PermitService
- compilerOptions
- API contract (single source of truth)
- .__init__
- Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme
- VisionApiKeyAttribute
- Tauri masaüstü kabuğu
- desktop/AGENTS.md
- officeCommands.js
- Skeleton.jsx
- desktop.md
- TokenService.cs
- OtoparkSistemi.Api.Dtos
- RateLimitPolicies.cs
- BarrierPanel.jsx
- mask
- SettingsTests
- otopark-sistemi-desktop
- ReportService
- desktopAdapter.js
- TokenStore
- DiscreteLaplaceSampler
- Settings
- vision-service/app/schemas.py
- DpRelease
- Dtos.cs
- AppDbContext
- AKILLI_ULASIM.md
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
1. `react` - 100 edges
2. `AppDbContext` - 96 edges
3. `ErrorAlert()` - 79 edges
4. `PlateBadge()` - 66 edges
5. `ParkingLot` - 60 edges
6. `OtoparkSistemi.Api.Services` - 60 edges
7. `useToast()` - 60 edges
8. `PageHeader()` - 59 edges
9. `formatCurrency()` - 53 edges
10. `ParkingSession` - 52 edges

## Surprising Connections (you probably didn't know these)
- `1. API servisi (`sharkpark-api-test`) her zaman `main`'den yayımlansın` --references--> `SchemaGuard`  [INFERRED]
  docs/BULUT.md → backend/src/OtoparkSistemi.Api/Data/SchemaGuard.cs
- `Sözleşme sınırları ve masaüstü davranışı` --references--> `GateEvent`  [INFERRED]
  docs/desktop-api-notes.md → backend/src/OtoparkSistemi.Api/Domain/Entities.cs
- `dp_deney.py — Konu 3: ε – hata deneyi` --references--> `DpReleaseService`  [INFERRED]
  analytics/README.md → backend/src/OtoparkSistemi.Api/Services/Privacy/DpReleaseService.cs
- `3.2 Düzeltme` --references--> `DisabledPermit`  [INFERRED]
  docs/MAHREMIYET.md → backend/src/OtoparkSistemi.Api/Domain/Entities.cs
- `3.2 Düzeltme` --references--> `AuditService`  [INFERRED]
  docs/MAHREMIYET.md → backend/src/OtoparkSistemi.Api/Services/AuditService.cs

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

## Communities (212 total, 29 thin omitted)

### Community 0 - "CancellationToken"
Cohesion: 0.04
Nodes (30): ReservationsController, ParkingController, OpenDataController, SlotType, Disabled, Standard, FeeRulesDto, LayoutZoneDto (+22 more)

### Community 1 - "AgentManager"
Cohesion: 0.04
Nodes (15): BaseCameraAgent, AgentManager, load_camera_config(), OccupancyAgent, lifespan(), ColorVehicleDetector, ManagerTests, wait_for() (+7 more)

### Community 2 - "useToast"
Cohesion: 0.07
Nodes (55): completeEvChargers(), getPrivacyRequests(), updateLot(), updatePrivacyRequest(), updateSlot(), assignSlot(), cashPayment(), checkPermit() (+47 more)

### Community 3 - "App.jsx"
Cohesion: 0.09
Nodes (36): createUser(), deleteUser(), getUsers(), updateUser(), Abonelikler, App(), CanliIzleme, CanliOperasyon (+28 more)

### Community 4 - "ErrorAlert"
Cohesion: 0.08
Nodes (50): api, addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits(), getMyReservations() (+42 more)

### Community 5 - "occupancy.py"
Cohesion: 0.07
Nodes (15): compute_slot_ratios(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotLayout, SlotObservation (+7 more)

### Community 6 - "Toast.jsx"
Cohesion: 0.11
Nodes (20): ICONS, ToastContext, ToastItem(), ToastProvider(), setWebNotifier(), receipt, withToast(), api (+12 more)

### Community 7 - "GateService.ProcessAsync"
Cohesion: 0.04
Nodes (28): OperatorController, VisionController, GateDecision, Allowed, Denied, PendingReview, ViolationStatus, FalseAlarm (+20 more)

### Community 8 - "VeriMahremiyeti.jsx"
Cohesion: 0.09
Nodes (42): getOpenHourlyEntries(), getPrivacyStatus(), migrateLegacyPlates(), publishDpReleases(), DolulukRaporu, GelirRaporu, DateRangeBar(), presetRange() (+34 more)

### Community 9 - "Task"
Cohesion: 0.05
Nodes (19): GateType, Entry, Exit, CardDto, CreateReservationRequest, LoginResponse, PayRequest, GateInput (+11 more)

### Community 10 - "ActionResult"
Cohesion: 0.06
Nodes (13): AdminController, Now, SubscriptionsController, AdminUserDto, GateDecisionResponse, ManualPlateRequest, PrivacyRequestDto, SettingsDto (+5 more)

### Community 11 - "PlateBadge"
Cohesion: 0.09
Nodes (54): createPermit(), updatePermit(), getGateEvents(), manualEntry(), resolveReview(), CanliKamera, EngelliIzinleri, BarrierIndicator() (+46 more)

### Community 12 - "LoginThrottle"
Cohesion: 0.12
Nodes (9): LoginThrottle, Entry, Failures, WindowStart, MaxFailures, Window, LoginThrottleOptions, MaxFailures (+1 more)

### Community 13 - "lotScoring.ts"
Cohesion: 0.15
Nodes (23): postGuidance(), useLotForecasts(), roundTo100(), useSmartGuidance(), LOTS, ArrivalStatus, bestLot(), CITY_SPEED_KMH (+15 more)

### Community 14 - "AppException"
Cohesion: 0.09
Nodes (16): SubscriptionPlan, Monthly, Yearly, CreateSubscriptionRequest, SubscriptionDto, SubscriptionReportDto, SubscriptionReportMonthDto, UpdateSubscriptionRequest (+8 more)

### Community 15 - "PlateTracker"
Cohesion: 0.06
Nodes (17): _banner(), _draw_tracks(), GateAgent, _shift(), _confidence(), PlateTracker, VoteResult, FakeRecognizer (+9 more)

### Community 16 - "db"
Cohesion: 0.18
Nodes (11): container_name, environment, image, ports, restart, volumes, POSTGRES_DB, POSTGRES_PASSWORD (+3 more)

### Community 17 - "domain.ts"
Cohesion: 0.02
Nodes (89): AbandonedSessionDto, AdminUserDto, AgentHeartbeat, AgentStatusDto, AssignSlotRequest, AuditLogDto, CardDto, CreatePrivacyRequest (+81 more)

### Community 18 - "AuthContext.jsx"
Cohesion: 0.11
Nodes (15): getMe(), login(), register(), setUnauthorizedHandler(), USER_KEY, AuthContext, AuthProvider(), isTokenExpired() (+7 more)

### Community 19 - "quick_login/mod.rs"
Cohesion: 0.12
Nodes (33): decode_index(), normalize_email(), active_api_url(), delete_secret(), entry(), error_message(), error_messages_prefer_the_server_text(), forget_account() (+25 more)

### Community 20 - "vision-service/app/main.py"
Cohesion: 0.07
Nodes (21): _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_slots(), health(), http_error_handler(), _layout_or_error() (+13 more)

### Community 21 - "Abonelik.jsx"
Cohesion: 0.13
Nodes (29): paySubscription(), applySubscription(), getMySubscriptions(), getSubscriptionPlans(), getSubscriptionReport(), getSubscriptions(), updateSubscription(), withdrawSubscription() (+21 more)

### Community 22 - "BackendClient"
Cohesion: 0.09
Nodes (8): BackendClient, build_plate_event(), _error_message(), utc_now_iso(), MockBackend, OccupancyAgentTests, BackendClientTests, ApiTests

### Community 23 - "cv2"
Cohesion: 0.06
Nodes (33): draw_layout(), annotate_plates(), best_result(), crop_plate(), decode_image(), encode_jpeg(), to_base64_jpeg(), format_display() (+25 more)

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.13
Nodes (12): B1 requirement: daytime plate accuracy >= 90%, degerlendir.py (evaluation, B1 daytime >= 90%), onnx_aktar.py (ONNX export), Licenses (ultralytics AGPL-3.0, Semihocakli Apache-2.0, EasyOCR, FastAPI MIT), tools/test_image.py (single image CLI test), Vision endpoints (/health, /agents, /recognize, /occupancy/analyze, /config/*), Goruntu Isleme Servisi (vision-service, FastAPI :8000), vision-service Python dependencies (+4 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.12
Nodes (5): OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "file.rs"
Cohesion: 0.09
Nodes (20): ExportKind, Csv, Pdf, FORBIDDEN, MAX_EXPORT_BYTES, MAX_STEM_CHARS, payload_must_match_its_kind(), scratch() (+12 more)

### Community 27 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, checkJs, isolatedModules, jsx, lib, module, moduleDetection (+14 more)

### Community 28 - "LayoutRegistry"
Cohesion: 0.08
Nodes (13): config_layouts(), LayoutEntry, LayoutRegistry, _lot_from_id(), ascii_text(), draw_car_top(), _polys(), render_background() (+5 more)

### Community 29 - "typing"
Cohesion: 0.03
Nodes (19): ModelRegistry, auto_device(), limit_cpu_threads(), nvidia_gpu_present(), PlateReader, to_plate_result(), PlateResult, VehicleDetection (+11 more)

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.13
Nodes (30): three@^0.186.0, carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), loadFleet(), MODEL_WEIGHTS, PAINT_TOTAL (+22 more)

### Community 31 - "bridge.ts"
Cohesion: 0.08
Nodes (35): SunucuAyarlari, HealthBadge(), SERVER_PRESETS, SunucuAyarlari(), AlertSoundType, AppTarget, DesktopAdapterModule, ExportKind (+27 more)

### Community 32 - "format.ts"
Cohesion: 0.08
Nodes (32): ReservationTicket(), sameDay(), toneOf(), CANCELLABLE, MyReservations(), ROUTABLE, TimeRangeFields(), currencyFmt (+24 more)

### Community 33 - "shared_camera.py"
Cohesion: 0.06
Nodes (13): _is_windows(), open_webcam(), _preview_base64(), _probe_result(), probe_webcams(), SharedWebcam, SharedWebcamReader, FakeCap (+5 more)

### Community 34 - "Project agents / module distribution"
Cohesion: 0.18
Nodes (10): Backend xUnit tests (SQLite in-memory), DataRetentionWorker (KVKK, hourly), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, ReservationService, Project agents / module distribution (+2 more)

### Community 35 - "Loading"
Cohesion: 0.22
Nodes (11): CarLoader(), SPOKES, Wheel(), Loading(), DisabledSlotToggle(), QuoteSummary(), SelectionStep(), SlotGrid() (+3 more)

### Community 36 - "Navbar.jsx"
Cohesion: 0.15
Nodes (19): BrandLogo(), CountBadge(), buildMenu(), groupBadgeTotal(), userInitials(), DrawerLink(), MobileDrawer(), panel (+11 more)

### Community 37 - "client.ts"
Cohesion: 0.07
Nodes (30): API_URL, ApiError, CONNECTION_RESTORED_EVENT, ConnectionRestoredDetail, emitServerStatus(), ErrorBody, extractMessage(), getToken() (+22 more)

### Community 38 - "with"
Cohesion: 0.05
Nodes (43): env, runs-on, steps, strategy, concurrency, group, needs, permissions (+35 more)

### Community 39 - "ParkingService.ComputeCharge"
Cohesion: 0.21
Nodes (3): PaymentQuoteDto, PaymentResultDto, ChargeInfo

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.06
Nodes (25): child, env, frontend, DEFAULT_PATTERNS, devSecretsFromEnvFile(), main(), scanForSecrets(), TEXT_EXTENSIONS (+17 more)

### Community 41 - "Tariff"
Cohesion: 0.15
Nodes (10): Tariffs, Tariff, Id, IsActive, MaxMinutes, MinMinutes, Name, Price (+2 more)

### Community 42 - "mobility/utils.js"
Cohesion: 0.22
Nodes (17): AkilliUlasim, pickAssumptions(), useMobility(), assumptionsDiffer(), avoidedKmPerTrip(), clockLabel(), co2ToLiters(), dailySeries() (+9 more)

### Community 43 - "base_agent.py"
Cohesion: 0.06
Nodes (23): is_camera_source(), is_file_source(), mask_source(), parse_source(), _dshow_device_names(), call(), release(), ensure_iriun_running() (+15 more)

### Community 44 - "PageHeader"
Cohesion: 0.14
Nodes (24): LiveBadge(), ManualGatePanel(), panel, ReviewQueueList(), PageHeader(), useNow(), CanliOperasyon(), EMPTY (+16 more)

### Community 45 - "dp_deney.py"
Cohesion: 0.07
Nodes (26): beklenen_mae(), ciz(), csv_oturumlari(), db_oturumlari(), deney(), donem_hatasi(), gecen_hafta_tahmini(), GurultuKaynagi (+18 more)

### Community 46 - "GateEvent"
Cohesion: 0.08
Nodes (23): GateEvents, GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee (+15 more)

### Community 47 - "OtoparkSistemi çalışma kuralları"
Cohesion: 0.40
Nodes (4): Doğrulama, graphify, Mimari, OtoparkSistemi çalışma kuralları

### Community 48 - "with"
Cohesion: 0.07
Nodes (37): runs-on, steps, run, name, runs-on, steps, defaults, name (+29 more)

### Community 49 - "simulator.py"
Cohesion: 0.05
Nodes (17): candidates(), _convert(), correct(), is_valid(), iter_all_city_codes(), PlateCorrection, split_plate(), CorrectionTests (+9 more)

### Community 50 - "ParkingSession"
Cohesion: 0.08
Nodes (22): ParkingSessions, ParkingSession, DailyEntryRank, EntryTime, ExitTime, Fee, Id, IsDisabledPermit (+14 more)

### Community 51 - "MockPaymentProvider"
Cohesion: 0.33
Nodes (5): IPaymentProvider, Name, MockPaymentProvider, Name, PaymentProviderResult

### Community 52 - "CanliIzleme.jsx"
Cohesion: 0.06
Nodes (71): getBackendAgents(), overrideSlot(), getFeeRules(), getLotLayout(), getLots(), getPublicTariffs(), getRecommendation(), getSlots() (+63 more)

### Community 53 - "ortak.py"
Cohesion: 0.17
Nodes (10): collect(), label_for(), main(), split_items(), make_single_class(), find_split_dir(), fix_data_yaml(), load_yaml() (+2 more)

### Community 54 - "argparse"
Cohesion: 0.19
Nodes (8): main(), main(), write_classes(), _has_test(), main(), main(), verify(), copy_to_vision()

### Community 55 - "Payment"
Cohesion: 0.10
Nodes (21): Payments, Payment, Amount, CardLast4, CreatedAt, CreatedBy, Id, Message (+13 more)

### Community 56 - "react"
Cohesion: 0.08
Nodes (31): evKey(), GateRow(), isToday(), RecentGateEvents(), AnimatedNumber(), HomeHero(), LiveLotCard(), OccupancyRing() (+23 more)

### Community 57 - "introScene.js"
Cohesion: 0.16
Nodes (23): clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL, HERO_PLATE (+15 more)

### Community 58 - "OccupancySnapshot"
Cohesion: 0.11
Nodes (15): OccupancySnapshot, Disabled, EvFree, EvTotal, Free, FreeForPermitHolders, Lot, OccupancyRate (+7 more)

### Community 59 - "OtoparkSistemi.Api.csproj"
Cohesion: 0.11
Nodes (17): net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), BCrypt.Net-Next (4.0.3), Microsoft.AspNetCore.Authentication.JwtBearer (10.0.0), Microsoft.EntityFrameworkCore (10.0.0), Microsoft.EntityFrameworkCore.Design (10.0.0) (+9 more)

### Community 60 - "plaka_okuyucu.py"
Cohesion: 0.05
Nodes (24): _arac_pencereleri(), _cakisanlari_ele(), _duzenleme_mesafesi(), _eksik_suphesi(), goruntu_iyilestir(), _harfe(), _hizala(), _iou() (+16 more)

### Community 61 - "contract.ts"
Cohesion: 0.15
Nodes (12): components, $defs, operations, paths, webhooks, Assert, Check, DeepLoose (+4 more)

### Community 62 - "veri_topla.py"
Cohesion: 0.21
Nodes (9): _al(), donustur(), Kayit, _liste_bul(), main(), oku(), _sayi(), tur() (+1 more)

### Community 63 - "Enums.cs"
Cohesion: 0.10
Nodes (19): PaymentStatus, Failed, Refunded, Success, ReservationStatus, Cancelled, CheckedIn, Completed (+11 more)

### Community 64 - "Acik ve koyu tema eksiksiz destegi"
Cohesion: 0.12
Nodes (12): Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css), src/components/loader/CarLoader.css, frontend index.html uygulama kabugu (+4 more)

### Community 65 - "theme.js"
Cohesion: 0.14
Nodes (17): canUseWebGL(), HeroStage(), saveData(), sceneColors(), applyTheme(), cssToken(), currentTheme(), DEFAULT_THEME (+9 more)

### Community 66 - "User"
Cohesion: 0.11
Nodes (18): Users, User, CreatedAt, Email, FullName, Id, IsActive, KvkkAccepted (+10 more)

### Community 67 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+8 more)

### Community 68 - "SharedTestSettings"
Cohesion: 0.13
Nodes (4): SharedTestSettings, ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyFilter

### Community 69 - "numpy"
Cohesion: 0.04
Nodes (43): birmingham(), main(), rapor_md(), _seri_ekle(), toplanan(), veritabani(), baseline_last(), baseline_last_week() (+35 more)

### Community 70 - "dependencies"
Cohesion: 0.07
Nodes (27): dependencies, bootstrap@^5.3.6, bootstrap-icons@^1.13.1, chart.js@^4.4.9, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, @gsap/react@^2.1.2, leaflet@^1.9.4 (+19 more)

### Community 71 - "logic.rs"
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
Nodes (17): qs(), request(), assignAgent(), getOccupancyLayouts(), getSlotConfig(), getVisionAgents(), getVisionHealth(), getWebcams() (+9 more)

### Community 75 - "plateCamera.js"
Cohesion: 0.20
Nodes (16): WebcamPicker(), entry, exit, occ, camera, webcams, isCameraActive(), isCameraRunning() (+8 more)

### Community 76 - "pdfDocument.js"
Cohesion: 0.16
Nodes (15): jspdf@^4.2.1, jspdf-autotable@^5.0.9, pageCount(), spec, text(), buildPdf(), cell(), COLOR (+7 more)

### Community 77 - "ParkingLot"
Cohesion: 0.09
Nodes (18): ParkingLots, ParkingLot, Address, Code, CreatedAt, DecorJson, Description, FloorsJson (+10 more)

### Community 78 - "MobilityTests"
Cohesion: 0.08
Nodes (14): MobilityController, GuidanceRequest, GuidanceResultDto, ImpactAssumptionsDto, ImpactDailyDto, ImpactLotDto, ImpactSummaryDto, MobilityImpactService (+6 more)

### Community 79 - "SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi"
Cohesion: 0.18
Nodes (14): Training agent (Roboflow, YOLOv8, ONNX, B1), Sayfa -> use-case eslemesi (UC-01..UC-17), Vite proxy (/api, /hubs, /vision), SharkPark Web Arayuzu (frontend README), docs/AJANLAR.md (modul/ekip dagilimi), docs/API_SOZLESMESI.md (tek dogru kaynak), backend (ASP.NET Core 10, EF Core, SignalR, JWT), Veritabani: SQLite varsayilan / PostgreSQL 17 (+6 more)

### Community 80 - "Demo / Simulasyon Test Rehberi"
Cohesion: 0.14
Nodes (18): DbSeeder.cs (GAZI cep kodlari A01-C08), Demo kameralari (6_demo_baslat.bat, cameras.demo.yaml, CAMERAS_FILE), tools/demo_uret.py demo icerik uretici, Engelli cep ihlali tespiti (A02, 06 ENG 061), Uctan uca demo senaryosu (simulator.py --scenario full-demo, 26 kontrol), Demo / Simulasyon Test Rehberi, Kamera Testi plaka tanima testi (fotograf yukleme), Plakayla giris-cikis LPR zinciri (POST /api/vision/plate-events) (+10 more)

### Community 82 - "postgres"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 83 - "degerlendir.py"
Cohesion: 0.15
Nodes (11): char_accuracy(), main(), print_summary(), read_label_csv(), run_char_test(), run_detection_test(), run_end_to_end(), summarize() (+3 more)

### Community 84 - "api/admin.js"
Cohesion: 0.09
Nodes (40): createTariff(), deleteTariff(), generateDemoData(), getAbandoned(), getAdminLots(), getAuditLogs(), getOccupancyReport(), getPermits() (+32 more)

### Community 85 - "operator.rs"
Cohesion: 0.07
Nodes (17): main(), Action, Kiosk, Live, ManualGate, Open, PlateSearch, build_tray() (+9 more)

### Community 86 - "Program.cs"
Cohesion: 0.13
Nodes (3): SchemaInfo, ParkingHub, OtoparkSistemi.Api.Hubs

### Community 87 - "PrivacyRequest"
Cohesion: 0.10
Nodes (20): PrivacyRequests, PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note (+12 more)

### Community 88 - "ZoneState"
Cohesion: 0.13
Nodes (13): ZoneState, ActiveSessions, Disabled, EvFree, EvTotal, Free, Occupied, Reserved (+5 more)

### Community 89 - "SystemSettings"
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

### Community 95 - "receipt.js"
Cohesion: 0.40
Nodes (7): buildExitReceipt(), buildPaymentReceipt(), cleanReceiptLine(), duration(), receipt(), receiptMoney(), stamp()

### Community 96 - "kroki_to_slots.py"
Cohesion: 0.27
Nodes (6): build_layouts(), fetch_json(), floor_tag(), main(), parse_args(), write_layout()

### Community 97 - "MockPaymentProviderTests.Charge"
Cohesion: 0.36
Nodes (3): CardInfo, PaymentChargeRequest, MockPaymentProviderTests

### Community 99 - "PlateReview"
Cohesion: 0.11
Nodes (19): PlateReviews, PlateReview, CameraId, Confidence, CorrectedPlate, CreatedAt, Gate, GateEvent (+11 more)

### Community 100 - "Reservation"
Cohesion: 0.10
Nodes (20): Reservations, Reservation, Amount, CreatedAt, EndTime, Id, PaidAt, Plate (+12 more)

### Community 101 - "Subscription"
Cohesion: 0.10
Nodes (20): Subscriptions, Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId (+12 more)

### Community 102 - "Layout.jsx"
Cohesion: 0.12
Nodes (16): Layout(), BottomNav(), showsBottomNav(), ADMIN_LINKS, ADMIN_MANAGE_LINKS, ADMIN_REPORT_LINKS, DRIVER_BOTTOM_LINKS, DRIVER_LINKS (+8 more)

### Community 103 - "RecognizeTestCard.jsx"
Cohesion: 0.26
Nodes (8): recognizePlate(), FilePicker(), RecognizeTestCard(), useRecognizeTest(), Klasör şablonu, Kurallar, `src/features/` — özellik bazlı modüller, Yeni bir sayfayı bölme adımları

### Community 104 - "hubQuerySync.js"
Cohesion: 0.21
Nodes (17): APPLIERS, applyGateEvent(), applyPermitsChanged(), applyReviewQueueChanged(), applySlotsUpdated(), applySummaryUpdated(), applyViolationDetected(), applyViolationResolved() (+9 more)

### Community 105 - "ImpactAssumptions"
Cohesion: 0.10
Nodes (18): ImpactTotals, ForecastOptions, BaseUrl, Enabled, HistoryDays, RetryAfterSeconds, TimeoutSeconds, UtcOffsetMinutes (+10 more)

### Community 106 - "heroScene.js"
Cohesion: 0.21
Nodes (13): bodyBox(), CAR_POS, CAR_YAW, contactShadow(), createHeroScene(), applyLights(), loadCar(), loadGarage() (+5 more)

### Community 107 - "DpReleaseTests"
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

### Community 112 - "ParkingSlot"
Cohesion: 0.07
Nodes (28): ParkingSlots, Violations, ParkingSlot, Code, Confidence, HasCharger, Id, IsActive (+20 more)

### Community 123 - "AjanOfisi.jsx"
Cohesion: 0.19
Nodes (20): AjanOfisi, AgentScreen(), AjanOfisi(), bubbleText(), buildPersonas(), ChatLog(), CHIEF, ChiefPanel() (+12 more)

### Community 124 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): reactPlugins, reactRules, @eslint/js@^9.39.5, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.5.8, globals@^17.15.0, typescript-eslint@^8.74.0, @eslint/js (+4 more)

### Community 125 - "DisabledPermit"
Cohesion: 0.14
Nodes (14): DisabledPermits, DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate (+6 more)

### Community 127 - "Akıllı Ulaşım (Konu 1): doluluk tahmini, akıllı yönlendirme ve tahmini etki"
Cohesion: 0.14
Nodes (14): 2. Mimari, 3.1 Kaynaklar ve lisanslar, 3.2 Örnek veri etiketi, 3.3 Mahremiyet, 3. Veri, 4.1 Temel yöntemler ve değerlendirme, 4.2 Modeli eğitmek, 4. Model (+6 more)

### Community 128 - "fixtures.ts"
Cohesion: 0.31
Nodes (6): ACCOUNTS, collectErrors(), login(), Role, @playwright/test@^1.65.2, @playwright/test

### Community 129 - "vite.config.js"
Cohesion: 0.22
Nodes (7): @tailwindcss/vite@^4.3.5, vite@^6.3.5, @vitejs/plugin-react@^4.5.0, CHUNK_BY_PACKAGE, @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 130 - "queries/mobility.js"
Cohesion: 0.25
Nodes (11): getAllForecasts(), getForecastModel(), getLotForecast(), getLotOutlook(), getMobilityImpact(), FORECAST_STALE_MS, useAllForecasts(), useForecastModel() (+3 more)

### Community 131 - "Zone"
Cohesion: 0.17
Nodes (12): Zones, DbSeeder, LotLayouts, Zone, Code, Floor, Id, Lot (+4 more)

### Community 132 - "Frontend kuralları"
Cohesion: 0.20
Nodes (9): 1. UI işinde veri, canlı akış ve 3D mantığı değişmez, 2. Animasyonlar: tek kaynak `src/utils/motion.js`, 3. Açık ve koyu tema eksiksiz desteklenir, 4. Küçük bileşenler ve modüler CSS, 5. Özellik bazlı modüller (`src/features/`), 6. Platform köprüsü, 7. Testler, Frontend kuralları (+1 more)

### Community 133 - "DemoDataService.GenerateAsync"
Cohesion: 0.08
Nodes (11): ReportsController, DailyOccupancyDto, HourlyOccupancyDto, OccupancyReportDto, RevenueByMethodDto, RevenueReportDto, RevenueSeriesDto, DemoDataService (+3 more)

### Community 134 - "Giris.jsx"
Cohesion: 0.14
Nodes (17): canAccessPath(), SavedQuickLogin(), ACCOUNTS, Giris(), finish(), STAFF_ROLES, QuickLoginBridge, canQuickLogin() (+9 more)

### Community 135 - "ParkingView.jsx"
Cohesion: 0.13
Nodes (27): BoltIcon(), EV_LABEL, EV_SHORT, evClass, EvLegendItem(), EvSlotMarks(), isEvSlot(), ViewModeToggle() (+19 more)

### Community 136 - "barrier.rs"
Cohesion: 0.14
Nodes (8): BarrierController, GateStatus, MockClosed, MockOpen, Unknown, tcp_skeleton_never_reports_a_physical_open(), TcpRelayBarrierController, validate_gate_id()

### Community 137 - "OccupancyTestCard.jsx"
Cohesion: 0.24
Nodes (11): analyzeOccupancy(), getOccupancySample(), LayoutOptions(), OccupancyResult(), OccupancyTestCard(), AGENT_POLL_MS, DEFAULT_AGENT_LOT, useOccupancyTest() (+3 more)

### Community 138 - "DifferentialPrivacyOptions"
Cohesion: 0.17
Nodes (12): DifferentialPrivacyOptions, BackfillDays, ContributionBound, Enabled, Epsilon, PublishDelayMinutes, PlateAnonymizationMode, Delete (+4 more)

### Community 139 - "TypeCounts"
Cohesion: 0.25
Nodes (7): TypeCounts, CameraOccupied, Free, Occupied, Reserved, Sessions, Total

### Community 140 - "frontend/package.json"
Cohesion: 0.07
Nodes (38): react-dom@^19.1.0, react-leaflet@^5.0.0, description, devDependencies, eslint@^9.39.5, jsdom@^31.0.1, openapi-typescript@^7.13.0, prettier@^3.10.1 (+30 more)

### Community 141 - "Bulutu güncelleme (Render hesabının sahibi yapar)"
Cohesion: 0.25
Nodes (7): 1. API servisi (`sharkpark-api-test`) her zaman `main`'den yayımlansın, 2. Ortam değişkenleri, 3. Tahmin servisi (`sharkpark-forecast`), 4. Doğrulama, Bulutu güncelleme (Render hesabının sahibi yapar), Güvenlik notu, Yerel ve bulut çalıştırma

### Community 142 - "AppDbContext.OnModelCreating"
Cohesion: 0.07
Nodes (27): AuditLogs, OccupancyObservations, Vehicles, AuditLog, Action, CreatedAt, Details, Id (+19 more)

### Community 143 - "tauri.conf.json"
Cohesion: 0.10
Nodes (19): app, windows, build, beforeBuildCommand, beforeDevCommand, devUrl, frontendDist, bundle (+11 more)

### Community 144 - "forecast-service/app/schemas.py"
Cohesion: 0.24
Nodes (6): ForecastRequest, ForecastResponse, HealthResponse, _Model, Observation, Prediction

### Community 145 - "indir_veri.py"
Cohesion: 0.42
Nodes (5): download_roboflow(), extract_zip(), main(), summarize(), list_images()

### Community 146 - "roles.ts"
Cohesion: 0.32
Nodes (6): MaybeRole, ROLES, focusPlateSearch(), SHORTCUT_EVENTS, useDesktopShortcuts(), UserRole

### Community 147 - "forecast-service/app/config.py"
Cohesion: 0.38
Nodes (3): get_settings(), _load_dotenv(), Settings

### Community 148 - "saveFile"
Cohesion: 0.31
Nodes (8): browserDownload(), saveFile(), toBytes(), bridge, doc, collectChartImages(), downloadPdf(), pdfFileName()

### Community 149 - "ForecastService"
Cohesion: 0.09
Nodes (11): ForecastDto, ForecastCircuit, ForecastService, LotContext, Now, Options, Timeout, ForecastServiceObservation (+3 more)

### Community 150 - ".prettierrc.json"
Cohesion: 0.20
Nodes (9): arrowParens, bracketSpacing, endOfLine, jsxSingleQuote, printWidth, semi, singleQuote, tabWidth (+1 more)

### Community 151 - "receipt.rs"
Cohesion: 0.23
Nodes (9): EscPosReceiptPrinter, mock_validates_input_and_escpos_returns_bytes_without_printing(), MockReceiptPrinter, PrintResult, Mock, Prepared, receipt(), ReceiptPayload (+1 more)

### Community 152 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, build:desktop, check:dist-secrets, dev, format, format:check, gen:api-types (+7 more)

### Community 153 - "desktop/package.json"
Cohesion: 0.14
Nodes (16): devDependencies, @tauri-apps/cli@^2.0.0, typescript@5.9, vitest@^3.2.7, engines, node, typescript, vitest (+8 more)

### Community 154 - "CityMap.jsx"
Cohesion: 0.43
Nodes (6): ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon

### Community 155 - "MobilityPage.jsx"
Cohesion: 0.14
Nodes (21): ImpactCalculator(), ImpactTrendChart(), LotOutlookCard(), fmt(), ModelCard(), STATE_TEXT, ENDPOINTS, OpenDataCard() (+13 more)

### Community 156 - "NasilCalisir.jsx"
Cohesion: 0.14
Nodes (11): gsap@^3.13.0, ErrorBoundary, ErrorFallback(), VARIANTS, NasilCalisir(), Tanitim3D, STEPS, Tanitim() (+3 more)

### Community 157 - "AgentManager (cameras.yaml, heartbeat every 10s)"
Cohesion: 0.21
Nodes (12): AgentManager (cameras.yaml, heartbeat every 10s), Backend vision API (POST /api/vision/plate-events, occupancy, heartbeat; X-Api-Key), config/cameras.yaml (camera agents, lotCode, slotsFile), GateAgent (Entry/Exit plate voting), tools/kroki_to_slots.py (generate top-view slots from backend kroki), tests.mock_backend (fake backend :5080), Coklu otopark v2 (lotCode on camera events, ?lot= param), OccupancyAgent (slot polygon intersection + smoothing) (+4 more)

### Community 158 - "hardware/mod.rs"
Cohesion: 0.23
Nodes (11): MockBarrierController, get_gate_status(), HardwareConfig, HardwareMode, Mock, Serial, Tcp, open_gate() (+3 more)

### Community 160 - "PlateAnonymizer"
Cohesion: 0.15
Nodes (4): PlateAnonymizer, KeyIsEphemeral, Mode, PlateAnonymizerTests

### Community 161 - "auth.ts"
Cohesion: 0.40
Nodes (4): RegisterInput, LoginResponse, RegisterRequest, UserDto

### Community 162 - "credentials.rs"
Cohesion: 0.19
Nodes (8): KEYRING_LOCK, secure_clear_token(), secure_get_token(), secure_set_token(), STORE_ERROR, with_entry(), server_url(), server_urls_accept_lan_and_reject_credentials_and_non_http()

### Community 164 - "ForecastNowCard.jsx"
Cohesion: 0.83
Nodes (3): ForecastNowCard(), Trend(), freeTrend()

### Community 165 - "CameraTestPage.jsx"
Cohesion: 0.30
Nodes (8): agentSnapshotUrl(), agentStreamUrl(), streamBase(), CameraTestPage(), LivePreviewCard(), ModelFlag(), ServiceHealthCard(), SnapshotPreview()

### Community 166 - "egit_karakter_okuyucu.py (char reader training)"
Cohesion: 0.28
Nodes (9): bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download), Model Egitimi (training/), Roboflow datasets (plate-detection-vh2rk v2, plaka-cript v1) (+1 more)

### Community 167 - "YolTarifi.jsx"
Cohesion: 0.12
Nodes (26): ArrivalForecast(), STATUS, ACTIVE_RES, hasLocation(), YolTarifi(), arrivalStatus(), methodLabel(), capitalize() (+18 more)

### Community 168 - "PermitService"
Cohesion: 0.11
Nodes (14): PermitsController, PermitStatus, Approved, Pending, Rejected, Revoked, AdminCreatePermitRequest, CreatePermitRequest (+6 more)

### Community 169 - "compilerOptions"
Cohesion: 0.20
Nodes (9): compilerOptions, allowJs, checkJs, module, moduleResolution, noEmit, skipLibCheck, target (+1 more)

### Community 170 - "API contract (single source of truth)"
Cohesion: 0.13
Nodes (16): AgentStatusStore, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting), OccupancyAgent (single wide-angle camera slot occupancy), API contract (single source of truth), JWT auth and roles (Driver, Operator, Admin), Driver endpoints (vehicles, reservations, sessions), 3D (three.js) / 2D SVG parking map with FPS fallback (+8 more)

### Community 172 - "Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme"
Cohesion: 0.10
Nodes (18): DataRetentionWorker, OccupancyRecorderWorker, ReservationExpiryWorker, DpContribution, 1. Kısaca, 4.1 Tanım, 4.2 Yayın tasarımı, 4.3 Uç noktalar (+10 more)

### Community 174 - "Tauri masaüstü kabuğu"
Cohesion: 0.25
Nodes (8): Donanım köprüsü, Dosya kaydetme, Geliştirme ve paketleme, Kurulum paketlerinin dağıtımı, Oturum ve kayıtlı hızlı giriş, Sunucu adresleri, Tauri masaüstü kabuğu, Önkoşullar

### Community 176 - "officeCommands.js"
Cohesion: 0.43
Nodes (7): findLot(), has(), HELP_TEXT, normalizeTr(), parseCommand(), parseFloor(), TR_MAP

### Community 177 - "Skeleton.jsx"
Cohesion: 0.54
Nodes (6): Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText(), Status()

### Community 179 - "desktop.md"
Cohesion: 0.14
Nodes (10): Masaüstü operatör olayları, Bağlantı, Masaüstü API entegrasyonu, Oturum, Sözleşme sınırları ve masaüstü davranışı, Ekranlar, Geliştirme, test ve dağıtım, Kurulum (+2 more)

### Community 181 - "TokenService.cs"
Cohesion: 0.09
Nodes (8): Money, TurkeyTime, ClaimsPrincipalExtensions, JwtOptions, Audience, ExpiresMinutes, Issuer, Key

### Community 183 - "OtoparkSistemi.Api.Dtos"
Cohesion: 0.26
Nodes (4): SessionLoginRequest, OtoparkSistemi.Api.Middleware, OtoparkSistemi.Api.Dtos, OtoparkSistemi.Api.Controllers

### Community 186 - "RateLimitPolicies.cs"
Cohesion: 0.40
Nodes (4): FixedWindowLimitOptions, PermitLimit, WindowSeconds, RateLimitPolicies

### Community 188 - "BarrierPanel.jsx"
Cohesion: 0.15
Nodes (9): BarrierPanel(), isOpenStatus(), DesktopPlatformAdapter, canControlGate(), gateId(), getGateStatus(), openGate(), loadBridge() (+1 more)

### Community 189 - "mask"
Cohesion: 0.18
Nodes (8): 2. Tehdit modeli, 3.1 Açık, 3.2 Düzeltme, 3.3 Anahtar yönetimi, 3.4 KVKK notu, 3. Adım 1 — Mevcut açığın kapatılması, mask(), MaskTests

### Community 203 - "ReportService"
Cohesion: 0.50
Nodes (4): DemoDataService (POST /api/admin/demo-data), ReportService, Admin endpoints (tariffs, settings, users, abandoned, reports), Occupancy and revenue reports (UC-10, UC-11)

### Community 204 - "desktopAdapter.js"
Cohesion: 0.19
Nodes (8): SERVER_CONFIG_EVENT, createDesktopAdapter(), persist(), defaults, reportFailure(), base, loadBridge(), sound

### Community 206 - "TokenStore"
Cohesion: 0.24
Nodes (3): TokenStore, loadBridge(), sound

### Community 213 - "DiscreteLaplaceSampler"
Cohesion: 0.18
Nodes (4): OpenHourlyEntriesDto, DiscreteLaplaceSampler, DiscreteLaplaceSamplerTests, 1. TÜBİTAK 2026–2028 öncelikli konusu ile eşleme

### Community 214 - "Settings"
Cohesion: 0.24
Nodes (4): get_settings(), _read_env_file(), Settings, _to_bool()

### Community 215 - "vision-service/app/schemas.py"
Cohesion: 0.16
Nodes (13): AgentInfo, CamelModel, ErrorResponse, HealthResponse, LayoutSummary, ModelsHealth, OccupancyAnalyzeResponse, OccupancyPayload (+5 more)

### Community 218 - "DpRelease"
Cohesion: 0.13
Nodes (15): DpReleases, DpRelease, ContributionBound, CreatedAt, DayStartUtc, Epsilon, Id, LocalDate (+7 more)

### Community 219 - "Dtos.cs"
Cohesion: 0.04
Nodes (30): AbandonedSessionDto, AgentHeartbeat, AssignSlotRequest, AuditLogDto, CreatePrivacyRequest, CreateUserRequest, CreateVehicleRequest, DemoDataResultDto (+22 more)

### Community 221 - "AppDbContext"
Cohesion: 0.04
Nodes (34): AuthController, RefreshSessionRequest, PaymentsController, PrivacyController, SessionsController, VehiclesController, AdminPrivacyController, AdminSubscriptionsController (+26 more)

### Community 222 - "AKILLI_ULASIM.md"
Cohesion: 0.15
Nodes (9): analytics/, dp_deney.py — Konu 3: ε – hata deneyi, egit_tahmin.py — Konu 1: doluluk tahmin modeli, veri_topla.py — Konu 1: açık veri doluluk toplayıcı, Ayarlar (`.env`, örnek: `.env.example`), forecast-service — Doluluk tahmin servisi (Konu 1), Gerçek veriyle model, Kod (+1 more)

### Community 223 - "GuidanceEvent"
Cohesion: 0.15
Nodes (13): GuidanceEvents, GuidanceEvent, ChosenLotCode, ChosenPredictedFree, CreatedAt, DetourMeters, EtaMinutes, Id (+5 more)

### Community 230 - "forecast"
Cohesion: 0.20
Nodes (10): FORECAST_AUTO_TRAIN, FORECAST_MODEL_DIR, FORECAST_UTC_OFFSET_MINUTES, build, container_name, environment, ports, profiles (+2 more)

### Community 233 - "vision"
Cohesion: 0.22
Nodes (9): BACKEND_URL, VISION_API_KEY, vision, build, container_name, depends_on, environment, ports (+1 more)

### Community 238 - "backend"
Cohesion: 0.25
Nodes (8): build, container_name, depends_on, ports, profiles, condition, db, backend

### Community 240 - "environment"
Cohesion: 0.29
Nodes (7): environment, ConnectionStrings__PostgreSQL, Cors__Origins__0, Database__Provider, Forecast__BaseUrl, Privacy__PlateHmacKey, Urls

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
- **486 isolated node(s):** `Now`, `Id`, `FullName`, `Email`, `Phone` (+481 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1777 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **29 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `1. Kısaca` connect `Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme` to `lotScoring.ts`, `MobilityTests`, `Akıllı Ulaşım (Konu 1): doluluk tahmini, akıllı yönlendirme ve tahmini etki`?**
  _High betweenness centrality (0.397) - this node is a cross-community bridge._
- **What connects `Now`, `Id`, `FullName` to the rest of the system?**
  _486 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `CancellationToken` be split into smaller, more focused modules?**
  _Cohesion score 0.040558857262016475 - nodes in this community are weakly interconnected._
- **Why does `useSmartGuidance()` connect `lotScoring.ts` to `queries/mobility.js`, `Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme`, `YolTarifi.jsx`?**
  _High betweenness centrality (0.394) - this node is a cross-community bridge._
- **Should `AgentManager` be split into smaller, more focused modules?**
  _Cohesion score 0.03845462713387242 - nodes in this community are weakly interconnected._
- **Why does `MobilityImpactService` connect `MobilityTests` to `CancellationToken`, `ImpactAssumptions`, `Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme`, `OtoparkSistemi.Api.Services`, `AppDbContext`?**
  _High betweenness centrality (0.353) - this node is a cross-community bridge._
- **Should `useToast` be split into smaller, more focused modules?**
  _Cohesion score 0.07229832572298325 - nodes in this community are weakly interconnected._
# Graph Report - OtoparkSistemi  (2026-12-27)

## Corpus Check
- 572 files · ~313,496 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 50 file(s) not represented in the graph (top: (none) 18, .bat 17, .example 4)

## Summary
- 5692 nodes · 16244 edges · 200 communities (162 shown, 38 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 1231 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a81d8d36`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ReservationService.CreateAsync
- react
- AnaSayfa.jsx
- App.jsx
- CanliOperasyon.jsx
- TestDb
- json
- ParkingService
- Loading
- MobilityImpactService
- CancellationToken
- menuConfig.js
- LoginThrottle
- lotScoring.ts
- SubscriptionService
- PlateTracker
- db
- domain.ts
- format.ts
- quick_login/mod.rs
- eslint.config.js
- react
- BackendClient
- numpy
- Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)
- OtoparkSistemi.Api.Services
- file.rs
- compilerOptions
- StillImageCapture
- PlateReader
- ParkingMap3D.jsx
- tr_plate.py
- AuthRefreshTests
- test_shared_camera.py
- BaseCameraAgent
- YoloModel
- EmailQueue
- client.ts
- with
- Task
- convert-polycars.mjs
- typing
- ParkingLot
- ColorVehicleDetector
- vision-service/app/main.py
- dp_deney.py
- GateEvent
- OtoparkSistemi çalışma kuralları
- with
- simulator.py
- ParkingSession
- MockPaymentProvider
- CanliOperasyon.jsx
- ortak.py
- Fact
- Payment
- Panel.jsx
- introScene.js
- ParkingService
- OtoparkSistemi.Api.csproj
- plaka_okuyucu.py
- contract.ts
- veri_topla.py
- ForecastOptions
- Acik ve koyu tema eksiksiz destegi
- User
- ParkingLot
- cameras
- SharedTestSettings
- pandas
- dependencies
- logic.rs
- karakter_okuma
- cameras
- qs
- plateCamera.js
- pdfDocument.js
- ParkingLot
- TokenService
- SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi
- Demo / Simulasyon Test Rehberi
- vite-env.d.ts
- postgres
- OtoparkSistemi.Api.Domain
- AppException.BadRequest
- operator.rs
- HubConnectionRegistry
- PrivacyRequest
- VehiclesController.Create
- AppDbContext.OnModelCreating
- Database schema (EF Core Entities.cs, EnsureCreated)
- GateService (entry/exit decision)
- AdminCreatePermitRequest
- http
- server.rs
- receipt.js
- forecast-service/app/main.py
- Subscription
- InlineData
- PlateReview
- Reservation
- ColorVehicleDetector
- MobilityTests
- Dtos.cs
- qs
- ConcurrencyTests
- heroScene.js
- DisabledPermit
- Orange Rounded-Square Parking 'P' Badge
- graphify knowledge graph (graphify-out/)
- bridge.js
- Favicon (Parking P Logo)
- FakeHttp
- AuditService
- .NET 8 downgrade procedure
- RealtimeNotifier
- ReservationExpiryWorker (per minute)
- TokenService (JWT)
- utils (plate.js, format.js, csv.js, sound.js, chartSetup.js)
- Seed giris hesaplari (Yonetici, Operator, Surucu)
- AjanOfisi.jsx
- AppDbContext
- Violation
- Helpers.cs
- kamera_bul.py
- fixtures.ts
- DateTime
- Frontend kuralları
- AuthController.Login
- egit_tahmin.py
- ParkingView.jsx
- hardware/mod.rs
- useCameraTest.js
- access_guard.py
- devDependencies
- Bulutu güncelleme (Render hesabının sahibi yapar)
- OccupancyObservation
- tauri.conf.json
- vite.config.js
- test_api.py
- OtoparkSistemi.Tests
- .prettierrc.json
- receipt.rs
- scripts
- desktop/package.json
- LoginSecurityTests
- theme.js
- NasilCalisir.jsx
- forecast-service/app/schemas.py
- OccupancySnapshot
- PlateAnonymizer
- DisabledPermit
- credentials.rs
- AuthController
- App.jsx
- User
- routing.ts
- AuthRefreshTests
- compilerOptions
- Project agents / module distribution
- AccessControlTests.Token
- Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme
- JwtOptions
- desktop/AGENTS.md
- CityMap.jsx
- Skeleton.jsx
- Tauri masaüstü kabuğu
- Program.cs
- OtoparkSistemi.Api.Dtos
- StillImageCapture
- SettingsTests
- otopark-sistemi-desktop
- desktopAdapter.js
- CorsOriginsTests
- DiscreteLaplaceSampler
- Settings
- vision-service/app/schemas.py
- DpRelease
- List
- PaymentService.PayAsync
- AKILLI_ULASIM.md
- forecast
- vision
- backend
- environment
- Veri, canli akis ve 3D mantigina dokunma kurali
- frontend
- services
- healthcheck

## God Nodes (most connected - your core abstractions)
1. `AppDbContext` - 105 edges
2. `react` - 103 edges
3. `ErrorAlert()` - 81 edges
4. `PlateBadge()` - 72 edges
5. `OtoparkSistemi.Api.Services` - 72 edges
6. `formatDateTime()` - 62 edges
7. `PageHeader()` - 61 edges
8. `useToast()` - 60 edges
9. `formatCurrency()` - 57 edges
10. `useLot()` - 56 edges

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

## Communities (200 total, 38 thin omitted)

### Community 0 - "ReservationService.CreateAsync"
Cohesion: 0.08
Nodes (10): ReservationsController, SlotType, Disabled, Standard, CreateReservationRequest, ReservationDto, ReservationService, Now (+2 more)

### Community 1 - "react"
Cohesion: 0.05
Nodes (53): getViolations(), resolveViolation(), AnimatedNumber(), BarrierIndicator(), BentoGrid(), BrandLogo(), LiveLotCard(), OccupancyRing() (+45 more)

### Community 2 - "AnaSayfa.jsx"
Cohesion: 0.10
Nodes (37): getFeeRules(), getLotLayout(), getLots(), getPublicTariffs(), getRecommendation(), getSlots(), getSummary(), getZones() (+29 more)

### Community 3 - "App.jsx"
Cohesion: 0.03
Nodes (99): createUser(), deleteUser(), getUsers(), updateUser(), SunucuAyarlari, SavedQuickLogin(), ReceiptButton(), ICONS (+91 more)

### Community 4 - "CanliOperasyon.jsx"
Cohesion: 0.08
Nodes (59): completeEvChargers(), getAuditLogs(), updateLot(), updateSlot(), api, cashPayment(), getGateEvents(), createPrivacyRequest() (+51 more)

### Community 5 - "TestDb"
Cohesion: 0.06
Nodes (16): Now, LotLocationTests, PrivacyRetentionTests, TestDb, Anonymizer, Audit, Clock, Db (+8 more)

### Community 6 - "json"
Cohesion: 0.05
Nodes (21): compute_slot_ratios(), draw_layout(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotLayout (+13 more)

### Community 7 - "ParkingService"
Cohesion: 0.06
Nodes (15): VisionController, AgentHeartbeat, AgentStatusDto, HeartbeatRequest, ResolveViolationRequest, SlotDto, SummaryDto, ViolationDto (+7 more)

### Community 8 - "Loading"
Cohesion: 0.05
Nodes (91): createPermit(), createTariff(), deleteTariff(), generateDemoData(), getAbandoned(), getAdminLots(), getOccupancyReport(), getOpenHourlyEntries() (+83 more)

### Community 9 - "MobilityImpactService"
Cohesion: 0.10
Nodes (18): ImpactAssumptionsDto, ImpactDailyDto, ImpactLotDto, ImpactSummaryDto, ImpactTotals, MobilityImpactService, A, Now (+10 more)

### Community 10 - "CancellationToken"
Cohesion: 0.05
Nodes (11): AdminController, Now, MobilityController, OperatorController, ParkingController, AuditLogDto, DpPublishResultDto, FeeRulesDto (+3 more)

### Community 11 - "menuConfig.js"
Cohesion: 0.12
Nodes (16): adminGroups, DesktopNavigation(), MenuLink(), operatorTools, primaryOperatorLinks, ADMIN_LINKS, ADMIN_MANAGE_LINKS, ADMIN_REPORT_LINKS (+8 more)

### Community 12 - "LoginThrottle"
Cohesion: 0.15
Nodes (9): LoginThrottle, Entry, Failures, WindowStart, MaxFailures, Window, LoginThrottleOptions, MaxFailures (+1 more)

### Community 13 - "lotScoring.ts"
Cohesion: 0.09
Nodes (37): getAllForecasts(), getForecastModel(), getLotForecast(), getLotOutlook(), getMobilityImpact(), postGuidance(), ArrivalForecast(), STATUS (+29 more)

### Community 14 - "SubscriptionService"
Cohesion: 0.07
Nodes (18): AdminSubscriptionsController, SubscriptionsController, WriteLock, SubscriptionPlan, Monthly, Yearly, CreateSubscriptionRequest, SubscriptionDto (+10 more)

### Community 15 - "PlateTracker"
Cohesion: 0.06
Nodes (16): _banner(), _draw_tracks(), GateAgent, _shift(), _confidence(), PlateTracker, VoteResult, VideoLoopTests (+8 more)

### Community 16 - "db"
Cohesion: 0.18
Nodes (11): container_name, environment, image, ports, restart, volumes, POSTGRES_DB, POSTGRES_PASSWORD (+3 more)

### Community 17 - "domain.ts"
Cohesion: 0.02
Nodes (91): AbandonedSessionDto, AdminUserDto, AgentHeartbeat, AgentStatusDto, AssignSlotRequest, AuditLogDto, CardDto, CreatePrivacyRequest (+83 more)

### Community 18 - "format.ts"
Cohesion: 0.05
Nodes (66): getPrivacyRequests(), updatePrivacyRequest(), resolveReview(), KvkkTalepleri, BlockOccupancy(), cellState(), groupByBlock(), naturalCode() (+58 more)

### Community 19 - "quick_login/mod.rs"
Cohesion: 0.13
Nodes (31): active_api_url(), delete_secret(), entry(), error_message(), error_messages_prefer_the_server_text(), forget_account(), hex(), index_account() (+23 more)

### Community 20 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): reactPlugins, reactRules, @eslint/js@^9.39.5, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.5.8, globals@^17.15.0, typescript-eslint@^8.74.0, @eslint/js (+4 more)

### Community 21 - "react"
Cohesion: 0.05
Nodes (87): assignSlot(), checkPermit(), getActiveSessions(), getReservations(), getSlotDetail(), getVehicleOwners(), manualEntry(), setVehicleVerified() (+79 more)

### Community 22 - "BackendClient"
Cohesion: 0.10
Nodes (11): BackendClient, build_plate_event(), _error_message(), MockBackend, do_POST(), _json(), GateAgentTests, OccupancyAgentTests (+3 more)

### Community 23 - "numpy"
Cohesion: 0.12
Nodes (23): format_display(), DisplayTests, assign_cars(), _barrier_cabinet(), build_schedule(), car_sprite(), draw_barrier(), draw_car_front() (+15 more)

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.07
Nodes (32): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+24 more)

### Community 26 - "file.rs"
Cohesion: 0.09
Nodes (20): ExportKind, Csv, Pdf, FORBIDDEN, MAX_EXPORT_BYTES, MAX_STEM_CHARS, payload_must_match_its_kind(), scratch() (+12 more)

### Community 27 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, checkJs, isolatedModules, jsx, lib, module, moduleDetection (+14 more)

### Community 29 - "PlateReader"
Cohesion: 0.04
Nodes (23): utc_now_iso(), occupancy_analyze(), _read_upload(), recognize(), auto_device(), limit_cpu_threads(), nvidia_gpu_present(), PlateReader (+15 more)

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.14
Nodes (29): carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), loadFleet(), MODEL_WEIGHTS, PAINT_TOTAL, PAINTS (+21 more)

### Community 31 - "tr_plate.py"
Cohesion: 0.07
Nodes (15): candidates(), _convert(), correct(), is_valid(), iter_all_city_codes(), levenshtein(), mask(), normalize() (+7 more)

### Community 33 - "test_shared_camera.py"
Cohesion: 0.06
Nodes (14): is_image_file(), _is_windows(), open_webcam(), _preview_base64(), _probe_result(), probe_webcams(), SharedWebcam, SharedWebcamReader (+6 more)

### Community 34 - "BaseCameraAgent"
Cohesion: 0.05
Nodes (10): BaseCameraAgent, is_file_source(), mask_source(), AgentManager, load_camera_config(), OccupancyAgent, lifespan(), ManagerTests (+2 more)

### Community 35 - "YoloModel"
Cohesion: 0.12
Nodes (4): decode_yolov8_output(), letterbox(), nms(), YoloModel

### Community 36 - "EmailQueue"
Cohesion: 0.11
Nodes (15): EmailWorker, EmailMessage, EmailOptions, ApiKey, Enabled, FromAddress, FromName, EmailQueue (+7 more)

### Community 37 - "client.ts"
Cohesion: 0.09
Nodes (23): API_URL, ApiError, ConnectionRestoredDetail, emitServerStatus(), ErrorBody, extractMessage(), getToken(), HttpMethod (+15 more)

### Community 38 - "with"
Cohesion: 0.05
Nodes (43): env, runs-on, steps, strategy, concurrency, group, needs, permissions (+35 more)

### Community 39 - "Task"
Cohesion: 0.07
Nodes (10): GateDecisionResponse, GateEventBroadcastDto, ZoneDto, GateInput, GateService, Outcome, GateServiceTests, GoodCard (+2 more)

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.06
Nodes (25): child, env, frontend, DEFAULT_PATTERNS, devSecretsFromEnvFile(), main(), scanForSecrets(), TEXT_EXTENSIONS (+17 more)

### Community 41 - "typing"
Cohesion: 0.05
Nodes (20): is_camera_source(), parse_source(), _dshow_device_names(), call(), release(), ensure_iriun_running(), find_iriun_exe(), iriun_running() (+12 more)

### Community 42 - "ParkingLot"
Cohesion: 0.20
Nodes (19): AkilliUlasim, pickAssumptions(), useMobility(), assumptionsDiffer(), avoidedKmPerTrip(), clockLabel(), co2ToLiters(), dailySeries() (+11 more)

### Community 43 - "ColorVehicleDetector"
Cohesion: 0.13
Nodes (9): generate(), _profile(), test_zaman_bolmesi_ve_iki_basit_yontemle_karsilastirma(), _lin_to_srgb(), load_model(), manifest(), pick_car(), render() (+1 more)

### Community 44 - "vision-service/app/main.py"
Cohesion: 0.05
Nodes (26): _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_layouts(), config_slots(), health(), http_error_handler() (+18 more)

### Community 45 - "dp_deney.py"
Cohesion: 0.11
Nodes (18): beklenen_mae(), ciz(), csv_oturumlari(), db_oturumlari(), deney(), donem_hatasi(), gecen_hafta_tahmini(), GurultuKaynagi (+10 more)

### Community 46 - "GateEvent"
Cohesion: 0.07
Nodes (27): GateEvents, GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee (+19 more)

### Community 47 - "OtoparkSistemi çalışma kuralları"
Cohesion: 0.40
Nodes (4): Doğrulama, graphify, Mimari, OtoparkSistemi çalışma kuralları

### Community 48 - "with"
Cohesion: 0.07
Nodes (37): runs-on, steps, run, name, runs-on, steps, defaults, name (+29 more)

### Community 49 - "simulator.py"
Cohesion: 0.09
Nodes (8): FullDemoScenario, garble(), Http, LotState, now_iso(), parse_args(), random_plate(), Simulator

### Community 50 - "ParkingSession"
Cohesion: 0.09
Nodes (26): ParkingSessions, ParkingSession, DailyEntryRank, EntryTime, ExitTime, Fee, Id, IsDisabledPermit (+18 more)

### Community 51 - "MockPaymentProvider"
Cohesion: 0.15
Nodes (9): CardHelper, CardInfo, IPaymentProvider, Name, MockPaymentProvider, Name, PaymentChargeRequest, PaymentProviderResult (+1 more)

### Community 52 - "CanliOperasyon.jsx"
Cohesion: 0.05
Nodes (74): getBackendAgents(), getReviewQueue(), overrideSlot(), BentoCell(), COUNTS, DesktopOccupancySummary(), GateFeedFilter(), ManualGatePanel() (+66 more)

### Community 53 - "ortak.py"
Cohesion: 0.06
Nodes (35): collect(), label_for(), main(), split_items(), char_accuracy(), main(), print_summary(), read_label_csv() (+27 more)

### Community 54 - "Fact"
Cohesion: 0.13
Nodes (5): FeeCalculator, JwtKeyProvider, FeeCalculatorTests, JwtKeyProviderTests, SharedTestSettingsTests

### Community 55 - "Payment"
Cohesion: 0.09
Nodes (22): Payments, Payment, Amount, CardLast4, CreatedAt, CreatedBy, Id, Message (+14 more)

### Community 56 - "Panel.jsx"
Cohesion: 0.07
Nodes (48): addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits(), getMyReservations(), getMySessions() (+40 more)

### Community 57 - "introScene.js"
Cohesion: 0.16
Nodes (23): clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL, HERO_PLATE (+15 more)

### Community 58 - "ParkingService"
Cohesion: 0.06
Nodes (16): DataRetentionWorker, OccupancyRecorderWorker, ReservationExpiryWorker, PrivacyController, LotSummaryDto, SlotDetailDto, ViolationResolvedDto, AuditService (+8 more)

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
Cohesion: 0.12
Nodes (15): _al(), donustur(), Kayit, _liste_bul(), main(), oku(), _sayi(), tur() (+7 more)

### Community 63 - "ForecastOptions"
Cohesion: 0.29
Nodes (7): ForecastOptions, BaseUrl, Enabled, HistoryDays, RetryAfterSeconds, TimeoutSeconds, UtcOffsetMinutes

### Community 64 - "Acik ve koyu tema eksiksiz destegi"
Cohesion: 0.12
Nodes (13): Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css), src/components/loader/CarLoader.css, frontend index.html uygulama kabugu (+5 more)

### Community 65 - "User"
Cohesion: 0.19
Nodes (13): canUseWebGL(), HeroStage(), saveData(), sceneColors(), applyTheme(), cssToken(), currentTheme(), DEFAULT_THEME (+5 more)

### Community 66 - "ParkingLot"
Cohesion: 0.08
Nodes (28): ParkingLots, Zones, LotLayouts, ParkingLot, Address, Code, CreatedAt, DecorJson (+20 more)

### Community 67 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+8 more)

### Community 68 - "SharedTestSettings"
Cohesion: 0.14
Nodes (4): SharedTestSettings, ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyFilter

### Community 69 - "pandas"
Cohesion: 0.07
Nodes (19): baseline_last(), baseline_last_week(), build_training_frame(), features_for_now(), is_holiday(), time_features(), baseline_predict(), _frames() (+11 more)

### Community 70 - "dependencies"
Cohesion: 0.07
Nodes (28): dependencies, bootstrap@^5.3.6, bootstrap-icons@^1.13.1, chart.js@^4.4.9, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, gsap@^3.13.0, @gsap/react@^2.1.2 (+20 more)

### Community 71 - "logic.rs"
Cohesion: 0.13
Nodes (23): classify_status(), decode_index(), emails_are_normalized_like_the_server(), encode_index(), fallback_message(), index_add_remove_and_limits(), index_round_trips_and_drops_invalid_lines(), is_staff_role() (+15 more)

### Community 72 - "karakter_okuma"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 73 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 74 - "qs"
Cohesion: 0.21
Nodes (10): assignAgent(), getOccupancyLayouts(), getVisionHealth(), startAgent(), KameraTesti, useCameraTest(), toAgentList(), Klasör şablonu (+2 more)

### Community 75 - "plateCamera.js"
Cohesion: 0.20
Nodes (19): getVisionAgents(), getWebcams(), setAgentIriun(), setAgentWebcam(), stopAgent(), WebcamPicker(), usePlateCameras(), entry (+11 more)

### Community 76 - "pdfDocument.js"
Cohesion: 0.16
Nodes (15): jspdf@^4.2.1, jspdf-autotable@^5.0.9, pageCount(), spec, text(), buildPdf(), cell(), COLOR (+7 more)

### Community 77 - "ParkingLot"
Cohesion: 0.10
Nodes (18): ParkingSlots, DbSeeder, ParkingSlot, Code, Confidence, HasCharger, Id, IsActive (+10 more)

### Community 78 - "TokenService"
Cohesion: 0.22
Nodes (3): RefreshableLoginResponse, TokenService, RefreshSessionRow

### Community 79 - "SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi"
Cohesion: 0.18
Nodes (14): Training agent (Roboflow, YOLOv8, ONNX, B1), Sayfa -> use-case eslemesi (UC-01..UC-17), Vite proxy (/api, /hubs, /vision), SharkPark Web Arayuzu (frontend README), docs/AJANLAR.md (modul/ekip dagilimi), docs/API_SOZLESMESI.md (tek dogru kaynak), backend (ASP.NET Core 10, EF Core, SignalR, JWT), Veritabani: SQLite varsayilan / PostgreSQL 17 (+6 more)

### Community 80 - "Demo / Simulasyon Test Rehberi"
Cohesion: 0.14
Nodes (18): DbSeeder.cs (GAZI cep kodlari A01-C08), Demo kameralari (6_demo_baslat.bat, cameras.demo.yaml, CAMERAS_FILE), tools/demo_uret.py demo icerik uretici, Engelli cep ihlali tespiti (A02, 06 ENG 061), Uctan uca demo senaryosu (simulator.py --scenario full-demo, 26 kontrol), Demo / Simulasyon Test Rehberi, Kamera Testi plaka tanima testi (fotograf yukleme), Plakayla giris-cikis LPR zinciri (POST /api/vision/plate-events) (+10 more)

### Community 82 - "postgres"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 84 - "AppException.BadRequest"
Cohesion: 0.07
Nodes (10): AdminUserDto, CreatePrivacyRequest, CreateUserRequest, PrivacyRequestDto, RegisterRequest, SettingsDto, UpdatePrivacyRequest, UpdateSettingsRequest (+2 more)

### Community 85 - "operator.rs"
Cohesion: 0.06
Nodes (17): main(), Action, Kiosk, Live, ManualGate, Open, PlateSearch, build_tray() (+9 more)

### Community 86 - "HubConnectionRegistry"
Cohesion: 0.20
Nodes (3): HubConnectionRegistry, ParkingHub, OtoparkSistemi.Api.Hubs

### Community 87 - "PrivacyRequest"
Cohesion: 0.05
Nodes (41): PrivacyRequests, PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note (+33 more)

### Community 88 - "VehiclesController.Create"
Cohesion: 0.13
Nodes (8): SessionsController, VehiclesController, CreateVehicleRequest, VehicleDto, VehicleOwnerDto, VehicleOwnership, AccessControlTests, OwnerId

### Community 89 - "AppDbContext.OnModelCreating"
Cohesion: 0.05
Nodes (43): AuditLogs, GuidanceEvents, Settings, Tariffs, AuditLog, Action, CreatedAt, Details (+35 more)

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
Nodes (12): check_server_health(), health_requires_the_service_response_instead_of_any_http_success(), mock_service(), read(), read_health(), server_url(), server_urls_accept_lan_and_reject_credentials_and_non_http(), ServerConfig (+4 more)

### Community 95 - "receipt.js"
Cohesion: 0.40
Nodes (7): buildExitReceipt(), buildPaymentReceipt(), cleanReceiptLine(), duration(), receipt(), receiptMoney(), stamp()

### Community 96 - "forecast-service/app/main.py"
Cohesion: 0.11
Nodes (12): regularize(), _as_utc(), _auto_train(), forecast(), health(), lifespan(), load_model(), model_info() (+4 more)

### Community 97 - "Subscription"
Cohesion: 0.08
Nodes (25): Subscriptions, Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId (+17 more)

### Community 99 - "PlateReview"
Cohesion: 0.09
Nodes (22): PlateReviews, PlateReview, CameraId, Confidence, CorrectedPlate, CreatedAt, Gate, GateEvent (+14 more)

### Community 100 - "Reservation"
Cohesion: 0.10
Nodes (20): Reservations, Reservation, Amount, CreatedAt, EndTime, Id, PaidAt, Plate (+12 more)

### Community 101 - "ColorVehicleDetector"
Cohesion: 0.09
Nodes (7): ColorVehicleDetector, VehicleDetection, FakeVehicles, CorsOriginsTests, DemoContentTests, _load_demo_uret(), _detect()

### Community 102 - "MobilityTests"
Cohesion: 0.15
Nodes (7): GuidanceRequest, GuidanceResultDto, ForecastCircuit, MobilityTests, FakeHandler, Bodies, Calls

### Community 103 - "Dtos.cs"
Cohesion: 0.04
Nodes (27): AbandonedSessionDto, AssignSlotRequest, FloorDto, GateEventDto, LayoutZoneDto, LoginRequest, LotLayoutDto, LotOutlookDto (+19 more)

### Community 104 - "qs"
Cohesion: 0.23
Nodes (13): qs(), agentSnapshotUrl(), agentStreamUrl(), analyzeOccupancy(), getOccupancySample(), getSlotConfig(), opts, recognizePlate() (+5 more)

### Community 106 - "heroScene.js"
Cohesion: 0.13
Nodes (20): 2. Animasyonlar: tek kaynak `src/utils/motion.js`, bodyBox(), CAR_POS, CAR_YAW, contactShadow(), createHeroScene(), applyLights(), loadCar() (+12 more)

### Community 107 - "DisabledPermit"
Cohesion: 0.11
Nodes (19): DisabledPermits, DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate (+11 more)

### Community 108 - "Orange Rounded-Square Parking 'P' Badge"
Cohesion: 0.40
Nodes (5): Wordmark for Dark Chrome Surfaces (navbar/showcase), Orange Brand Accent Color, Orange Rounded-Square Parking 'P' Badge, White Wordmark Lettering on Transparent Background, Brand Wordmark Image (light-on-dark)

### Community 110 - "bridge.js"
Cohesion: 0.07
Nodes (34): APP_TARGET, browserDownload(), canCheckServerHealth(), canControlGate(), canPrintReceipt(), canQuickLogin(), checkServerHealth(), desktopModules (+26 more)

### Community 111 - "Favicon (Parking P Logo)"
Cohesion: 0.67
Nodes (4): Brand Red Rounded Square (#e0091f), C2PA Content Credentials Manifest (Claude-provided), Favicon (Parking P Logo), White Stroked 'P' Parking Glyph

### Community 112 - "FakeHttp"
Cohesion: 0.21
Nodes (5): BrevoEmailSender, RetryDelay, FakeHttp, Bodies, Last

### Community 123 - "AjanOfisi.jsx"
Cohesion: 0.19
Nodes (19): AjanOfisi, AjanOfisi(), bubbleText(), buildPersonas(), ChatLog(), CHIEF, ChiefPanel(), floorLabel() (+11 more)

### Community 125 - "Violation"
Cohesion: 0.12
Nodes (16): Violations, Violation, DetectedAt, Id, Lot, LotId, Note, ResolvedAt (+8 more)

### Community 127 - "kamera_bul.py"
Cohesion: 0.13
Nodes (15): 1. Kısaca, 2. Mimari, 3.1 Kaynaklar ve lisanslar, 3.2 Örnek veri etiketi, 3.3 Mahremiyet, 3. Veri, 4.1 Temel yöntemler ve değerlendirme, 4.2 Modeli eğitmek (+7 more)

### Community 128 - "fixtures.ts"
Cohesion: 0.31
Nodes (6): ACCOUNTS, collectErrors(), login(), Role, @playwright/test@^1.65.2, @playwright/test

### Community 131 - "DateTime"
Cohesion: 0.06
Nodes (22): ReportsController, AdminPrivacyController, OpenDataController, DailyOccupancyDto, DemoDataResultDto, HourlyOccupancyDto, OccupancyReportDto, OpenHourlyEntriesResponse (+14 more)

### Community 132 - "Frontend kuralları"
Cohesion: 0.22
Nodes (8): 1. UI işinde veri, canlı akış ve 3D mantığı değişmez, 3. Açık ve koyu tema eksiksiz desteklenir, 4. Küçük bileşenler ve modüler CSS, 5. Özellik bazlı modüller (`src/features/`), 6. Platform köprüsü, 7. Testler, Frontend kuralları, Tailwind CSS v4 (`src/theme/tailwind.css`)

### Community 133 - "AuthController.Login"
Cohesion: 0.20
Nodes (3): SessionLoginRequest, LoginResponse, UserDto

### Community 134 - "egit_tahmin.py"
Cohesion: 0.26
Nodes (6): birmingham(), main(), rapor_md(), _seri_ekle(), toplanan(), veritabani()

### Community 135 - "ParkingView.jsx"
Cohesion: 0.14
Nodes (27): BoltIcon(), EV_LABEL, EV_SHORT, evClass, EvLegendItem(), EvSlotMarks(), isEvSlot(), ViewModeToggle() (+19 more)

### Community 136 - "hardware/mod.rs"
Cohesion: 0.14
Nodes (8): BarrierController, GateStatus, MockClosed, MockOpen, Unknown, tcp_skeleton_never_reports_a_physical_open(), TcpRelayBarrierController, validate_gate_id()

### Community 137 - "useCameraTest.js"
Cohesion: 0.23
Nodes (12): AgentTable(), ToggleButton(), AgentTarget(), FilePicker(), LayoutOptions(), OccupancyTestCard(), AGENT_POLL_MS, DEFAULT_AGENT_LOT (+4 more)

### Community 138 - "access_guard.py"
Cohesion: 0.12
Nodes (5): AccessGuard, _hostname(), _is_loopback(), AccessGuardTests, call()

### Community 140 - "devDependencies"
Cohesion: 0.07
Nodes (38): leaflet@^1.9.4, zustand@^5.1.0, description, devDependencies, eslint@^9.39.5, jsdom@^31.0.1, openapi-typescript@^7.13.0, prettier@^3.10.1 (+30 more)

### Community 141 - "Bulutu güncelleme (Render hesabının sahibi yapar)"
Cohesion: 0.25
Nodes (7): 1. API servisi (`sharkpark-api-test`) her zaman `main`'den yayımlansın, 2. Ortam değişkenleri, 3. Tahmin servisi (`sharkpark-forecast`), 4. Doğrulama, Bulutu güncelleme (Render hesabının sahibi yapar), Güvenlik notu, Yerel ve bulut çalıştırma

### Community 142 - "OccupancyObservation"
Cohesion: 0.18
Nodes (11): OccupancyObservations, OccupancyObservation, Capacity, Free, Id, IsSample, LotId, ObservedAt (+3 more)

### Community 143 - "tauri.conf.json"
Cohesion: 0.10
Nodes (19): app, windows, build, beforeBuildCommand, beforeDevCommand, devUrl, frontendDist, bundle (+11 more)

### Community 144 - "vite.config.js"
Cohesion: 0.22
Nodes (7): @tailwindcss/vite@^4.3.5, vite@^6.3.5, @vitejs/plugin-react@^4.5.0, CHUNK_BY_PACKAGE, @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 147 - "test_api.py"
Cohesion: 0.22
Nodes (3): client(), _history(), test_forecast()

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

### Community 155 - "theme.js"
Cohesion: 0.13
Nodes (26): ForecastNowCard(), Trend(), ImpactCalculator(), ImpactTrendChart(), MODES, LotOutlookCard(), fmt(), ModelCard() (+18 more)

### Community 156 - "NasilCalisir.jsx"
Cohesion: 0.18
Nodes (8): ErrorBoundary, ErrorFallback(), VARIANTS, NasilCalisir(), Tanitim3D, Tanitim(), isLowEndDevice(), webglAvailable()

### Community 158 - "forecast-service/app/schemas.py"
Cohesion: 0.23
Nodes (11): MockBarrierController, get_gate_status(), HardwareConfig, HardwareMode, Mock, Serial, Tcp, open_gate() (+3 more)

### Community 159 - "OccupancySnapshot"
Cohesion: 0.05
Nodes (36): OccupancySnapshot, Disabled, EvFree, EvTotal, Free, FreeForPermitHolders, Lot, OccupancyRate (+28 more)

### Community 160 - "PlateAnonymizer"
Cohesion: 0.11
Nodes (10): PlateAnonymizer, KeyIsEphemeral, Mode, PlateAnonymizationMode, Delete, Hmac, PrivacyOptions, Mode (+2 more)

### Community 161 - "DisabledPermit"
Cohesion: 0.25
Nodes (7): getMe(), login(), register(), RegisterInput, LoginResponse, RegisterRequest, UserDto

### Community 162 - "credentials.rs"
Cohesion: 0.22
Nodes (6): KEYRING_LOCK, secure_clear_token(), secure_get_token(), secure_set_token(), STORE_ERROR, with_entry()

### Community 165 - "App.jsx"
Cohesion: 0.05
Nodes (58): CONNECTION_RESTORED_EVENT, setUnauthorizedHandler(), USER_KEY, Abonelikler, AktifAraclar, App(), CanliIzleme, CanliKamera (+50 more)

### Community 166 - "User"
Cohesion: 0.08
Nodes (24): Users, Vehicles, User, CreatedAt, Email, FullName, Id, IsActive (+16 more)

### Community 167 - "routing.ts"
Cohesion: 0.11
Nodes (28): ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon, ACTIVE_RES, hasLocation() (+20 more)

### Community 168 - "AuthRefreshTests"
Cohesion: 0.06
Nodes (14): PermitsController, AdminCreatePermitRequest, CreatePermitRequest, DisabledPermitDto, PermitCheckDto, UpdatePermitRequest, EmailNotifier, Money (+6 more)

### Community 169 - "compilerOptions"
Cohesion: 0.20
Nodes (9): compilerOptions, allowJs, checkJs, module, moduleResolution, noEmit, skipLibCheck, target (+1 more)

### Community 170 - "Project agents / module distribution"
Cohesion: 0.08
Nodes (30): AgentStatusStore, Backend xUnit tests (SQLite in-memory), DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService (+22 more)

### Community 172 - "Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme"
Cohesion: 0.09
Nodes (20): LegacyMigrationResult, Total, PrivacyMaintenance, 2. Tehdit modeli, 3.1 Açık, 3.3 Anahtar yönetimi, 3.4 KVKK notu, 3. Adım 1 — Mevcut açığın kapatılması (+12 more)

### Community 173 - "JwtOptions"
Cohesion: 0.40
Nodes (5): JwtOptions, Audience, ExpiresMinutes, Issuer, Key

### Community 176 - "CityMap.jsx"
Cohesion: 0.43
Nodes (7): findLot(), has(), HELP_TEXT, normalizeTr(), parseCommand(), parseFloor(), TR_MAP

### Community 177 - "Skeleton.jsx"
Cohesion: 0.57
Nodes (5): Skeleton(), SkeletonCard(), SkeletonTable(), SkeletonText(), Status()

### Community 179 - "Tauri masaüstü kabuğu"
Cohesion: 0.09
Nodes (18): Masaüstü operatör olayları, Donanım köprüsü, Dosya kaydetme, Geliştirme ve paketleme, Kurulum paketlerinin dağıtımı, Oturum ve kayıtlı hızlı giriş, Sunucu adresleri, Tauri masaüstü kabuğu (+10 more)

### Community 183 - "OtoparkSistemi.Api.Dtos"
Cohesion: 0.22
Nodes (3): OtoparkSistemi.Api.Middleware, OtoparkSistemi.Api.Dtos, OtoparkSistemi.Api.Controllers

### Community 186 - "StillImageCapture"
Cohesion: 0.40
Nodes (4): FixedWindowLimitOptions, PermitLimit, WindowSeconds, RateLimitPolicies

### Community 204 - "desktopAdapter.js"
Cohesion: 0.19
Nodes (8): SERVER_CONFIG_EVENT, createDesktopAdapter(), persist(), defaults, reportFailure(), base, loadBridge(), sound

### Community 213 - "DiscreteLaplaceSampler"
Cohesion: 0.13
Nodes (10): OpenHourlyEntriesDto, DiscreteLaplaceSampler, DifferentialPrivacyOptions, BackfillDays, ContributionBound, Enabled, Epsilon, PublishDelayMinutes (+2 more)

### Community 214 - "Settings"
Cohesion: 0.15
Nodes (7): get_settings(), _load_dotenv(), Settings, get_settings(), _read_env_file(), Settings, _to_bool()

### Community 215 - "vision-service/app/schemas.py"
Cohesion: 0.10
Nodes (19): ForecastRequest, ForecastResponse, HealthResponse, _Model, Observation, Prediction, AgentInfo, CamelModel (+11 more)

### Community 218 - "DpRelease"
Cohesion: 0.13
Nodes (15): DpReleases, DpRelease, ContributionBound, CreatedAt, DayStartUtc, Epsilon, Id, LocalDate (+7 more)

### Community 219 - "List"
Cohesion: 0.11
Nodes (10): ForecastDto, ForecastService, LotContext, Now, Options, Timeout, ForecastServiceObservation, ForecastServicePrediction (+2 more)

### Community 221 - "PaymentService.PayAsync"
Cohesion: 0.08
Nodes (13): PaymentsController, CardDto, LocateDto, PaymentQuoteDto, PaymentResultDto, PayRequest, SessionDto, TimeHelper (+5 more)

### Community 222 - "AKILLI_ULASIM.md"
Cohesion: 0.15
Nodes (9): analytics/, dp_deney.py — Konu 3: ε – hata deneyi, egit_tahmin.py — Konu 1: doluluk tahmin modeli, veri_topla.py — Konu 1: açık veri doluluk toplayıcı, Ayarlar (`.env`, örnek: `.env.example`), forecast-service — Doluluk tahmin servisi (Konu 1), Gerçek veriyle model, Kod (+1 more)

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
- **507 isolated node(s):** `Disabled`, `Standard`, `Now`, `GoodCard`, `Now` (+502 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1821 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **38 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `1. Kısaca` connect `kamera_bul.py` to `MobilityImpactService`, `lotScoring.ts`, `ParkingService`?**
  _High betweenness centrality (0.405) - this node is a cross-community bridge._
- **What connects `Disabled`, `Standard`, `Now` to the rest of the system?**
  _507 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ReservationService.CreateAsync` be split into smaller, more focused modules?**
  _Cohesion score 0.08166969147005444 - nodes in this community are weakly interconnected._
- **Why does `useSmartGuidance()` connect `lotScoring.ts` to `kamera_bul.py`, `routing.ts`?**
  _High betweenness centrality (0.402) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.05329153605015674 - nodes in this community are weakly interconnected._
- **Why does `MobilityImpactService` connect `MobilityImpactService` to `CancellationToken`, `ParkingService`, `OtoparkSistemi.Api.Domain`, `MobilityTests`, `AppDbContext`, `kamera_bul.py`, `DateTime`?**
  _High betweenness centrality (0.358) - this node is a cross-community bridge._
- **Should `AnaSayfa.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0963265306122449 - nodes in this community are weakly interconnected._
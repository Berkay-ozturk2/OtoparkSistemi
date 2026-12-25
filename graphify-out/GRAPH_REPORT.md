# Graph Report - OtoparkSistemi  (2026-12-25)

## Corpus Check
- 556 files · ~310,956 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 49 file(s) not represented in the graph (top: (none) 20, .bat 15, .example 4)

## Summary
- 5634 nodes · 15960 edges · 215 communities (180 shown, 35 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 1078 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ab588388`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- SlotType
- AgentManager
- api/admin.js
- Toast.jsx
- format.ts
- test_occupancy.py
- Loading
- ParkingService.ApplySlotStatesAsync
- DenetimKayitlari.jsx
- ConcurrencyTests
- CancellationToken
- formatPercent
- SubscriptionService
- lotScoring.ts
- SubscriptionTests
- PlateTracker
- db
- domain.ts
- json
- quick_login/mod.rs
- Fact
- Abonelik.jsx
- BackendClient
- demo_uret.py
- Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)
- OtoparkSistemi.Api.Services
- file.rs
- compilerOptions
- LayoutRegistry
- vision-service/app/main.py
- ParkingMap3D.jsx
- bridge.ts
- DateTime
- SharedWebcamReader
- camera_devices.py
- OperatorController
- GateService.ProcessAsync
- client.ts
- with
- PaymentService.PayAsync
- convert-polycars.mjs
- Tariff
- mobility/utils.js
- MobilityTests
- Subscription
- dp_deney.py
- GateEvent
- prefersReducedMotion
- with
- Simulator
- ParkingSession
- MockPaymentProviderTests.Charge
- CanliIzleme.jsx
- argparse
- FullDemoScenario
- Payment
- motion.js
- introScene.js
- OccupancySnapshot
- OtoparkSistemi.Api.csproj
- plaka_okuyucu.py
- contract.ts
- VisionController
- ColorVehicleDetector
- Acik ve koyu tema eksiksiz destegi
- MobilityPage.jsx
- InlineData
- cameras
- ErrorHandlingMiddleware
- check-dist-secrets.mjs
- dependencies
- logic.rs
- karakter_okuma
- cameras
- vision.js
- usePlateCameras.js
- pdfDocument.js
- ParkingLot
- TokenService
- SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi
- Demo / Simulasyon Test Rehberi
- vite-env.d.ts
- postgres
- numpy
- correct
- operator.rs
- User
- SubscriptionErasureTests
- SunucuAyarlari.jsx
- SlotSmoother
- Database schema (EF Core Entities.cs, EnsureCreated)
- GateService (entry/exit decision)
- AdminCreatePermitRequest
- http
- server.rs
- FullDemoScenario
- agentStatus.js
- egit_tahmin.py
- sound.js
- PlateReview
- Reservation
- AdminController
- App.jsx
- Project agents / module distribution
- hubQuerySync.js
- DisabledPermit
- heroScene.js
- PermitStatus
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
- simulator.py
- LoginThrottle
- Editor
- is_valid
- fixtures.ts
- SubscriptionStatus
- useMobility.js
- methodLabel
- DataRetentionWorker
- PaymentStatus
- Giris.jsx
- ParkingView.jsx
- barrier.rs
- PrivacyRequestStatus
- DifferentialPrivacyOptions
- PrivacyRequestType
- frontend/package.json
- Bulutu güncelleme (Render hesabının sahibi yapar)
- AppDbContext
- tauri.conf.json
- Skeleton.jsx
- Passwords
- ViolationStatus
- simulator.py
- frontend.mjs
- ForecastService
- .prettierrc.json
- receipt.rs
- scripts
- desktop/package.json
- .__init__
- PageHeader
- NasilCalisir.jsx
- DevQuickLogin.jsx
- hardware/mod.rs
- Logs: CLI, Loki, and SDK pagination
- PlateAnonymizer
- AuthRefreshTests
- credentials.rs
- PrivacyMaintenance.MigrateLegacyAsync
- Program.cs
- CameraTestPage.jsx
- OccupancyTestCard.jsx
- YolTarifi.jsx
- AppException.BadRequest
- compilerOptions
- API contract (single source of truth)
- Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme
- TestDb
- Semantic Vector Search
- officeCommands.js
- Tauri masaüstü kabuğu
- TokenService.cs
- OtoparkSistemi.Api.Dtos
- RateLimitPolicies.cs
- HubConnectionRegistry
- tr_plate.py
- SettingsTests
- PlateLookupLimitTests.Girissiz_plaka_sorgularinin_hepsinde_istek_siniri_var
- otopark-sistemi-desktop
- DemoDataService.GenerateAsync
- UserRole
- Step 3: Fix
- Setup Flow
- desktopAdapter.js
- TokenStore
- function-triggers.md
- sdk.md
- DiscreteLaplaceSampler
- Settings
- vision-service/app/schemas.py
- DpRelease
- Dtos.cs
- TimeProvider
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
1. `react` - 101 edges
2. `AppDbContext` - 79 edges
3. `ErrorAlert()` - 79 edges
4. `OtoparkSistemi.Api.Services` - 71 edges
5. `PlateBadge()` - 66 edges
6. `useToast()` - 60 edges
7. `PageHeader()` - 59 edges
8. `ParkingLot` - 57 edges
9. `normalizePlate()` - 54 edges
10. `formatCurrency()` - 53 edges

## Surprising Connections (you probably didn't know these)
- `dp_deney.py — Konu 3: ε – hata deneyi` --references--> `DpReleaseService`  [INFERRED]
  analytics/README.md → backend/src/OtoparkSistemi.Api/Services/Privacy/DpReleaseService.cs
- `1. API servisi (`sharkpark-api-test`) her zaman `main`'den yayımlansın` --references--> `SchemaGuard`  [INFERRED]
  docs/BULUT.md → backend/src/OtoparkSistemi.Api/Data/SchemaGuard.cs
- `Sözleşme sınırları ve masaüstü davranışı` --references--> `GateEvent`  [INFERRED]
  docs/desktop-api-notes.md → backend/src/OtoparkSistemi.Api/Domain/Entities.cs
- `2. Tehdit modeli` --references--> `mask()`  [INFERRED]
  docs/MAHREMIYET.md → vision-service/app/pipeline/tr_plate.py
- `Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme` --references--> `DpReleaseService`  [INFERRED]
  docs/MAHREMIYET.md → backend/src/OtoparkSistemi.Api/Services/Privacy/DpReleaseService.cs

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

## Communities (215 total, 35 thin omitted)

### Community 0 - "SlotType"
Cohesion: 0.08
Nodes (11): OpenDataController, DemoDataResultDto, OpenHourlyEntriesDto, OpenHourlyEntriesResponse, DemoDataService, TurkeyTime, DpPublishResult, DpReleaseService (+3 more)

### Community 1 - "AgentManager"
Cohesion: 0.05
Nodes (14): BaseCameraAgent, is_camera_source(), is_file_source(), mask_source(), parse_source(), AgentManager, load_camera_config(), OccupancyAgent (+6 more)

### Community 2 - "api/admin.js"
Cohesion: 0.06
Nodes (57): completeEvChargers(), createTariff(), createUser(), deleteTariff(), deleteUser(), getAdminLots(), getPrivacyRequests(), getUsers() (+49 more)

### Community 3 - "Toast.jsx"
Cohesion: 0.06
Nodes (32): api, createPrivacyRequest(), ICONS, ToastContext, ToastItem(), ToastProvider(), renderApp(), splash (+24 more)

### Community 4 - "format.ts"
Cohesion: 0.06
Nodes (54): createPermit(), updatePermit(), cancelReservation(), createReservation(), getReservationSlots(), quoteReservation(), EngelliIzinleri, ReservationTicket() (+46 more)

### Community 5 - "test_occupancy.py"
Cohesion: 0.06
Nodes (22): occupancy_sample(), compute_slot_ratios(), draw_layout(), evaluate_slots(), footprint(), iou(), load_layout(), Slot (+14 more)

### Community 6 - "Loading"
Cohesion: 0.11
Nodes (29): getFeeRules(), getLotLayout(), getPublicTariffs(), getRecommendation(), getSlots(), getSummary(), getZones(), locateVehicle() (+21 more)

### Community 7 - "ParkingService.ApplySlotStatesAsync"
Cohesion: 0.05
Nodes (17): LayoutZoneDto, LotLayoutDto, ResolveViolationRequest, SlotDetailDto, SlotDto, SummaryDto, ViolationDto, ViolationResolvedDto (+9 more)

### Community 8 - "DenetimKayitlari.jsx"
Cohesion: 0.24
Nodes (9): getAuditLogs(), DenetimKayitlari, actionVariant(), TariffHistory(), VARIANT, actionVariant(), DenetimKayitlari(), filterTariffHistory() (+1 more)

### Community 9 - "ConcurrencyTests"
Cohesion: 0.12
Nodes (6): CardDto, CreateReservationRequest, PayRequest, ConcurrencyTests, ReservationSlotTests, GoodCard

### Community 10 - "CancellationToken"
Cohesion: 0.07
Nodes (13): ReportsController, MobilityController, ParkingController, AuditLogDto, FeeRulesDto, ForecastDto, GuidanceResultDto, LotSummaryDto (+5 more)

### Community 11 - "formatPercent"
Cohesion: 0.07
Nodes (71): addVehicle(), applyPermit(), deleteVehicle(), getMyPermits(), getMyReservations(), getMySessions(), getMyVehicles(), assignSlot() (+63 more)

### Community 12 - "SubscriptionService"
Cohesion: 0.11
Nodes (6): AdminSubscriptionsController, SubscriptionDto, SubscriptionReportDto, SubscriptionReportMonthDto, SubscriptionService, Now

### Community 13 - "lotScoring.ts"
Cohesion: 0.15
Nodes (23): postGuidance(), useLotForecasts(), roundTo100(), useSmartGuidance(), LOTS, ArrivalStatus, bestLot(), CITY_SPEED_KMH (+15 more)

### Community 14 - "SubscriptionTests"
Cohesion: 0.14
Nodes (8): CreateSubscriptionRequest, TariffRequest, UpdateSubscriptionRequest, SubscriptionPricing, MonthlyPrice, YearlyPrice, SubscriptionTests, TariffAndDemoDataTests

### Community 15 - "PlateTracker"
Cohesion: 0.05
Nodes (20): _banner(), _draw_tracks(), GateAgent, _shift(), _confidence(), PlateTracker, VoteResult, FakeRecognizer (+12 more)

### Community 16 - "db"
Cohesion: 0.18
Nodes (11): container_name, environment, image, ports, restart, volumes, POSTGRES_DB, POSTGRES_PASSWORD (+3 more)

### Community 17 - "domain.ts"
Cohesion: 0.02
Nodes (90): AbandonedSessionDto, AdminUserDto, AgentHeartbeat, AgentStatusDto, AssignSlotRequest, AuditLogDto, CardDto, CreatePrivacyRequest (+82 more)

### Community 18 - "json"
Cohesion: 0.09
Nodes (18): _al(), donustur(), Kayit, _liste_bul(), main(), oku(), _sayi(), tur() (+10 more)

### Community 19 - "quick_login/mod.rs"
Cohesion: 0.12
Nodes (33): decode_index(), normalize_email(), active_api_url(), delete_secret(), entry(), error_message(), error_messages_prefer_the_server_text(), forget_account() (+25 more)

### Community 20 - "Fact"
Cohesion: 0.16
Nodes (4): GateInput, GateServiceTests, GoodCard, SlotAssignmentTests

### Community 21 - "Abonelik.jsx"
Cohesion: 0.07
Nodes (52): getPaymentQuote(), pay(), paySubscription(), applySubscription(), getMySubscriptions(), getSubscriptionPlans(), getSubscriptionReport(), getSubscriptions() (+44 more)

### Community 22 - "BackendClient"
Cohesion: 0.11
Nodes (7): BackendClient, build_plate_event(), _error_message(), utc_now_iso(), MockBackend, OccupancyAgentTests, BackendClientTests

### Community 23 - "demo_uret.py"
Cohesion: 0.12
Nodes (21): assign_cars(), _barrier_cabinet(), build_schedule(), car_sprite(), draw_barrier(), draw_car_front(), draw_sprite(), _font() (+13 more)

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.07
Nodes (33): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+25 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.11
Nodes (8): PaymentRefunds, PermitErasure, OtoparkSistemi.Api.Dtos, OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "file.rs"
Cohesion: 0.09
Nodes (20): ExportKind, Csv, Pdf, FORBIDDEN, MAX_EXPORT_BYTES, MAX_STEM_CHARS, payload_must_match_its_kind(), scratch() (+12 more)

### Community 27 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, checkJs, isolatedModules, jsx, lib, module, moduleDetection (+14 more)

### Community 28 - "LayoutRegistry"
Cohesion: 0.09
Nodes (10): config_layouts(), LayoutEntry, LayoutNotFound, LayoutRegistry, _lot_from_id(), _detect(), KrokiToolTests, RegistryTests (+2 more)

### Community 29 - "vision-service/app/main.py"
Cohesion: 0.03
Nodes (35): _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_slots(), health(), _layout_or_error(), list_agents() (+27 more)

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.13
Nodes (29): three@^0.186.0, carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), MODEL_WEIGHTS, PAINT_TOTAL, PAINTS (+21 more)

### Community 31 - "bridge.ts"
Cohesion: 0.06
Nodes (26): AlertSoundType, AppTarget, DesktopAdapterModule, ExportKind, GateStatus, NotifyLevel, NotifyMessage, PrintResult (+18 more)

### Community 32 - "DateTime"
Cohesion: 0.08
Nodes (14): DailyOccupancyDto, HourlyOccupancyDto, OccupancyReportDto, ReservationDto, ReservationQuoteDto, ReservationQuoteRequest, ReservationSlotOptionDto, RevenueByMethodDto (+6 more)

### Community 33 - "SharedWebcamReader"
Cohesion: 0.05
Nodes (15): _is_windows(), open_webcam(), _preview_base64(), _probe_result(), probe_webcams(), SharedWebcam, SharedWebcamReader, StillImageCapture (+7 more)

### Community 34 - "camera_devices.py"
Cohesion: 0.09
Nodes (16): _dshow_device_names(), call(), release(), ensure_iriun_running(), find_iriun_exe(), iriun_running(), list_video_devices(), NamedCamera (+8 more)

### Community 35 - "OperatorController"
Cohesion: 0.13
Nodes (6): SessionsController, OperatorController, VehicleOwnerDto, VehicleOwnership, AccessControlTests, OwnerId

### Community 36 - "GateService.ProcessAsync"
Cohesion: 0.12
Nodes (7): GateDecisionResponse, GateEventBroadcastDto, GateEventDto, ManualPlateRequest, PlateEventRequest, GateService, Outcome

### Community 37 - "client.ts"
Cohesion: 0.08
Nodes (22): API_URL, ApiError, ConnectionRestoredDetail, emitServerStatus(), ErrorBody, extractMessage(), HttpMethod, lastOnline (+14 more)

### Community 38 - "with"
Cohesion: 0.05
Nodes (43): env, runs-on, steps, strategy, concurrency, group, needs, permissions (+35 more)

### Community 39 - "PaymentService.PayAsync"
Cohesion: 0.09
Nodes (8): PaymentsController, PaymentQuoteDto, PaymentResultDto, TimeHelper, ChargeInfo, FeeContext, PaymentService, Now

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.10
Nodes (13): CARS, decodePng(), findPalette(), flatten(), here, HEROES, loader, manifest (+5 more)

### Community 41 - "Tariff"
Cohesion: 0.05
Nodes (13): get_settings(), _load_dotenv(), Settings, ColorVehicleDetector, VehicleDetection, VehicleDetector, decode_yolov8_output(), letterbox() (+5 more)

### Community 42 - "mobility/utils.js"
Cohesion: 0.22
Nodes (18): fmt(), ModelCard(), STATE_TEXT, assumptionsDiffer(), avoidedKmPerTrip(), clockLabel(), co2ToLiters(), dailySeries() (+10 more)

### Community 43 - "MobilityTests"
Cohesion: 0.16
Nodes (6): GuidanceRequest, ForecastCircuit, MobilityTests, FakeHandler, Bodies, Calls

### Community 44 - "Subscription"
Cohesion: 0.10
Nodes (21): Subscriptions, Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId (+13 more)

### Community 45 - "dp_deney.py"
Cohesion: 0.11
Nodes (18): beklenen_mae(), ciz(), csv_oturumlari(), db_oturumlari(), deney(), donem_hatasi(), gecen_hafta_tahmini(), GurultuKaynagi (+10 more)

### Community 46 - "GateEvent"
Cohesion: 0.09
Nodes (23): GateEvents, GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee (+15 more)

### Community 47 - "prefersReducedMotion"
Cohesion: 0.40
Nodes (4): Doğrulama, graphify, Mimari, OtoparkSistemi çalışma kuralları

### Community 48 - "with"
Cohesion: 0.07
Nodes (37): runs-on, steps, run, name, runs-on, steps, defaults, name (+29 more)

### Community 49 - "Simulator"
Cohesion: 0.23
Nodes (3): LotState, now_iso(), Simulator

### Community 50 - "ParkingSession"
Cohesion: 0.09
Nodes (26): ParkingSessions, ParkingSession, DailyEntryRank, EntryTime, ExitTime, Fee, Id, IsDisabledPermit (+18 more)

### Community 51 - "MockPaymentProviderTests.Charge"
Cohesion: 0.15
Nodes (9): CardHelper, CardInfo, IPaymentProvider, Name, MockPaymentProvider, Name, PaymentChargeRequest, PaymentProviderResult (+1 more)

### Community 52 - "CanliIzleme.jsx"
Cohesion: 0.05
Nodes (87): generateDemoData(), getAbandoned(), getOccupancyReport(), getPermits(), getRevenueReport(), getSettings(), getTariffs(), getActiveSessions() (+79 more)

### Community 53 - "argparse"
Cohesion: 0.07
Nodes (34): collect(), label_for(), main(), split_items(), char_accuracy(), main(), print_summary(), read_label_csv() (+26 more)

### Community 55 - "Payment"
Cohesion: 0.11
Nodes (18): Payments, Payment, Amount, CardLast4, CreatedAt, CreatedBy, Id, Message (+10 more)

### Community 56 - "motion.js"
Cohesion: 0.06
Nodes (42): evKey(), GateRow(), isToday(), RecentGateEvents(), AnimatedNumber(), canUseWebGL(), HeroStage(), saveData() (+34 more)

### Community 57 - "introScene.js"
Cohesion: 0.13
Nodes (27): loadFleet(), clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL (+19 more)

### Community 58 - "OccupancySnapshot"
Cohesion: 0.11
Nodes (17): SlotType, Disabled, Standard, ZoneRecommendation, ZoneState, ActiveSessions, Disabled, EvFree (+9 more)

### Community 59 - "OtoparkSistemi.Api.csproj"
Cohesion: 0.11
Nodes (17): net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), BCrypt.Net-Next (4.0.3), Microsoft.AspNetCore.Authentication.JwtBearer (10.0.0), Microsoft.EntityFrameworkCore (10.0.0), Microsoft.EntityFrameworkCore.Design (10.0.0) (+9 more)

### Community 60 - "plaka_okuyucu.py"
Cohesion: 0.05
Nodes (24): _arac_pencereleri(), _cakisanlari_ele(), _duzenleme_mesafesi(), _eksik_suphesi(), goruntu_iyilestir(), _harfe(), _hizala(), _iou() (+16 more)

### Community 61 - "contract.ts"
Cohesion: 0.15
Nodes (12): components, $defs, operations, paths, webhooks, Assert, Check, DeepLoose (+4 more)

### Community 62 - "VisionController"
Cohesion: 0.19
Nodes (6): VisionController, AgentHeartbeat, AgentStatusDto, HeartbeatRequest, AgentStatusStore, LotDefaults

### Community 63 - "ColorVehicleDetector"
Cohesion: 0.10
Nodes (20): GateDecision, Allowed, Denied, PendingReview, GateType, Entry, Exit, PaymentMethod (+12 more)

### Community 64 - "Acik ve koyu tema eksiksiz destegi"
Cohesion: 0.13
Nodes (11): Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css), src/components/loader/CarLoader.css, frontend index.html uygulama kabugu (+3 more)

### Community 65 - "MobilityPage.jsx"
Cohesion: 0.14
Nodes (21): ImpactCalculator(), ImpactTrendChart(), LotOutlookCard(), ENDPOINTS, OpenDataCard(), PipelineStrip(), RedirectByLotChart(), TypicalDayChart() (+13 more)

### Community 67 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+8 more)

### Community 68 - "ErrorHandlingMiddleware"
Cohesion: 0.13
Nodes (4): SharedTestSettings, ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyFilter

### Community 69 - "check-dist-secrets.mjs"
Cohesion: 0.18
Nodes (9): DEFAULT_PATTERNS, devSecretsFromEnvFile(), main(), scanForSecrets(), TEXT_EXTENSIONS, walk(), OUT, root (+1 more)

### Community 70 - "dependencies"
Cohesion: 0.06
Nodes (32): dependencies, bootstrap@^5.3.6, bootstrap-icons@^1.13.1, chart.js@^4.4.9, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, gsap@^3.13.0, @gsap/react@^2.1.2 (+24 more)

### Community 71 - "logic.rs"
Cohesion: 0.13
Nodes (21): classify_status(), emails_are_normalized_like_the_server(), encode_index(), fallback_message(), index_add_remove_and_limits(), index_round_trips_and_drops_invalid_lines(), is_staff_role(), LoginStatus (+13 more)

### Community 72 - "karakter_okuma"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 73 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 74 - "vision.js"
Cohesion: 0.17
Nodes (21): qs(), request(), analyzeOccupancy(), assignAgent(), getOccupancyLayouts(), getOccupancySample(), getSlotConfig(), getVisionHealth() (+13 more)

### Community 75 - "usePlateCameras.js"
Cohesion: 0.20
Nodes (18): getVisionAgents(), stopAgent(), WebcamPicker(), usePlateCameras(), entry, exit, occ, camera (+10 more)

### Community 76 - "pdfDocument.js"
Cohesion: 0.16
Nodes (15): jspdf@^4.2.1, jspdf-autotable@^5.0.9, pageCount(), spec, text(), buildPdf(), cell(), COLOR (+7 more)

### Community 77 - "ParkingLot"
Cohesion: 0.08
Nodes (29): ParkingLots, Zones, DbSeeder, LotLayouts, ParkingLot, Address, Code, CreatedAt (+21 more)

### Community 78 - "TokenService"
Cohesion: 0.23
Nodes (3): RefreshableLoginResponse, TokenService, RefreshSessionRow

### Community 79 - "SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi"
Cohesion: 0.18
Nodes (14): Training agent (Roboflow, YOLOv8, ONNX, B1), Sayfa -> use-case eslemesi (UC-01..UC-17), Vite proxy (/api, /hubs, /vision), SharkPark Web Arayuzu (frontend README), docs/AJANLAR.md (modul/ekip dagilimi), docs/API_SOZLESMESI.md (tek dogru kaynak), backend (ASP.NET Core 10, EF Core, SignalR, JWT), Veritabani: SQLite varsayilan / PostgreSQL 17 (+6 more)

### Community 80 - "Demo / Simulasyon Test Rehberi"
Cohesion: 0.16
Nodes (15): DbSeeder.cs (GAZI cep kodlari A01-C08), Demo kameralari (6_demo_baslat.bat, cameras.demo.yaml, CAMERAS_FILE), tools/demo_uret.py demo icerik uretici, Engelli cep ihlali tespiti (A02, 06 ENG 061), Uctan uca demo senaryosu (simulator.py --scenario full-demo, 26 kontrol), Demo / Simulasyon Test Rehberi, Kamera Testi plaka tanima testi (fotograf yukleme), Plakayla giris-cikis LPR zinciri (POST /api/vision/plate-events) (+7 more)

### Community 82 - "postgres"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 83 - "numpy"
Cohesion: 0.03
Nodes (49): birmingham(), main(), rapor_md(), _seri_ekle(), toplanan(), veritabani(), baseline_last(), baseline_last_week() (+41 more)

### Community 84 - "correct"
Cohesion: 0.18
Nodes (5): candidates(), _convert(), correct(), PlateCorrection, CorrectionTests

### Community 85 - "operator.rs"
Cohesion: 0.07
Nodes (17): main(), Action, Kiosk, Live, ManualGate, Open, PlateSearch, build_tray() (+9 more)

### Community 86 - "User"
Cohesion: 0.07
Nodes (25): Users, Vehicles, User, CreatedAt, Email, FullName, Id, IsActive (+17 more)

### Community 88 - "SunucuAyarlari.jsx"
Cohesion: 0.23
Nodes (13): SunucuAyarlari, HealthBadge(), SERVER_PRESETS, SunucuAyarlari(), canCheckServerHealth(), checkServerHealth(), emitConfigChange(), envConfig() (+5 more)

### Community 89 - "SlotSmoother"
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

### Community 95 - "FullDemoScenario"
Cohesion: 0.40
Nodes (7): buildExitReceipt(), buildPaymentReceipt(), cleanReceiptLine(), duration(), receipt(), receiptMoney(), stamp()

### Community 96 - "agentStatus.js"
Cohesion: 0.17
Nodes (13): PlateCameraBar(), AgentTable(), ToggleButton(), AgentTarget(), isRunning(), statusVariant(), AGENT_STATUS, agentStatusInfo() (+5 more)

### Community 97 - "egit_tahmin.py"
Cohesion: 0.17
Nodes (12): Violations, Violation, DetectedAt, Id, Lot, LotId, Note, ResolvedAt (+4 more)

### Community 98 - "sound.js"
Cohesion: 0.43
Nodes (6): playAlertSound(), playAlertSound(), isSoundOn(), playAlert(), SOUND_KEY, TONES

### Community 99 - "PlateReview"
Cohesion: 0.12
Nodes (15): PlateReviews, PlateReview, CameraId, Confidence, CorrectedPlate, CreatedAt, Gate, GateEvent (+7 more)

### Community 100 - "Reservation"
Cohesion: 0.10
Nodes (20): Reservations, Reservation, Amount, CreatedAt, EndTime, Id, PaidAt, Plate (+12 more)

### Community 101 - "AdminController"
Cohesion: 0.04
Nodes (23): AdminController, Now, AuthController, RefreshSessionRequest, PrivacyController, ReservationsController, VehiclesController, PermitsController (+15 more)

### Community 102 - "App.jsx"
Cohesion: 0.04
Nodes (81): CONNECTION_RESTORED_EVENT, getToken(), AktifAraclar, App(), CanliIzleme, CanliOperasyon, Dashboard, DesktopHome() (+73 more)

### Community 103 - "Project agents / module distribution"
Cohesion: 0.11
Nodes (17): AgentStatusStore, Backend xUnit tests (SQLite in-memory), DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService (+9 more)

### Community 104 - "hubQuerySync.js"
Cohesion: 0.19
Nodes (17): APPLIERS, applyGateEvent(), applyHubEvent(), applyPermitsChanged(), applyReviewQueueChanged(), applySlotsUpdated(), applySummaryUpdated(), applyViolationDetected() (+9 more)

### Community 105 - "DisabledPermit"
Cohesion: 0.14
Nodes (14): DisabledPermits, DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate (+6 more)

### Community 106 - "heroScene.js"
Cohesion: 0.21
Nodes (13): bodyBox(), CAR_POS, CAR_YAW, contactShadow(), createHeroScene(), applyLights(), loadCar(), loadGarage() (+5 more)

### Community 107 - "PermitStatus"
Cohesion: 0.40
Nodes (5): PermitStatus, Approved, Pending, Rejected, Revoked

### Community 108 - "Orange Rounded-Square Parking 'P' Badge"
Cohesion: 0.40
Nodes (5): Wordmark for Dark Chrome Surfaces (navbar/showcase), Orange Brand Accent Color, Orange Rounded-Square Parking 'P' Badge, White Wordmark Lettering on Transparent Background, Brand Wordmark Image (light-on-dark)

### Community 110 - "bridge.js"
Cohesion: 0.07
Nodes (34): APP_TARGET, browserDownload(), canCheckServerHealth(), canControlGate(), canPrintReceipt(), canQuickLogin(), checkServerHealth(), desktopModules (+26 more)

### Community 111 - "Favicon (Parking P Logo)"
Cohesion: 0.67
Nodes (4): Brand Red Rounded Square (#e0091f), C2PA Content Credentials Manifest (Claude-provided), Favicon (Parking P Logo), White Stroked 'P' Parking Glyph

### Community 112 - "ParkingSlot"
Cohesion: 0.09
Nodes (18): ParkingSlots, ParkingSlot, Code, Confidence, HasCharger, Id, IsActive, IsOccupied (+10 more)

### Community 123 - "AjanOfisi.jsx"
Cohesion: 0.19
Nodes (20): AjanOfisi, AgentScreen(), AjanOfisi(), bubbleText(), buildPersonas(), ChatLog(), CHIEF, ChiefPanel() (+12 more)

### Community 124 - "simulator.py"
Cohesion: 0.18
Nodes (4): garble(), Http, parse_args(), random_plate()

### Community 125 - "LoginThrottle"
Cohesion: 0.09
Nodes (17): LoginResponse, LoginThrottle, Entry, Failures, WindowStart, MaxFailures, Window, LoginThrottleOptions (+9 more)

### Community 127 - "is_valid"
Cohesion: 0.29
Nodes (3): is_valid(), iter_all_city_codes(), ValidityTests

### Community 128 - "fixtures.ts"
Cohesion: 0.31
Nodes (6): ACCOUNTS, collectErrors(), login(), Role, @playwright/test@^1.65.2, @playwright/test

### Community 129 - "SubscriptionStatus"
Cohesion: 0.40
Nodes (5): SubscriptionStatus, Active, Cancelled, Pending, Rejected

### Community 130 - "useMobility.js"
Cohesion: 0.17
Nodes (16): getAllForecasts(), getForecastModel(), getLotForecast(), getLotOutlook(), getMobilityImpact(), AkilliUlasim, DEFAULT_IMPACT_DAYS, FALLBACK_ASSUMPTIONS (+8 more)

### Community 131 - "methodLabel"
Cohesion: 0.39
Nodes (6): ArrivalForecast(), STATUS, ForecastNowCard(), Trend(), arrivalStatus(), methodLabel()

### Community 132 - "DataRetentionWorker"
Cohesion: 0.14
Nodes (15): 1. UI işinde veri, canlı akış ve 3D mantığı değişmez, 2. Animasyonlar: tek kaynak `src/utils/motion.js`, 3. Açık ve koyu tema eksiksiz desteklenir, 4. Küçük bileşenler ve modüler CSS, 5. Özellik bazlı modüller (`src/features/`), 6. Platform köprüsü, 7. Testler, Frontend kuralları (+7 more)

### Community 133 - "PaymentStatus"
Cohesion: 0.50
Nodes (4): PaymentStatus, Failed, Refunded, Success

### Community 134 - "Giris.jsx"
Cohesion: 0.29
Nodes (7): SavedQuickLogin(), QuickLoginBridge, canQuickLogin(), quickLoginApi(), quickLoginForget(), quickLoginList(), quickLoginSignIn()

### Community 135 - "ParkingView.jsx"
Cohesion: 0.14
Nodes (25): BoltIcon(), EV_LABEL, EV_SHORT, evClass, EvLegendItem(), EvSlotMarks(), isEvSlot(), ViewModeToggle() (+17 more)

### Community 136 - "barrier.rs"
Cohesion: 0.14
Nodes (8): BarrierController, GateStatus, MockClosed, MockOpen, Unknown, tcp_skeleton_never_reports_a_physical_open(), TcpRelayBarrierController, validate_gate_id()

### Community 137 - "PrivacyRequestStatus"
Cohesion: 0.50
Nodes (4): PrivacyRequestStatus, Open, Rejected, Resolved

### Community 138 - "DifferentialPrivacyOptions"
Cohesion: 0.12
Nodes (5): AccessGuard, _hostname(), _is_loopback(), AccessGuardTests, call()

### Community 139 - "PrivacyRequestType"
Cohesion: 0.50
Nodes (4): PrivacyRequestType, Delete, Info, Objection

### Community 140 - "frontend/package.json"
Cohesion: 0.06
Nodes (46): reactPlugins, reactRules, description, devDependencies, eslint@^9.39.5, @eslint/js@^9.39.5, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.5.8 (+38 more)

### Community 141 - "Bulutu güncelleme (Render hesabının sahibi yapar)"
Cohesion: 0.25
Nodes (7): 1. API servisi (`sharkpark-api-test`) her zaman `main`'den yayımlansın, 2. Ortam değişkenleri, 3. Tahmin servisi (`sharkpark-forecast`), 4. Doğrulama, Bulutu güncelleme (Render hesabının sahibi yapar), Güvenlik notu, Yerel ve bulut çalıştırma

### Community 142 - "AppDbContext"
Cohesion: 0.05
Nodes (41): AppDbContext, AuditLogs, OccupancyObservations, PrivacyRequests, Tariffs, AuditLog, Action, CreatedAt (+33 more)

### Community 143 - "tauri.conf.json"
Cohesion: 0.10
Nodes (19): app, windows, build, beforeBuildCommand, beforeDevCommand, devUrl, frontendDist, bundle (+11 more)

### Community 144 - "Skeleton.jsx"
Cohesion: 0.54
Nodes (6): Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText(), Status()

### Community 146 - "ViolationStatus"
Cohesion: 0.50
Nodes (4): ViolationStatus, FalseAlarm, Open, Resolved

### Community 147 - "simulator.py"
Cohesion: 0.19
Nodes (7): BarrierPanel(), isOpenStatus(), DesktopPlatformAdapter, canControlGate(), gateId(), getGateStatus(), openGate()

### Community 148 - "frontend.mjs"
Cohesion: 0.40
Nodes (3): child, env, frontend

### Community 149 - "ForecastService"
Cohesion: 0.08
Nodes (13): LotOutlookDto, OutlookForecastPointDto, OutlookPointDto, TypicalHourDto, ForecastService, LotContext, Now, Options (+5 more)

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

### Community 155 - "PageHeader"
Cohesion: 0.07
Nodes (60): getOpenHourlyEntries(), getPrivacyStatus(), migrateLegacyPlates(), publishDpReleases(), BlockOccupancy(), cellState(), groupByBlock(), naturalCode() (+52 more)

### Community 156 - "NasilCalisir.jsx"
Cohesion: 0.18
Nodes (8): ErrorBoundary, ErrorFallback(), VARIANTS, NasilCalisir(), Tanitim3D, Tanitim(), isLowEndDevice(), webglAvailable()

### Community 158 - "hardware/mod.rs"
Cohesion: 0.23
Nodes (11): MockBarrierController, get_gate_status(), HardwareConfig, HardwareMode, Mock, Serial, Tcp, open_gate() (+3 more)

### Community 159 - "Logs: CLI, Loki, and SDK pagination"
Cohesion: 0.12
Nodes (14): OccupancySnapshot, Disabled, EvFree, EvTotal, Free, FreeForPermitHolders, Lot, OccupancyRate (+6 more)

### Community 160 - "PlateAnonymizer"
Cohesion: 0.10
Nodes (13): DpContribution, PlateAnonymizer, KeyIsEphemeral, Mode, PlateAnonymizationMode, Delete, Hmac, PrivacyOptions (+5 more)

### Community 161 - "AuthRefreshTests"
Cohesion: 0.20
Nodes (11): getMe(), login(), register(), RegisterInput, setUnauthorizedHandler(), AuthProvider(), isTokenExpired(), loadStored() (+3 more)

### Community 162 - "credentials.rs"
Cohesion: 0.19
Nodes (8): KEYRING_LOCK, secure_clear_token(), secure_get_token(), secure_set_token(), STORE_ERROR, with_entry(), server_url(), server_urls_accept_lan_and_reject_credentials_and_non_http()

### Community 165 - "CameraTestPage.jsx"
Cohesion: 0.30
Nodes (8): agentSnapshotUrl(), agentStreamUrl(), streamBase(), CameraTestPage(), LivePreviewCard(), ModelFlag(), ServiceHealthCard(), SnapshotPreview()

### Community 166 - "OccupancyTestCard.jsx"
Cohesion: 0.32
Nodes (8): LayoutOptions(), OccupancyResult(), OccupancyTestCard(), AGENT_POLL_MS, DEFAULT_AGENT_LOT, floorLabel(), formatElapsed(), groupLayoutsByLot()

### Community 167 - "YolTarifi.jsx"
Cohesion: 0.11
Nodes (28): ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon, ACTIVE_RES, hasLocation() (+20 more)

### Community 168 - "AppException.BadRequest"
Cohesion: 0.11
Nodes (8): AdminCreatePermitRequest, CreatePermitRequest, DisabledPermitDto, PermitCheckDto, UpdatePermitRequest, PermitRules, PermitService, Now

### Community 169 - "compilerOptions"
Cohesion: 0.20
Nodes (9): compilerOptions, allowJs, checkJs, module, moduleResolution, noEmit, skipLibCheck, target (+1 more)

### Community 170 - "API contract (single source of truth)"
Cohesion: 0.12
Nodes (17): GateAgent (Entry/Exit plate recognition, multi-frame voting), OccupancyAgent (single wide-angle camera slot occupancy), API contract (single source of truth), JWT auth and roles (Driver, Operator, Admin), Driver endpoints (vehicles, reservations, sessions), 3D (three.js) / 2D SVG parking map with FPS fallback, Occupancy camera layouts per lot/floor (v3), Operator endpoints (review queue, manual entry/exit, cash payment) (+9 more)

### Community 172 - "Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme"
Cohesion: 0.11
Nodes (18): PrivacyMaintenance, 2. Tehdit modeli, 3.1 Açık, 3.3 Anahtar yönetimi, 3.4 KVKK notu, 3. Adım 1 — Mevcut açığın kapatılması, 4.1 Tanım, 4.3 Uç noktalar (+10 more)

### Community 174 - "TestDb"
Cohesion: 0.05
Nodes (17): JwtKeyProvider, Now, JwtKeyProviderTests, LotLocationTests, SharedTestSettingsTests, ManualTimeProvider, TestDb, Anonymizer (+9 more)

### Community 176 - "officeCommands.js"
Cohesion: 0.43
Nodes (7): findLot(), has(), HELP_TEXT, normalizeTr(), parseCommand(), parseFloor(), TR_MAP

### Community 179 - "Tauri masaüstü kabuğu"
Cohesion: 0.11
Nodes (14): Masaüstü operatör olayları, Donanım köprüsü, Dosya kaydetme, Geliştirme ve paketleme, Kurulum paketlerinin dağıtımı, Oturum ve kayıtlı hızlı giriş, Sunucu adresleri, Tauri masaüstü kabuğu (+6 more)

### Community 183 - "OtoparkSistemi.Api.Dtos"
Cohesion: 0.22
Nodes (3): SessionLoginRequest, OtoparkSistemi.Api.Middleware, OtoparkSistemi.Api.Controllers

### Community 186 - "RateLimitPolicies.cs"
Cohesion: 0.40
Nodes (4): FixedWindowLimitOptions, PermitLimit, WindowSeconds, RateLimitPolicies

### Community 187 - "HubConnectionRegistry"
Cohesion: 0.15
Nodes (3): HubConnectionRegistry, ParkingHub, OtoparkSistemi.Api.Hubs

### Community 189 - "tr_plate.py"
Cohesion: 0.10
Nodes (9): format_display(), levenshtein(), mask(), normalize(), split_plate(), DisplayTests, LevenshteinTests, MaskTests (+1 more)

### Community 196 - "DemoDataService.GenerateAsync"
Cohesion: 0.31
Nodes (8): browserDownload(), saveFile(), toBytes(), bridge, doc, collectChartImages(), downloadPdf(), pdfFileName()

### Community 197 - "UserRole"
Cohesion: 0.50
Nodes (4): UserRole, Admin, Driver, Operator

### Community 199 - "Step 3: Fix"
Cohesion: 0.25
Nodes (7): TypeCounts, CameraOccupied, Free, Occupied, Reserved, Sessions, Total

### Community 201 - "Setup Flow"
Cohesion: 0.22
Nodes (7): @tailwindcss/vite@^4.3.5, vite@^6.3.5, @vitejs/plugin-react@^4.5.0, CHUNK_BY_PACKAGE, @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 204 - "desktopAdapter.js"
Cohesion: 0.21
Nodes (8): SERVER_CONFIG_EVENT, createDesktopAdapter(), persist(), defaults, reportFailure(), base, loadBridge(), sound

### Community 210 - "function-triggers.md"
Cohesion: 0.29
Nodes (7): ReservationStatus, Cancelled, CheckedIn, Completed, Confirmed, Expired, PendingPayment

### Community 212 - "sdk.md"
Cohesion: 0.05
Nodes (36): ImpactTotals, MobilityImpactService, A, Now, ForecastOptions, BaseUrl, Enabled, HistoryDays (+28 more)

### Community 213 - "DiscreteLaplaceSampler"
Cohesion: 0.16
Nodes (8): DiscreteLaplaceSampler, DifferentialPrivacyOptions, BackfillDays, ContributionBound, Enabled, Epsilon, PublishDelayMinutes, DiscreteLaplaceSamplerTests

### Community 214 - "Settings"
Cohesion: 0.24
Nodes (4): get_settings(), _read_env_file(), Settings, _to_bool()

### Community 215 - "vision-service/app/schemas.py"
Cohesion: 0.10
Nodes (19): ForecastRequest, ForecastResponse, HealthResponse, _Model, Observation, Prediction, AgentInfo, CamelModel (+11 more)

### Community 218 - "DpRelease"
Cohesion: 0.13
Nodes (15): DpReleases, DpRelease, ContributionBound, CreatedAt, DayStartUtc, Epsilon, Id, LocalDate (+7 more)

### Community 219 - "Dtos.cs"
Cohesion: 0.04
Nodes (25): AbandonedSessionDto, AssignSlotRequest, CreateVehicleRequest, DpPublishResultDto, FloorDto, ImpactAssumptionsDto, ImpactDailyDto, ImpactLotDto (+17 more)

### Community 221 - "TimeProvider"
Cohesion: 0.09
Nodes (8): DataRetentionWorker, OccupancyRecorderWorker, ReservationExpiryWorker, SchemaGuard, WriteLock, FeeCalculator, PersonalDataErasure, SubscriptionErasure

### Community 222 - "AKILLI_ULASIM.md"
Cohesion: 0.17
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
Cohesion: 0.24
Nodes (9): src/api/*.js cagrilari, ParkingMap3D / introScene / carFleet 3D sahne, useParkingHub / useParkingLive hooks, api/client.js fetch sarmalayici (JWT, 401 -> cikis), AuthContext / ProtectedRoute (rol bazli), LotContext (secili otopark, akillipark_lot), Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16), ParkingMap SVG kroki (cok otopark/kat, zoom) (+1 more)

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
- **490 isolated node(s):** `Now`, `Now`, `Now`, `GoodCard`, `GoodCard` (+485 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1807 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **35 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `1. Kısaca` connect `sdk.md` to `lotScoring.ts`, `TimeProvider`?**
  _High betweenness centrality (0.377) - this node is a cross-community bridge._
- **What connects `Now`, `Now`, `Now` to the rest of the system?**
  _490 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `SlotType` be split into smaller, more focused modules?**
  _Cohesion score 0.08362369337979095 - nodes in this community are weakly interconnected._
- **Why does `useSmartGuidance()` connect `lotScoring.ts` to `useMobility.js`, `YolTarifi.jsx`, `sdk.md`?**
  _High betweenness centrality (0.373) - this node is a cross-community bridge._
- **Should `AgentManager` be split into smaller, more focused modules?**
  _Cohesion score 0.04642962092271525 - nodes in this community are weakly interconnected._
- **Why does `MobilityImpactService` connect `sdk.md` to `SlotType`, `CancellationToken`, `DateTime`, `MobilityTests`, `AppDbContext`, `TokenService.cs`, `Dtos.cs`, `TimeProvider`?**
  _High betweenness centrality (0.338) - this node is a cross-community bridge._
- **Should `api/admin.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06398390342052314 - nodes in this community are weakly interconnected._
# Graph Report - OtoparkSistemi  (2026-12-27)

## Corpus Check
- 570 files · ~312,316 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 50 file(s) not represented in the graph (top: (none) 18, .bat 17, .example 4)

## Summary
- 5648 nodes · 16155 edges · 212 communities (177 shown, 35 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 1217 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f0c00093`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DateTime
- Dashboard.jsx
- GateService.ProcessAsync
- App.jsx
- PageHeader
- TestDb
- json
- ParkingService
- VeriMahremiyeti.jsx
- MobilityImpactService
- ActionResult
- ref_vitest
- LoginThrottle
- lotScoring.ts
- SubscriptionService
- PlateTracker
- db
- domain.ts
- format.ts
- quick_login/mod.rs
- get
- PlateBadge
- BackendClient
- numpy
- Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)
- OtoparkSistemi.Api.Services
- file.rs
- compilerOptions
- Fact
- PlateReader
- ParkingMap3D.jsx
- bridge.ts
- AuthRefreshTests
- test_shared_camera.py
- BaseCameraAgent
- YoloModel
- EmailQueue
- client.ts
- with
- GateService.ProcessAsync
- convert-polycars.mjs
- typing
- ParkingLot
- ColorVehicleDetector
- react
- dp_deney.py
- GateEvent
- OtoparkSistemi çalışma kuralları
- with
- simulator.py
- ParkingSession
- MockPaymentProvider
- LotContext.jsx
- ortak.py
- AdminController
- Payment
- Panel.jsx
- introScene.js
- ParkingService
- OtoparkSistemi.Api.csproj
- plaka_okuyucu.py
- contract.ts
- veri_topla.py
- CancellationToken
- Acik ve koyu tema eksiksiz destegi
- User
- Zone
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
- User
- SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi
- Demo / Simulasyon Test Rehberi
- vite-env.d.ts
- postgres
- OtoparkSistemi.Api.Domain
- forecast-service/app/main.py
- operator.rs
- HubConnectionRegistry
- PrivacyRequest
- prefersReducedMotion
- SystemSettings
- Database schema (EF Core Entities.cs, EnsureCreated)
- GateService (entry/exit decision)
- AdminCreatePermitRequest
- http
- server.rs
- receipt.js
- hubQuerySync.js
- eslint.config.js
- InlineData
- PlateReview
- Reservation
- ColorVehicleDetector
- MobilityTests
- Dtos.cs
- EmailQueue
- hubQuerySync.js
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
- train
- Violation
- Editor
- kamera_bul.py
- fixtures.ts
- degerlendir.py
- Enums.cs
- CancellationToken
- TestDb.Dispose
- forecast-service/app/schemas.py
- Task
- ParkingView.jsx
- hardware/mod.rs
- useCameraTest.js
- access_guard.py
- devDependencies
- Bulutu güncelleme (Render hesabının sahibi yapar)
- OccupancyObservation
- tauri.conf.json
- vite.config.js
- RecognizeTestCard.jsx
- AccessControlTests
- BarrierPanel.jsx
- Helpers.cs
- degerlendir.py
- .prettierrc.json
- receipt.rs
- scripts
- desktop/package.json
- StaffReservationListTests.Uc_nokta_donemi_dogrular_ve_yalniz_personele_aciktir
- theme.js
- NasilCalisir.jsx
- TestDb.Dispose
- forecast-service/app/schemas.py
- OccupancySnapshot
- PlateAnonymizer
- DisabledPermit
- credentials.rs
- argparse
- useToast
- AdminController.UpdateSettings
- Vehicle
- routing.ts
- AuthRefreshTests
- compilerOptions
- Project agents / module distribution
- kroki_to_slots.py
- Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme
- StillImageCapture
- sys
- desktop/AGENTS.md
- CityMap.jsx
- Skeleton.jsx
- Tauri masaüstü kabuğu
- Program.cs
- OtoparkSistemi.Api.Dtos
- LotJson.Decor
- StillImageCapture
- QuickLoginBridge
- degerlendir.py
- SettingsTests
- otopark-sistemi-desktop
- desktopAdapter.js
- CorsOriginsTests
- DiscreteLaplaceSampler
- Settings
- vision-service/app/schemas.py
- DpRelease
- List
- ParkingService.GetFeeContextAsync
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
1. `AppDbContext` - 109 edges
2. `react` - 103 edges
3. `ErrorAlert()` - 81 edges
4. `PlateBadge()` - 72 edges
5. `OtoparkSistemi.Api.Services` - 71 edges
6. `PageHeader()` - 61 edges
7. `ParkingLot` - 60 edges
8. `useToast()` - 60 edges
9. `formatDateTime()` - 60 edges
10. `formatCurrency()` - 57 edges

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

## Communities (212 total, 35 thin omitted)

### Community 0 - "DateTime"
Cohesion: 0.05
Nodes (19): ReservationsController, SlotType, Disabled, Standard, DailyOccupancyDto, HourlyOccupancyDto, OccupancyReportDto, ReservationDto (+11 more)

### Community 1 - "Dashboard.jsx"
Cohesion: 0.06
Nodes (42): getFeeRules(), getPublicTariffs(), BlockOccupancy(), cellState(), groupByBlock(), naturalCode(), AnimatedNumber(), BentoCell() (+34 more)

### Community 2 - "GateService.ProcessAsync"
Cohesion: 0.08
Nodes (63): completeEvChargers(), createPermit(), createTariff(), createUser(), deleteTariff(), deleteUser(), getAdminLots(), getAuditLogs() (+55 more)

### Community 3 - "App.jsx"
Cohesion: 0.03
Nodes (99): react-dom@^19.1.0, setUnauthorizedHandler(), USER_KEY, createPrivacyRequest(), AktifAraclar, App(), CanliIzleme, CanliKamera (+91 more)

### Community 4 - "PageHeader"
Cohesion: 0.10
Nodes (41): CONNECTION_RESTORED_EVENT, getToken(), cashPayment(), getGateEvents(), manualExit(), StaffLotPicker(), StaffToolbar(), LiveBadge() (+33 more)

### Community 5 - "TestDb"
Cohesion: 0.06
Nodes (19): AccessControlTests, OwnerId, Now, LotLocationTests, PrivacyRetentionTests, ManualTimeProvider, TestDb, Anonymizer (+11 more)

### Community 6 - "json"
Cohesion: 0.06
Nodes (15): compute_slot_ratios(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotLayout, SlotObservation (+7 more)

### Community 7 - "ParkingService"
Cohesion: 0.06
Nodes (12): VisionController, AgentStatusDto, GateEventBroadcastDto, SlotDto, SummaryDto, ViolationDto, ViolationResolvedDto, AgentStatusStore (+4 more)

### Community 8 - "VeriMahremiyeti.jsx"
Cohesion: 0.11
Nodes (36): getOpenHourlyEntries(), getPrivacyStatus(), migrateLegacyPlates(), publishDpReleases(), DateRangeBar(), presetRange(), PRESETS, ReportExportButtons() (+28 more)

### Community 9 - "MobilityImpactService"
Cohesion: 0.14
Nodes (14): ImpactTotals, MobilityImpactService, A, Now, ImpactAssumptions, AvoidedSearchMinutes, Co2KgPerLiter, CruisingSpeedKmh (+6 more)

### Community 10 - "ActionResult"
Cohesion: 0.06
Nodes (8): AuthController, RefreshSessionRequest, OperatorController, DpPublishResultDto, LegacyMigrationResultDto, LoginResponse, UserDto, Passwords

### Community 11 - "ref_vitest"
Cohesion: 0.09
Nodes (23): OPERATOR_LINKS, ICONS, ToastContext, ToastItem(), ToastProvider(), setWebNotifier(), receipt, withToast() (+15 more)

### Community 12 - "LoginThrottle"
Cohesion: 0.14
Nodes (9): LoginThrottle, Entry, Failures, WindowStart, MaxFailures, Window, LoginThrottleOptions, MaxFailures (+1 more)

### Community 13 - "lotScoring.ts"
Cohesion: 0.16
Nodes (16): LOTS, ArrivalStatus, CITY_SPEED_KMH, clamp01(), COMFORT_FREE, COMFORT_FREE_LOW, DEFAULT_WEIGHTS, estimateEtaMinutes() (+8 more)

### Community 14 - "SubscriptionService"
Cohesion: 0.04
Nodes (45): AdminSubscriptionsController, SubscriptionsController, Subscriptions, Subscription, CreatedAt, EndDate, HolderName, Id (+37 more)

### Community 15 - "PlateTracker"
Cohesion: 0.06
Nodes (16): _banner(), _draw_tracks(), GateAgent, _shift(), _confidence(), PlateTracker, FakeRecognizer, VideoLoopTests (+8 more)

### Community 16 - "db"
Cohesion: 0.18
Nodes (11): container_name, environment, image, ports, restart, volumes, POSTGRES_DB, POSTGRES_PASSWORD (+3 more)

### Community 17 - "domain.ts"
Cohesion: 0.02
Nodes (90): AbandonedSessionDto, AdminUserDto, AgentHeartbeat, AgentStatusDto, AssignSlotRequest, AuditLogDto, CardDto, CreatePrivacyRequest (+82 more)

### Community 18 - "format.ts"
Cohesion: 0.04
Nodes (82): api, getLotLayout(), getSlots(), getZones(), locateVehicle(), getPaymentQuote(), pay(), PendingSubscriptions() (+74 more)

### Community 19 - "quick_login/mod.rs"
Cohesion: 0.13
Nodes (31): active_api_url(), delete_secret(), entry(), error_message(), error_messages_prefer_the_server_text(), forget_account(), hex(), index_account() (+23 more)

### Community 20 - "get"
Cohesion: 0.05
Nodes (23): _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_layouts(), config_slots(), http_error_handler(), _layout_or_error() (+15 more)

### Community 21 - "PlateBadge"
Cohesion: 0.08
Nodes (42): assignSlot(), getSlotDetail(), unassignSlot(), paySubscription(), applySubscription(), getMySubscriptions(), getSubscriptionPlans(), getSubscriptionReport() (+34 more)

### Community 22 - "BackendClient"
Cohesion: 0.10
Nodes (9): BackendClient, build_plate_event(), _error_message(), MockBackend, GateAgentTests, OccupancyAgentTests, wait_for(), BackendClientTests (+1 more)

### Community 23 - "numpy"
Cohesion: 0.05
Nodes (33): occupancy_sample(), ascii_text(), draw_car_top(), _polys(), render_background(), render_sample(), format_display(), mask() (+25 more)

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.07
Nodes (32): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+24 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.11
Nodes (4): SchemaInfo, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "file.rs"
Cohesion: 0.09
Nodes (20): ExportKind, Csv, Pdf, FORBIDDEN, MAX_EXPORT_BYTES, MAX_STEM_CHARS, payload_must_match_its_kind(), scratch() (+12 more)

### Community 27 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, checkJs, isolatedModules, jsx, lib, module, moduleDetection (+14 more)

### Community 28 - "Fact"
Cohesion: 0.12
Nodes (5): SharedTestSettings, JwtKeyProvider, FeeCalculatorTests, JwtKeyProviderTests, SharedTestSettingsTests

### Community 29 - "PlateReader"
Cohesion: 0.04
Nodes (27): _preview_base64(), utc_now_iso(), health(), occupancy_analyze(), _read_upload(), recognize(), ModelRegistry, draw_layout() (+19 more)

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.13
Nodes (29): three@^0.186.0, carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), MODEL_WEIGHTS, PAINT_TOTAL, PAINTS (+21 more)

### Community 31 - "bridge.ts"
Cohesion: 0.07
Nodes (27): AlertSoundType, AppTarget, DesktopAdapterModule, ExportKind, GateStatus, NotifyLevel, NotifyMessage, PrintResult (+19 more)

### Community 32 - "AuthRefreshTests"
Cohesion: 0.17
Nodes (7): JwtOptions, Audience, ExpiresMinutes, Issuer, Key, AuthRefreshTests, LoginSecurityTests

### Community 33 - "test_shared_camera.py"
Cohesion: 0.06
Nodes (12): _is_windows(), open_webcam(), _probe_result(), probe_webcams(), SharedWebcam, SharedWebcamReader, FakeCap, fake_open() (+4 more)

### Community 34 - "BaseCameraAgent"
Cohesion: 0.06
Nodes (11): BaseCameraAgent, is_file_source(), mask_source(), AgentManager, load_camera_config(), OccupancyAgent, lifespan(), set_agent_source() (+3 more)

### Community 35 - "YoloModel"
Cohesion: 0.12
Nodes (4): decode_yolov8_output(), letterbox(), nms(), YoloModel

### Community 36 - "EmailQueue"
Cohesion: 0.13
Nodes (14): EmailMessage, EmailOptions, ApiKey, Enabled, FromAddress, FromName, EmailQueue, Enabled (+6 more)

### Community 37 - "client.ts"
Cohesion: 0.09
Nodes (20): ApiError, ConnectionRestoredDetail, emitServerStatus(), ErrorBody, extractMessage(), HttpMethod, lastOnline, MethodOptions (+12 more)

### Community 38 - "with"
Cohesion: 0.05
Nodes (43): env, runs-on, steps, strategy, concurrency, group, needs, permissions (+35 more)

### Community 39 - "GateService.ProcessAsync"
Cohesion: 0.07
Nodes (23): GateDecision, Allowed, Denied, PendingReview, GateType, Entry, Exit, CardDto (+15 more)

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.06
Nodes (25): child, env, frontend, DEFAULT_PATTERNS, devSecretsFromEnvFile(), main(), scanForSecrets(), TEXT_EXTENSIONS (+17 more)

### Community 41 - "typing"
Cohesion: 0.05
Nodes (21): is_camera_source(), parse_source(), _dshow_device_names(), call(), release(), ensure_iriun_running(), find_iriun_exe(), iriun_running() (+13 more)

### Community 42 - "ParkingLot"
Cohesion: 0.19
Nodes (20): ForecastNowCard(), Trend(), fmt(), ModelCard(), STATE_TEXT, assumptionsDiffer(), avoidedKmPerTrip(), clockLabel() (+12 more)

### Community 43 - "ColorVehicleDetector"
Cohesion: 0.14
Nodes (9): get_settings(), _load_dotenv(), Settings, _lin_to_srgb(), load_model(), manifest(), pick_car(), render() (+1 more)

### Community 44 - "react"
Cohesion: 0.06
Nodes (72): manualEntry(), resolveReview(), resolveViolation(), evKey(), GateRow(), isToday(), RecentGateEvents(), BarrierIndicator() (+64 more)

### Community 45 - "dp_deney.py"
Cohesion: 0.11
Nodes (18): beklenen_mae(), ciz(), csv_oturumlari(), db_oturumlari(), deney(), donem_hatasi(), gecen_hafta_tahmini(), GurultuKaynagi (+10 more)

### Community 46 - "GateEvent"
Cohesion: 0.09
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
Nodes (26): ParkingSessions, ParkingSession, DailyEntryRank, EntryTime, ExitTime, Fee, Id, IsDisabledPermit (+18 more)

### Community 51 - "MockPaymentProvider"
Cohesion: 0.15
Nodes (9): CardHelper, CardInfo, IPaymentProvider, Name, MockPaymentProvider, Name, PaymentChargeRequest, PaymentProviderResult (+1 more)

### Community 52 - "LotContext.jsx"
Cohesion: 0.07
Nodes (55): generateDemoData(), getAbandoned(), getOccupancyReport(), getPermits(), getRevenueReport(), qs(), getActiveSessions(), getBackendAgents() (+47 more)

### Community 53 - "ortak.py"
Cohesion: 0.14
Nodes (14): collect(), label_for(), main(), split_items(), main(), make_single_class(), main(), write_classes() (+6 more)

### Community 54 - "AdminController"
Cohesion: 0.07
Nodes (18): AdminController, Now, Tariffs, Tariff, Id, IsActive, MaxMinutes, MinMinutes (+10 more)

### Community 55 - "Payment"
Cohesion: 0.09
Nodes (22): Payments, Payment, Amount, CardLast4, CreatedAt, CreatedBy, Id, Message (+14 more)

### Community 56 - "Panel.jsx"
Cohesion: 0.12
Nodes (32): addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits(), getMyReservations(), getMySessions() (+24 more)

### Community 57 - "introScene.js"
Cohesion: 0.15
Nodes (24): loadFleet(), clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL (+16 more)

### Community 58 - "ParkingService"
Cohesion: 0.09
Nodes (11): PrivacyController, SlotDetailDto, AuditService, ParkingService, UtcNow, PaymentService, Now, SlotAssignmentService (+3 more)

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

### Community 63 - "CancellationToken"
Cohesion: 0.08
Nodes (22): PaymentMethod, Card, Cash, ReservationPeriod, Past, Today, Upcoming, ReservationStatus (+14 more)

### Community 64 - "Acik ve koyu tema eksiksiz destegi"
Cohesion: 0.12
Nodes (13): Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css), src/components/loader/CarLoader.css, frontend index.html uygulama kabugu (+5 more)

### Community 65 - "User"
Cohesion: 0.18
Nodes (12): canUseWebGL(), HeroStage(), saveData(), sceneColors(), STEPS, applyTheme(), cssToken(), currentTheme() (+4 more)

### Community 66 - "Zone"
Cohesion: 0.17
Nodes (12): Zones, DbSeeder, LotLayouts, Zone, Code, Floor, Id, Lot (+4 more)

### Community 67 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+8 more)

### Community 68 - "SharedTestSettings"
Cohesion: 0.18
Nodes (3): ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyFilter

### Community 69 - "pandas"
Cohesion: 0.04
Nodes (43): birmingham(), main(), rapor_md(), _seri_ekle(), toplanan(), veritabani(), baseline_last(), baseline_last_week() (+35 more)

### Community 70 - "dependencies"
Cohesion: 0.07
Nodes (27): dependencies, bootstrap@^5.3.6, bootstrap-icons@^1.13.1, chart.js@^4.4.9, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, gsap@^3.13.0, leaflet@^1.9.4 (+19 more)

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
Cohesion: 0.30
Nodes (12): request(), assignAgent(), getOccupancyLayouts(), getSlotConfig(), getVisionAgents(), getVisionHealth(), opts, startAgent() (+4 more)

### Community 75 - "plateCamera.js"
Cohesion: 0.17
Nodes (21): getWebcams(), setAgentIriun(), setAgentWebcam(), PlateCameraBar(), WebcamPicker(), usePlateCameras(), entry, exit (+13 more)

### Community 76 - "pdfDocument.js"
Cohesion: 0.16
Nodes (15): jspdf@^4.2.1, jspdf-autotable@^5.0.9, pageCount(), spec, text(), buildPdf(), cell(), COLOR (+7 more)

### Community 77 - "ParkingLot"
Cohesion: 0.06
Nodes (33): ParkingLots, ParkingSlots, ParkingLot, Address, Code, CreatedAt, DecorJson, Description (+25 more)

### Community 78 - "User"
Cohesion: 0.08
Nodes (18): Users, User, CreatedAt, Email, FullName, Id, IsActive, KvkkAccepted (+10 more)

### Community 79 - "SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi"
Cohesion: 0.18
Nodes (14): Training agent (Roboflow, YOLOv8, ONNX, B1), Sayfa -> use-case eslemesi (UC-01..UC-17), Vite proxy (/api, /hubs, /vision), SharkPark Web Arayuzu (frontend README), docs/AJANLAR.md (modul/ekip dagilimi), docs/API_SOZLESMESI.md (tek dogru kaynak), backend (ASP.NET Core 10, EF Core, SignalR, JWT), Veritabani: SQLite varsayilan / PostgreSQL 17 (+6 more)

### Community 80 - "Demo / Simulasyon Test Rehberi"
Cohesion: 0.14
Nodes (18): DbSeeder.cs (GAZI cep kodlari A01-C08), Demo kameralari (6_demo_baslat.bat, cameras.demo.yaml, CAMERAS_FILE), tools/demo_uret.py demo icerik uretici, Engelli cep ihlali tespiti (A02, 06 ENG 061), Uctan uca demo senaryosu (simulator.py --scenario full-demo, 26 kontrol), Demo / Simulasyon Test Rehberi, Kamera Testi plaka tanima testi (fotograf yukleme), Plakayla giris-cikis LPR zinciri (POST /api/vision/plate-events) (+10 more)

### Community 82 - "postgres"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 83 - "OtoparkSistemi.Api.Domain"
Cohesion: 0.15
Nodes (5): LegacyMigrationResult, Total, OtoparkSistemi.Api.Dtos, OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data

### Community 84 - "forecast-service/app/main.py"
Cohesion: 0.15
Nodes (9): BarrierPanel(), isOpenStatus(), DesktopPlatformAdapter, canControlGate(), gateId(), getGateStatus(), openGate(), loadBridge() (+1 more)

### Community 85 - "operator.rs"
Cohesion: 0.06
Nodes (17): main(), Action, Kiosk, Live, ManualGate, Open, PlateSearch, build_tray() (+9 more)

### Community 86 - "HubConnectionRegistry"
Cohesion: 0.20
Nodes (3): HubConnectionRegistry, ParkingHub, OtoparkSistemi.Api.Hubs

### Community 87 - "PrivacyRequest"
Cohesion: 0.10
Nodes (20): PrivacyRequests, PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note (+12 more)

### Community 88 - "prefersReducedMotion"
Cohesion: 0.33
Nodes (7): lightSwitch(), prefersReducedMotion(), query(), hasScrollableAncestor(), initSmoothScroll(), maxScroll(), wheelPixels()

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
Nodes (12): check_server_health(), health_requires_the_service_response_instead_of_any_http_success(), mock_service(), read(), read_health(), server_url(), server_urls_accept_lan_and_reject_credentials_and_non_http(), ServerConfig (+4 more)

### Community 95 - "receipt.js"
Cohesion: 0.40
Nodes (7): buildExitReceipt(), buildPaymentReceipt(), cleanReceiptLine(), duration(), receipt(), receiptMoney(), stamp()

### Community 96 - "hubQuerySync.js"
Cohesion: 0.21
Nodes (17): APPLIERS, applyGateEvent(), applyPermitsChanged(), applyReviewQueueChanged(), applySlotsUpdated(), applySummaryUpdated(), applyViolationDetected(), applyViolationResolved() (+9 more)

### Community 97 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): reactPlugins, reactRules, @eslint/js@^9.39.5, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.5.8, globals@^17.15.0, typescript-eslint@^8.74.0, @eslint/js (+4 more)

### Community 99 - "PlateReview"
Cohesion: 0.11
Nodes (19): PlateReviews, PlateReview, CameraId, Confidence, CorrectedPlate, CreatedAt, Gate, GateEvent (+11 more)

### Community 100 - "Reservation"
Cohesion: 0.10
Nodes (20): Reservations, Reservation, Amount, CreatedAt, EndTime, Id, PaidAt, Plate (+12 more)

### Community 101 - "ColorVehicleDetector"
Cohesion: 0.14
Nodes (6): ColorVehicleDetector, VehicleDetection, FakeVehicles, DemoContentTests, _load_demo_uret(), _detect()

### Community 102 - "MobilityTests"
Cohesion: 0.22
Nodes (5): ForecastCircuit, MobilityTests, FakeHandler, Bodies, Calls

### Community 103 - "Dtos.cs"
Cohesion: 0.04
Nodes (30): UserRole, Admin, Driver, Operator, AgentHeartbeat, AssignSlotRequest, CreatePrivacyRequest, CreateUserRequest (+22 more)

### Community 104 - "EmailQueue"
Cohesion: 0.30
Nodes (8): agentSnapshotUrl(), agentStreamUrl(), streamBase(), CameraTestPage(), LivePreviewCard(), ModelFlag(), ServiceHealthCard(), SnapshotPreview()

### Community 105 - "hubQuerySync.js"
Cohesion: 0.29
Nodes (7): ForecastOptions, BaseUrl, Enabled, HistoryDays, RetryAfterSeconds, TimeoutSeconds, UtcOffsetMinutes

### Community 106 - "heroScene.js"
Cohesion: 0.22
Nodes (12): bodyBox(), CAR_POS, CAR_YAW, contactShadow(), createHeroScene(), applyLights(), loadCar(), loadGarage() (+4 more)

### Community 107 - "DisabledPermit"
Cohesion: 0.14
Nodes (14): DisabledPermits, DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate (+6 more)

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
Nodes (20): AjanOfisi, AgentScreen(), AjanOfisi(), bubbleText(), buildPersonas(), ChatLog(), CHIEF, ChiefPanel() (+12 more)

### Community 124 - "train"
Cohesion: 0.24
Nodes (12): SunucuAyarlari, HealthBadge(), SERVER_PRESETS, SunucuAyarlari(), canCheckServerHealth(), checkServerHealth(), envConfig(), getServerConfig() (+4 more)

### Community 125 - "Violation"
Cohesion: 0.09
Nodes (20): AuditLogs, Violations, AuditLog, Action, CreatedAt, Details, Id, IpAddress (+12 more)

### Community 126 - "Editor"
Cohesion: 0.30
Nodes (3): Editor, load_frame(), main()

### Community 127 - "kamera_bul.py"
Cohesion: 0.13
Nodes (15): 1. Kısaca, 2. Mimari, 3.1 Kaynaklar ve lisanslar, 3.2 Örnek veri etiketi, 3.3 Mahremiyet, 3. Veri, 4.1 Temel yöntemler ve değerlendirme, 4.2 Modeli eğitmek (+7 more)

### Community 128 - "fixtures.ts"
Cohesion: 0.31
Nodes (6): ACCOUNTS, collectErrors(), login(), Role, @playwright/test@^1.65.2, @playwright/test

### Community 129 - "degerlendir.py"
Cohesion: 0.31
Nodes (8): browserDownload(), saveFile(), toBytes(), bridge, doc, collectChartImages(), downloadPdf(), pdfFileName()

### Community 130 - "Enums.cs"
Cohesion: 0.15
Nodes (23): API_URL, getAllForecasts(), getForecastModel(), getLotForecast(), getLotOutlook(), getMobilityImpact(), postGuidance(), DEFAULT_IMPACT_DAYS (+15 more)

### Community 131 - "CancellationToken"
Cohesion: 0.06
Nodes (18): DataRetentionWorker, EmailWorker, OccupancyRecorderWorker, ReservationExpiryWorker, AdminPrivacyController, OpenDataController, AppDbContext, SchemaGuard (+10 more)

### Community 132 - "TestDb.Dispose"
Cohesion: 0.20
Nodes (9): 1. UI işinde veri, canlı akış ve 3D mantığı değişmez, 2. Animasyonlar: tek kaynak `src/utils/motion.js`, 3. Açık ve koyu tema eksiksiz desteklenir, 4. Küçük bileşenler ve modüler CSS, 5. Özellik bazlı modüller (`src/features/`), 6. Platform köprüsü, 7. Testler, Frontend kuralları (+1 more)

### Community 134 - "Task"
Cohesion: 0.07
Nodes (7): ParkingController, FeeRulesDto, LocateDto, LotSummaryDto, RecommendationDto, ZoneDto, MultiLotAndPermitTests

### Community 135 - "ParkingView.jsx"
Cohesion: 0.14
Nodes (27): BoltIcon(), EV_LABEL, EV_SHORT, evClass, EvLegendItem(), EvSlotMarks(), isEvSlot(), ViewModeToggle() (+19 more)

### Community 136 - "hardware/mod.rs"
Cohesion: 0.14
Nodes (8): BarrierController, GateStatus, MockClosed, MockOpen, Unknown, tcp_skeleton_never_reports_a_physical_open(), TcpRelayBarrierController, validate_gate_id()

### Community 137 - "useCameraTest.js"
Cohesion: 0.19
Nodes (16): analyzeOccupancy(), getOccupancySample(), AgentTable(), ToggleButton(), AgentTarget(), LayoutOptions(), OccupancyResult(), OccupancyTestCard() (+8 more)

### Community 138 - "access_guard.py"
Cohesion: 0.12
Nodes (5): AccessGuard, _hostname(), _is_loopback(), AccessGuardTests, call()

### Community 140 - "devDependencies"
Cohesion: 0.07
Nodes (38): @gsap/react@^2.1.2, @tanstack/react-query-devtools@^5.108.4, description, devDependencies, eslint@^9.39.5, jsdom@^31.0.1, openapi-typescript@^7.13.0, prettier@^3.10.1 (+30 more)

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

### Community 145 - "RecognizeTestCard.jsx"
Cohesion: 0.27
Nodes (7): recognizePlate(), FilePicker(), RecognizeTestCard(), useRecognizeTest(), Klasör şablonu, `src/features/` — özellik bazlı modüller, Yeni bir sayfayı bölme adımları

### Community 146 - "AccessControlTests"
Cohesion: 0.43
Nodes (6): ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon

### Community 147 - "BarrierPanel.jsx"
Cohesion: 0.43
Nodes (6): playAlertSound(), playAlertSound(), isSoundOn(), playAlert(), SOUND_KEY, TONES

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
Cohesion: 0.15
Nodes (22): ImpactCalculator(), ImpactSummary(), ImpactTrendChart(), MODES, LotOutlookCard(), ENDPOINTS, OpenDataCard(), PipelineStrip() (+14 more)

### Community 156 - "NasilCalisir.jsx"
Cohesion: 0.18
Nodes (8): ErrorBoundary, ErrorFallback(), VARIANTS, NasilCalisir(), Tanitim3D, Tanitim(), isLowEndDevice(), webglAvailable()

### Community 157 - "TestDb.Dispose"
Cohesion: 0.42
Nodes (4): ImpactAssumptionsDto, ImpactDailyDto, ImpactLotDto, ImpactSummaryDto

### Community 158 - "forecast-service/app/schemas.py"
Cohesion: 0.23
Nodes (11): MockBarrierController, get_gate_status(), HardwareConfig, HardwareMode, Mock, Serial, Tcp, open_gate() (+3 more)

### Community 159 - "OccupancySnapshot"
Cohesion: 0.05
Nodes (35): OccupancySnapshot, Disabled, EvFree, EvTotal, Free, FreeForPermitHolders, Lot, OccupancyRate (+27 more)

### Community 160 - "PlateAnonymizer"
Cohesion: 0.11
Nodes (10): PlateAnonymizer, KeyIsEphemeral, Mode, PlateAnonymizationMode, Delete, Hmac, PrivacyOptions, Mode (+2 more)

### Community 161 - "DisabledPermit"
Cohesion: 0.25
Nodes (7): getMe(), login(), register(), RegisterInput, LoginResponse, RegisterRequest, UserDto

### Community 162 - "credentials.rs"
Cohesion: 0.22
Nodes (6): KEYRING_LOCK, secure_clear_token(), secure_get_token(), secure_set_token(), STORE_ERROR, with_entry()

### Community 163 - "argparse"
Cohesion: 0.25
Nodes (4): _has_test(), main(), main(), verify()

### Community 166 - "Vehicle"
Cohesion: 0.18
Nodes (10): Vehicles, Vehicle, CreatedAt, Id, Nickname, Plate, User, UserId (+2 more)

### Community 167 - "routing.ts"
Cohesion: 0.12
Nodes (26): ArrivalForecast(), STATUS, ACTIVE_RES, hasLocation(), YolTarifi(), arrivalStatus(), methodLabel(), capitalize() (+18 more)

### Community 168 - "AuthRefreshTests"
Cohesion: 0.05
Nodes (19): PermitsController, PermitStatus, Approved, Pending, Rejected, Revoked, AdminCreatePermitRequest, CreatePermitRequest (+11 more)

### Community 169 - "compilerOptions"
Cohesion: 0.20
Nodes (9): compilerOptions, allowJs, checkJs, module, moduleResolution, noEmit, skipLibCheck, target (+1 more)

### Community 170 - "Project agents / module distribution"
Cohesion: 0.08
Nodes (30): AgentStatusStore, Backend xUnit tests (SQLite in-memory), DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService (+22 more)

### Community 171 - "kroki_to_slots.py"
Cohesion: 0.27
Nodes (6): build_layouts(), fetch_json(), floor_tag(), main(), parse_args(), write_layout()

### Community 172 - "Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme"
Cohesion: 0.11
Nodes (20): DpContribution, 2. Tehdit modeli, 3.1 Açık, 3.2 Düzeltme, 3.3 Anahtar yönetimi, 3.4 KVKK notu, 3. Adım 1 — Mevcut açığın kapatılması, 4.1 Tanım (+12 more)

### Community 174 - "sys"
Cohesion: 0.47
Nodes (4): download_roboflow(), extract_zip(), main(), summarize()

### Community 176 - "CityMap.jsx"
Cohesion: 0.43
Nodes (7): findLot(), has(), HELP_TEXT, normalizeTr(), parseCommand(), parseFloor(), TR_MAP

### Community 177 - "Skeleton.jsx"
Cohesion: 0.54
Nodes (6): Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText(), Status()

### Community 179 - "Tauri masaüstü kabuğu"
Cohesion: 0.09
Nodes (18): Masaüstü operatör olayları, Donanım köprüsü, Dosya kaydetme, Geliştirme ve paketleme, Kurulum paketlerinin dağıtımı, Oturum ve kayıtlı hızlı giriş, Sunucu adresleri, Tauri masaüstü kabuğu (+10 more)

### Community 183 - "OtoparkSistemi.Api.Dtos"
Cohesion: 0.21
Nodes (3): SessionLoginRequest, OtoparkSistemi.Api.Middleware, OtoparkSistemi.Api.Controllers

### Community 186 - "StillImageCapture"
Cohesion: 0.40
Nodes (4): FixedWindowLimitOptions, PermitLimit, WindowSeconds, RateLimitPolicies

### Community 188 - "QuickLoginBridge"
Cohesion: 0.29
Nodes (7): SavedQuickLogin(), QuickLoginBridge, canQuickLogin(), quickLoginApi(), quickLoginForget(), quickLoginList(), quickLoginSignIn()

### Community 189 - "degerlendir.py"
Cohesion: 0.15
Nodes (12): char_accuracy(), main(), print_summary(), read_label_csv(), run_char_test(), run_detection_test(), run_end_to_end(), summarize() (+4 more)

### Community 204 - "desktopAdapter.js"
Cohesion: 0.21
Nodes (8): SERVER_CONFIG_EVENT, createDesktopAdapter(), persist(), defaults, reportFailure(), base, loadBridge(), sound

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

### Community 219 - "List"
Cohesion: 0.07
Nodes (15): MobilityController, ForecastDto, LotOutlookDto, OutlookForecastPointDto, OutlookPointDto, TypicalHourDto, ForecastService, LotContext (+7 more)

### Community 221 - "ParkingService.GetFeeContextAsync"
Cohesion: 0.10
Nodes (8): ReportsController, PaymentsController, SessionsController, VehiclesController, AbandonedSessionDto, PaymentQuoteDto, SessionDto, FeeContext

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
- **506 isolated node(s):** `Driver`, `Operator`, `Admin`, `Entry`, `Exit` (+501 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1813 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **35 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `1. Kısaca` connect `kamera_bul.py` to `MobilityImpactService`, `Enums.cs`, `CancellationToken`?**
  _High betweenness centrality (0.411) - this node is a cross-community bridge._
- **What connects `Driver`, `Operator`, `Admin` to the rest of the system?**
  _506 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DateTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05286006128702758 - nodes in this community are weakly interconnected._
- **Why does `useSmartGuidance()` connect `Enums.cs` to `lotScoring.ts`, `kamera_bul.py`, `routing.ts`?**
  _High betweenness centrality (0.409) - this node is a cross-community bridge._
- **Should `Dashboard.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.062206572769953054 - nodes in this community are weakly interconnected._
- **Why does `MobilityImpactService` connect `MobilityImpactService` to `DateTime`, `ParkingService`, `OtoparkSistemi.Api.Domain`, `kamera_bul.py`, `CancellationToken`, `degerlendir.py`, `TestDb.Dispose`, `AuthRefreshTests`, `List`?**
  _High betweenness centrality (0.359) - this node is a cross-community bridge._
- **Should `GateService.ProcessAsync` be split into smaller, more focused modules?**
  _Cohesion score 0.07728474875110197 - nodes in this community are weakly interconnected._
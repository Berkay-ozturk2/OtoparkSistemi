# Graph Report - clean  (2026-12-25)

## Corpus Check
- 541 files · ~302,752 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 47 file(s) not represented in the graph (top: (none) 18, .bat 15, .example 4)

## Summary
- 5439 nodes · 15414 edges · 201 communities (167 shown, 34 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 1075 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f29c593c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DateTime
- PlateTracker
- CanliIzleme.jsx
- App.jsx
- AccessControlTests
- occupancy.py
- ref_vitest
- ParkingService
- VeriMahremiyeti.jsx
- Task
- CancellationToken
- PlateBadge
- LoginThrottle
- lotScoring.ts
- PaymentService.PayAsync
- .update
- db
- domain.ts
- ColorVehicleDetector
- quick_login/mod.rs
- vision-service/app/main.py
- ErrorAlert
- BackendClient
- cv2
- Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)
- OtoparkSistemi.Api.Services
- file.rs
- compilerOptions
- test_layouts.py
- test_image.py
- ParkingMap3D.jsx
- bridge.ts
- format.ts
- shared_camera.py
- FeeCalculator (pure fee calculation)
- Loading
- AppException.NotFound
- client.ts
- with
- GateService
- convert-polycars.mjs
- yolo_backend.py
- mobility/utils.js
- StillImageCapture
- OnayKuyrugu.jsx
- dp_deney.py
- GateEvent
- OtoparkSistemi çalışma kuralları
- with
- FullDemoScenario
- ParkingSession
- MockPaymentProvider
- CanliOperasyon.jsx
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
- main.jsx
- logic.rs
- karakter_okuma
- cameras
- vision.js
- plateCamera.js
- pdfDocument.js
- ParkingLot
- TokenService
- SharkPark - Goruntu Isleme Destekli Akilli Otopark Sistemi
- Demo / Simulasyon Test Rehberi
- vite-env.d.ts
- postgres
- degerlendir.py
- tariffHistory.js
- operator.rs
- HubConnectionRegistry
- PrivacyRequest
- AuthRefreshTests
- SystemSettings
- Database schema (EF Core Entities.cs, EnsureCreated)
- GateService (entry/exit decision)
- AdminCreatePermitRequest
- http
- server.rs
- receipt.js
- kroki_to_slots.py
- Violation
- InlineData
- PlateReview
- Reservation
- Subscription
- useOccupancyTest.js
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
- Vehicle
- DisabledPermit
- Editor
- Akıllı Ulaşım (Konu 1): doluluk tahmini, akıllı yönlendirme ve tahmini etki
- fixtures.ts
- LoginSecurityTests
- queries/mobility.js
- Zone
- Frontend kuralları
- DemoDataService.GenerateAsync
- Giris.jsx
- ParkingView.jsx
- barrier.rs
- OccupancyTestCard.jsx
- AppException.Unauthorized
- JwtOptions
- frontend/package.json
- Bulutu güncelleme (Render hesabının sahibi yapar)
- AppDbContext.OnModelCreating
- tauri.conf.json
- BlockOccupancy.jsx
- sys
- CorsOriginsTests
- ForecastService
- .prettierrc.json
- receipt.rs
- scripts
- desktop/package.json
- MobilityPage.jsx
- NasilCalisir.jsx
- hardware/mod.rs
- PlateAnonymizer
- auth.ts
- credentials.rs
- PrivacyMaintenance.cs
- SnapshotPreview
- YolTarifi.jsx
- AppException.BadRequest
- compilerOptions
- API contract (single source of truth)
- Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme
- VisionApiKeyAttribute
- desktop/AGENTS.md
- officeCommands.js
- Skeleton.jsx
- Tauri masaüstü kabuğu
- Program.cs
- OtoparkSistemi.Api.Dtos
- RateLimitPolicies.cs
- tr_plate.py
- SettingsTests
- otopark-sistemi-desktop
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
- Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)
- frontend
- services
- healthcheck

## God Nodes (most connected - your core abstractions)
1. `AppDbContext` - 109 edges
2. `react` - 101 edges
3. `ErrorAlert()` - 79 edges
4. `PlateBadge()` - 66 edges
5. `OtoparkSistemi.Api.Services` - 63 edges
6. `ParkingLot` - 60 edges
7. `useToast()` - 60 edges
8. `PageHeader()` - 59 edges
9. `ParkingSession` - 55 edges
10. `ParkingService` - 54 edges

## Surprising Connections (you probably didn't know these)
- `1. API servisi (`sharkpark-api-test`) her zaman `main`'den yayımlansın` --references--> `SchemaGuard`  [INFERRED]
  docs/BULUT.md → backend/src/OtoparkSistemi.Api/Data/SchemaGuard.cs
- `Sözleşme sınırları ve masaüstü davranışı` --references--> `GateEvent`  [INFERRED]
  docs/desktop-api-notes.md → backend/src/OtoparkSistemi.Api/Domain/Entities.cs
- `dp_deney.py — Konu 3: ε – hata deneyi` --references--> `DpReleaseService`  [INFERRED]
  analytics/README.md → backend/src/OtoparkSistemi.Api/Services/Privacy/DpReleaseService.cs
- `2. Tehdit modeli` --references--> `mask()`  [INFERRED]
  docs/MAHREMIYET.md → vision-service/app/pipeline/tr_plate.py
- `4.2 Yayın tasarımı` --references--> `DataRetentionWorker`  [INFERRED]
  docs/MAHREMIYET.md → backend/src/OtoparkSistemi.Api/BackgroundServices/DataRetentionWorker.cs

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

## Communities (201 total, 34 thin omitted)

### Community 0 - "DateTime"
Cohesion: 0.06
Nodes (24): ReportsController, ReservationsController, SlotType, Disabled, Standard, CreateReservationRequest, DailyOccupancyDto, HourlyOccupancyDto (+16 more)

### Community 1 - "PlateTracker"
Cohesion: 0.03
Nodes (29): BaseCameraAgent, is_camera_source(), is_file_source(), mask_source(), parse_source(), NamedCamera, parse_named_source(), resolve_index() (+21 more)

### Community 2 - "CanliIzleme.jsx"
Cohesion: 0.07
Nodes (61): completeEvChargers(), updateLot(), updateSlot(), cashPayment(), manualExit(), resolveViolation(), TerkEdilmis, EvCompliance() (+53 more)

### Community 3 - "App.jsx"
Cohesion: 0.09
Nodes (36): createUser(), deleteUser(), getUsers(), updateUser(), createPrivacyRequest(), AktifAraclar, App(), CanliIzleme (+28 more)

### Community 4 - "AccessControlTests"
Cohesion: 0.12
Nodes (6): SessionsController, VehicleDto, VehicleOwnerDto, VehicleOwnership, AccessControlTests, OwnerId

### Community 5 - "occupancy.py"
Cohesion: 0.07
Nodes (16): compute_slot_ratios(), draw_layout(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotLayout (+8 more)

### Community 6 - "ref_vitest"
Cohesion: 0.07
Nodes (29): @testing-library/jest-dom@^8.0.0, @testing-library/react@^16.3.3, @testing-library/user-event@^14.6.14, HISTORY_PREVIEW, ToastItem(), ToastProvider(), initPlatform(), registerDesktopAdapter() (+21 more)

### Community 7 - "ParkingService"
Cohesion: 0.05
Nodes (22): ViolationStatus, FalseAlarm, Open, Resolved, AgentStatusDto, GateEventBroadcastDto, LayoutZoneDto, LotLayoutDto (+14 more)

### Community 8 - "VeriMahremiyeti.jsx"
Cohesion: 0.10
Nodes (38): getOpenHourlyEntries(), getPrivacyStatus(), getRevenueReport(), migrateLegacyPlates(), publishDpReleases(), DolulukRaporu, GelirRaporu, VeriMahremiyeti (+30 more)

### Community 9 - "Task"
Cohesion: 0.06
Nodes (16): GateType, Entry, Exit, GateDecisionResponse, PlateEventRequest, GateInput, EvChargingTests, GateServiceTests (+8 more)

### Community 10 - "CancellationToken"
Cohesion: 0.04
Nodes (22): AdminController, Now, RefreshSessionRequest, PaymentsController, MobilityController, OperatorController, ParkingController, AdminPrivacyController (+14 more)

### Community 11 - "PlateBadge"
Cohesion: 0.07
Nodes (61): assignSlot(), checkPermit(), getSlotDetail(), getVehicleOwners(), manualEntry(), resolveReview(), setVehicleVerified(), unassignSlot() (+53 more)

### Community 12 - "LoginThrottle"
Cohesion: 0.14
Nodes (9): LoginThrottle, Entry, Failures, WindowStart, MaxFailures, Window, LoginThrottleOptions, MaxFailures (+1 more)

### Community 13 - "lotScoring.ts"
Cohesion: 0.14
Nodes (24): postGuidance(), STATUS, roundTo100(), useSmartGuidance(), LOTS, ArrivalStatus, arrivalStatus(), bestLot() (+16 more)

### Community 14 - "PaymentService.PayAsync"
Cohesion: 0.07
Nodes (18): AdminSubscriptionsController, WriteLock, SubscriptionPlan, Monthly, Yearly, CardDto, CreateSubscriptionRequest, PayRequest (+10 more)

### Community 15 - ".update"
Cohesion: 0.10
Nodes (6): _banner(), _draw_tracks(), _shift(), _confidence(), R(), TrackerTests

### Community 16 - "db"
Cohesion: 0.18
Nodes (11): container_name, environment, image, ports, restart, volumes, POSTGRES_DB, POSTGRES_PASSWORD (+3 more)

### Community 17 - "domain.ts"
Cohesion: 0.02
Nodes (90): AbandonedSessionDto, AdminUserDto, AgentHeartbeat, AgentStatusDto, AssignSlotRequest, AuditLogDto, CardDto, CreatePrivacyRequest (+82 more)

### Community 18 - "ColorVehicleDetector"
Cohesion: 0.10
Nodes (6): ColorVehicleDetector, VehicleDetection, FakeVehicles, DemoContentTests, _load_demo_uret(), _detect()

### Community 19 - "quick_login/mod.rs"
Cohesion: 0.12
Nodes (33): decode_index(), normalize_email(), active_api_url(), delete_secret(), entry(), error_message(), error_messages_prefer_the_server_text(), forget_account() (+25 more)

### Community 20 - "vision-service/app/main.py"
Cohesion: 0.07
Nodes (17): _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_slots(), health(), http_error_handler(), lifespan() (+9 more)

### Community 21 - "ErrorAlert"
Cohesion: 0.07
Nodes (51): getPaymentQuote(), pay(), paySubscription(), applySubscription(), getMySubscriptions(), getSubscriptionPlans(), updateSubscription(), withdrawSubscription() (+43 more)

### Community 22 - "BackendClient"
Cohesion: 0.10
Nodes (9): BackendClient, build_plate_event(), _error_message(), utc_now_iso(), MockBackend, do_POST(), _json(), OccupancyAgentTests (+1 more)

### Community 23 - "cv2"
Cohesion: 0.12
Nodes (23): format_display(), DisplayTests, assign_cars(), _barrier_cabinet(), build_schedule(), car_sprite(), draw_barrier(), draw_car_front() (+15 more)

### Community 24 - "Plaka okuma hatti (detect, crop, OCR, preprocess variants, TR fix)"
Cohesion: 0.07
Nodes (33): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+25 more)

### Community 25 - "OtoparkSistemi.Api.Services"
Cohesion: 0.14
Nodes (5): OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "file.rs"
Cohesion: 0.09
Nodes (20): ExportKind, Csv, Pdf, FORBIDDEN, MAX_EXPORT_BYTES, MAX_STEM_CHARS, payload_must_match_its_kind(), scratch() (+12 more)

### Community 27 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, checkJs, isolatedModules, jsx, lib, module, moduleDetection (+14 more)

### Community 28 - "test_layouts.py"
Cohesion: 0.06
Nodes (16): config_layouts(), _layout_or_error(), LayoutEntry, LayoutNotFound, LayoutRegistry, _lot_from_id(), ascii_text(), draw_car_top() (+8 more)

### Community 29 - "test_image.py"
Cohesion: 0.04
Nodes (22): occupancy_analyze(), _read_upload(), recognize(), auto_device(), limit_cpu_threads(), nvidia_gpu_present(), PlateReader, to_plate_result() (+14 more)

### Community 30 - "ParkingMap3D.jsx"
Cohesion: 0.13
Nodes (29): three@^0.186.0, carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), MODEL_WEIGHTS, PAINT_TOTAL, PAINTS (+21 more)

### Community 31 - "bridge.ts"
Cohesion: 0.06
Nodes (43): SunucuAyarlari, BarrierPanel(), isOpenStatus(), HealthBadge(), SERVER_PRESETS, SunucuAyarlari(), AlertSoundType, AppTarget (+35 more)

### Community 32 - "format.ts"
Cohesion: 0.05
Nodes (80): createPermit(), getPrivacyRequests(), updatePermit(), updatePrivacyRequest(), addVehicle(), applyPermit(), cancelReservation(), createReservation() (+72 more)

### Community 33 - "shared_camera.py"
Cohesion: 0.04
Nodes (26): _dshow_device_names(), call(), release(), ensure_iriun_running(), find_iriun_exe(), iriun_running(), list_video_devices(), is_image_file() (+18 more)

### Community 34 - "FeeCalculator (pure fee calculation)"
Cohesion: 0.29
Nodes (6): Backend xUnit tests (SQLite in-memory), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, POST /api/payments/pay (Mock iyzico sandbox)

### Community 35 - "Loading"
Cohesion: 0.10
Nodes (29): getFeeRules(), locateVehicle(), HomeHero(), RecommendationActions(), CarLoader(), SPOKES, Wheel(), Loading() (+21 more)

### Community 36 - "AppException.NotFound"
Cohesion: 0.18
Nodes (7): AssignSlotRequest, SlotDetailDto, AppException, StatusCode, SlotAssignmentService, UtcNow, SlotAssignmentTests

### Community 37 - "client.ts"
Cohesion: 0.08
Nodes (22): API_URL, ApiError, ConnectionRestoredDetail, emitServerStatus(), ErrorBody, extractMessage(), HttpMethod, lastOnline (+14 more)

### Community 38 - "with"
Cohesion: 0.05
Nodes (43): env, runs-on, steps, strategy, concurrency, group, needs, permissions (+35 more)

### Community 39 - "GateService"
Cohesion: 0.11
Nodes (10): GateDecision, Allowed, Denied, PendingReview, GateEventDto, SessionDto, GateService, Outcome (+2 more)

### Community 40 - "convert-polycars.mjs"
Cohesion: 0.06
Nodes (27): child, env, frontend, openapi-typescript@^7.13.0, DEFAULT_PATTERNS, devSecretsFromEnvFile(), main(), scanForSecrets() (+19 more)

### Community 41 - "yolo_backend.py"
Cohesion: 0.13
Nodes (4): decode_yolov8_output(), letterbox(), nms(), YoloModel

### Community 42 - "mobility/utils.js"
Cohesion: 0.21
Nodes (18): AkilliUlasim, pickAssumptions(), useMobility(), assumptionsDiffer(), avoidedKmPerTrip(), clockLabel(), co2ToLiters(), dailySeries() (+10 more)

### Community 44 - "OnayKuyrugu.jsx"
Cohesion: 0.11
Nodes (26): CONNECTION_RESTORED_EVENT, getToken(), OnayKuyrugu, ReviewQueueList(), useNow(), OnayKuyrugu(), subscribeServerConfig(), queryClient (+18 more)

### Community 45 - "dp_deney.py"
Cohesion: 0.06
Nodes (27): beklenen_mae(), ciz(), csv_oturumlari(), db_oturumlari(), deney(), donem_hatasi(), gecen_hafta_tahmini(), GurultuKaynagi (+19 more)

### Community 46 - "GateEvent"
Cohesion: 0.09
Nodes (23): GateEvents, GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee (+15 more)

### Community 47 - "OtoparkSistemi çalışma kuralları"
Cohesion: 0.40
Nodes (4): Doğrulama, graphify, Mimari, OtoparkSistemi çalışma kuralları

### Community 48 - "with"
Cohesion: 0.07
Nodes (37): runs-on, steps, run, name, runs-on, steps, defaults, name (+29 more)

### Community 49 - "FullDemoScenario"
Cohesion: 0.10
Nodes (7): FullDemoScenario, garble(), Http, LotState, now_iso(), random_plate(), Simulator

### Community 50 - "ParkingSession"
Cohesion: 0.09
Nodes (22): ParkingSessions, ParkingSession, DailyEntryRank, EntryTime, ExitTime, Fee, Id, IsDisabledPermit (+14 more)

### Community 51 - "MockPaymentProvider"
Cohesion: 0.15
Nodes (9): CardHelper, CardInfo, IPaymentProvider, Name, MockPaymentProvider, Name, PaymentChargeRequest, PaymentProviderResult (+1 more)

### Community 52 - "CanliOperasyon.jsx"
Cohesion: 0.06
Nodes (77): createTariff(), deleteTariff(), generateDemoData(), getAbandoned(), getAdminLots(), getAuditLogs(), getOccupancyReport(), getPermits() (+69 more)

### Community 53 - "ortak.py"
Cohesion: 0.19
Nodes (10): main(), make_single_class(), main(), write_classes(), copy_to_vision(), find_split_dir(), fix_data_yaml(), load_yaml() (+2 more)

### Community 54 - "argparse"
Cohesion: 0.14
Nodes (9): collect(), label_for(), main(), split_items(), _has_test(), main(), main(), verify() (+1 more)

### Community 55 - "Payment"
Cohesion: 0.09
Nodes (22): Payments, Payment, Amount, CardLast4, CreatedAt, CreatedBy, Id, Message (+14 more)

### Community 56 - "react"
Cohesion: 0.04
Nodes (64): evKey(), GateRow(), isToday(), RecentGateEvents(), AnimatedNumber(), BrandLogo(), LiveLotCard(), OccupancyRing() (+56 more)

### Community 57 - "introScene.js"
Cohesion: 0.15
Nodes (24): loadFleet(), clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL (+16 more)

### Community 58 - "OccupancySnapshot"
Cohesion: 0.05
Nodes (35): OccupancySnapshot, Disabled, EvFree, EvTotal, Free, FreeForPermitHolders, Lot, OccupancyRate (+27 more)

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
Cohesion: 0.09
Nodes (22): PaymentMethod, Card, Cash, ReservationStatus, Cancelled, CheckedIn, Completed, Confirmed (+14 more)

### Community 64 - "Acik ve koyu tema eksiksiz destegi"
Cohesion: 0.13
Nodes (11): Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css), src/components/loader/CarLoader.css, frontend index.html uygulama kabugu (+3 more)

### Community 65 - "theme.js"
Cohesion: 0.15
Nodes (19): canUseWebGL(), HeroStage(), saveData(), sceneColors(), MODES, TypicalDayChart(), peakHour(), applyTheme() (+11 more)

### Community 66 - "User"
Cohesion: 0.14
Nodes (14): Users, User, CreatedAt, Email, FullName, Id, IsActive, KvkkAccepted (+6 more)

### Community 67 - "cameras"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+8 more)

### Community 68 - "SharedTestSettings"
Cohesion: 0.14
Nodes (4): SharedTestSettings, ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyFilter

### Community 69 - "numpy"
Cohesion: 0.03
Nodes (43): birmingham(), main(), rapor_md(), _seri_ekle(), toplanan(), veritabani(), baseline_last(), baseline_last_week() (+35 more)

### Community 70 - "main.jsx"
Cohesion: 0.05
Nodes (37): dependencies, bootstrap@^5.3.6, bootstrap-icons@^1.13.1, chart.js@^4.4.9, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, gsap@^3.13.0, @gsap/react@^2.1.2 (+29 more)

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
Cohesion: 0.24
Nodes (18): request(), assignAgent(), getOccupancyLayouts(), getSlotConfig(), getVisionAgents(), getVisionHealth(), getWebcams(), opts (+10 more)

### Community 75 - "plateCamera.js"
Cohesion: 0.24
Nodes (14): WebcamPicker(), entry, exit, occ, isCameraActive(), isCameraRunning(), isIriunSource(), isPlateCamera() (+6 more)

### Community 76 - "pdfDocument.js"
Cohesion: 0.11
Nodes (23): jspdf@^4.2.1, jspdf-autotable@^5.0.9, browserDownload(), saveFile(), toBytes(), bridge, doc, pageCount() (+15 more)

### Community 77 - "ParkingLot"
Cohesion: 0.10
Nodes (18): ParkingLots, ParkingLot, Address, Code, CreatedAt, DecorJson, Description, FloorsJson (+10 more)

### Community 78 - "TokenService"
Cohesion: 0.19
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

### Community 83 - "degerlendir.py"
Cohesion: 0.15
Nodes (12): char_accuracy(), main(), print_summary(), read_label_csv(), run_char_test(), run_detection_test(), run_end_to_end(), summarize() (+4 more)

### Community 85 - "operator.rs"
Cohesion: 0.07
Nodes (17): main(), Action, Kiosk, Live, ManualGate, Open, PlateSearch, build_tray() (+9 more)

### Community 86 - "HubConnectionRegistry"
Cohesion: 0.15
Nodes (3): HubConnectionRegistry, ParkingHub, OtoparkSistemi.Api.Hubs

### Community 87 - "PrivacyRequest"
Cohesion: 0.10
Nodes (20): PrivacyRequests, PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note (+12 more)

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
Cohesion: 0.24
Nodes (6): build_layouts(), fetch_json(), floor_tag(), main(), parse_args(), write_layout()

### Community 97 - "Violation"
Cohesion: 0.17
Nodes (12): Violations, Violation, DetectedAt, Id, Lot, LotId, Note, ResolvedAt (+4 more)

### Community 98 - "InlineData"
Cohesion: 0.14
Nodes (4): Now, FeeCalculatorTests, PlateHelperTests, Now

### Community 99 - "PlateReview"
Cohesion: 0.11
Nodes (19): PlateReviews, PlateReview, CameraId, Confidence, CorrectedPlate, CreatedAt, Gate, GateEvent (+11 more)

### Community 100 - "Reservation"
Cohesion: 0.10
Nodes (20): Reservations, Reservation, Amount, CreatedAt, EndTime, Id, PaidAt, Plate (+12 more)

### Community 101 - "Subscription"
Cohesion: 0.10
Nodes (20): Subscriptions, Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId (+12 more)

### Community 103 - "useOccupancyTest.js"
Cohesion: 0.32
Nodes (6): analyzeOccupancy(), getOccupancySample(), useOccupancyTest(), Klasör şablonu, `src/features/` — özellik bazlı modüller, Yeni bir sayfayı bölme adımları

### Community 104 - "hubQuerySync.js"
Cohesion: 0.21
Nodes (16): APPLIERS, applyGateEvent(), applyPermitsChanged(), applyReviewQueueChanged(), applySlotsUpdated(), applySummaryUpdated(), applyViolationDetected(), applyViolationResolved() (+8 more)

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
Cohesion: 0.12
Nodes (16): ParkingSlots, ParkingSlot, Code, Confidence, HasCharger, Id, IsActive, IsOccupied (+8 more)

### Community 123 - "AjanOfisi.jsx"
Cohesion: 0.19
Nodes (20): AjanOfisi, AgentScreen(), AjanOfisi(), bubbleText(), buildPersonas(), ChatLog(), CHIEF, ChiefPanel() (+12 more)

### Community 124 - "Vehicle"
Cohesion: 0.18
Nodes (10): Vehicles, Vehicle, CreatedAt, Id, Nickname, Plate, User, UserId (+2 more)

### Community 125 - "DisabledPermit"
Cohesion: 0.14
Nodes (14): DisabledPermits, DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate (+6 more)

### Community 126 - "Editor"
Cohesion: 0.30
Nodes (3): Editor, load_frame(), main()

### Community 127 - "Akıllı Ulaşım (Konu 1): doluluk tahmini, akıllı yönlendirme ve tahmini etki"
Cohesion: 0.14
Nodes (14): 2. Mimari, 3.1 Kaynaklar ve lisanslar, 3.2 Örnek veri etiketi, 3.3 Mahremiyet, 3. Veri, 4.1 Temel yöntemler ve değerlendirme, 4.2 Modeli eğitmek, 4. Model (+6 more)

### Community 128 - "fixtures.ts"
Cohesion: 0.31
Nodes (6): ACCOUNTS, collectErrors(), login(), Role, @playwright/test@^1.65.2, @playwright/test

### Community 130 - "queries/mobility.js"
Cohesion: 0.24
Nodes (12): getAllForecasts(), getForecastModel(), getLotForecast(), getLotOutlook(), getMobilityImpact(), FORECAST_STALE_MS, useAllForecasts(), useForecastModel() (+4 more)

### Community 131 - "Zone"
Cohesion: 0.15
Nodes (12): Zones, DbSeeder, LotLayouts, Zone, Code, Floor, Id, Lot (+4 more)

### Community 132 - "Frontend kuralları"
Cohesion: 0.20
Nodes (9): 1. UI işinde veri, canlı akış ve 3D mantığı değişmez, 2. Animasyonlar: tek kaynak `src/utils/motion.js`, 3. Açık ve koyu tema eksiksiz desteklenir, 4. Küçük bileşenler ve modüler CSS, 5. Özellik bazlı modüller (`src/features/`), 6. Platform köprüsü, 7. Testler, Frontend kuralları (+1 more)

### Community 134 - "Giris.jsx"
Cohesion: 0.09
Nodes (26): setUnauthorizedHandler(), AuthProvider(), isTokenExpired(), loadStored(), canAccessPath(), MaybeRole, ROLES, SavedQuickLogin() (+18 more)

### Community 135 - "ParkingView.jsx"
Cohesion: 0.12
Nodes (29): BoltIcon(), EV_LABEL, EV_SHORT, evClass, EvLegendItem(), EvSlotMarks(), isEvSlot(), ViewModeToggle() (+21 more)

### Community 136 - "barrier.rs"
Cohesion: 0.14
Nodes (8): BarrierController, GateStatus, MockClosed, MockOpen, Unknown, tcp_skeleton_never_reports_a_physical_open(), TcpRelayBarrierController, validate_gate_id()

### Community 137 - "OccupancyTestCard.jsx"
Cohesion: 0.28
Nodes (9): FilePicker(), LayoutOptions(), OccupancyResult(), OccupancyTestCard(), AGENT_POLL_MS, DEFAULT_AGENT_LOT, floorLabel(), formatElapsed() (+1 more)

### Community 139 - "JwtOptions"
Cohesion: 0.40
Nodes (5): JwtOptions, Audience, ExpiresMinutes, Issuer, Key

### Community 140 - "frontend/package.json"
Cohesion: 0.06
Nodes (47): reactPlugins, reactRules, description, devDependencies, eslint@^9.39.5, @eslint/js@^9.39.5, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.5.8 (+39 more)

### Community 141 - "Bulutu güncelleme (Render hesabının sahibi yapar)"
Cohesion: 0.25
Nodes (7): 1. API servisi (`sharkpark-api-test`) her zaman `main`'den yayımlansın, 2. Ortam değişkenleri, 3. Tahmin servisi (`sharkpark-forecast`), 4. Doğrulama, Bulutu güncelleme (Render hesabının sahibi yapar), Güvenlik notu, Yerel ve bulut çalıştırma

### Community 142 - "AppDbContext.OnModelCreating"
Cohesion: 0.07
Nodes (27): AuditLogs, OccupancyObservations, Tariffs, AuditLog, Action, CreatedAt, Details, Id (+19 more)

### Community 143 - "tauri.conf.json"
Cohesion: 0.10
Nodes (19): app, windows, build, beforeBuildCommand, beforeDevCommand, devUrl, frontendDist, bundle (+11 more)

### Community 144 - "BlockOccupancy.jsx"
Cohesion: 0.70
Nodes (4): BlockOccupancy(), cellState(), groupByBlock(), naturalCode()

### Community 145 - "sys"
Cohesion: 0.47
Nodes (4): download_roboflow(), extract_zip(), main(), summarize()

### Community 149 - "ForecastService"
Cohesion: 0.07
Nodes (16): ForecastDto, LotOutlookDto, OutlookForecastPointDto, OutlookPointDto, TypicalHourDto, FeeCalculator, ForecastCircuit, ForecastService (+8 more)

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

### Community 155 - "MobilityPage.jsx"
Cohesion: 0.13
Nodes (21): ForecastNowCard(), Trend(), ImpactCalculator(), ImpactSummary(), ImpactTrendChart(), LotOutlookCard(), fmt(), ModelCard() (+13 more)

### Community 156 - "NasilCalisir.jsx"
Cohesion: 0.13
Nodes (12): ErrorBoundary, ErrorFallback(), VARIANTS, NasilCalisir(), Tanitim3D, Tanitim(), prefersReducedMotion(), query() (+4 more)

### Community 158 - "hardware/mod.rs"
Cohesion: 0.23
Nodes (11): MockBarrierController, get_gate_status(), HardwareConfig, HardwareMode, Mock, Serial, Tcp, open_gate() (+3 more)

### Community 160 - "PlateAnonymizer"
Cohesion: 0.11
Nodes (10): PlateAnonymizer, KeyIsEphemeral, Mode, PlateAnonymizationMode, Delete, Hmac, PrivacyOptions, Mode (+2 more)

### Community 161 - "auth.ts"
Cohesion: 0.25
Nodes (7): getMe(), login(), register(), RegisterInput, LoginResponse, RegisterRequest, UserDto

### Community 162 - "credentials.rs"
Cohesion: 0.19
Nodes (8): KEYRING_LOCK, secure_clear_token(), secure_get_token(), secure_set_token(), STORE_ERROR, with_entry(), server_url(), server_urls_accept_lan_and_reject_credentials_and_non_http()

### Community 165 - "SnapshotPreview"
Cohesion: 0.48
Nodes (5): agentSnapshotUrl(), agentStreamUrl(), streamBase(), LivePreviewCard(), SnapshotPreview()

### Community 167 - "YolTarifi.jsx"
Cohesion: 0.11
Nodes (30): ArrivalForecast(), ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon, ACTIVE_RES (+22 more)

### Community 168 - "AppException.BadRequest"
Cohesion: 0.09
Nodes (15): PermitStatus, Approved, Pending, Rejected, Revoked, AdminCreatePermitRequest, CreatePermitRequest, DisabledPermitDto (+7 more)

### Community 169 - "compilerOptions"
Cohesion: 0.20
Nodes (9): compilerOptions, allowJs, checkJs, module, moduleResolution, noEmit, skipLibCheck, target (+1 more)

### Community 170 - "API contract (single source of truth)"
Cohesion: 0.10
Nodes (24): AgentStatusStore, DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), ReportService, ReservationService, Project agents / module distribution, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting) (+16 more)

### Community 172 - "Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme"
Cohesion: 0.11
Nodes (20): DpContribution, 2. Tehdit modeli, 3.1 Açık, 3.2 Düzeltme, 3.3 Anahtar yönetimi, 3.4 KVKK notu, 3. Adım 1 — Mevcut açığın kapatılması, 4.1 Tanım (+12 more)

### Community 176 - "officeCommands.js"
Cohesion: 0.43
Nodes (7): findLot(), has(), HELP_TEXT, normalizeTr(), parseCommand(), parseFloor(), TR_MAP

### Community 177 - "Skeleton.jsx"
Cohesion: 0.54
Nodes (6): Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText(), Status()

### Community 179 - "Tauri masaüstü kabuğu"
Cohesion: 0.09
Nodes (18): Masaüstü operatör olayları, Donanım köprüsü, Dosya kaydetme, Geliştirme ve paketleme, Kurulum paketlerinin dağıtımı, Oturum ve kayıtlı hızlı giriş, Sunucu adresleri, Tauri masaüstü kabuğu (+10 more)

### Community 181 - "Program.cs"
Cohesion: 0.09
Nodes (3): SchemaInfo, Money, TurkeyTime

### Community 183 - "OtoparkSistemi.Api.Dtos"
Cohesion: 0.23
Nodes (4): SessionLoginRequest, OtoparkSistemi.Api.Middleware, OtoparkSistemi.Api.Dtos, OtoparkSistemi.Api.Controllers

### Community 186 - "RateLimitPolicies.cs"
Cohesion: 0.40
Nodes (4): FixedWindowLimitOptions, PermitLimit, WindowSeconds, RateLimitPolicies

### Community 189 - "tr_plate.py"
Cohesion: 0.07
Nodes (13): candidates(), _convert(), correct(), is_valid(), iter_all_city_codes(), mask(), normalize(), PlateCorrection (+5 more)

### Community 204 - "desktopAdapter.js"
Cohesion: 0.19
Nodes (8): SERVER_CONFIG_EVENT, createDesktopAdapter(), persist(), defaults, reportFailure(), base, loadBridge(), sound

### Community 213 - "DiscreteLaplaceSampler"
Cohesion: 0.13
Nodes (10): OpenHourlyEntriesDto, DiscreteLaplaceSampler, DifferentialPrivacyOptions, BackfillDays, ContributionBound, Enabled, Epsilon, PublishDelayMinutes (+2 more)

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
Cohesion: 0.03
Nodes (38): AbandonedSessionDto, AgentHeartbeat, AuditLogDto, CreatePrivacyRequest, CreateUserRequest, CreateVehicleRequest, FloorDto, GuidanceRequest (+30 more)

### Community 221 - "AppDbContext"
Cohesion: 0.04
Nodes (31): DataRetentionWorker, OccupancyRecorderWorker, ReservationExpiryWorker, AuthController, PrivacyController, VehiclesController, PermitsController, OpenDataController (+23 more)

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
Cohesion: 0.22
Nodes (9): BACKEND_URL, VISION_API_KEY, vision, build, container_name, depends_on, environment, ports (+1 more)

### Community 238 - "backend"
Cohesion: 0.25
Nodes (8): build, container_name, depends_on, ports, profiles, condition, db, backend

### Community 240 - "environment"
Cohesion: 0.29
Nodes (7): environment, ConnectionStrings__PostgreSQL, Cors__Origins__0, Database__Provider, Forecast__BaseUrl, Privacy__PlateHmacKey, Urls

### Community 241 - "Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)"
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
- **489 isolated node(s):** `Now`, `Id`, `FullName`, `Email`, `Phone` (+484 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1783 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **34 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `1. Kısaca` connect `Dtos.cs` to `lotScoring.ts`, `AppDbContext`, `Akıllı Ulaşım (Konu 1): doluluk tahmini, akıllı yönlendirme ve tahmini etki`?**
  _High betweenness centrality (0.386) - this node is a cross-community bridge._
- **What connects `Now`, `Id`, `FullName` to the rest of the system?**
  _489 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DateTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06073871409028728 - nodes in this community are weakly interconnected._
- **Why does `useSmartGuidance()` connect `lotScoring.ts` to `queries/mobility.js`, `Dtos.cs`, `YolTarifi.jsx`?**
  _High betweenness centrality (0.382) - this node is a cross-community bridge._
- **Should `PlateTracker` be split into smaller, more focused modules?**
  _Cohesion score 0.03457172342621259 - nodes in this community are weakly interconnected._
- **Why does `MobilityImpactService` connect `Dtos.cs` to `DateTime`, `ForecastService.cs`, `ImpactAssumptions`, `CancellationToken`, `AppDbContext`?**
  _High betweenness centrality (0.337) - this node is a cross-community bridge._
- **Should `CanliIzleme.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06922675026123302 - nodes in this community are weakly interconnected._
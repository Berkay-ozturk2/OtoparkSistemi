# Graph Report - OtoparkSistemi  (2026-12-02)

## Corpus Check
- 358 files · ~211,500 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 30 file(s) not represented in the graph (top: (none) 12, .bat 11, .example 2)

## Summary
- 3638 nodes · 10344 edges · 143 communities (119 shown, 24 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 713 edges (avg confidence: 0.86)
- Token cost: 438,806 input · 0 output

## Graph Freshness
- Built from commit: `ea1432c5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DateTime
- Task
- BaseCameraAgent
- OCR Karakter Okuma
- AjanOfisi.jsx
- occupancy.py
- queries/admin.js
- CancellationToken
- useToast
- TestDb.TestDb
- Engelli İzin Servisi
- PlateBadge
- IRealtimeNotifier
- format.ts
- Abonelik Servisi
- Plaka Oylama
- Docker Compose Servisleri
- domain.ts
- YolTarifi.jsx
- ModelRegistry
- main.py
- main.jsx
- Backend İstemcisi
- cv2
- Vision ve Eğitim Belgeleri
- C# Namespace Bağımlılıkları
- Dashboard.jsx
- compilerOptions
- Kroki Düzen Kayıt Defteri
- GateService.ProcessAsync
- 3D Otopark Haritası
- bridge.js
- AgentManager
- SharedWebcamReader
- API Sözleşmesi Belgeleri
- EF Veri Modeli
- Navbar.jsx
- NasilCalisir.jsx
- AuthController.Login
- Seed ve Kroki Düzenleri
- Polycar Palet Dönüştürücü
- 3D Tanıtım Sahnesi
- ParkingView.jsx
- client.ts
- hubQuerySync.js
- DB Şema ve Arka Plan İşleri
- Giriş Olayı Varlığı
- Otopark Varlığı ve JSON
- useAuth
- simulator.py
- Park Oturumu Varlığı
- MockPaymentProviderTests.Charge
- AppException
- sys
- PrivacyRequest
- Ödeme Varlığı
- Plaka İnceleme Varlığı
- Rezervasyon Varlığı
- OccupancySnapshot
- Proje ve Çözüm Dosyaları
- Kullanıcı Varlığı
- contract.ts
- JWT Token Servisi
- Vision Şemaları
- Frontend UI Kuralları
- theme.js
- heroScene.js
- Demo Kamera Ayarları
- Hata ve API Anahtarı Ara Katmanı
- Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)
- package.json
- prefersReducedMotion
- Veri Seti Tanımları
- Kamera Ayarları
- Loading
- İhlal Varlığı
- Helpers.cs
- Park Yeri Varlığı
- AuditService.LogAsync
- Proje Genel Bakış
- Demo Test Rehberi
- vite-env.d.ts
- Postgres Compose
- Engelli İzin Varlığı
- qs
- Sistem Ayarları
- Program ve SignalR Hub
- motion.js
- AbandonedSessionDto
- json
- Şema ve Seed Belgeleri
- Çoklu Otopark ve Engelli Kuralları
- AdminCreatePermitRequest
- Başlatma Profilleri
- DemoDataService.GenerateAsync
- vision.js
- useParkingHub.js
- OccupancyTestCard.jsx
- App.jsx
- Editor
- ErrorAlert
- .__init__
- ZoneState
- FeeCalculatorTests
- AuthProvider
- Dashboard.jsx
- FeeCalculator (pure fee calculation)
- DataRetentionWorker
- Marka Wordmark Görseli
- graphify Kuralları
- CanliIzleme.jsx
- Favicon
- OtoparkSistemi.Api.Dtos
- Denetim Servisi (belge)
- .NET 8 Düşürme
- RealtimeNotifier (belge)
- Rezervasyon Süre İşçisi
- TokenService (belge)
- Frontend Utils (belge)
- Seed Giriş Hesapları
- Layout.jsx
- eslint.config.js
- menuConfig.js
- TypeCounts
- Subscription
- fixtures.ts
- vite.config.js
- SnapshotPreview.jsx
- vitest
- AuthContext.jsx
- CityMap.jsx
- FeeCalculator.Calculate
- AgentTarget.jsx
- `src/features/` — özellik bazlı modüller
- DbSeeder
- devDependencies
- .prettierrc.json
- scripts
- officeCommands.js

## God Nodes (most connected - your core abstractions)
1. `react` - 77 edges
2. `AppDbContext` - 74 edges
3. `ErrorAlert()` - 62 edges
4. `PlateBadge()` - 50 edges
5. `PageHeader()` - 49 edges
6. `ParkingLot` - 47 edges
7. `ParkingService` - 46 edges
8. `useLot()` - 46 edges
9. `useToast()` - 45 edges
10. `Loading()` - 44 edges

## Surprising Connections (you probably didn't know these)
- `ParkingMap SVG kroki (cok otopark/kat, zoom)` --semantically_similar_to--> `ParkingMap3D / introScene / carFleet 3D sahne`  [INFERRED] [semantically similar]
  frontend/README.md → CLAUDE.md
- `Engelli cep ihlali tespiti (A02, 06 ENG 061)` --conceptually_related_to--> `Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)`  [INFERRED]
  docs/DEMO_TEST_REHBERI.md → frontend/README.md
- `Training agent (Roboflow, YOLOv8, ONNX, B1)` --semantically_similar_to--> `training (Roboflow TR veri setleri, YOLOv8 egitim, ONNX, degerlendir.py)`  [INFERRED] [semantically similar]
  docs/AJANLAR.md → README.md
- `Kurallar` --references--> `useToast()`  [INFERRED]
  frontend/src/features/README.md → frontend/src/components/Toast.jsx
- ``src/features/` — özellik bazlı modüller` --references--> `useCameraTest()`  [INFERRED]
  frontend/src/features/README.md → frontend/src/features/operator/camera-test/hooks/useCameraTest.js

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

## Communities (143 total, 24 thin omitted)

### Community 0 - "DateTime"
Cohesion: 0.05
Nodes (32): ReportsController, SlotType, Disabled, Standard, AbandonedSessionDto, AuditLogDto, DailyOccupancyDto, FloorDto (+24 more)

### Community 1 - "Task"
Cohesion: 0.08
Nodes (13): GateType, Entry, Exit, CardDto, CreateReservationRequest, PayRequest, GateInput, GateServiceTests (+5 more)

### Community 2 - "BaseCameraAgent"
Cohesion: 0.07
Nodes (8): BaseCameraAgent, is_file_source(), mask_source(), parse_source(), is_image_file(), StillImageCapture, SourceTests, StillImageTests

### Community 3 - "OCR Karakter Okuma"
Cohesion: 0.09
Nodes (10): assemble_characters(), choose_best(), group_lines(), OcrResult, preprocess_variants(), score_candidate(), AssembleTests, char_det() (+2 more)

### Community 4 - "AjanOfisi.jsx"
Cohesion: 0.19
Nodes (19): AjanOfisi, AjanOfisi(), bubbleText(), buildPersonas(), ChatLog(), CHIEF, ChiefPanel(), floorLabel() (+11 more)

### Community 5 - "occupancy.py"
Cohesion: 0.08
Nodes (14): compute_slot_ratios(), evaluate_slots(), footprint(), iou(), Slot, SlotLayout, SlotObservation, SlotSmoother (+6 more)

### Community 6 - "queries/admin.js"
Cohesion: 0.11
Nodes (37): getAbandoned(), getAuditLogs(), getOccupancyReport(), getPermits(), getRevenueReport(), getMySessions(), getActiveSessions(), getBackendAgents() (+29 more)

### Community 7 - "CancellationToken"
Cohesion: 0.07
Nodes (15): AdminController, Now, ParkingController, PermitsController, AdminUserDto, DisabledPermitDto, LotSummaryDto, PermitCheckDto (+7 more)

### Community 8 - "useToast"
Cohesion: 0.07
Nodes (53): createPermit(), createTariff(), createUser(), deleteTariff(), deleteUser(), generateDemoData(), getAdminLots(), getPrivacyRequests() (+45 more)

### Community 9 - "TestDb.TestDb"
Cohesion: 0.06
Nodes (22): AuthController, PaymentsController, PrivacyController, ReservationsController, SessionsController, VehiclesController, AdminSubscriptionsController, AuditService (+14 more)

### Community 10 - "Engelli İzin Servisi"
Cohesion: 0.09
Nodes (14): PermitStatus, Approved, Pending, Rejected, Revoked, AdminCreatePermitRequest, CreatePermitRequest, CreateVehicleRequest (+6 more)

### Community 11 - "PlateBadge"
Cohesion: 0.09
Nodes (51): assignSlot(), cashPayment(), checkPermit(), getGateEvents(), getSlotDetail(), manualEntry(), manualExit(), resolveReview() (+43 more)

### Community 12 - "IRealtimeNotifier"
Cohesion: 0.05
Nodes (23): VisionController, ViolationStatus, FalseAlarm, Open, Resolved, AgentHeartbeat, AgentStatusDto, HeartbeatRequest (+15 more)

### Community 13 - "format.ts"
Cohesion: 0.06
Nodes (54): addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits(), getMyReservations(), getMyVehicles() (+46 more)

### Community 14 - "Abonelik Servisi"
Cohesion: 0.08
Nodes (16): SubscriptionsController, SubscriptionPlan, Monthly, Yearly, CreateSubscriptionRequest, SubscriptionDto, SubscriptionReportDto, SubscriptionReportMonthDto (+8 more)

### Community 15 - "Plaka Oylama"
Cohesion: 0.10
Nodes (13): _banner(), GateAgent, PlateVoter, Reading, VoteResult, FakeRecognizer, GateAgentTests, VideoLoopTests (+5 more)

### Community 16 - "Docker Compose Servisleri"
Cohesion: 0.04
Nodes (47): build, container_name, depends_on, environment, ports, profiles, condition, container_name (+39 more)

### Community 17 - "domain.ts"
Cohesion: 0.02
Nodes (87): AdminUserDto, AgentHeartbeat, AgentStatusDto, AssignSlotRequest, AuditLogDto, CardDto, CreatePrivacyRequest, CreateReservationRequest (+79 more)

### Community 18 - "YolTarifi.jsx"
Cohesion: 0.14
Nodes (22): ACTIVE_RES, hasLocation(), YolTarifi(), capitalize(), CurrentPosition, DEMO_STARTS, DemoStart, fetchRoute() (+14 more)

### Community 19 - "ModelRegistry"
Cohesion: 0.04
Nodes (23): _is_windows(), open_webcam(), _cuda_available(), BaseOcr, build_ocr(), EasyOcrEngine, load_char_classes(), NullOcr (+15 more)

### Community 20 - "main.py"
Cohesion: 0.05
Nodes (31): utc_now_iso(), get_settings(), _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_slots(), health() (+23 more)

### Community 21 - "main.jsx"
Cohesion: 0.18
Nodes (7): ToastItem(), ToastProvider(), LotProvider(), renderApp(), splash, APP_TARGET, setWebNotifier()

### Community 22 - "Backend İstemcisi"
Cohesion: 0.12
Nodes (7): BackendClient, build_plate_event(), _error_message(), MockBackend, OccupancyAgentTests, BackendClientTests, ApiTests

### Community 23 - "cv2"
Cohesion: 0.06
Nodes (36): ascii_text(), draw_car_top(), _polys(), render_background(), render_sample(), format_display(), levenshtein(), normalize() (+28 more)

### Community 24 - "Vision ve Eğitim Belgeleri"
Cohesion: 0.07
Nodes (32): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+24 more)

### Community 25 - "C# Namespace Bağımlılıkları"
Cohesion: 0.18
Nodes (5): OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "Dashboard.jsx"
Cohesion: 0.12
Nodes (28): applySubscription(), getMySubscriptions(), getSubscriptionPlans(), getSubscriptionReport(), updateSubscription(), withdrawSubscription(), Abonelikler, QUICK_REASONS (+20 more)

### Community 27 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, checkJs, isolatedModules, jsx, lib, module, moduleDetection (+14 more)

### Community 28 - "Kroki Düzen Kayıt Defteri"
Cohesion: 0.11
Nodes (8): config_layouts(), LayoutEntry, LayoutRegistry, _lot_from_id(), KrokiToolTests, RegistryTests, SampleSceneTests, _tool()

### Community 29 - "GateService.ProcessAsync"
Cohesion: 0.09
Nodes (13): OperatorController, GateDecision, Allowed, Denied, PendingReview, GateDecisionResponse, GateEventBroadcastDto, ManualPlateRequest (+5 more)

### Community 30 - "3D Otopark Haritası"
Cohesion: 0.13
Nodes (29): three@^0.186.0, carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), loadFleet(), MODEL_WEIGHTS, PAINT_TOTAL (+21 more)

### Community 31 - "bridge.js"
Cohesion: 0.07
Nodes (26): AlertSoundType, AppTarget, DesktopAdapterModule, desktopModules, DesktopPlatformAdapter, emitConfigChange(), envConfig(), getServerConfig() (+18 more)

### Community 32 - "AgentManager"
Cohesion: 0.04
Nodes (19): AgentManager, load_camera_config(), OccupancyAgent, _read_env_file(), Settings, _to_bool(), lifespan(), ModelRegistry (+11 more)

### Community 33 - "SharedWebcamReader"
Cohesion: 0.09
Nodes (4): SharedWebcam, SharedWebcamReader, FakeCap, SharedWebcamTests

### Community 34 - "API Sözleşmesi Belgeleri"
Cohesion: 0.10
Nodes (24): AgentStatusStore, DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), ReportService, ReservationService, Project agents / module distribution, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting) (+16 more)

### Community 35 - "EF Veri Modeli"
Cohesion: 0.08
Nodes (24): AuditLogs, Tariffs, Vehicles, AuditLog, Action, CreatedAt, Details, Id (+16 more)

### Community 36 - "Navbar.jsx"
Cohesion: 0.16
Nodes (19): BrandLogo(), CountBadge(), buildMenu(), groupBadgeTotal(), userInitials(), DrawerLink(), MobileDrawer(), panel (+11 more)

### Community 37 - "NasilCalisir.jsx"
Cohesion: 0.15
Nodes (12): ErrorBoundary, ErrorFallback(), VARIANTS, Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText() (+4 more)

### Community 38 - "AuthController.Login"
Cohesion: 0.10
Nodes (10): UserRole, Admin, Driver, Operator, CreateUserRequest, LoginRequest, LoginResponse, RegisterRequest (+2 more)

### Community 39 - "Seed ve Kroki Düzenleri"
Cohesion: 0.18
Nodes (11): Zones, LotLayouts, Zone, Code, Floor, Id, Lot, LotId (+3 more)

### Community 40 - "Polycar Palet Dönüştürücü"
Cohesion: 0.08
Nodes (15): CARS, decodePng(), findPalette(), flatten(), here, HEROES, loader, manifest (+7 more)

### Community 41 - "3D Tanıtım Sahnesi"
Cohesion: 0.16
Nodes (23): clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL, HERO_PLATE (+15 more)

### Community 42 - "ParkingView.jsx"
Cohesion: 0.14
Nodes (23): ViewModeToggle(), CarShape(), clamp(), Decor(), fallbackDecor(), isDisabledSlot(), ParkingMap(), ROW_Y (+15 more)

### Community 43 - "client.ts"
Cohesion: 0.12
Nodes (13): API_URL, ApiError, ConnectionRestoredDetail, ErrorBody, HttpMethod, lastOnline, MethodOptions, RequestOptions (+5 more)

### Community 44 - "hubQuerySync.js"
Cohesion: 0.21
Nodes (17): APPLIERS, applyGateEvent(), applyPermitsChanged(), applyReviewQueueChanged(), applySlotsUpdated(), applySummaryUpdated(), applyViolationDetected(), applyViolationResolved() (+9 more)

### Community 46 - "Giriş Olayı Varlığı"
Cohesion: 0.08
Nodes (23): GateEvents, GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee (+15 more)

### Community 47 - "Otopark Varlığı ve JSON"
Cohesion: 0.12
Nodes (17): ParkingLots, ParkingLot, Address, Code, CreatedAt, DecorJson, Description, FloorsJson (+9 more)

### Community 48 - "useAuth"
Cohesion: 0.18
Nodes (18): App(), DesktopHome(), NotFound(), useAuth(), ProtectedRoute(), canAccessPath(), homePathForRole(), MaybeRole (+10 more)

### Community 49 - "simulator.py"
Cohesion: 0.06
Nodes (16): candidates(), _convert(), correct(), is_valid(), iter_all_city_codes(), PlateCorrection, CorrectionTests, ValidityTests (+8 more)

### Community 50 - "Park Oturumu Varlığı"
Cohesion: 0.08
Nodes (24): ParkingSessions, ParkingSession, EntryTime, ExitTime, Fee, Id, IsDisabledPermit, IsManualEntry (+16 more)

### Community 51 - "MockPaymentProviderTests.Charge"
Cohesion: 0.16
Nodes (7): CardHelper, CardInfo, MockPaymentProvider, Name, PaymentChargeRequest, PaymentProviderResult, MockPaymentProviderTests

### Community 52 - "AppException"
Cohesion: 0.17
Nodes (7): AssignSlotRequest, SlotDetailDto, AppException, StatusCode, SlotAssignmentService, UtcNow, SlotAssignmentTests

### Community 53 - "sys"
Cohesion: 0.06
Nodes (38): collect(), label_for(), main(), split_items(), char_accuracy(), main(), print_summary(), read_label_csv() (+30 more)

### Community 54 - "PrivacyRequest"
Cohesion: 0.10
Nodes (20): PrivacyRequests, PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note (+12 more)

### Community 55 - "Ödeme Varlığı"
Cohesion: 0.09
Nodes (22): Payments, Payment, Amount, CardLast4, CreatedAt, CreatedBy, Id, Message (+14 more)

### Community 56 - "Plaka İnceleme Varlığı"
Cohesion: 0.11
Nodes (19): PlateReviews, PlateReview, CameraId, Confidence, CorrectedPlate, CreatedAt, Gate, GateEvent (+11 more)

### Community 57 - "Rezervasyon Varlığı"
Cohesion: 0.08
Nodes (26): Reservations, Reservation, Amount, CreatedAt, EndTime, Id, PaidAt, Plate (+18 more)

### Community 58 - "OccupancySnapshot"
Cohesion: 0.12
Nodes (13): OccupancySnapshot, Disabled, Free, FreeForPermitHolders, Lot, OccupancyRate, Occupied, Reserved (+5 more)

### Community 59 - "Proje ve Çözüm Dosyaları"
Cohesion: 0.12
Nodes (15): net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), BCrypt.Net-Next (4.0.3), Microsoft.AspNetCore.Authentication.JwtBearer (10.0.0), Microsoft.EntityFrameworkCore (10.0.0), Microsoft.EntityFrameworkCore.Design (10.0.0) (+7 more)

### Community 60 - "Kullanıcı Varlığı"
Cohesion: 0.14
Nodes (14): Users, User, CreatedAt, Email, FullName, Id, IsActive, KvkkAccepted (+6 more)

### Community 61 - "contract.ts"
Cohesion: 0.15
Nodes (12): components, $defs, operations, paths, webhooks, Assert, Check, DeepLoose (+4 more)

### Community 62 - "JWT Token Servisi"
Cohesion: 0.12
Nodes (7): ClaimsPrincipalExtensions, JwtOptions, Audience, ExpiresMinutes, Issuer, Key, TokenService

### Community 63 - "Vision Şemaları"
Cohesion: 0.18
Nodes (12): AgentInfo, CamelModel, ErrorResponse, HealthResponse, LayoutSummary, ModelsHealth, OccupancyAnalyzeResponse, OccupancyPayload (+4 more)

### Community 64 - "Frontend UI Kuralları"
Cohesion: 0.13
Nodes (11): Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css), src/components/loader/CarLoader.css, frontend index.html uygulama kabugu (+3 more)

### Community 65 - "theme.js"
Cohesion: 0.17
Nodes (14): canUseWebGL(), HeroStage(), saveData(), sceneColors(), applyTheme(), cssToken(), currentTheme(), DEFAULT_THEME (+6 more)

### Community 66 - "heroScene.js"
Cohesion: 0.21
Nodes (13): bodyBox(), CAR_POS, CAR_YAW, contactShadow(), createHeroScene(), applyLights(), loadCar(), loadGarage() (+5 more)

### Community 67 - "Demo Kamera Ayarları"
Cohesion: 0.11
Nodes (17): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+9 more)

### Community 68 - "Hata ve API Anahtarı Ara Katmanı"
Cohesion: 0.15
Nodes (4): ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyFilter, OtoparkSistemi.Api.Middleware

### Community 69 - "Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)"
Cohesion: 0.22
Nodes (10): src/api/*.js cagrilari, ParkingMap3D / introScene / carFleet 3D sahne, useParkingHub / useParkingLive hooks, api/client.js fetch sarmalayici (JWT, 401 -> cikis), AuthContext / ProtectedRoute (rol bazli), LotContext (secili otopark, akillipark_lot), Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16), ParkingMap SVG kroki (cok otopark/kat, zoom) (+2 more)

### Community 70 - "package.json"
Cohesion: 0.06
Nodes (40): dependencies, bootstrap@^5.3.6, bootstrap-icons@^1.13.1, chart.js@^4.4.9, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, gsap@^3.13.0, @gsap/react@^2.1.2 (+32 more)

### Community 71 - "prefersReducedMotion"
Cohesion: 0.24
Nodes (9): cardColor(), PanelBody(), RingMenu(), prefersReducedMotion(), query(), hasScrollableAncestor(), initSmoothScroll(), maxScroll() (+1 more)

### Community 72 - "Veri Seti Tanımları"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 73 - "Kamera Ayarları"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 74 - "Loading"
Cohesion: 0.17
Nodes (15): page(), CarLoader(), SPOKES, Wheel(), Loading(), ModelFlag(), ServiceHealthCard(), DisabledSlotToggle() (+7 more)

### Community 75 - "İhlal Varlığı"
Cohesion: 0.17
Nodes (12): Violations, Violation, DetectedAt, Id, Lot, LotId, Note, ResolvedAt (+4 more)

### Community 76 - "Helpers.cs"
Cohesion: 0.14
Nodes (4): VisionApiKeyAttribute, Money, Passwords, TurkeyTime

### Community 77 - "Park Yeri Varlığı"
Cohesion: 0.13
Nodes (15): ParkingSlots, ParkingSlot, Code, Confidence, Id, IsActive, IsOccupied, MapH (+7 more)

### Community 78 - "AuditService.LogAsync"
Cohesion: 0.15
Nodes (4): CreatePrivacyRequest, PrivacyRequestDto, ReservationDto, UpdatePrivacyRequest

### Community 79 - "Proje Genel Bakış"
Cohesion: 0.18
Nodes (14): Training agent (Roboflow, YOLOv8, ONNX, B1), Sayfa -> use-case eslemesi (UC-01..UC-17), Vite proxy (/api, /hubs, /vision), SharkPark Web Arayuzu (frontend README), docs/AJANLAR.md (modul/ekip dagilimi), docs/API_SOZLESMESI.md (tek dogru kaynak), backend (ASP.NET Core 10, EF Core, SignalR, JWT), Veritabani: SQLite varsayilan / PostgreSQL 17 (+6 more)

### Community 80 - "Demo Test Rehberi"
Cohesion: 0.16
Nodes (15): DbSeeder.cs (GAZI cep kodlari A01-C08), Demo kameralari (6_demo_baslat.bat, cameras.demo.yaml, CAMERAS_FILE), tools/demo_uret.py demo icerik uretici, Engelli cep ihlali tespiti (A02, 06 ENG 061), Uctan uca demo senaryosu (simulator.py --scenario full-demo, 26 kontrol), Demo / Simulasyon Test Rehberi, Kamera Testi plaka tanima testi (fotograf yukleme), Plakayla giris-cikis LPR zinciri (POST /api/vision/plate-events) (+7 more)

### Community 82 - "Postgres Compose"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 83 - "Engelli İzin Varlığı"
Cohesion: 0.14
Nodes (14): DisabledPermits, DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate (+6 more)

### Community 84 - "qs"
Cohesion: 0.22
Nodes (17): qs(), getLotLayout(), getLots(), getPublicTariffs(), getRecommendation(), getSlots(), getSummary(), getZones() (+9 more)

### Community 85 - "Sistem Ayarları"
Cohesion: 0.15
Nodes (13): Settings, SystemSettings, AbandonedThresholdHours, ConfidenceThreshold, DailyMaxFee, DataRetentionDays, FreeMinutes, GracePeriodMinutes (+5 more)

### Community 86 - "Program ve SignalR Hub"
Cohesion: 0.15
Nodes (3): SchemaInfo, ParkingHub, OtoparkSistemi.Api.Hubs

### Community 87 - "motion.js"
Cohesion: 0.08
Nodes (29): evKey(), GateRow(), isToday(), RecentGateEvents(), AnimatedNumber(), HomeHero(), LiveLotCard(), OccupancyRing() (+21 more)

### Community 89 - "json"
Cohesion: 0.16
Nodes (8): _lin_to_srgb(), load_model(), manifest(), pick_car(), render(), _srgb_to_lin(), load_frame(), main()

### Community 90 - "Şema ve Seed Belgeleri"
Cohesion: 0.17
Nodes (11): AppDbContext (UTC converters), DbSeeder + LotLayouts.Row (map generation), LotHelpers (LotDefaults.DefaultLotCode = GAZI), SchemaGuard (old schema detection), Seed lots (GAZI, MERKEZ, AVM, HASTANE), Database schema (EF Core Entities.cs, EnsureCreated), Tables (Users, Vehicles, Zones, ParkingSlots, ParkingSessions, Reservations, Payments, GateEvents, ...), Lot locations latitude/longitude (v3) (+3 more)

### Community 91 - "Çoklu Otopark ve Engelli Kuralları"
Cohesion: 0.20
Nodes (10): GateService (entry/exit decision), ParkingHub (SignalR /hubs/parking, operators group), ParkingService (occupancy/recommendation/locate), PermitService (+ PermitRules), Disabled-slot violation detection, DisabledPermit, MapDecor (road, entry, exit, building, elevator, label), Multi-lot and disabled parking (v2, section 11) (+2 more)

### Community 93 - "Başlatma Profilleri"
Cohesion: 0.18
Nodes (10): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, launchUrl, profiles (+2 more)

### Community 95 - "vision.js"
Cohesion: 0.24
Nodes (16): emitServerStatus(), extractMessage(), parseBody(), request(), assignAgent(), getOccupancyLayouts(), getSlotConfig(), getVisionAgents() (+8 more)

### Community 96 - "useParkingHub.js"
Cohesion: 0.20
Nodes (13): CONNECTION_RESTORED_EVENT, getToken(), subscribeServerConfig(), queryClient, refreshAfterOutage(), applyHubEvent(), HANDLER_KEYS, HUB_EVENTS (+5 more)

### Community 97 - "OccupancyTestCard.jsx"
Cohesion: 0.29
Nodes (10): analyzeOccupancy(), getOccupancySample(), FilePicker(), LayoutOptions(), OccupancyResult(), OccupancyTestCard(), useOccupancyTest(), floorLabel() (+2 more)

### Community 98 - "App.jsx"
Cohesion: 0.13
Nodes (14): AktifAraclar, CanliIzleme, Dashboard, DenetimKayitlari, DolulukRaporu, EngelliIzinleri, GelirRaporu, Ihlaller (+6 more)

### Community 100 - "ErrorAlert"
Cohesion: 0.10
Nodes (37): api, locateVehicle(), getPaymentQuote(), pay(), createPrivacyRequest(), CardPaymentForm(), groupCard(), luhnValid() (+29 more)

### Community 102 - "ZoneState"
Cohesion: 0.15
Nodes (11): ZoneState, ActiveSessions, Disabled, Free, Occupied, Reserved, ReservedSlotIds, Slots (+3 more)

### Community 104 - "AuthProvider"
Cohesion: 0.24
Nodes (9): getMe(), login(), register(), RegisterInput, setUnauthorizedHandler(), AuthProvider(), LoginResponse, RegisterRequest (+1 more)

### Community 105 - "Dashboard.jsx"
Cohesion: 0.08
Nodes (49): BlockOccupancy(), cellState(), groupByBlock(), naturalCode(), PendingSubscriptions(), BentoCell(), BentoGrid(), DateRangeBar() (+41 more)

### Community 106 - "FeeCalculator (pure fee calculation)"
Cohesion: 0.29
Nodes (6): Backend xUnit tests (SQLite in-memory), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, POST /api/payments/pay (Mock iyzico sandbox)

### Community 108 - "Marka Wordmark Görseli"
Cohesion: 0.40
Nodes (5): Wordmark for Dark Chrome Surfaces (navbar/showcase), Orange Brand Accent Color, Orange Rounded-Square Parking 'P' Badge, White Wordmark Lettering on Transparent Background, Brand Wordmark Image (light-on-dark)

### Community 109 - "graphify Kuralları"
Cohesion: 0.50
Nodes (3): graphify skill (/graphify trigger), graphify knowledge graph (graphify-out/), graphify update . (AST-only rebuild)

### Community 110 - "CanliIzleme.jsx"
Cohesion: 0.25
Nodes (13): overrideSlot(), useGateEvents(), useOverrideSlot(), agentStatusVariant(), CanliIzleme(), CLOSED_BARRIERS, EMPTY, playAlertSound() (+5 more)

### Community 111 - "Favicon"
Cohesion: 0.67
Nodes (4): Brand Red Rounded Square (#e0091f), C2PA Content Credentials Manifest (Claude-provided), Favicon (Parking P Logo), White Stroked 'P' Parking Glyph

### Community 123 - "Layout.jsx"
Cohesion: 0.23
Nodes (8): Layout(), BottomNav(), showsBottomNav(), ServerStatusBanner(), BACKOFF_BASE_MS, BACKOFF_MAX_MS, backoffDelay(), pageTransition

### Community 124 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): reactPlugins, reactRules, @eslint/js@^9.39.5, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.5.8, globals@^17.15.0, typescript-eslint@^8.74.0, @eslint/js (+4 more)

### Community 125 - "menuConfig.js"
Cohesion: 0.20
Nodes (9): ADMIN_LINKS, ADMIN_MANAGE_LINKS, ADMIN_REPORT_LINKS, DRIVER_BOTTOM_LINKS, DRIVER_LINKS, OPERATOR_LINKS, PUBLIC_GROUP, PUBLIC_LINKS (+1 more)

### Community 126 - "TypeCounts"
Cohesion: 0.25
Nodes (7): TypeCounts, CameraOccupied, Free, Occupied, Reserved, Sessions, Total

### Community 127 - "Subscription"
Cohesion: 0.08
Nodes (24): Subscriptions, Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId (+16 more)

### Community 128 - "fixtures.ts"
Cohesion: 0.31
Nodes (6): ACCOUNTS, collectErrors(), login(), Role, @playwright/test@^1.65.2, @playwright/test

### Community 129 - "vite.config.js"
Cohesion: 0.22
Nodes (7): @tailwindcss/vite@^4.3.5, vite@^6.3.5, @vitejs/plugin-react@^4.5.0, CHUNK_BY_PACKAGE, @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 130 - "SnapshotPreview.jsx"
Cohesion: 0.39
Nodes (6): agentSnapshotUrl(), agentStreamUrl(), streamBase(), LivePreviewCard(), SnapshotPreview(), AgentScreen()

### Community 131 - "vitest"
Cohesion: 0.29
Nodes (6): @testing-library/jest-dom@^8.0.0, @testing-library/react@^16.3.3, vitest@^5.1.2, @testing-library/jest-dom, @testing-library/react, vitest

### Community 132 - "AuthContext.jsx"
Cohesion: 0.33
Nodes (6): USER_KEY, AuthContext, isTokenExpired(), loadStored(), PRIVATE_QUERY_ROOTS, secureStorage

### Community 133 - "CityMap.jsx"
Cohesion: 0.43
Nodes (6): ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon

### Community 136 - "`src/features/` — özellik bazlı modüller"
Cohesion: 0.50
Nodes (3): Klasör şablonu, `src/features/` — özellik bazlı modüller, Yeni bir sayfayı bölme adımları

### Community 140 - "devDependencies"
Cohesion: 0.09
Nodes (23): devDependencies, eslint@^9.39.5, jsdom@^31.0.1, openapi-typescript@^7.13.0, prettier@^3.10.1, tailwindcss@^4.3.5, @testing-library/dom@^10.4.2, @testing-library/user-event@^14.6.14 (+15 more)

### Community 150 - ".prettierrc.json"
Cohesion: 0.20
Nodes (9): arrowParens, bracketSpacing, endOfLine, jsxSingleQuote, printWidth, semi, singleQuote, tabWidth (+1 more)

### Community 152 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, build:desktop, dev, format, format:check, gen:api-types, lint (+6 more)

### Community 153 - "officeCommands.js"
Cohesion: 0.43
Nodes (7): findLot(), has(), HELP_TEXT, normalizeTr(), parseCommand(), parseFloor(), TR_MAP

## Knowledge Gaps
- **371 isolated node(s):** `Now`, `Id`, `FullName`, `Email`, `Phone` (+366 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1218 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TestDb` connect `TestDb.TestDb` to `DateTime`, `Task`, `Engelli İzin Servisi`, `IRealtimeNotifier`, `DB Şema ve Arka Plan İşleri`, `Abonelik Servisi`, `AppException`, `C# Namespace Bağımlılıkları`, `GateService.ProcessAsync`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **What connects `Now`, `Id`, `FullName` to the rest of the system?**
  _371 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DateTime` be split into smaller, more focused modules?**
  _Cohesion score 0.049247606019151846 - nodes in this community are weakly interconnected._
- **Why does `Subscription` connect `Subscription` to `DateTime`, `EF Veri Modeli`, `DB Şema ve Arka Plan İşleri`, `Abonelik Servisi`, `Otopark Varlığı ve JSON`, `Kullanıcı Varlığı`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `Task` be split into smaller, more focused modules?**
  _Cohesion score 0.08190304125263474 - nodes in this community are weakly interconnected._
- **Why does `react` connect `motion.js` to `SnapshotPreview.jsx`, `AuthContext.jsx`, `CityMap.jsx`, `AjanOfisi.jsx`, `useToast`, `PlateBadge`, `format.ts`, `YolTarifi.jsx`, `main.jsx`, `Dashboard.jsx`, `3D Otopark Haritası`, `Navbar.jsx`, `NasilCalisir.jsx`, `3D Tanıtım Sahnesi`, `ParkingView.jsx`, `useAuth`, `theme.js`, `package.json`, `prefersReducedMotion`, `qs`, `vision.js`, `useParkingHub.js`, `OccupancyTestCard.jsx`, `App.jsx`, `ErrorAlert`, `Dashboard.jsx`, `CanliIzleme.jsx`, `Layout.jsx`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `BaseCameraAgent` be split into smaller, more focused modules?**
  _Cohesion score 0.070578231292517 - nodes in this community are weakly interconnected._
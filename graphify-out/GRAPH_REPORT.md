# Graph Report - OtoparkSistemi  (2026-12-02)

## Corpus Check
- 359 files · ~212,124 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 29 file(s) not represented in the graph (top: (none) 12, .bat 10, .example 2)

## Summary
- 3660 nodes · 10353 edges · 133 communities (114 shown, 19 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 713 edges (avg confidence: 0.86)
- Token cost: 438,806 input · 0 output

## Graph Freshness
- Built from commit: `a7c55704`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DateTime
- Task
- BaseCameraAgent
- numpy
- AjanOfisi.jsx
- occupancy.py
- cv2
- CancellationToken
- format.ts
- TestDb.TestDb
- Engelli İzin Servisi
- PlateBadge
- IRealtimeNotifier
- Panel.jsx
- Abonelik Servisi
- Plaka Oylama
- Docker Compose Servisleri
- domain.ts
- YolTarifi.jsx
- ocr.py
- main.py
- main.jsx
- Backend İstemcisi
- demo_uret.py
- Vision ve Eğitim Belgeleri
- C# Namespace Bağımlılıkları
- Dashboard.jsx
- compilerOptions
- Kroki Düzen Kayıt Defteri
- YoloModel
- 3D Otopark Haritası
- bridge.js
- AgentManager
- SharedWebcamReader
- API Sözleşmesi Belgeleri
- EF Veri Modeli
- Navbar.jsx
- NasilCalisir.jsx
- OccupancyAgent
- Seed ve Kroki Düzenleri
- Polycar Palet Dönüştürücü
- 3D Tanıtım Sahnesi
- ParkingMap.jsx
- client.ts
- hubQuerySync.js
- DB Şema ve Arka Plan İşleri
- Giriş Olayı Varlığı
- Otopark Varlığı ve JSON
- useAuth
- Simulator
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
- ColorVehicleDetector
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
- FullDemoScenario
- İhlal Varlığı
- Helpers.cs
- Park Yeri Varlığı
- DateTime
- Proje Genel Bakış
- Demo Test Rehberi
- vite-env.d.ts
- Postgres Compose
- Engelli İzin Varlığı
- qs
- Sistem Ayarları
- Program.cs
- motion.js
- AbandonedSessionDto
- json
- Şema ve Seed Belgeleri
- Çoklu Otopark ve Engelli Kuralları
- AdminCreatePermitRequest
- Başlatma Profilleri
- Enums.cs
- VisionController
- correct
- package.json
- format_display
- Editor
- Loading
- .__init__
- simulator.py
- is_valid
- AuthProvider
- Dashboard.jsx
- FeeCalculator (pure fee calculation)
- TimeProvider
- Marka Wordmark Görseli
- graphify Kuralları
- react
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
- RealtimeNotifier.cs
- Subscription
- fixtures.ts
- vite.config.js
- vitest
- devDependencies
- .prettierrc.json
- scripts

## God Nodes (most connected - your core abstractions)
1. `react` - 77 edges
2. `AppDbContext` - 74 edges
3. `ErrorAlert()` - 62 edges
4. `PlateBadge()` - 50 edges
5. `PageHeader()` - 49 edges
6. `ParkingLot` - 47 edges
7. `useLot()` - 46 edges
8. `ParkingService` - 45 edges
9. `useToast()` - 45 edges
10. `Loading()` - 44 edges

## Surprising Connections (you probably didn't know these)
- `ParkingMap SVG kroki (cok otopark/kat, zoom)` --semantically_similar_to--> `ParkingMap3D / introScene / carFleet 3D sahne`  [INFERRED] [semantically similar]
  frontend/README.md → CLAUDE.md
- `Engelli cep ihlali tespiti (A02, 06 ENG 061)` --conceptually_related_to--> `Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)`  [INFERRED]
  docs/DEMO_TEST_REHBERI.md → frontend/README.md
- `Training agent (Roboflow, YOLOv8, ONNX, B1)` --semantically_similar_to--> `training (Roboflow TR veri setleri, YOLOv8 egitim, ONNX, degerlendir.py)`  [INFERRED] [semantically similar]
  docs/AJANLAR.md → README.md
- `run_char_test()` --uses--> `YoloCharOcr`  [INFERRED]
  training/degerlendir.py → vision-service/app/pipeline/ocr.py
- `run_end_to_end()` --uses--> `ModelRegistry`  [INFERRED]
  training/degerlendir.py → vision-service/app/model_registry.py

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

## Communities (133 total, 19 thin omitted)

### Community 0 - "DateTime"
Cohesion: 0.04
Nodes (34): ReportsController, UserRole, Admin, Driver, Operator, AbandonedSessionDto, AssignSlotRequest, AuditLogDto (+26 more)

### Community 1 - "Task"
Cohesion: 0.09
Nodes (11): CardDto, CreateReservationRequest, PaymentResultDto, PayRequest, GateInput, GateServiceTests, GoodCard, LotLocationTests (+3 more)

### Community 2 - "BaseCameraAgent"
Cohesion: 0.09
Nodes (5): BaseCameraAgent, is_file_source(), mask_source(), StillImageCapture, StillImageTests

### Community 3 - "numpy"
Cohesion: 0.07
Nodes (9): parse_source(), is_image_file(), _is_windows(), open_webcam(), levenshtein(), SourceTests, wait_for(), wait_for() (+1 more)

### Community 4 - "AjanOfisi.jsx"
Cohesion: 0.06
Nodes (67): request(), agentSnapshotUrl(), agentStreamUrl(), analyzeOccupancy(), assignAgent(), getOccupancyLayouts(), getOccupancySample(), getSlotConfig() (+59 more)

### Community 5 - "occupancy.py"
Cohesion: 0.08
Nodes (17): compute_slot_ratios(), evaluate_slots(), footprint(), iou(), load_layout(), Slot, SlotLayout, ascii_text() (+9 more)

### Community 6 - "cv2"
Cohesion: 0.09
Nodes (19): run_end_to_end(), get_settings(), occupancy_analyze(), _read_upload(), recognize(), draw_layout(), annotate_plates(), best_result() (+11 more)

### Community 7 - "CancellationToken"
Cohesion: 0.05
Nodes (16): AdminController, Now, OperatorController, ParkingController, AdminUserDto, GateDecisionResponse, LoginResponse, LotSummaryDto (+8 more)

### Community 8 - "format.ts"
Cohesion: 0.05
Nodes (89): createPermit(), createTariff(), createUser(), deleteTariff(), deleteUser(), generateDemoData(), getAbandoned(), getAdminLots() (+81 more)

### Community 9 - "TestDb.TestDb"
Cohesion: 0.06
Nodes (20): PaymentsController, PaymentQuoteDto, GateService, Outcome, ChargeInfo, FeeContext, IPaymentProvider, Name (+12 more)

### Community 10 - "Engelli İzin Servisi"
Cohesion: 0.08
Nodes (17): VehiclesController, PermitsController, PermitStatus, Approved, Pending, Rejected, Revoked, AdminCreatePermitRequest (+9 more)

### Community 11 - "PlateBadge"
Cohesion: 0.11
Nodes (54): assignSlot(), cashPayment(), checkPermit(), getActiveSessions(), getGateEvents(), getReviewQueue(), manualEntry(), manualExit() (+46 more)

### Community 12 - "IRealtimeNotifier"
Cohesion: 0.06
Nodes (18): ViolationStatus, FalseAlarm, Open, Resolved, GateEventBroadcastDto, LayoutZoneDto, LotLayoutDto, ResolveViolationRequest (+10 more)

### Community 13 - "Panel.jsx"
Cohesion: 0.12
Nodes (30): api, addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits(), getMyReservations() (+22 more)

### Community 14 - "Abonelik Servisi"
Cohesion: 0.07
Nodes (20): SessionsController, AdminSubscriptionsController, SubscriptionsController, SubscriptionPlan, Monthly, Yearly, CreateSubscriptionRequest, SubscriptionDto (+12 more)

### Community 15 - "Plaka Oylama"
Cohesion: 0.11
Nodes (11): _banner(), GateAgent, PlateVoter, Reading, VoteResult, GateAgentTests, VideoLoopTests, VideoLoopTests (+3 more)

### Community 16 - "Docker Compose Servisleri"
Cohesion: 0.04
Nodes (47): build, container_name, depends_on, environment, ports, profiles, condition, container_name (+39 more)

### Community 17 - "domain.ts"
Cohesion: 0.02
Nodes (88): AdminUserDto, AgentHeartbeat, AgentStatusDto, AssignSlotRequest, AuditLogDto, CardDto, CreatePrivacyRequest, CreateReservationRequest (+80 more)

### Community 18 - "YolTarifi.jsx"
Cohesion: 0.11
Nodes (28): ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon, ACTIVE_RES, hasLocation() (+20 more)

### Community 19 - "ocr.py"
Cohesion: 0.04
Nodes (27): assemble_characters(), BaseOcr, build_ocr(), choose_best(), EasyOcrEngine, group_lines(), load_char_classes(), NullOcr (+19 more)

### Community 20 - "main.py"
Cohesion: 0.06
Nodes (27): _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_slots(), http_error_handler(), _layout_or_error(), list_agents() (+19 more)

### Community 21 - "main.jsx"
Cohesion: 0.15
Nodes (9): react-dom@^19.1.0, ToastItem(), ToastProvider(), LotProvider(), renderApp(), splash, APP_TARGET, setWebNotifier() (+1 more)

### Community 22 - "Backend İstemcisi"
Cohesion: 0.11
Nodes (8): BackendClient, build_plate_event(), _error_message(), utc_now_iso(), MockBackend, OccupancyAgentTests, BackendClientTests, ApiTests

### Community 23 - "demo_uret.py"
Cohesion: 0.12
Nodes (21): assign_cars(), _barrier_cabinet(), build_schedule(), car_sprite(), draw_barrier(), draw_car_front(), draw_sprite(), _font() (+13 more)

### Community 24 - "Vision ve Eğitim Belgeleri"
Cohesion: 0.07
Nodes (33): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+25 more)

### Community 25 - "C# Namespace Bağımlılıkları"
Cohesion: 0.18
Nodes (5): OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "Dashboard.jsx"
Cohesion: 0.10
Nodes (38): applySubscription(), getMySubscriptions(), getSubscriptionPlans(), updateSubscription(), withdrawSubscription(), BlockOccupancy(), cellState(), groupByBlock() (+30 more)

### Community 27 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, checkJs, isolatedModules, jsx, lib, module, moduleDetection (+14 more)

### Community 28 - "Kroki Düzen Kayıt Defteri"
Cohesion: 0.11
Nodes (8): config_layouts(), LayoutEntry, LayoutRegistry, _lot_from_id(), KrokiToolTests, RegistryTests, SampleSceneTests, _tool()

### Community 29 - "YoloModel"
Cohesion: 0.08
Nodes (6): health(), _cuda_available(), PlateDetector, VehicleDetector, YoloModel, PlateModelSmokeTest

### Community 30 - "3D Otopark Haritası"
Cohesion: 0.13
Nodes (30): three@^0.186.0, carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), loadFleet(), MODEL_WEIGHTS, PAINT_TOTAL (+22 more)

### Community 31 - "bridge.js"
Cohesion: 0.07
Nodes (26): AlertSoundType, AppTarget, DesktopAdapterModule, desktopModules, DesktopPlatformAdapter, emitConfigChange(), envConfig(), getServerConfig() (+18 more)

### Community 32 - "AgentManager"
Cohesion: 0.08
Nodes (10): AgentManager, load_camera_config(), _read_env_file(), Settings, _to_bool(), lifespan(), ModelRegistry, ManagerTests (+2 more)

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
Cohesion: 0.11
Nodes (29): BrandLogo(), CountBadge(), ADMIN_LINKS, ADMIN_MANAGE_LINKS, ADMIN_REPORT_LINKS, buildMenu(), DRIVER_BOTTOM_LINKS, DRIVER_LINKS (+21 more)

### Community 37 - "NasilCalisir.jsx"
Cohesion: 0.11
Nodes (22): ErrorBoundary, ErrorFallback(), VARIANTS, ViewModeToggle(), isDisabledSlot(), slotGeometry(), FALLBACK_TEXT, Legend3D() (+14 more)

### Community 38 - "OccupancyAgent"
Cohesion: 0.15
Nodes (5): OccupancyAgent, SlotObservation, SlotSmoother, AgentAssignTests, SmootherTests

### Community 39 - "Seed ve Kroki Düzenleri"
Cohesion: 0.16
Nodes (12): Zones, DbSeeder, LotLayouts, Zone, Code, Floor, Id, Lot (+4 more)

### Community 40 - "Polycar Palet Dönüştürücü"
Cohesion: 0.08
Nodes (15): CARS, decodePng(), findPalette(), flatten(), here, HEROES, loader, manifest (+7 more)

### Community 41 - "3D Tanıtım Sahnesi"
Cohesion: 0.16
Nodes (23): clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL, HERO_PLATE (+15 more)

### Community 42 - "ParkingMap.jsx"
Cohesion: 0.29
Nodes (10): CarShape(), clamp(), Decor(), fallbackDecor(), ParkingMap(), ROW_Y, SLOT_TYPE_LABEL, STATE_LABEL (+2 more)

### Community 43 - "client.ts"
Cohesion: 0.08
Nodes (27): API_URL, ApiError, CONNECTION_RESTORED_EVENT, ConnectionRestoredDetail, emitServerStatus(), ErrorBody, extractMessage(), getToken() (+19 more)

### Community 44 - "hubQuerySync.js"
Cohesion: 0.21
Nodes (17): APPLIERS, applyGateEvent(), applyPermitsChanged(), applyReviewQueueChanged(), applySlotsUpdated(), applySummaryUpdated(), applyViolationDetected(), applyViolationResolved() (+9 more)

### Community 46 - "Giriş Olayı Varlığı"
Cohesion: 0.08
Nodes (23): GateEvents, GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee (+15 more)

### Community 47 - "Otopark Varlığı ve JSON"
Cohesion: 0.09
Nodes (19): ParkingLots, ParkingLot, Address, Code, CreatedAt, DecorJson, Description, FloorsJson (+11 more)

### Community 48 - "useAuth"
Cohesion: 0.09
Nodes (35): Abonelikler, AktifAraclar, App(), CanliIzleme, Dashboard, DenetimKayitlari, DesktopHome(), DolulukRaporu (+27 more)

### Community 49 - "Simulator"
Cohesion: 0.23
Nodes (3): LotState, now_iso(), Simulator

### Community 50 - "Park Oturumu Varlığı"
Cohesion: 0.10
Nodes (21): ParkingSessions, ParkingSession, EntryTime, ExitTime, Fee, Id, IsDisabledPermit, IsManualEntry (+13 more)

### Community 51 - "MockPaymentProviderTests.Charge"
Cohesion: 0.08
Nodes (10): FeeCalculator, CardHelper, CardInfo, MockPaymentProvider, Name, PaymentChargeRequest, PaymentProviderResult, FeeCalculatorTests (+2 more)

### Community 52 - "AppException"
Cohesion: 0.16
Nodes (4): SlotDetailDto, SlotAssignmentService, UtcNow, SlotAssignmentTests

### Community 53 - "sys"
Cohesion: 0.06
Nodes (37): collect(), label_for(), main(), split_items(), char_accuracy(), main(), print_summary(), read_label_csv() (+29 more)

### Community 54 - "PrivacyRequest"
Cohesion: 0.10
Nodes (20): PrivacyRequests, PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note (+12 more)

### Community 55 - "Ödeme Varlığı"
Cohesion: 0.11
Nodes (19): Payments, Payment, Amount, CardLast4, CreatedAt, CreatedBy, Id, Message (+11 more)

### Community 56 - "Plaka İnceleme Varlığı"
Cohesion: 0.11
Nodes (19): PlateReviews, PlateReview, CameraId, Confidence, CorrectedPlate, CreatedAt, Gate, GateEvent (+11 more)

### Community 57 - "Rezervasyon Varlığı"
Cohesion: 0.11
Nodes (19): Reservations, Reservation, Amount, CreatedAt, EndTime, Id, PaidAt, Plate (+11 more)

### Community 58 - "OccupancySnapshot"
Cohesion: 0.06
Nodes (31): OccupancySnapshot, Disabled, Free, FreeForPermitHolders, Lot, OccupancyRate, Occupied, Reserved (+23 more)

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
Cohesion: 0.14
Nodes (6): ClaimsPrincipalExtensions, JwtOptions, Audience, ExpiresMinutes, Issuer, Key

### Community 63 - "ColorVehicleDetector"
Cohesion: 0.12
Nodes (6): ColorVehicleDetector, VehicleDetection, FakeVehicles, DemoContentTests, _load_demo_uret(), _detect()

### Community 64 - "Frontend UI Kuralları"
Cohesion: 0.14
Nodes (11): Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css), src/components/loader/CarLoader.css, frontend index.html uygulama kabugu (+3 more)

### Community 65 - "theme.js"
Cohesion: 0.13
Nodes (18): gsap@^3.13.0, canUseWebGL(), HeroStage(), saveData(), sceneColors(), STEPS, Tanitim(), applyTheme() (+10 more)

### Community 66 - "heroScene.js"
Cohesion: 0.21
Nodes (13): bodyBox(), CAR_POS, CAR_YAW, contactShadow(), createHeroScene(), applyLights(), loadCar(), loadGarage() (+5 more)

### Community 67 - "Demo Kamera Ayarları"
Cohesion: 0.11
Nodes (17): cameras, cooldownSeconds, detector, enabled, fps, fullReportSeconds, gate, id (+9 more)

### Community 68 - "Hata ve API Anahtarı Ara Katmanı"
Cohesion: 0.17
Nodes (3): ErrorResponse, ErrorHandlingMiddleware, VisionApiKeyFilter

### Community 69 - "Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)"
Cohesion: 0.22
Nodes (9): src/api/*.js cagrilari, ParkingMap3D / introScene / carFleet 3D sahne, useParkingHub / useParkingLive hooks, api/client.js fetch sarmalayici (JWT, 401 -> cikis), AuthContext / ProtectedRoute (rol bazli), LotContext (secili otopark, akillipark_lot), Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16), ParkingMap SVG kroki (cok otopark/kat, zoom) (+1 more)

### Community 70 - "package.json"
Cohesion: 0.07
Nodes (27): dependencies, bootstrap@^5.3.6, bootstrap-icons@^1.13.1, chart.js@^4.4.9, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, @gsap/react@^2.1.2, leaflet@^1.9.4 (+19 more)

### Community 71 - "prefersReducedMotion"
Cohesion: 0.24
Nodes (9): cardColor(), PanelBody(), RingMenu(), prefersReducedMotion(), query(), hasScrollableAncestor(), initSmoothScroll(), maxScroll() (+1 more)

### Community 72 - "Veri Seti Tanımları"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 73 - "Kamera Ayarları"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 75 - "İhlal Varlığı"
Cohesion: 0.17
Nodes (12): Violations, Violation, DetectedAt, Id, Lot, LotId, Note, ResolvedAt (+4 more)

### Community 76 - "Helpers.cs"
Cohesion: 0.14
Nodes (4): VisionApiKeyAttribute, Money, Passwords, TurkeyTime

### Community 77 - "Park Yeri Varlığı"
Cohesion: 0.13
Nodes (15): ParkingSlots, ParkingSlot, Code, Confidence, Id, IsActive, IsOccupied, MapH (+7 more)

### Community 78 - "DateTime"
Cohesion: 0.08
Nodes (21): ReservationsController, GateDecision, Allowed, Denied, PendingReview, GateType, Entry, Exit (+13 more)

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
Cohesion: 0.11
Nodes (38): qs(), getBackendAgents(), getSlotDetail(), getViolations(), overrideSlot(), getLotLayout(), getLots(), getPublicTariffs() (+30 more)

### Community 85 - "Sistem Ayarları"
Cohesion: 0.15
Nodes (13): Settings, SystemSettings, AbandonedThresholdHours, ConfidenceThreshold, DailyMaxFee, DataRetentionDays, FreeMinutes, GracePeriodMinutes (+5 more)

### Community 86 - "Program.cs"
Cohesion: 0.10
Nodes (6): SchemaInfo, FixedWindowLimitOptions, PermitLimit, WindowSeconds, RateLimitPolicies, OtoparkSistemi.Api.Middleware

### Community 87 - "motion.js"
Cohesion: 0.10
Nodes (21): AnimatedNumber(), HomeHero(), LiveLotCard(), OccupancyRing(), LIVE_STATUS, meterTone(), DRAWER_OFFSET, drawerSlide() (+13 more)

### Community 89 - "json"
Cohesion: 0.19
Nodes (6): _lin_to_srgb(), load_model(), manifest(), pick_car(), render(), _srgb_to_lin()

### Community 90 - "Şema ve Seed Belgeleri"
Cohesion: 0.17
Nodes (11): AppDbContext (UTC converters), DbSeeder + LotLayouts.Row (map generation), LotHelpers (LotDefaults.DefaultLotCode = GAZI), SchemaGuard (old schema detection), Seed lots (GAZI, MERKEZ, AVM, HASTANE), Database schema (EF Core Entities.cs, EnsureCreated), Tables (Users, Vehicles, Zones, ParkingSlots, ParkingSessions, Reservations, Payments, GateEvents, ...), Lot locations latitude/longitude (v3) (+3 more)

### Community 91 - "Çoklu Otopark ve Engelli Kuralları"
Cohesion: 0.20
Nodes (10): GateService (entry/exit decision), ParkingHub (SignalR /hubs/parking, operators group), ParkingService (occupancy/recommendation/locate), PermitService (+ PermitRules), Disabled-slot violation detection, DisabledPermit, MapDecor (road, entry, exit, building, elevator, label), Multi-lot and disabled parking (v2, section 11) (+2 more)

### Community 93 - "Başlatma Profilleri"
Cohesion: 0.18
Nodes (10): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, launchUrl, profiles (+2 more)

### Community 94 - "Enums.cs"
Cohesion: 0.11
Nodes (18): PaymentMethod, Card, Cash, ReservationStatus, Cancelled, CheckedIn, Completed, Confirmed (+10 more)

### Community 95 - "VisionController"
Cohesion: 0.20
Nodes (5): VisionController, AgentHeartbeat, AgentStatusDto, HeartbeatRequest, AgentStatusStore

### Community 96 - "correct"
Cohesion: 0.16
Nodes (6): candidates(), _convert(), correct(), PlateCorrection, split_plate(), CorrectionTests

### Community 97 - "package.json"
Cohesion: 0.14
Nodes (13): @microsoft/signalr@^8.0.7, description, tailwindcss@^4.3.5, @testing-library/user-event@^14.6.14, engines, node, name, private (+5 more)

### Community 98 - "format_display"
Cohesion: 0.21
Nodes (4): format_display(), normalize(), DisplayTests, NormalizeTests

### Community 100 - "Loading"
Cohesion: 0.08
Nodes (36): CardPaymentForm(), groupCard(), luhnValid(), MONTHS, TEST_CARDS, THIS_YEAR, YEARS, Stepper() (+28 more)

### Community 102 - "simulator.py"
Cohesion: 0.20
Nodes (4): garble(), Http, parse_args(), random_plate()

### Community 103 - "is_valid"
Cohesion: 0.29
Nodes (3): is_valid(), iter_all_city_codes(), ValidityTests

### Community 104 - "AuthProvider"
Cohesion: 0.16
Nodes (15): getMe(), login(), register(), RegisterInput, setUnauthorizedHandler(), USER_KEY, AuthContext, AuthProvider() (+7 more)

### Community 105 - "Dashboard.jsx"
Cohesion: 0.12
Nodes (31): DateRangeBar(), presetRange(), PRESETS, RecommendationActions(), LotCards(), freeBadgeClass(), LotSelector(), MeterBar() (+23 more)

### Community 106 - "FeeCalculator (pure fee calculation)"
Cohesion: 0.29
Nodes (6): Backend xUnit tests (SQLite in-memory), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, POST /api/payments/pay (Mock iyzico sandbox)

### Community 107 - "TimeProvider"
Cohesion: 0.14
Nodes (6): DataRetentionWorker, ReservationExpiryWorker, AuthController, PrivacyController, AuditService, TokenService

### Community 108 - "Marka Wordmark Görseli"
Cohesion: 0.40
Nodes (5): Wordmark for Dark Chrome Surfaces (navbar/showcase), Orange Brand Accent Color, Orange Rounded-Square Parking 'P' Badge, White Wordmark Lettering on Transparent Background, Brand Wordmark Image (light-on-dark)

### Community 109 - "graphify Kuralları"
Cohesion: 0.50
Nodes (3): graphify skill (/graphify trigger), graphify knowledge graph (graphify-out/), graphify update . (AST-only rebuild)

### Community 110 - "react"
Cohesion: 0.10
Nodes (35): resolveViolation(), evKey(), GateRow(), isToday(), RecentGateEvents(), BentoCell(), BentoGrid(), LiveBadge() (+27 more)

### Community 111 - "Favicon"
Cohesion: 0.67
Nodes (4): Brand Red Rounded Square (#e0091f), C2PA Content Credentials Manifest (Claude-provided), Favicon (Parking P Logo), White Stroked 'P' Parking Glyph

### Community 123 - "Layout.jsx"
Cohesion: 0.21
Nodes (9): SERVER_STATUS_EVENT, Layout(), BottomNav(), showsBottomNav(), ServerStatusBanner(), BACKOFF_BASE_MS, BACKOFF_MAX_MS, backoffDelay() (+1 more)

### Community 124 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): reactPlugins, reactRules, @eslint/js@^9.39.5, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.5.8, globals@^17.15.0, typescript-eslint@^8.74.0, @eslint/js (+4 more)

### Community 127 - "Subscription"
Cohesion: 0.11
Nodes (19): Subscriptions, Subscription, CreatedAt, EndDate, HolderName, Id, Lot, LotId (+11 more)

### Community 128 - "fixtures.ts"
Cohesion: 0.31
Nodes (6): ACCOUNTS, collectErrors(), login(), Role, @playwright/test@^1.65.2, @playwright/test

### Community 129 - "vite.config.js"
Cohesion: 0.22
Nodes (7): @tailwindcss/vite@^4.3.5, vite@^6.3.5, @vitejs/plugin-react@^4.5.0, CHUNK_BY_PACKAGE, @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 131 - "vitest"
Cohesion: 0.29
Nodes (6): @testing-library/jest-dom@^8.0.0, @testing-library/react@^16.3.3, vitest@^5.1.2, @testing-library/jest-dom, @testing-library/react, vitest

### Community 140 - "devDependencies"
Cohesion: 0.11
Nodes (19): devDependencies, eslint@^9.39.5, jsdom@^31.0.1, openapi-typescript@^7.13.0, prettier@^3.10.1, @testing-library/dom@^10.4.2, @types/react@^19.3.3, @types/react-dom@^19.3.0 (+11 more)

### Community 150 - ".prettierrc.json"
Cohesion: 0.20
Nodes (9): arrowParens, bracketSpacing, endOfLine, jsxSingleQuote, printWidth, semi, singleQuote, tabWidth (+1 more)

### Community 152 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, build:desktop, dev, format, format:check, gen:api-types, lint (+6 more)

## Knowledge Gaps
- **373 isolated node(s):** `PermitLimit`, `WindowSeconds`, `Disabled`, `Standard`, `Now` (+368 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1236 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppDbContext` connect `DB Şema ve Arka Plan İşleri` to `DateTime`, `Task`, `CancellationToken`, `TestDb.TestDb`, `Engelli İzin Servisi`, `IRealtimeNotifier`, `Abonelik Servisi`, `C# Namespace Bağımlılıkları`, `EF Veri Modeli`, `Seed ve Kroki Düzenleri`, `Giriş Olayı Varlığı`, `Otopark Varlığı ve JSON`, `Park Oturumu Varlığı`, `AppException`, `PrivacyRequest`, `Ödeme Varlığı`, `Plaka İnceleme Varlığı`, `Rezervasyon Varlığı`, `Kullanıcı Varlığı`, `İhlal Varlığı`, `Park Yeri Varlığı`, `DateTime`, `Engelli İzin Varlığı`, `Sistem Ayarları`, `TimeProvider`, `Subscription`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **What connects `PermitLimit`, `WindowSeconds`, `Disabled` to the rest of the system?**
  _373 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DateTime` be split into smaller, more focused modules?**
  _Cohesion score 0.03523035230352303 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `AjanOfisi.jsx`, `format.ts`, `PlateBadge`, `Panel.jsx`, `YolTarifi.jsx`, `main.jsx`, `Dashboard.jsx`, `3D Otopark Haritası`, `Navbar.jsx`, `NasilCalisir.jsx`, `3D Tanıtım Sahnesi`, `ParkingMap.jsx`, `client.ts`, `useAuth`, `theme.js`, `package.json`, `prefersReducedMotion`, `qs`, `motion.js`, `package.json`, `Loading`, `AuthProvider`, `Dashboard.jsx`, `Layout.jsx`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `Task` be split into smaller, more focused modules?**
  _Cohesion score 0.08864864864864865 - nodes in this community are weakly interconnected._
- **Why does `BackendClient` connect `Backend İstemcisi` to `AgentManager`, `numpy`, `OccupancyAgent`, `cv2`, `Plaka Oylama`, `main.py`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `BaseCameraAgent` be split into smaller, more focused modules?**
  _Cohesion score 0.08906882591093117 - nodes in this community are weakly interconnected._
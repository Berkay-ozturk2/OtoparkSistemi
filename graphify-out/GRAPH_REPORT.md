# Graph Report - OtoparkSistemi  (2026-12-02)

## Corpus Check
- 290 files · ~189,600 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 28 file(s) not represented in the graph (top: (none) 11, .bat 10, .example 2)

## Summary
- 3156 nodes · 9378 edges · 120 communities (98 shown, 22 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 693 edges (avg confidence: 0.86)
- Token cost: 438,806 input · 0 output

## Graph Freshness
- Built from commit: `d872751e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DateTime
- Giriş ve Ödeme Testleri
- test_agents.py
- OCR Karakter Okuma
- Ajan Ofisi ve Kamera Testi
- test_occupancy.py
- ParkingService
- Operatör Canlı İzleme
- CanliIzleme.jsx
- ParkingService
- Engelli İzin Servisi
- Toast.jsx
- Cep Durumu ve Gerçek Zaman
- format.js
- Abonelik Servisi
- Plaka Oylama
- Docker Compose Servisleri
- AgentManager
- DateTime
- typing
- main.py
- AppException.BadRequest
- Backend İstemcisi
- Demo Video Üretici
- Vision ve Eğitim Belgeleri
- C# Namespace Bağımlılıkları
- Abonelik Sayfaları
- devDependencies
- Kroki Düzen Kayıt Defteri
- react
- 3D Otopark Haritası
- useAuth
- AgentManager
- SharedWebcamReader
- API Sözleşmesi Belgeleri
- EF Veri Modeli
- Navbar ve Mobil Menü
- NasilCalisir.jsx
- Denetim ve Yönetici İşlemleri
- Seed ve Kroki Düzenleri
- Polycar Palet Dönüştürücü
- 3D Tanıtım Sahnesi
- ParkingView.jsx
- Layout.jsx
- SlotLayout
- DB Şema ve Arka Plan İşleri
- Giriş Olayı Varlığı
- Otopark Varlığı ve JSON
- Yol Tarifi ve Şehir Haritası
- simulator.py
- Park Oturumu Varlığı
- Sahte Ödeme Sağlayıcı
- SlotSmoother
- sys
- KVKK Talep Varlığı
- Ödeme Varlığı
- Plaka İnceleme Varlığı
- Rezervasyon Varlığı
- Doluluk Anlık Görüntüsü
- Proje ve Çözüm Dosyaları
- Kullanıcı Varlığı
- AuthContext.jsx
- JWT Token Servisi
- Vision Şemaları
- Frontend UI Kuralları
- theme.js
- heroScene.js
- Demo Kamera Ayarları
- Hata ve API Anahtarı Ara Katmanı
- Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)
- package.json
- DemoDataService.GenerateAsync
- Veri Seti Tanımları
- Kamera Ayarları
- Controller Katmanı
- İhlal Varlığı
- Yardımcılar ve Saat Dilimi
- Park Yeri Varlığı
- Bölge Durum Sayımı
- Proje Genel Bakış
- Demo Test Rehberi
- Polycar Render
- Postgres Compose
- Engelli İzin Varlığı
- Skeleton.jsx
- Sistem Ayarları
- Program ve SignalR Hub
- smoothScroll.js
- format_display
- iou
- Şema ve Seed Belgeleri
- Çoklu Otopark ve Engelli Kuralları
- FeeCalculatorTests
- Başlatma Profilleri
- PlateModelSmokeTest
- CarLoader.jsx
- DbSeeder
- AdminController.UpdatePrivacy
- Tür Bazlı Sayımlar
- Rezervasyon.jsx
- .__init__
- GateService.ProcessAsync
- KrokiToolTests
- Ödeme Belgeleri
- react
- Kart Yardımcısı
- Marka Wordmark Görseli
- graphify Kuralları
- Favicon
- Denetim Servisi (belge)
- .NET 8 Düşürme
- RealtimeNotifier (belge)
- Rezervasyon Süre İşçisi
- TokenService (belge)
- Frontend Utils (belge)
- Seed Giriş Hesapları

## God Nodes (most connected - your core abstractions)
1. `AppDbContext` - 74 edges
2. `react` - 72 edges
3. `ErrorAlert()` - 58 edges
4. `PageHeader()` - 49 edges
5. `PlateBadge()` - 49 edges
6. `ParkingLot` - 47 edges
7. `ParkingService` - 46 edges
8. `useToast()` - 44 edges
9. `useLot()` - 41 edges
10. `PlateVoter` - 39 edges

## Surprising Connections (you probably didn't know these)
- `ParkingMap SVG kroki (cok otopark/kat, zoom)` --semantically_similar_to--> `ParkingMap3D / introScene / carFleet 3D sahne`  [INFERRED] [semantically similar]
  frontend/README.md → CLAUDE.md
- `Engelli cep ihlali tespiti (A02, 06 ENG 061)` --conceptually_related_to--> `Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16)`  [INFERRED]
  docs/DEMO_TEST_REHBERI.md → frontend/README.md
- `Training agent (Roboflow, YOLOv8, ONNX, B1)` --semantically_similar_to--> `training (Roboflow TR veri setleri, YOLOv8 egitim, ONNX, degerlendir.py)`  [INFERRED] [semantically similar]
  docs/AJANLAR.md → README.md
- `run_end_to_end()` --uses--> `ModelRegistry`  [INFERRED]
  training/degerlendir.py → vision-service/app/model_registry.py
- `run_char_test()` --uses--> `YoloCharOcr`  [INFERRED]
  training/degerlendir.py → vision-service/app/pipeline/ocr.py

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

## Communities (120 total, 22 thin omitted)

### Community 0 - "DateTime"
Cohesion: 0.05
Nodes (32): ReportsController, GateDecision, Allowed, Denied, PendingReview, GateType, Entry, Exit (+24 more)

### Community 1 - "Giriş ve Ödeme Testleri"
Cohesion: 0.09
Nodes (7): CardDto, PaymentResultDto, PayRequest, GateServiceTests, GoodCard, LotLocationTests, MultiLotAndPermitTests

### Community 2 - "test_agents.py"
Cohesion: 0.05
Nodes (17): parse_source(), is_image_file(), _is_windows(), open_webcam(), get_settings(), ColorVehicleDetector, draw_layout(), evaluate_slots() (+9 more)

### Community 3 - "OCR Karakter Okuma"
Cohesion: 0.06
Nodes (16): assemble_characters(), choose_best(), group_lines(), preprocess_variants(), score_candidate(), decode_yolov8_output(), letterbox(), nms() (+8 more)

### Community 4 - "Ajan Ofisi ve Kamera Testi"
Cohesion: 0.07
Nodes (64): API_URL, ApiError, emitServerStatus(), extractMessage(), getToken(), parseBody(), request(), SERVER_STATUS_EVENT (+56 more)

### Community 5 - "test_occupancy.py"
Cohesion: 0.21
Nodes (6): compute_slot_ratios(), footprint(), Slot, EvaluateTests, RatioTests, square_layout()

### Community 6 - "ParkingService"
Cohesion: 0.08
Nodes (17): SessionsController, ViolationStatus, FalseAlarm, Open, Resolved, LayoutZoneDto, LotLayoutDto, RecommendationDto (+9 more)

### Community 7 - "Operatör Canlı İzleme"
Cohesion: 0.08
Nodes (11): AdminController, Now, ParkingController, LotSummaryDto, SessionDto, SettingsDto, SubscriptionReportDto, SubscriptionReportMonthDto (+3 more)

### Community 8 - "CanliIzleme.jsx"
Cohesion: 0.06
Nodes (52): getBackendAgents(), getGateEvents(), manualEntry(), overrideSlot(), evKey(), GateRow(), isToday(), RecentGateEvents() (+44 more)

### Community 9 - "ParkingService"
Cohesion: 0.07
Nodes (17): PaymentsController, LocateDto, PaymentQuoteDto, ChargeInfo, FeeContext, PaymentService, Now, ManualTimeProvider (+9 more)

### Community 10 - "Engelli İzin Servisi"
Cohesion: 0.10
Nodes (15): PermitStatus, Approved, Pending, Rejected, Revoked, AdminCreatePermitRequest, CreatePermitRequest, DisabledPermitDto (+7 more)

### Community 11 - "Toast.jsx"
Cohesion: 0.12
Nodes (19): api, assignSlot(), checkPermit(), getActiveSessions(), getSlotDetail(), resolveReview(), unassignSlot(), createPrivacyRequest() (+11 more)

### Community 12 - "Cep Durumu ve Gerçek Zaman"
Cohesion: 0.08
Nodes (10): DataRetentionWorker, ReservationExpiryWorker, VisionController, AgentStatusDto, SummaryDto, AgentStatusStore, LotDefaults, IRealtimeNotifier (+2 more)

### Community 13 - "format.js"
Cohesion: 0.11
Nodes (29): createPermit(), getPermits(), updatePermit(), ACTION_INFO, dateToIso(), EngelliIzinleri(), isoToDate(), TABS (+21 more)

### Community 14 - "Abonelik Servisi"
Cohesion: 0.06
Nodes (38): AdminSubscriptionsController, Subscriptions, Subscription, CreatedAt, EndDate, HolderName, Id, Lot (+30 more)

### Community 15 - "Plaka Oylama"
Cohesion: 0.08
Nodes (15): _banner(), GateAgent, PlateVoter, Reading, VoteResult, PlateResult, levenshtein(), FakeRecognizer (+7 more)

### Community 16 - "Docker Compose Servisleri"
Cohesion: 0.04
Nodes (47): build, container_name, depends_on, environment, ports, profiles, condition, container_name (+39 more)

### Community 17 - "AgentManager"
Cohesion: 0.08
Nodes (6): BaseCameraAgent, is_file_source(), mask_source(), StillImageCapture, encode_jpeg(), StillImageTests

### Community 18 - "DateTime"
Cohesion: 0.11
Nodes (13): ReservationsController, SlotType, Disabled, Standard, CreateReservationRequest, ReservationDto, ReservationQuoteDto, ReservationQuoteRequest (+5 more)

### Community 19 - "typing"
Cohesion: 0.05
Nodes (17): _cuda_available(), ModelRegistry, BaseOcr, build_ocr(), EasyOcrEngine, load_char_classes(), NullOcr, OcrResult (+9 more)

### Community 20 - "main.py"
Cohesion: 0.07
Nodes (20): _agent_or_404(), agent_snapshot(), agent_stream(), assign_agent(), config_slots(), health(), http_error_handler(), _layout_or_error() (+12 more)

### Community 21 - "AppException.BadRequest"
Cohesion: 0.09
Nodes (12): UserRole, Admin, Driver, Operator, AdminUserDto, CreateUserRequest, LoginRequest, LoginResponse (+4 more)

### Community 22 - "Backend İstemcisi"
Cohesion: 0.09
Nodes (9): BackendClient, build_plate_event(), _error_message(), utc_now_iso(), MockBackend, OccupancyAgentTests, wait_for(), BackendClientTests (+1 more)

### Community 23 - "Demo Video Üretici"
Cohesion: 0.08
Nodes (31): ascii_text(), draw_car_top(), _polys(), render_background(), render_sample(), format_display(), DisplayTests, assign_cars() (+23 more)

### Community 24 - "Vision ve Eğitim Belgeleri"
Cohesion: 0.07
Nodes (33): B1 requirement: daytime plate accuracy >= 90%, bolme.py (70/20/10 split), colab_egitim.ipynb (Colab/Kaggle T4 training), degerlendir.py (evaluation, B1 daytime >= 90%), egit_doluluk.py (optional vehicle/occupancy model), egit_karakter_okuyucu.py (char reader training), egit_plaka_tespit.py (plate detector training), indir_veri.py (Roboflow dataset download) (+25 more)

### Community 25 - "C# Namespace Bağımlılıkları"
Cohesion: 0.18
Nodes (5): OtoparkSistemi.Api.Domain, OtoparkSistemi.Api.Data, OtoparkSistemi.Tests, OtoparkSistemi.Api.BackgroundServices, OtoparkSistemi.Api.Services

### Community 26 - "Abonelik Sayfaları"
Cohesion: 0.14
Nodes (31): applySubscription(), getMySubscriptions(), getSubscriptionPlans(), getSubscriptionReport(), updateSubscription(), withdrawSubscription(), PendingSubscriptions(), QUICK_REASONS (+23 more)

### Community 27 - "devDependencies"
Cohesion: 0.40
Nodes (5): devDependencies, vite@^6.3.5, @vitejs/plugin-react@^4.5.0, vite, @vitejs/plugin-react

### Community 28 - "Kroki Düzen Kayıt Defteri"
Cohesion: 0.13
Nodes (6): config_layouts(), LayoutEntry, LayoutNotFound, LayoutRegistry, RegistryTests, SampleSceneTests

### Community 29 - "react"
Cohesion: 0.10
Nodes (42): generateDemoData(), qs(), getReviewQueue(), getViolations(), getLotLayout(), getLots(), getPublicTariffs(), getRecommendation() (+34 more)

### Community 30 - "3D Otopark Haritası"
Cohesion: 0.13
Nodes (29): three@^0.186.0, carIdentity(), CITIES_COMMON, GROUPS, hashSeed(), loadFleet(), MODEL_WEIGHTS, PAINT_TOTAL (+21 more)

### Community 31 - "useAuth"
Cohesion: 0.33
Nodes (9): useAuth(), ProtectedRoute(), canAccessPath(), homePathForRole(), ROLES, DEMO_ACCOUNTS, Giris(), KayitOl() (+1 more)

### Community 32 - "AgentManager"
Cohesion: 0.07
Nodes (11): AgentManager, load_camera_config(), OccupancyAgent, _read_env_file(), Settings, _to_bool(), lifespan(), ManagerTests (+3 more)

### Community 33 - "SharedWebcamReader"
Cohesion: 0.09
Nodes (4): SharedWebcam, SharedWebcamReader, FakeCap, SharedWebcamTests

### Community 34 - "API Sözleşmesi Belgeleri"
Cohesion: 0.10
Nodes (24): AgentStatusStore, DataRetentionWorker (KVKK, hourly), DemoDataService (POST /api/admin/demo-data), ReportService, ReservationService, Project agents / module distribution, AgentManager + Vision API (start/stop, heartbeat, /recognize), GateAgent (Entry/Exit plate recognition, multi-frame voting) (+16 more)

### Community 35 - "EF Veri Modeli"
Cohesion: 0.08
Nodes (24): AuditLogs, Tariffs, Vehicles, AuditLog, Action, CreatedAt, Details, Id (+16 more)

### Community 36 - "Navbar ve Mobil Menü"
Cohesion: 0.14
Nodes (21): BrandLogo(), CountBadge(), buildMenu(), groupBadgeTotal(), userInitials(), DrawerLink(), MobileDrawer(), panel (+13 more)

### Community 37 - "NasilCalisir.jsx"
Cohesion: 0.16
Nodes (9): ErrorBoundary, ErrorFallback(), VARIANTS, NasilCalisir(), Tanitim3D, STEPS, Tanitim(), isLowEndDevice() (+1 more)

### Community 38 - "Denetim ve Yönetici İşlemleri"
Cohesion: 0.12
Nodes (7): AssignSlotRequest, SlotDetailDto, AppException, StatusCode, SlotAssignmentService, UtcNow, SlotAssignmentTests

### Community 39 - "Seed ve Kroki Düzenleri"
Cohesion: 0.18
Nodes (11): Zones, LotLayouts, Zone, Code, Floor, Id, Lot, LotId (+3 more)

### Community 40 - "Polycar Palet Dönüştürücü"
Cohesion: 0.09
Nodes (13): CARS, decodePng(), findPalette(), flatten(), here, HEROES, loader, manifest (+5 more)

### Community 41 - "3D Tanıtım Sahnesi"
Cohesion: 0.16
Nodes (23): clamp01(), createIntroScene(), loop(), placeCamera(), update(), easeInOut(), HERO_MODEL, HERO_PLATE (+15 more)

### Community 42 - "ParkingView.jsx"
Cohesion: 0.18
Nodes (20): ViewModeToggle(), CarShape(), clamp(), Decor(), fallbackDecor(), isDisabledSlot(), ParkingMap(), ROW_Y (+12 more)

### Community 43 - "Layout.jsx"
Cohesion: 0.14
Nodes (14): Layout(), BottomNav(), showsBottomNav(), ADMIN_LINKS, ADMIN_MANAGE_LINKS, ADMIN_REPORT_LINKS, DRIVER_BOTTOM_LINKS, DRIVER_LINKS (+6 more)

### Community 44 - "SlotLayout"
Cohesion: 0.20
Nodes (4): _lot_from_id(), load_layout(), SlotLayout, SlotsFileTests

### Community 46 - "Giriş Olayı Varlığı"
Cohesion: 0.08
Nodes (23): GateEvents, GateEvent, CameraId, CapturedAt, Confidence, CreatedAt, Decision, Fee (+15 more)

### Community 47 - "Otopark Varlığı ve JSON"
Cohesion: 0.12
Nodes (17): ParkingLots, ParkingLot, Address, Code, CreatedAt, DecorJson, Description, FloorsJson (+9 more)

### Community 48 - "Yol Tarifi ve Şehir Haritası"
Cohesion: 0.18
Nodes (19): ANKARA, CityMap(), ClickHandler(), FitBounds(), lotIcon(), youIcon, ACTIVE_RES, hasLocation() (+11 more)

### Community 49 - "simulator.py"
Cohesion: 0.05
Nodes (17): candidates(), _convert(), correct(), is_valid(), iter_all_city_codes(), PlateCorrection, split_plate(), CorrectionTests (+9 more)

### Community 50 - "Park Oturumu Varlığı"
Cohesion: 0.10
Nodes (21): ParkingSessions, ParkingSession, EntryTime, ExitTime, Fee, Id, IsDisabledPermit, IsManualEntry (+13 more)

### Community 51 - "Sahte Ödeme Sağlayıcı"
Cohesion: 0.19
Nodes (8): CardInfo, IPaymentProvider, Name, MockPaymentProvider, Name, PaymentChargeRequest, PaymentProviderResult, MockPaymentProviderTests

### Community 52 - "SlotSmoother"
Cohesion: 0.36
Nodes (3): SlotObservation, SlotSmoother, SmootherTests

### Community 53 - "sys"
Cohesion: 0.06
Nodes (35): collect(), label_for(), main(), split_items(), char_accuracy(), main(), print_summary(), read_label_csv() (+27 more)

### Community 54 - "KVKK Talep Varlığı"
Cohesion: 0.06
Nodes (33): PrivacyRequests, PrivacyRequest, CreatedAt, Email, FullName, Id, Message, Note (+25 more)

### Community 55 - "Ödeme Varlığı"
Cohesion: 0.11
Nodes (19): Payments, Payment, Amount, CardLast4, CreatedAt, CreatedBy, Id, Message (+11 more)

### Community 56 - "Plaka İnceleme Varlığı"
Cohesion: 0.11
Nodes (19): PlateReviews, PlateReview, CameraId, Confidence, CorrectedPlate, CreatedAt, Gate, GateEvent (+11 more)

### Community 57 - "Rezervasyon Varlığı"
Cohesion: 0.11
Nodes (19): Reservations, Reservation, Amount, CreatedAt, EndTime, Id, PaidAt, Plate (+11 more)

### Community 58 - "Doluluk Anlık Görüntüsü"
Cohesion: 0.12
Nodes (13): OccupancySnapshot, Disabled, Free, FreeForPermitHolders, Lot, OccupancyRate, Occupied, Reserved (+5 more)

### Community 59 - "Proje ve Çözüm Dosyaları"
Cohesion: 0.12
Nodes (15): net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), net10.0, Microsoft.EntityFrameworkCore.Sqlite (10.0.0), BCrypt.Net-Next (4.0.3), Microsoft.AspNetCore.Authentication.JwtBearer (10.0.0), Microsoft.EntityFrameworkCore (10.0.0), Microsoft.EntityFrameworkCore.Design (10.0.0) (+7 more)

### Community 60 - "Kullanıcı Varlığı"
Cohesion: 0.14
Nodes (14): Users, User, CreatedAt, Email, FullName, Id, IsActive, KvkkAccepted (+6 more)

### Community 61 - "AuthContext.jsx"
Cohesion: 0.26
Nodes (10): getMe(), login(), register(), setUnauthorizedHandler(), TOKEN_KEY, USER_KEY, AuthContext, AuthProvider() (+2 more)

### Community 62 - "JWT Token Servisi"
Cohesion: 0.12
Nodes (7): ClaimsPrincipalExtensions, JwtOptions, Audience, ExpiresMinutes, Issuer, Key, TokenService

### Community 63 - "Vision Şemaları"
Cohesion: 0.18
Nodes (12): AgentInfo, CamelModel, ErrorResponse, HealthResponse, LayoutSummary, ModelsHealth, OccupancyAnalyzeResponse, OccupancyPayload (+4 more)

### Community 64 - "Frontend UI Kuralları"
Cohesion: 0.14
Nodes (11): Komuta yuzeyleri (--ap-chrome-*, --ap-accent-on-dark), CSS hareket token'lari (--ap-dur-1/2/3, --ap-ease), cssToken() / THEME_EVENT / useTheme() JS boyama, Mevcut paylasilan bilesenler (StatCard, PageHeader, EmptyState, Loading, ErrorAlert, Modal, MeterBar, PlateBadge), theme/tokens.css anlamsal token'lar (--ap-*), Stil katman sirasi (Bootstrap > tokens.css > styles.css > admin.css), src/components/loader/CarLoader.css, frontend index.html uygulama kabugu (+3 more)

### Community 65 - "theme.js"
Cohesion: 0.14
Nodes (19): canUseWebGL(), HeroStage(), saveData(), sceneColors(), cardColor(), PanelBody(), RingMenu(), applyTheme() (+11 more)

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
Nodes (9): src/api/*.js cagrilari, ParkingMap3D / introScene / carFleet 3D sahne, useParkingHub / useParkingLive hooks, api/client.js fetch sarmalayici (JWT, 401 -> cikis), AuthContext / ProtectedRoute (rol bazli), LotContext (secili otopark, akillipark_lot), Coklu otopark ve engelli park yerleri (sozlesme bolum 11, UC-14/15/16), ParkingMap SVG kroki (cok otopark/kat, zoom) (+1 more)

### Community 70 - "package.json"
Cohesion: 0.06
Nodes (42): dependencies, bootstrap@^5.3.6, bootstrap-icons@^1.13.1, chart.js@^4.4.9, @fontsource-variable/inter@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, gsap@^3.13.0, @gsap/react@^2.1.2 (+34 more)

### Community 72 - "Veri Seti Tanımları"
Cohesion: 0.12
Nodes (16): karakter_okuma, aciklama, format, hedef, project, url, version, workspace (+8 more)

### Community 73 - "Kamera Ayarları"
Cohesion: 0.12
Nodes (16): cameras, cooldownSeconds, enabled, fps, fullReportSeconds, gate, id, lotCode (+8 more)

### Community 75 - "İhlal Varlığı"
Cohesion: 0.17
Nodes (12): Violations, Violation, DetectedAt, Id, Lot, LotId, Note, ResolvedAt (+4 more)

### Community 76 - "Yardımcılar ve Saat Dilimi"
Cohesion: 0.15
Nodes (4): VisionApiKeyAttribute, Money, TimeHelper, TurkeyTime

### Community 77 - "Park Yeri Varlığı"
Cohesion: 0.13
Nodes (15): ParkingSlots, ParkingSlot, Code, Confidence, Id, IsActive, IsOccupied, MapH (+7 more)

### Community 78 - "Bölge Durum Sayımı"
Cohesion: 0.15
Nodes (11): ZoneState, ActiveSessions, Disabled, Free, Occupied, Reserved, ReservedSlotIds, Slots (+3 more)

### Community 79 - "Proje Genel Bakış"
Cohesion: 0.18
Nodes (14): Training agent (Roboflow, YOLOv8, ONNX, B1), Sayfa -> use-case eslemesi (UC-01..UC-17), Vite proxy (/api, /hubs, /vision), SharkPark Web Arayuzu (frontend README), docs/AJANLAR.md (modul/ekip dagilimi), docs/API_SOZLESMESI.md (tek dogru kaynak), backend (ASP.NET Core 10, EF Core, SignalR, JWT), Veritabani: SQLite varsayilan / PostgreSQL 17 (+6 more)

### Community 80 - "Demo Test Rehberi"
Cohesion: 0.16
Nodes (15): DbSeeder.cs (GAZI cep kodlari A01-C08), Demo kameralari (6_demo_baslat.bat, cameras.demo.yaml, CAMERAS_FILE), tools/demo_uret.py demo icerik uretici, Engelli cep ihlali tespiti (A02, 06 ENG 061), Uctan uca demo senaryosu (simulator.py --scenario full-demo, 26 kontrol), Demo / Simulasyon Test Rehberi, Kamera Testi plaka tanima testi (fotograf yukleme), Plakayla giris-cikis LPR zinciri (POST /api/vision/plate-events) (+7 more)

### Community 81 - "Polycar Render"
Cohesion: 0.12
Nodes (12): build_layouts(), fetch_json(), floor_tag(), main(), parse_args(), write_layout(), _lin_to_srgb(), load_model() (+4 more)

### Community 82 - "Postgres Compose"
Cohesion: 0.14
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart (+5 more)

### Community 83 - "Engelli İzin Varlığı"
Cohesion: 0.14
Nodes (14): DisabledPermits, DisabledPermit, CreatedAt, DocumentNo, HolderName, Id, Note, Plate (+6 more)

### Community 84 - "Skeleton.jsx"
Cohesion: 0.54
Nodes (6): Skeleton(), SkeletonCard(), SkeletonMap(), SkeletonTable(), SkeletonText(), Status()

### Community 85 - "Sistem Ayarları"
Cohesion: 0.15
Nodes (13): Settings, SystemSettings, AbandonedThresholdHours, ConfidenceThreshold, DailyMaxFee, DataRetentionDays, FreeMinutes, GracePeriodMinutes (+5 more)

### Community 86 - "Program ve SignalR Hub"
Cohesion: 0.15
Nodes (3): SchemaInfo, ParkingHub, OtoparkSistemi.Api.Hubs

### Community 87 - "smoothScroll.js"
Cohesion: 0.53
Nodes (4): hasScrollableAncestor(), initSmoothScroll(), maxScroll(), wheelPixels()

### Community 90 - "Şema ve Seed Belgeleri"
Cohesion: 0.17
Nodes (11): AppDbContext (UTC converters), DbSeeder + LotLayouts.Row (map generation), LotHelpers (LotDefaults.DefaultLotCode = GAZI), SchemaGuard (old schema detection), Seed lots (GAZI, MERKEZ, AVM, HASTANE), Database schema (EF Core Entities.cs, EnsureCreated), Tables (Users, Vehicles, Zones, ParkingSlots, ParkingSessions, Reservations, Payments, GateEvents, ...), Lot locations latitude/longitude (v3) (+3 more)

### Community 91 - "Çoklu Otopark ve Engelli Kuralları"
Cohesion: 0.20
Nodes (10): GateService (entry/exit decision), ParkingHub (SignalR /hubs/parking, operators group), ParkingService (occupancy/recommendation/locate), PermitService (+ PermitRules), Disabled-slot violation detection, DisabledPermit, MapDecor (road, entry, exit, building, elevator, label), Multi-lot and disabled parking (v2, section 11) (+2 more)

### Community 92 - "FeeCalculatorTests"
Cohesion: 0.19
Nodes (3): FeeCalculator, FeeCalculatorTests, PlateHelperTests

### Community 93 - "Başlatma Profilleri"
Cohesion: 0.18
Nodes (10): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, launchUrl, profiles (+2 more)

### Community 95 - "CarLoader.jsx"
Cohesion: 0.67
Nodes (3): CarLoader(), SPOKES, Wheel()

### Community 99 - "Tür Bazlı Sayımlar"
Cohesion: 0.25
Nodes (7): TypeCounts, CameraOccupied, Free, Occupied, Reserved, Sessions, Total

### Community 100 - "Rezervasyon.jsx"
Cohesion: 0.09
Nodes (49): addVehicle(), applyPermit(), cancelReservation(), createReservation(), deleteVehicle(), getMyPermits(), getMyReservations(), getMySessions() (+41 more)

### Community 102 - "GateService.ProcessAsync"
Cohesion: 0.09
Nodes (12): AuthController, PrivacyController, VehiclesController, OperatorController, PermitsController, SubscriptionsController, GateDecisionResponse, ManualPlateRequest (+4 more)

### Community 104 - "Ödeme Belgeleri"
Cohesion: 0.29
Nodes (6): Backend xUnit tests (SQLite in-memory), FeeCalculator (pure fee calculation), IPaymentProvider (Mock / iyzico), MockPaymentProvider (iyzico sandbox imitation), PaymentService, POST /api/payments/pay (Mock iyzico sandbox)

### Community 105 - "react"
Cohesion: 0.09
Nodes (72): createTariff(), createUser(), deleteTariff(), deleteUser(), getAbandoned(), getAdminLots(), getAuditLogs(), getOccupancyReport() (+64 more)

### Community 108 - "Marka Wordmark Görseli"
Cohesion: 0.40
Nodes (5): Wordmark for Dark Chrome Surfaces (navbar/showcase), Orange Brand Accent Color, Orange Rounded-Square Parking 'P' Badge, White Wordmark Lettering on Transparent Background, Brand Wordmark Image (light-on-dark)

### Community 109 - "graphify Kuralları"
Cohesion: 0.50
Nodes (3): graphify skill (/graphify trigger), graphify knowledge graph (graphify-out/), graphify update . (AST-only rebuild)

### Community 111 - "Favicon"
Cohesion: 0.67
Nodes (4): Brand Red Rounded Square (#e0091f), C2PA Content Credentials Manifest (Claude-provided), Favicon (Parking P Logo), White Stroked 'P' Parking Glyph

## Knowledge Gaps
- **371 isolated node(s):** `Allowed`, `Denied`, `PendingReview`, `Entry`, `Exit` (+366 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1020 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `theme.js`, `Rezervasyon.jsx`, `NasilCalisir.jsx`, `package.json`, `Navbar ve Mobil Menü`, `CanliIzleme.jsx`, `react`, `ParkingView.jsx`, `Layout.jsx`, `Ajan Ofisi ve Kamera Testi`, `Toast.jsx`, `format.js`, `3D Tanıtım Sahnesi`, `Yol Tarifi ve Şehir Haritası`, `Abonelik Sayfaları`, `AuthContext.jsx`, `3D Otopark Haritası`, `useAuth`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **What connects `Allowed`, `Denied`, `PendingReview` to the rest of the system?**
  _371 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DateTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05030181086519115 - nodes in this community are weakly interconnected._
- **Why does `ParkingSlot` connect `Park Yeri Varlığı` to `DateTime`, `EF Veri Modeli`, `Tür Bazlı Sayımlar`, `ParkingService`, `Seed ve Kroki Düzenleri`, `Denetim ve Yönetici İşlemleri`, `İhlal Varlığı`, `DB Şema ve Arka Plan İşleri`, `Bölge Durum Sayımı`, `DateTime`, `Park Oturumu Varlığı`, `Rezervasyon Varlığı`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `Giriş ve Ödeme Testleri` be split into smaller, more focused modules?**
  _Cohesion score 0.0889894419306184 - nodes in this community are weakly interconnected._
- **Why does `ParkingService` connect `ParkingService` to `DateTime`, `Giriş ve Ödeme Testleri`, `Tür Bazlı Sayımlar`, `GateService.ProcessAsync`, `DemoDataService.GenerateAsync`, `Operatör Canlı İzleme`, `ParkingService`, `Denetim ve Yönetici İşlemleri`, `Cep Durumu ve Gerçek Zaman`, `DB Şema ve Arka Plan İşleri`, `Bölge Durum Sayımı`, `DateTime`, `C# Namespace Bağımlılıkları`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `test_agents.py` be split into smaller, more focused modules?**
  _Cohesion score 0.054414414414414414 - nodes in this community are weakly interconnected._
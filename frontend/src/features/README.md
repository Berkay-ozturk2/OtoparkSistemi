# `src/features/` — özellik bazlı modüller

Büyümüş sayfalar (`pages/**`, 500+ satır) burada **özellik klasörlerine** bölünür.
Uygulanmış örnekler:

| Eski sayfa | Yeni modül | Hook |
| --- | --- | --- |
| `pages/driver/Rezervasyon.jsx` | `features/reservation/` | `useReservationFlow` |
| `pages/operator/KameraTesti.jsx` | `features/operator/camera-test/` | `useCameraTest` (+ `useRecognizeTest`, `useOccupancyTest`) |

Sıradakiler (aynı şablon): `components/ParkingMap.jsx` → `features/parking-map/`,
`pages/operator/AjanOfisi.jsx` → `features/operator/agent-office/`.

## Klasör şablonu

```
features/<alan>/<özellik>/
├── index.js               # dış yüz: default = sayfa bileşeni, + hook'lar / sabitler
├── <Özellik>Page.jsx      # YALNIZCA yerleşim: hook'u çağırır, bileşenlere prop dağıtır
├── constants.js           # adım etiketleri, debounce/poll süreleri, varsayılanlar
├── utils.js               # saf yardımcılar (React'siz → kolayca test edilir)
├── hooks/
│   └── use<Özellik>.js    # durum + yan etkiler + API çağrıları + işleyiciler
└── components/
    ├── <Parça>.jsx        # tek işlevli, veriyi prop olarak alan görsel bileşen
    └── <Parça>.module.css # (gerekirse) bileşene özel stil — yalnız tokens.css değişkenleri
```

## Kurallar

1. **Rota yolu değişmez.** Eski `pages/...jsx` dosyası tek satırlık yönlendirmeye dönüşür:
   `export { default } from '../../features/<özellik>';` — `App.jsx`'teki `lazy()` import'u ve
   kod bölme (chunk) aynı kalır.
2. **Veri hook'ta, görünüm bileşende** (frontend/AGENTS.md §4). Bileşenler `api/*`, `useLot`, `useToast`
   çağırmaz; istisna: bağımsız bir test/alt panel kendi küçük hook'unu kullanabilir
   (örn. `RecognizeTestCard` → `useRecognizeTest`).
3. Hook dönüş değeri **adım/alan bazında gruplanır** (`selection`, `payment`, `cancel` …) ki sayfa
   bir grubu tek prop olarak geçebilsin.
4. Taşıma sırasında **JSX işaretlemesi ve sınıf adları birebir korunur**; görsel değişiklik ayrı iş.
   `api/*`, `realtime/*` ve 3D sahne mantığı bu işte değişmez.
5. Paylaşılan genel bileşenler (`PageHeader`, `Loading`, `Modal` …) `src/components/`'te kalır;
   yalnız bu özelliğe ait olanlar `features/.../components/`'e girer.
6. Saf yardımcılar (`utils.js`) için `src/__tests__/` altında birim testi yazılır.
7. Yeni stil: Bootstrap yardımcıları **ya da** `tw:` önekli Tailwind sınıfları
   (`src/theme/tailwind.css`, renkler yalnız token'dan). Aynı özellik için ikisini karıştırmayın —
   Tailwind @layer içinde olduğundan Bootstrap'e yenilir.

## Yeni bir sayfayı bölme adımları

1. Sayfadaki `useState`/`useEffect`/API çağrılarını `hooks/use<Özellik>.js`'e taşı; JSX'in
   kullandığı her şeyi döndür.
2. JSX'i kartlara/adımlara göre `components/` altına böl; her parça yalnız ihtiyaç duyduğu prop'ları alsın.
3. `<Özellik>Page.jsx`'te hook'u çağırıp parçaları yerleştir; `index.js`'ten dışa aktar.
4. Eski sayfa dosyasını yönlendirmeye çevir.
5. `npm run typecheck && npm run build && npx vitest run`, ardından sayfayı açık ve koyu temada kontrol et.

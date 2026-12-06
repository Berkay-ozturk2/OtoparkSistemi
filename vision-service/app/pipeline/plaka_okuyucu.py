"""
Plaka okuma çekirdek modülü (PlakaTanimaSistemi projesinden alındı).

Kaynak: Desktop/PlakaTanimaSistemi/automatic-number-plate-recognition-python-yolov8/plaka_okuyucu.py
Algoritma aynen korunmuştur; görüntü servisine uyum için yalnızca şunlar eklendi:
  * plaka bulucunun güven eşiği parametre oldu (plaka_conf, varsayılan 0.25 — eskisiyle aynı)
  * her okumaya plaka bulucunun tespit güveni ('tespit_guveni') ve plaka kutusu ('plaka_kutu') eklendi
  * plaka izi, backend'e gönderilecek en iyi plaka kırpıntısını ('kirpim') saklar

Modeller (vision-service/models/):
  plaka_bulucu.pt    : YOLOv8s, sahnede plakanın yerini bulur (1 sınıf)
  karakter_modeli.pt : YOLOv8s, kırpılmış plakada 33 karakteri okur (0-9 + Türk plakası harfleri)

İçerik:
  - Türkiye plaka formatı kuralları ve en az değişiklikle düzeltme
  - Karakter kutularını plakalara gruplama (tek satır + iki satırlı kare plaka)
  - Gece / düşük ışık için uyarlanabilir görüntü iyileştirme
  - Çok kareli oylama ile plaka takibi (tek karelik hatalı okumaları eler)
"""

import time
from collections import defaultdict

import cv2
import numpy as np

# ---------------------------------------------------------------------------
# 1) TÜRKİYE PLAKA FORMATI
# ---------------------------------------------------------------------------
# Resmi formatlar (il kodu 01-81):
#   99 X 9999   / 99 X 99999     -> 1 harf : 4-5 rakam
#   99 XX 999   / 99 XX 9999     -> 2 harf : 3-4 rakam
#   99 XXX 99   / 99 XXX 999     -> 3 harf : 2-3 rakam
GECERLI_BOLUNMELER = {1: (4, 5), 2: (3, 4), 3: (2, 3)}

# Türk plakalarında kullanılmayan harfler: Ç Ğ İ Ö Ş Ü Q W X
PLAKA_HARFLERI = set("ABCDEFGHIJKLMNOPRSTUVYZ")
RAKAMLAR = set("0123456789")

# Harf yerine rakam okunmuşsa (veya tersi) kullanılacak dönüşümler
HARF_TO_RAKAM = {'O': '0', 'Q': '0', 'D': '0', 'U': '0', 'I': '1', 'J': '1', 'L': '1',
                 'T': '7', 'Z': '2', 'A': '4', 'S': '5', 'G': '6', 'B': '8'}
RAKAM_TO_HARF = {'0': 'O', '1': 'I', '2': 'Z', '4': 'A', '5': 'S', '6': 'G',
                 '7': 'T', '8': 'B'}


def _rakama(c):
    if c in RAKAMLAR:
        return c, False
    if c in HARF_TO_RAKAM:
        return HARF_TO_RAKAM[c], True
    return None, False


def _harfe(c):
    if c in PLAKA_HARFLERI:
        return c, False
    if c in RAKAM_TO_HARF:
        return RAKAM_TO_HARF[c], True
    if c == 'Q':
        return 'O', True
    return None, False


def plaka_duzelt(metin, guvenler=None):
    """
    Ham metni Türk plaka formatına oturtur.

    Tüm geçerli (harf sayısı, rakam sayısı) bölünmelerini dener ve en AZ
    karakter değişikliği gerektireni seçer. Değiştirilen karakterin model
    güveni yüksekse maliyet de yüksek olur (emin olunan karakter zor değişir).

    Eski kod her zaman önce '1 harf' bölünmesini deniyordu; bu yüzden
    '34ED418' gibi doğru bir okuma '34E0418'e bozuluyordu.

    Dönüş: (duzeltilmis_metin, degisiklik_sayisi) veya (None, None)
    """
    metin = ''.join(c for c in str(metin).upper() if c.isalnum())
    n = len(metin)
    if n not in (7, 8):
        return None, None
    if guvenler is None or len(guvenler) != n:
        guvenler = [0.5] * n

    en_iyi, en_iyi_maliyet, en_iyi_degisiklik = None, float('inf'), None

    for harf_sayisi, (dmin, dmax) in GECERLI_BOLUNMELER.items():
        rakam_sayisi = n - 2 - harf_sayisi
        if not (dmin <= rakam_sayisi <= dmax):
            continue

        sonuc, maliyet, degisiklik, gecerli = [], 0.0, 0, True
        for i, c in enumerate(metin):
            if i < 2 or i >= 2 + harf_sayisi:
                yeni, degisti = _rakama(c)
            else:
                yeni, degisti = _harfe(c)
            if yeni is None:
                gecerli = False
                break
            if degisti:
                degisiklik += 1
                maliyet += 1.0 + float(guvenler[i])
            sonuc.append(yeni)

        if not gecerli:
            continue
        aday = ''.join(sonuc)
        il = int(aday[:2])
        if not (1 <= il <= 81):
            continue
        if maliyet < en_iyi_maliyet:
            en_iyi, en_iyi_maliyet, en_iyi_degisiklik = aday, maliyet, degisiklik

    return en_iyi, en_iyi_degisiklik


def plaka_gecerli_mi(metin):
    return plaka_duzelt(metin)[0] is not None


def plaka_formatla(metin):
    """'34ABC123' -> '34 ABC 123' (ekranda okunaklı gösterim için)."""
    if not metin or len(metin) < 4:
        return metin
    i = 2
    while i < len(metin) and metin[i].isalpha():
        i += 1
    return f"{metin[:2]} {metin[2:i]} {metin[i:]}"


# ---------------------------------------------------------------------------
# 2) KARAKTER KUTULARINI PLAKALARA GRUPLAMA
# ---------------------------------------------------------------------------
def okuma_sirasi(cx, cy, h):
    """Karakter merkezlerinden okuma sırası (indeks listesi).
    Tek satır: soldan sağa. İki satır (kare plaka): önce üst, sonra alt satır."""
    cx, cy = np.asarray(cx, np.float64), np.asarray(cy, np.float64)
    n = len(cx)
    if n == 0:
        return []
    med_h = float(np.median(h))
    if n >= 3 and np.ptp(cx) > 1e-6:
        a, b = np.polyfit(cx, cy, 1)
        artik = cy - (a * cx + b)
    else:
        artik = np.zeros(n)
    if np.abs(artik).max() < 0.45 * med_h:
        gruplar = [list(range(n))]
    else:
        gruplar = [[i for i in range(n) if artik[i] < 0], [i for i in range(n) if artik[i] >= 0]]
    return [i for g in gruplar for i in sorted(g, key=lambda i: cx[i])]


def karakterleri_grupla(kutular, sinif_isimleri):
    """
    YOLO karakter kutularını (x1,y1,x2,y2,skor,sinif) plakalara ayırır.

    - Yakın karakterler birleşim-bul (union-find) ile aynı kümeye düşer;
      farklı araçların plakaları ayrı kalır.
    - Küme içinde dikey ayrım varsa iki satırlı (kare) plaka kabul edilir ve
      önce üst satır, sonra alt satır soldan sağa okunur.
    - Aynı yere düşen çift tespitlerden (ör. '0' ve 'O') yüksek skorlu kalır.

    Dönüş: [{'metin', 'guvenler', 'kutu': (x1,y1,x2,y2)}, ...]
    """
    if not kutular:
        return []

    k = np.asarray(kutular, dtype=np.float32)
    n = len(k)
    cx = (k[:, 0] + k[:, 2]) / 2
    cy = (k[:, 1] + k[:, 3]) / 2
    h = np.maximum(1.0, k[:, 3] - k[:, 1])

    ebeveyn = list(range(n))

    def bul(i):
        while ebeveyn[i] != i:
            ebeveyn[i] = ebeveyn[ebeveyn[i]]
            i = ebeveyn[i]
        return i

    for i in range(n):
        for j in range(i + 1, n):
            hm = max(h[i], h[j])
            # Boyları çok farklı karakterler aynı plakaya ait değildir
            if min(h[i], h[j]) / hm < 0.5:
                continue
            if abs(cx[i] - cx[j]) < 2.2 * hm and abs(cy[i] - cy[j]) < 1.4 * hm:
                ebeveyn[bul(i)] = bul(j)

    kumeler = defaultdict(list)
    for i in range(n):
        kumeler[bul(i)].append(i)

    plakalar = []
    for indeksler in kumeler.values():
        if len(indeksler) < 5:  # Türk plakası en az 7 karakter; 5 altı gürültü
            continue

        # Çift tespitleri ele (aynı konumda farklı sınıf)
        indeksler.sort(key=lambda i: -k[i, 4])
        temiz = []
        for i in indeksler:
            w_i = k[i, 2] - k[i, 0]
            if not any(abs(cx[i] - cx[j]) < 0.45 * w_i and abs(cy[i] - cy[j]) < 0.5 * h[i] for j in temiz):
                temiz.append(i)

        # Satırlara ayır (kare plaka desteği). Eğik tek satırlı plakada y'ye göre
        # bölmek karakter sırasını bozar; bu yüzden kutu merkezlerinden geçen
        # doğruya uzaklığa bakılır, yalnızca uzaklık büyükse iki satır kabul edilir.
        sirali = okuma_sirasi(cx[temiz], cy[temiz], h[temiz])
        sirali = [temiz[i] for i in sirali]

        metin = ''.join(str(sinif_isimleri[int(k[i, 5])]).upper() for i in sirali)
        guvenler = [float(k[i, 4]) for i in sirali]
        kutu = (int(k[sirali, 0].min()), int(k[sirali, 1].min()),
                int(k[sirali, 2].max()), int(k[sirali, 3].max()))
        plakalar.append({'metin': metin, 'guvenler': guvenler, 'kutu': kutu})

    return plakalar


# ---------------------------------------------------------------------------
# 3) GECE / DÜŞÜK IŞIK İYİLEŞTİRME
# ---------------------------------------------------------------------------
_clahe = cv2.createCLAHE(clipLimit=2.5, tileGridSize=(8, 8))


def parlaklik(frame):
    kucuk = cv2.resize(frame, (160, 90))
    return float(cv2.cvtColor(kucuk, cv2.COLOR_BGR2GRAY).mean())


def goruntu_iyilestir(frame, mod="auto", karanlik_esik=70):
    """
    mod: 'off' | 'on' | 'auto'
    'auto' yalnızca karanlık karelerde (gece, kapalı hava, otopark içi)
    CLAHE + gama düzeltmesi uygular. Gündüz kareye dokunmaz; böylece modelin
    eğitildiği görüntü dağılımından gereksiz yere uzaklaşılmaz.
    Dönüş: (islenmis_kare, uygulandi_mi)
    """
    if mod == "off":
        return frame, False
    if mod == "auto" and parlaklik(frame) >= karanlik_esik:
        return frame, False

    lab = cv2.cvtColor(frame, cv2.COLOR_BGR2LAB)
    l, a, b = cv2.split(lab)
    l = _clahe.apply(l)
    # Gama < 1 karanlık bölgeleri açar
    tablo = (np.linspace(0, 1, 256) ** 0.7 * 255).astype(np.uint8)
    l = cv2.LUT(l, tablo)
    return cv2.cvtColor(cv2.merge((l, a, b)), cv2.COLOR_LAB2BGR), True


ARAC_SINIFLARI = [2, 3, 5, 7]  # COCO: araba, motosiklet, otobüs, kamyon


def _arac_pencereleri(x1, y1, x2, y2, fw, fh):
    """
    Araç kutusunun alt bölümünü örtüşen pencerelere böler. Her pencere modele
    ayrı ayrı (büyütülerek) verilir; böylece karakterler, modelin eğitildiği
    'yakın plaka' boyutuna gelir. Pencere genişliği 0.6W, kayma 0.2W olduğu
    için genişliği araç genişliğinin %40'ına kadar olan bir plaka en az bir
    pencereye tamamen sığar.
    """
    W, H = x2 - x1, y2 - y1
    ww, wh = int(0.6 * W), int(0.3 * W)
    alt_sinir = y2 + 0.05 * H
    pencereler = []
    y = y1 + 0.35 * H
    while True:
        yy = int(min(y, alt_sinir - wh))
        for fx in (0.0, 0.2, 0.4):
            xx = int(x1 + fx * W)
            p = (max(0, xx), max(0, yy), min(fw, xx + ww), min(fh, yy + wh))
            if p[2] - p[0] > 20 and p[3] - p[1] > 10:
                pencereler.append(p)
        if y + wh >= alt_sinir:
            break
        y += 0.15 * W
    return pencereler


def _eksik_suphesi(g, plaka_kutu):
    """
    Plaka bulucunun kutusu biliniyorsa, okunan karakterlerin plakanın tamamını
    kaplayıp kaplamadığına bakar. Sağda (veya soldaki TR şeridinden sonra)
    bir karakterden geniş boşluk kalmışsa kenardaki karakter düşmüş olabilir:
    '66AAV714' yerine '66AAV71' gibi. Format geçerli görünse de bu okuma
    şüphelidir; oylamada ağırlığı düşürülür.
    """
    if plaka_kutu is None or len(g['ham']) < 2:
        return False
    px1, _, px2, _ = plaka_kutu
    gx1, _, gx2, _ = g['kutu']
    pw = max(1.0, px2 - px1)
    cw = (gx2 - gx1) / max(1, len(g['ham'])) * 0.8     # yaklaşık karakter genişliği
    sag_bosluk = px2 - gx2
    sol_bosluk = gx1 - px1 - 0.09 * pw                  # TR mavi şeridi ~%9
    return sag_bosluk > 1.3 * cw or sol_bosluk > 1.3 * cw


def _parcalarda_oku(model, frame, bolgeler, imgsz, conf, device):
    """Her bölgeyi kırpıp toplu (batch) okur; sonuçları kare koordinatına çevirir.
    bolgeler: [((x1,y1,x2,y2), plaka_kutusu veya None, tespit_guveni veya None), ...]
    Dönüş: bölge başına grup listesi."""
    if not bolgeler:
        return []
    kirpimlar = [frame[y1:y2, x1:x2] for (x1, y1, x2, y2), _, _ in bolgeler]
    sonuclar = model(kirpimlar, conf=conf, imgsz=imgsz, agnostic_nms=True,
                     verbose=False, device=device)
    cikti = []
    for ((bx, by, _, _), plaka_kutu, tespit_guveni), r in zip(bolgeler, sonuclar):
        gruplar = []
        for g in karakterleri_grupla(r.boxes.data.tolist(), model.names):
            x1, y1, x2, y2 = g['kutu']
            g['kutu'] = (x1 + bx, y1 + by, x2 + bx, y2 + by)
            g['ham'] = g['metin']
            g['metin'], _ = plaka_duzelt(g['ham'], g['guvenler'])
            g['eksik_suphe'] = _eksik_suphesi(g, plaka_kutu)
            g['plaka_kutu'] = plaka_kutu
            g['tespit_guveni'] = tespit_guveni
            gruplar.append(g)
        cikti.append(gruplar)
    return cikti


def _puan(g):
    """Aday sıralaması: önce geçerli format, sonra kesik şüphesi olmayan,
    sonra karakter sayısı, sonra güven."""
    ort = sum(g['guvenler']) / len(g['guvenler'])
    return (g['metin'] is not None, not g.get('eksik_suphe', False), min(len(g['ham']), 8), ort)


def _cakisanlari_ele(adaylar):
    adaylar = sorted(adaylar, key=_puan, reverse=True)
    secilen = []
    for a in adaylar:
        if all(_iou(a['kutu'], s['kutu']) < 0.3 and not _merkez_yakin(a['kutu'], s['kutu']) for s in secilen):
            secilen.append(a)
    return secilen


def kareden_plakalari_oku(model, frame, imgsz=640, conf=0.30, iyilestirme="auto",
                          roi=None, device=None, arac_model=None, plaka_model=None, max_arac=2,
                          plaka_conf=0.25):
    """
    Tek karede tüm plakaları okur.

    Mevcut karakter modeli YAKIN ÇEKİM plaka görüntüleriyle eğitildiği için tüm
    sahne verildiğinde karakterler çok küçük kalır ve okunamaz. Bu yüzden:

      plaka_model verilirse : plaka bulucu -> plaka kırpımı -> karakter modeli (en iyisi)
      arac_model verilirse  : araç bulucu (COCO) -> aracın alt kısmı pencerelere
                              bölünür -> her pencere büyütülerek okunur (geçici çözüm)
      her durumda           : tüm kare de bir kez okunur (kameraya çok yakın plaka için)

    roi: (x1, y1, x2, y2) - yalnızca otopark giriş bölgesi işlenir.
    plaka_conf: plaka bulucunun güven eşiği.
    max_arac: pencere modunda yalnızca en büyük (kameraya en yakın) N araç taranır.
    Dönüş: ([{'metin' (düzeltilmiş veya None), 'ham', 'guvenler', 'kutu', 'eksik_suphe'}],
            iyilestirildi_mi)
    """
    ox, oy = 0, 0
    girdi = frame
    if roi is not None:
        x1, y1, x2, y2 = roi
        girdi = frame[y1:y2, x1:x2]
        ox, oy = x1, y1

    girdi, iyilestirildi = goruntu_iyilestir(girdi, iyilestirme)
    fh, fw = girdi.shape[:2]

    bolgeler = [((0, 0, fw, fh), None, None)]  # tüm kare

    if plaka_model is not None:
        r = plaka_model(girdi, conf=plaka_conf, imgsz=imgsz, verbose=False, device=device)[0]
        for (x1, y1, x2, y2), skor in zip(r.boxes.xyxy.tolist(), r.boxes.conf.tolist()):
            pw, ph = x2 - x1, y2 - y1
            bolgeler.append(((int(max(0, x1 - 0.15 * pw)), int(max(0, y1 - 0.4 * ph)),
                              int(min(fw, x2 + 0.15 * pw)), int(min(fh, y2 + 0.4 * ph))),
                             (x1, y1, x2, y2), float(skor)))
    elif arac_model is not None:
        r = arac_model(girdi, conf=0.35, classes=ARAC_SINIFLARI, imgsz=640,
                       verbose=False, device=device)[0]
        araclar = sorted((b for b in r.boxes.xyxy.tolist() if b[2] - b[0] >= 80),
                         key=lambda b: -(b[2] - b[0]) * (b[3] - b[1]))[:max_arac]
        for x1, y1, x2, y2 in araclar:
            bolgeler.extend((p, None, None) for p in _arac_pencereleri(int(x1), int(y1), int(x2), int(y2), fw, fh))

    adaylar = [g for gruplar in _parcalarda_oku(model, girdi, bolgeler, imgsz, conf, device)
               for g in gruplar]
    # Tüm kare / pencere okumaları da, düştükleri plaka kutusuna göre kontrol edilir
    plaka_kutulari = [(pk, tg) for _, pk, tg in bolgeler if pk is not None]
    for g in adaylar:
        if not plaka_kutulari:
            break
        gx, gy = (g['kutu'][0] + g['kutu'][2]) / 2, (g['kutu'][1] + g['kutu'][3]) / 2
        for pk, tg in plaka_kutulari:
            if pk[0] <= gx <= pk[2] and pk[1] <= gy <= pk[3]:
                if g['plaka_kutu'] is None:   # tüm kare okuması: düştüğü plaka kutusunu ve güvenini al
                    g['plaka_kutu'], g['tespit_guveni'] = pk, tg
                if not g['eksik_suphe']:
                    g['eksik_suphe'] = _eksik_suphesi(g, pk)
                break
    plakalar = _cakisanlari_ele(adaylar)

    for g in plakalar:
        x1, y1, x2, y2 = g['kutu']
        g['kutu'] = (x1 + ox, y1 + oy, x2 + ox, y2 + oy)
        if g.get('plaka_kutu') is not None:
            px1, py1, px2, py2 = g['plaka_kutu']
            g['plaka_kutu'] = (px1 + ox, py1 + oy, px2 + ox, py2 + oy)
    return plakalar, iyilestirildi


# ---------------------------------------------------------------------------
# 4) ÇOK KARELİ OYLAMA İLE PLAKA TAKİBİ
# ---------------------------------------------------------------------------
def _iou(a, b):
    x1, y1 = max(a[0], b[0]), max(a[1], b[1])
    x2, y2 = min(a[2], b[2]), min(a[3], b[3])
    kesisim = max(0, x2 - x1) * max(0, y2 - y1)
    birlesim = (a[2] - a[0]) * (a[3] - a[1]) + (b[2] - b[0]) * (b[3] - b[1]) - kesisim
    return kesisim / birlesim if birlesim > 0 else 0.0


def _merkez_yakin(a, b):
    acx, acy = (a[0] + a[2]) / 2, (a[1] + a[3]) / 2
    bcx, bcy = (b[0] + b[2]) / 2, (b[1] + b[3]) / 2
    w = max(a[2] - a[0], b[2] - b[0])
    return abs(acx - bcx) < 0.8 * w and abs(acy - bcy) < 0.8 * w


def _hizala(kisa, uzun):
    """Kısa okumayı, uzun okumaya tek bir boşluk ekleyerek en iyi hizalar.
    Dönüş: (eşleşme_oranı, boşluk_konumu)"""
    en_iyi, konum = -1.0, 0
    for k in range(len(uzun)):
        aday = kisa[:k] + "\0" + kisa[k:]
        es = sum(1 for a, b in zip(aday, uzun) if a == b) / max(1, len(kisa))
        if es > en_iyi:
            en_iyi, konum = es, k
    return en_iyi, konum


class PlakaIzi:
    _sayac = 0

    def __init__(self, kutu, zaman):
        PlakaIzi._sayac += 1
        self.id = PlakaIzi._sayac
        self.kutu = kutu
        self.son_gorulme = zaman
        self.okumalar = []        # [(metin, [guvenler], eksik_suphe), ...]
        self.kaydedildi = False
        self.sonuc = None         # (metin, guven, oy_sayisi)
        self.tutarsiz = False     # okumalar arasında çözülmemiş uzunluk çelişkisi
        self.suphe_orani = 0.0    # oylamaya katılan okumalarda kesik şüphesi oranı
        self.kirpim = None        # backend'e gönderilecek en iyi plaka kırpıntısı (yalnızca bellekte)
        self.kirpim_guven = -1.0

    def okuma_ekle(self, metin, guvenler, eksik_suphe=False):
        self.okumalar.append((metin, list(guvenler), bool(eksik_suphe)))
        if len(self.okumalar) > 30:
            self.okumalar.pop(0)

    def oyla(self):
        """
        Karakter-konum bazlı ağırlıklı oylama.
        Örn. okumalar: 06ZGV89, 06ZCV89, 06ZGV89, 05ZGV89 -> 06ZGV89

        Uzunluk seçimi: Model kenardaki karakteri sık düşürür ('66AAV714' ->
        '66AAV71'). Eski kod en sık görülen uzunluğu seçtiği için doğru ama
        az görülen 8 karakterli okumayı atıyordu. Şimdi:
          * kesik şüphesi olan okumalar (plaka kutusunda boşluk kalmış) düşük ağırlık alır,
          * daha uzun okumalar yeterince sıksa ve kısa okumalar onların bir
            karakter eksik hali ise uzun olan seçilir,
          * kısa okumalar da hizalanarak oylamaya katılır.
        Dönüş: (metin, uzlasma_orani 0-1, oylamaya_katilan_okuma_sayisi)
        """
        self.tutarsiz = False
        if not self.okumalar:
            return None, 0.0, 0
        agirlik_uzunluk = defaultdict(float)
        sayi_uzunluk = defaultdict(int)
        for m, g, su in self.okumalar:
            w = 0.3 if su else 1.0
            agirlik_uzunluk[len(m)] += w
            sayi_uzunluk[len(m)] += 1
        L = max(agirlik_uzunluk, key=lambda x: (agirlik_uzunluk[x], x))
        toplam = len(self.okumalar)

        def uzlasi(uzunluk):
            okumalar = [(m, g, su) for m, g, su in self.okumalar if len(m) == uzunluk]
            sonuc = []
            for pos in range(uzunluk):
                ag = defaultdict(float)
                for m, g, su in okumalar:
                    ag[m[pos]] += (0.3 + g[pos]) * (0.3 if su else 1.0)
                sonuc.append(max(ag, key=ag.get))
            return ''.join(sonuc)

        # Bir karakter daha uzun okumalar yeterince varsa ve kısa okumalar onunla uyumluysa
        uzun = L + 1
        if sayi_uzunluk.get(uzun, 0) >= max(2, 0.25 * toplam):
            ref = uzlasi(uzun)
            kisalar = [m for m, _, _ in self.okumalar if len(m) == L]
            uyumlu = sum(1 for m in kisalar if _hizala(m, ref)[0] >= 0.85)
            if kisalar and uyumlu / len(kisalar) >= 0.6:
                L = uzun
            else:
                self.tutarsiz = True
        elif sayi_uzunluk.get(uzun, 0) > 0:
            self.tutarsiz = True

        ref = uzlasi(L)
        sonuc, uzlasmalar, katilan = [], [], 0
        hizali = []
        for m, g, su in self.okumalar:
            w = 0.3 if su else 1.0
            if len(m) == L:
                hizali.append((m, g, w))
            elif len(m) == L - 1:
                oran, k = _hizala(m, ref)
                if oran >= 0.85:
                    hizali.append((m[:k] + "\0" + m[k:], g[:k] + [0.0] + g[k:], w * 0.7))
        for pos in range(L):
            ag = defaultdict(float)
            for m, g, w in hizali:
                if m[pos] != "\0":
                    ag[m[pos]] += (0.3 + g[pos]) * w
            if not ag:
                return None, 0.0, 0
            kazanan = max(ag, key=ag.get)
            sonuc.append(kazanan)
            uzlasmalar.append(ag[kazanan] / sum(ag.values()))
        katilan = len(hizali)
        self.suphe_orani = sum(1 for _, _, w in hizali if w < 0.5) / max(1, katilan)
        metin = ''.join(sonuc)
        return metin, float(min(uzlasmalar)), katilan


def _duzenleme_mesafesi(a, b):
    """Levenshtein mesafesi: bir metni diğerine çeviren en az ekle/sil/değiştir sayısı."""
    onceki = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        simdiki = [i]
        for j, cb in enumerate(b, 1):
            simdiki.append(min(onceki[j] + 1, simdiki[j - 1] + 1, onceki[j - 1] + (ca != cb)))
        onceki = simdiki
    return onceki[-1]


class PlakaTakipci:
    """
    Kareler arası plaka eşleştirme + oylama.

    Bir plaka ancak:
      - en az `min_okuma` geçerli okuma toplanmışsa ve
      - her karakter pozisyonunda uzlaşma oranı >= `min_uzlasma` ise
    ONAYLANIR. Böylece tek karede oluşan '16ZGV89', '05ZCV83' gibi hatalı
    okumalar kayda geçmez. Yağmur damlası / kar tanesi bir karede bir
    karakteri kapatsa bile diğer kareler doğru sonucu verir.
    """

    def __init__(self, min_okuma=3, min_uzlasma=0.6, iz_zaman_asimi=4.0, tekrar_kayit_suresi=60.0,
                 benzer_kayit_suresi=30.0):
        self.min_okuma = min_okuma
        self.min_uzlasma = min_uzlasma
        self.iz_zaman_asimi = iz_zaman_asimi
        self.tekrar_kayit_suresi = tekrar_kayit_suresi
        # Aynı araç yeni bir iz açıp 1 karakter farklı okunursa (34MM1171 -> 34MM171)
        # bu süre içinde ikinci kez kaydedilmez.
        self.benzer_kayit_suresi = benzer_kayit_suresi
        self.izler = []
        self.son_kayit = {}

    def guncelle(self, plakalar, zaman=None):
        """
        plakalar: [{'metin', 'guvenler', 'kutu', 'eksik_suphe'?}] (metin plaka_duzelt'ten geçmiş olmalı
                  veya None — okunamayan plakalar da iz'i canlı tutar)
        Dönüş: (izler, yeni_onaylananlar[(metin, guven, oy)])
        """
        zaman = time.time() if zaman is None else zaman
        kullanilan = set()

        for p in plakalar:
            en_iyi, en_iyi_skor = None, 0.0
            for iz in self.izler:
                if iz.id in kullanilan:
                    continue
                s = _iou(p['kutu'], iz.kutu)
                if s < 0.2 and _merkez_yakin(p['kutu'], iz.kutu):
                    s = 0.2
                if s > en_iyi_skor:
                    en_iyi, en_iyi_skor = iz, s
            if en_iyi is None or en_iyi_skor < 0.2:
                en_iyi = PlakaIzi(p['kutu'], zaman)
                self.izler.append(en_iyi)
            kullanilan.add(en_iyi.id)
            en_iyi.kutu = p['kutu']
            en_iyi.son_gorulme = zaman
            if p.get('metin'):
                en_iyi.okuma_ekle(p['metin'], p['guvenler'], p.get('eksik_suphe', False))
                guven = sum(p['guvenler']) / max(1, len(p['guvenler']))
                if p.get('kirpim') is not None and guven > en_iyi.kirpim_guven:
                    en_iyi.kirpim, en_iyi.kirpim_guven = p['kirpim'], guven

        self.izler = [iz for iz in self.izler if zaman - iz.son_gorulme <= self.iz_zaman_asimi]

        yeni_onaylar = []
        for iz in self.izler:
            metin, uzlasma, oy = iz.oyla()
            if metin is None:
                continue
            duzgun, _ = plaka_duzelt(metin)
            if duzgun is None:
                iz.sonuc = None
                continue
            iz.sonuc = (duzgun, uzlasma, oy)
            # Uzunluk çelişkisi (ör. hem 7 hem 8 karakter okunmuş) çözülemediyse
            # daha fazla okuma beklenir.
            # Okumaların çoğu kesik şüpheliyse de (plaka kutusunda boş yer kalmış) beklenir.
            gereken = self.min_okuma * 2 if (iz.tutarsiz or iz.suphe_orani > 0.5) else self.min_okuma
            if (not iz.kaydedildi and oy >= gereken and uzlasma >= self.min_uzlasma):
                iz.kaydedildi = True
                son = self.son_kayit.get(duzgun)
                benzer_var = any(m != duzgun and zaman - t <= self.benzer_kayit_suresi
                                 and _duzenleme_mesafesi(m, duzgun) <= 1
                                 for m, t in self.son_kayit.items())
                if benzer_var:
                    continue
                if son is None or zaman - son > self.tekrar_kayit_suresi:
                    self.son_kayit[duzgun] = zaman
                    yeni_onaylar.append((duzgun, uzlasma, oy))
        return self.izler, yeni_onaylar

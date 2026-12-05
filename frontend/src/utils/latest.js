// "Yalnızca en son istek" koruması: hızlı filtre / otopark değişiminde eski yanıtın yenisinin üzerine
// yazılmasını önler (masaüstü kuyruk ekranındaki sürüm denetiminin karşılığı).
//
//   const latest = useRef(createLatest()).current;
//   const ticket = latest.next();
//   const data = await fetch();
//   if (!ticket.isCurrent()) return; // daha yeni bir istek başladı

export function createLatest() {
  let seq = 0;
  return {
    /** Yeni istek başlatır; önceki biletleri geçersiz kılar */
    next() {
      seq += 1;
      const id = seq;
      return { isCurrent: () => id === seq };
    },
    /** Bekleyen tüm istekleri geçersiz kılar (ör. sayfadan çıkarken) */
    invalidate() {
      seq += 1;
    },
  };
}

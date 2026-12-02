import { floorLabel, groupLayoutsByLot } from '../utils';

/** Kroki seçimi: otoparka göre gruplanmış cep yerleşimleri (çok katlıda her kat ayrı kamera) */
export default function LayoutOptions({ layouts, lotName }) {
  return groupLayoutsByLot(layouts).map((g) => (
    <optgroup key={g.lot} label={lotName(g.lot)}>
      {g.items.map((l) => (
        <option key={l.id} value={l.id}>
          {lotName(g.lot)}
          {g.items.length > 1 ? ` · ${floorLabel(l.floor)}` : ''} — {l.slotCount} cep
        </option>
      ))}
    </optgroup>
  ));
}

import { useLot } from '../../lot/LotContext';
import styles from './StaffWorkspace.module.css';

export default function StaffLotPicker({ value, onChange, allowAll = false, label = 'Otopark' }) {
  const { lots, lotCode, setLotCode } = useLot();
  const selected = value ?? lotCode;
  const select = onChange ?? setLotCode;
  return (
    <label className={styles.toolbarField}>
      {label}
      <select className={styles.field} value={selected ?? ''} onChange={(event) => select(event.target.value)}>
        {allowAll && <option value="">Tüm otoparklar</option>}
        {!allowAll && !selected && <option value="" disabled>Otopark seçin</option>}
        {selected && !lots.some((lot) => lot.code === selected) && <option value={selected}>{selected}</option>}
        {lots.map((lot) => <option key={lot.code} value={lot.code}>{lot.name || lot.code}</option>)}
      </select>
    </label>
  );
}

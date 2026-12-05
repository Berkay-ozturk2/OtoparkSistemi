import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import PlateBadge from '../components/PlateBadge';
import { isAnonymizedPlate } from '../utils/plate';

// Sözleşme §15.1: anonimleştirilmiş plaka "HMAC:" / "ANON:" / eski "HASH:" önekiyle döner;
// ekranda "Anonim" görünür, belirtecin hiçbir parçası gösterilmez.

describe('anonimleştirilmiş plaka', () => {
  it('önekli değerler anonimdir; gerçek plaka değildir', () => {
    for (const v of ['HMAC:0a1b2c3d4e5f0a1b2c3d4e5f', 'ANON:ffeeddccbbaa998877665544', 'HASH:abc']) expect(isAnonymizedPlate(v)).toBe(true);
    for (const v of ['34ABC123', '34 ABC 123', '', null, undefined, 12]) expect(isAnonymizedPlate(v)).toBe(false);
  });

  it('PlateBadge belirteci göstermez', () => {
    const { container } = render(<PlateBadge plate="HMAC:0a1b2c3d4e5f0a1b2c3d4e5f" />);
    expect(screen.getByLabelText('Anonimleştirilmiş plaka')).toHaveTextContent('Anonim');
    expect(container.textContent).not.toMatch(/HMAC|0a1b2c/i);
    expect(container.innerHTML).not.toMatch(/0a1b2c/i);
  });

  it('gerçek plaka eskisi gibi biçimlenir', () => {
    render(<PlateBadge plate="34abc123" />);
    expect(screen.getByLabelText('Plaka 34 ABC 123')).toBeInTheDocument();
  });
});

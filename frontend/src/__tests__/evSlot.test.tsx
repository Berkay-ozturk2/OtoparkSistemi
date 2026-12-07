import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { EvChip, EvLegendItem, EvSlotMarks, isEvSlot } from '../components/map/evSlot';

// Konu 1: elektrikli araç şarj yeri işaretleri (veriyi yalnızca prop olarak alan saf görsel parçalar)

describe('isEvSlot', () => {
  it('yalnızca hasCharger true ise şarj yeridir', () => {
    expect(isEvSlot({ hasCharger: true })).toBe(true);
    expect(isEvSlot({ hasCharger: false })).toBe(false);
    expect(isEvSlot({})).toBe(false);
    expect(isEvSlot(null)).toBe(false);
  });
});

describe('EvLegendItem', () => {
  it('şarj yeri yoksa lejantta görünmez', () => {
    const { container } = render(<EvLegendItem free={0} total={0} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('boş / toplam şarj yerini yazar', () => {
    render(<EvLegendItem free={2} total={3} />);
    expect(screen.getByText(/Şarj yeri \(2\/3 boş\)/)).toBeInTheDocument();
  });
});

describe('EvSlotMarks', () => {
  const g = { x: 0, y: 0, w: 80, h: 120 };

  it('boş cepte kesikli iç kenarlık, dolu cepte köşe rozeti çizer', () => {
    const free = render(
      <svg>
        <EvSlotMarks g={g} st="free" rx={8} />
      </svg>,
    );
    expect(free.container.querySelector('rect')).not.toBeNull();
    expect(free.container.querySelector('circle')).toBeNull();
    free.unmount();

    const occupied = render(
      <svg>
        <EvSlotMarks g={g} st="occupied" rx={8} />
      </svg>,
    );
    expect(occupied.container.querySelector('circle')).not.toBeNull();
    expect(occupied.container.querySelector('path')).not.toBeNull();
  });

  it('kullanım dışı cepte işaret çizmez', () => {
    const { container } = render(
      <svg>
        <EvSlotMarks g={g} st="inactive" rx={8} />
      </svg>,
    );
    expect(container.querySelector('svg')).toBeEmptyDOMElement();
  });
});

describe('EvChip', () => {
  it('erişilebilir başlıkla rozet gösterir', () => {
    render(<EvChip>2/3</EvChip>);
    expect(screen.getByTitle('Elektrikli araç şarj yeri')).toHaveTextContent('2/3');
  });
});

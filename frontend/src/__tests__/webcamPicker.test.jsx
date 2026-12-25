import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import WebcamPicker from '../components/operator/WebcamPicker';

const camera = { id: 'giris-1', type: 'Gate', gate: 'Entry', source: '0', status: 'Stopped' };
const webcams = [
  { index: 0, available: true, width: 1280, height: 720, usedBy: [], previewBase64: 'AAAA' },
  { index: 1, available: true, width: 1920, height: 1080, usedBy: [], previewBase64: 'BBBB' },
  { index: 2, available: false, usedBy: [] },
];

describe('WebcamPicker (Iriun / webcam seçimi)', () => {
  it('önizlemeye tıklayınca o webcam seçilir; görüntü vermeyen seçilemez', async () => {
    const onChoose = vi.fn();
    render(<WebcamPicker camera={camera} webcams={webcams} onChoose={onChoose} onScan={vi.fn()} onCloseScan={vi.fn()} />);

    expect(screen.getByRole('button', { name: /Kamera 0/ })).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(screen.getByRole('button', { name: /Kamera 1/ }));
    expect(onChoose).toHaveBeenCalledWith(1);
    expect(screen.getByRole('button', { name: /Kamera 2/ })).toBeDisabled();
  });

  it('açılır listeden numara seçilir ve tarama düğmesi çalışır', async () => {
    const onChoose = vi.fn();
    const onScan = vi.fn();
    render(<WebcamPicker camera={camera} webcams={null} onChoose={onChoose} onScan={onScan} onCloseScan={vi.fn()} />);

    await userEvent.selectOptions(screen.getByLabelText('Kamera kaynağı'), '1');
    expect(onChoose).toHaveBeenCalledWith(1);
    await userEvent.click(screen.getByRole('button', { name: /Kameraları tara/ }));
    expect(onScan).toHaveBeenCalled();
  });

  it('Iriun telefon kamerası adıyla seçilebilir; seçiliyse listede o görünür', async () => {
    const onChoose = vi.fn();
    const { rerender } = render(
      <WebcamPicker camera={camera} webcams={null} onChoose={onChoose} onScan={vi.fn()} onCloseScan={vi.fn()} />,
    );
    await userEvent.selectOptions(screen.getByLabelText('Kamera kaynağı'), 'iriun');
    expect(onChoose).toHaveBeenCalledWith('iriun');

    rerender(
      <WebcamPicker camera={{ ...camera, source: 'iriun' }} webcams={null} onChoose={onChoose} onScan={vi.fn()} onCloseScan={vi.fn()} />,
    );
    expect(screen.getByLabelText('Kamera kaynağı')).toHaveValue('iriun');
  });
});

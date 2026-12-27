import { describe, expect, it } from 'vitest';
import { menuOffset } from '../utils/menuPosition';

const onScreen = (button, offset) => button.left + offset;

describe('açılır menü konumu', () => {
  it('sığıyorsa düğmenin seçilen kenarına hizalanır', () => {
    const button = { left: 600, right: 800 };
    expect(onScreen(button, menuOffset(button, 400, 1400, 'start'))).toBe(600);
    expect(onScreen(button, menuOffset(button, 400, 1400, 'end'))).toBe(400);
  });

  it('sağdan ya da soldan taşacaksa ekranın içinde kalır', () => {
    const right = { left: 1100, right: 1300 };
    expect(onScreen(right, menuOffset(right, 400, 1400, 'start'))).toBe(992);
    const left = { left: 20, right: 220 };
    expect(onScreen(left, menuOffset(left, 340, 375, 'end'))).toBe(8);
  });
});

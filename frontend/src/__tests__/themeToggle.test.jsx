import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ThemeToggle from '../components/ThemeToggle';
import { THEME_KEY } from '../theme/theme';

const root = document.documentElement;

describe('ThemeToggle', () => {
  beforeEach(() => {
    localStorage.clear();
    root.setAttribute('data-bs-theme', 'dark');
  });

  it('koyu modda işaretlidir; tıklanınca açık moda geçer ve seçimi saklar', async () => {
    render(<ThemeToggle />);
    const toggle = screen.getByRole('switch', { name: 'Koyu mod' });
    expect(toggle).toBeChecked();

    await userEvent.click(toggle);
    expect(toggle).not.toBeChecked();
    expect(root).toHaveAttribute('data-bs-theme', 'light');
    expect(localStorage.getItem(THEME_KEY)).toBe('light');
  });

  it('klavyeyle değişir ve sayfadaki diğer anahtarla eş kalır', async () => {
    render(
      <>
        <ThemeToggle />
        <ThemeToggle />
      </>,
    );
    const [first, second] = screen.getAllByRole('switch', { name: 'Koyu mod' });
    await userEvent.tab();
    expect(first).toHaveFocus();
    await userEvent.keyboard(' ');
    expect(first).not.toBeChecked();
    expect(second).not.toBeChecked();
  });
});

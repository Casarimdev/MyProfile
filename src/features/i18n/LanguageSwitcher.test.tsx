import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { Layout } from '../../app/layout/Layout';
import { renderWithApp } from '../../test/render';
import i18n from './i18n';
import { STORAGE_KEY } from './languages';

afterEach(async () => {
  await i18n.changeLanguage('en');
});

describe('language switching', () => {
  it('switches the whole layout without a reload and remembers the choice', async () => {
    const user = userEvent.setup();
    renderWithApp(<Layout />);

    const desktopGroup = screen.getByRole('group', { name: 'Choose language' });
    await user.click(within(desktopGroup).getByRole('button', { name: 'PT Português' }));

    await waitFor(() => {
      expect(document.documentElement.lang).toBe('pt-BR');
    });
    expect(screen.getAllByRole('link', { name: 'Trabalhos' }).length).toBeGreaterThan(0);
    expect(document.title).toBe('Lucas Casarim · Engenheiro de Software');
    expect(document.querySelector('meta[name="description"]')).toBeNull(); // not in the test DOM
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('pt');
    expect(
      within(screen.getByRole('group', { name: 'Escolher idioma' })).getByRole('button', {
        name: 'PT Português',
      }),
    ).toHaveAttribute('aria-pressed', 'true');
  });

  it('updates the meta description when it exists', async () => {
    const meta = document.createElement('meta');
    meta.name = 'description';
    document.head.append(meta);
    const user = userEvent.setup();
    renderWithApp(<Layout />);

    const desktopGroup = screen.getByRole('group', { name: 'Choose language' });
    await user.click(within(desktopGroup).getByRole('button', { name: 'ES Español' }));

    await waitFor(() => {
      expect(meta.content).toMatch(/^Ingeniero full stack\./);
    });
    meta.remove();
  });

  it('mobile menu lists the three languages as radio items and closes on Escape', async () => {
    const user = userEvent.setup();
    renderWithApp(<Layout />);

    const trigger = screen.getByRole('button', { name: 'Language: EN (English)' });
    await user.click(trigger);
    const menu = screen.getByRole('menu');
    const items = within(menu).getAllByRole('menuitemradio');
    expect(items).toHaveLength(3);
    expect(items[0]).toHaveAttribute('aria-checked', 'true');
    expect(items[0]).toHaveFocus();

    await user.keyboard('{ArrowDown}');
    expect(items[1]).toHaveFocus();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });
});

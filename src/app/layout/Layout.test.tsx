import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithApp } from '../../test/render';
import { Layout } from './Layout';

describe('Layout', () => {
  it('has a skip link to #main and the landmarks', () => {
    renderWithApp(<Layout />);
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main');
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main');
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('desktop nav links the five sections as #anchors on the home page', () => {
    renderWithApp(<Layout />);
    const nav = screen.getAllByRole('navigation', { name: 'Main' })[0];
    if (!nav) throw new Error('nav missing');
    const links = within(nav).getAllByRole('link');
    expect(links.map((a) => a.getAttribute('href'))).toEqual([
      '#work',
      '#projects',
      '#experience',
      '#stack',
      '#contact',
    ]);
  });

  it('on other routes the nav points back to the home sections', () => {
    renderWithApp(<Layout />, { route: '/work/cross-org' });
    const nav = screen.getAllByRole('navigation', { name: 'Main' })[0];
    if (!nav) throw new Error('nav missing');
    expect(within(nav).getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/#work');
  });

  it('mobile sheet opens as a modal dialog and closes from its close button', async () => {
    const user = userEvent.setup();
    renderWithApp(<Layout />);
    const sheet = document.querySelector('dialog');
    if (!sheet) throw new Error('sheet missing');
    expect(sheet.open).toBe(false);

    await user.click(screen.getByRole('button', { name: 'Open menu' }));
    expect(sheet.open).toBe(true);

    await user.click(within(sheet).getByRole('button', { name: 'Close menu' }));
    expect(sheet.open).toBe(false);
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveFocus();
  });

  it('footer shows the stack line and the palette hint', () => {
    renderWithApp(<Layout />);
    const footer = screen.getByRole('contentinfo');
    expect(footer).toHaveTextContent('deployed on GitHub Pages');
    expect(footer).toHaveTextContent(/press (⌘K|Ctrl\sK) for everything/);
  });
});

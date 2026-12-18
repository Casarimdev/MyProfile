import { act, fireEvent, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderWithApp } from '../../test/render';
import i18n from '../i18n/i18n';
import { Hero } from './Hero';
import { RUNNING_MS } from './useGraphOperation';
import { VIEW_STORAGE_KEY } from './view-as';

const visibleSub = () => document.querySelector('[data-view].visible');

afterEach(async () => {
  window.history.replaceState(null, '', '/');
  vi.useRealTimers();
  await i18n.changeLanguage('en');
});

describe('Hero', () => {
  it('renders the H1 and defaults the sub-line to the recruiter view', () => {
    renderWithApp(<Hero />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Full-stack engineer. I ship products end to end, from database to UI.',
    );
    expect(visibleSub()).toHaveAttribute('data-view', 'recruiter');
    expect(screen.getByRole('button', { name: 'Recruiter' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('View as swaps the sub-line and remembers the choice', async () => {
    const user = userEvent.setup();
    renderWithApp(<Hero />);
    await user.click(screen.getByRole('button', { name: 'Engineer' }));
    expect(visibleSub()).toHaveAttribute('data-view', 'engineer');
    expect(visibleSub()).toHaveTextContent(/^React and TypeScript up front/);
    expect(window.localStorage.getItem(VIEW_STORAGE_KEY)).toBe('engineer');
    // Only one sub-line is exposed at a time; the others are visibility:hidden.
    expect(document.querySelectorAll('[data-view].invisible')).toHaveLength(2);
  });

  it('accepts ?view=client and keeps the URL in sync', async () => {
    window.history.replaceState(null, '', '/?view=client');
    const user = userEvent.setup();
    renderWithApp(<Hero />);
    expect(visibleSub()).toHaveAttribute('data-view', 'client');
    await user.click(screen.getByRole('button', { name: 'Recruiter' }));
    expect(window.location.search).toBe('?view=recruiter');
  });

  it('copies the email and confirms with a toast', async () => {
    // user-event installs a clipboard stub on navigator; read back through it.
    const user = userEvent.setup();
    renderWithApp(<Hero />);
    await user.click(screen.getByRole('button', { name: /casarim\.dev@gmail\.com/ }));
    expect(await navigator.clipboard.readText()).toBe('casarim.dev@gmail.com');
    expect(await screen.findByRole('status', { name: 'Notifications' })).toHaveTextContent(
      'Copied',
    );
  });

  it('Download CV points at the PDF of the active language', async () => {
    renderWithApp(<Hero />);
    expect(screen.getByRole('link', { name: 'Download CV' })).toHaveAttribute(
      'href',
      '/cv/Lucas_Casarim_CV_EN.pdf',
    );
    await act(() => i18n.changeLanguage('es'));
    expect(screen.getByRole('link', { name: 'Descargar CV' })).toHaveAttribute(
      'href',
      '/cv/Lucas_Casarim_CV_ES.pdf',
    );
  });

  it('merge runs through the status line and flips the button to split', () => {
    vi.useFakeTimers();
    renderWithApp(<Hero />);
    const graph = screen.getByRole('region', { name: /org_graph/ });
    const status = within(graph).getByText('idle · 2 roots');
    expect(status).toHaveAttribute('aria-live', 'polite');

    fireEvent.click(within(graph).getByRole('button', { name: 'merge(rota → nova)' }));
    expect(status).toHaveTextContent('MERGE · RUNNING (polling…)');
    act(() => {
      vi.advanceTimersByTime(RUNNING_MS);
    });
    expect(status).toHaveTextContent('MERGE · COMPLETED');
    expect(within(graph).getByRole('button', { name: 'split(rota)' })).toBeInTheDocument();
  });

  it('graph nodes are one tab stop with arrow-key navigation and tooltips', async () => {
    const user = userEvent.setup();
    renderWithApp(<Hero />);
    const nodes = within(screen.getByRole('group', { name: 'Organizations, units and roles' }));
    const nova = nodes.getByRole('button', { name: /nova-fleet/ });
    const rota = nodes.getByRole('button', { name: /rota-fleet/ });
    expect(nova).toHaveAttribute('tabindex', '0');
    expect(rota).toHaveAttribute('tabindex', '-1');
    expect(nova).toHaveAccessibleDescription('org_unit_id: ou_7f3a_nova managed_by: directory');

    nova.focus();
    await user.keyboard('{ArrowRight}');
    expect(rota).toHaveFocus();
    expect(rota).toHaveAttribute('tabindex', '0');
  });
});

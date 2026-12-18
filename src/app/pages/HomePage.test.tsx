import { act, fireEvent, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AccessRequestForm } from '../../features/contact/AccessRequestForm';
import i18n from '../../features/i18n/i18n';
import { renderWithApp } from '../../test/render';
import { HomePage } from './HomePage';

afterEach(async () => {
  await i18n.changeLanguage('en');
});

describe('home sections', () => {
  it('renders the five anchored sections in order', () => {
    renderWithApp(<HomePage />);
    const ids = [...document.querySelectorAll('main section[id], section[id]')].map((s) => s.id);
    expect(ids).toEqual(['work', 'projects', 'experience', 'stack', 'contact']);
  });

  it('shows the impact figures, formatted for the language', async () => {
    renderWithApp(<HomePage />);
    const strip = screen.getByRole('region', { name: 'Impact in numbers' });
    expect(within(strip).getAllByText('96.3%').length).toBeGreaterThan(0);
    await act(() => i18n.changeLanguage('pt'));
    expect(within(strip).getAllByText('96,3%').length).toBeGreaterThan(0);
    expect(strip).toHaveTextContent('2.482');
  });

  it('every grid case links to its case page', () => {
    renderWithApp(<HomePage />);
    const work = screen.getByRole('region', { name: /Identity & access systems/ });
    const hrefs = within(work)
      .getAllByRole('link')
      .map((a) => a.getAttribute('href'));
    for (const slug of [
      'feedback-engine',
      'split-merge',
      'directory-migration',
      'cross-org',
      'n-plus-one',
      'e2e-lint',
      'users-v2',
    ]) {
      expect(hrefs).toContain(`/work/${slug}`);
    }
  });

  it('a stack chip lights the work that used it and dims the rest', () => {
    renderWithApp(<HomePage />);
    const stack = screen.getByRole('region', { name: 'Tools, by layer.' });
    fireEvent.mouseEnter(within(stack).getByRole('button', { name: 'Python' }));

    expect(within(stack).getByText('Python → 2 items lit up')).toBeInTheDocument();
    const uberEats = screen.getByRole('heading', { name: /Automation Developer · Uber Eats/ });
    expect(uberEats.closest('.opacity-100')).not.toBeNull();
    const crossOrg = screen.getByRole('article', { name: 'Cross-org unit access' });
    expect(crossOrg).toHaveClass('opacity-35');

    const chips = within(stack).getByRole('button', { name: 'Python' }).closest('ul');
    if (!chips) throw new Error('chip list missing');
    fireEvent.mouseLeave(chips);
    expect(crossOrg).not.toHaveClass('opacity-35');
  });

  it('keyboard focus drives the same highlight', async () => {
    const user = userEvent.setup();
    renderWithApp(<HomePage />);
    const stack = screen.getByRole('region', { name: 'Tools, by layer.' });
    act(() => {
      within(stack).getByRole('button', { name: 'Playwright' }).focus();
    });
    expect(
      screen.getByRole('article', { name: 'E2E suite rebuild + lint debt to zero' }),
    ).toHaveClass('opacity-100');
    expect(screen.getByRole('article', { name: 'Cross-org unit access' })).toHaveClass(
      'opacity-35',
    );
    await user.tab();
  });

  it('phones show three cases and reveal the rest on demand', async () => {
    const user = userEvent.setup();
    renderWithApp(<HomePage />);
    const toggle = screen.getByRole('button', { name: '+3 more cases' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await user.click(toggle);
    expect(screen.getByRole('button', { name: 'Show fewer cases' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
  });
});

describe('access request form', () => {
  it('shows inline errors and focuses the first invalid field', async () => {
    const user = userEvent.setup();
    const onSend = vi.fn();
    renderWithApp(<AccessRequestForm onSend={onSend} />);
    await user.click(screen.getByRole('button', { name: 'Request access' }));

    const email = screen.getByLabelText('Your email');
    expect(email).toHaveFocus();
    expect(email).toHaveAttribute('aria-invalid', 'true');
    expect(email).toHaveAccessibleDescription('Enter an email like name@company.com.');
    expect(screen.getByLabelText('Message')).toHaveAccessibleDescription(
      'Write a short message (at least 10 characters).',
    );
    expect(onSend).not.toHaveBeenCalled();
  });

  it('opens the mail client with the prefilled request and confirms with a toast', async () => {
    const user = userEvent.setup();
    const onSend = vi.fn();
    renderWithApp(<AccessRequestForm onSend={onSend} />);
    await user.selectOptions(screen.getByLabelText("I'm reaching out about"), 'contract');
    await user.type(screen.getByLabelText('Your email'), 'ana@company.com');
    await user.type(screen.getByLabelText('Message'), 'Platform team, React and Node.');
    await user.click(screen.getByRole('button', { name: 'Request access' }));

    expect(onSend).toHaveBeenCalledTimes(1);
    const url = new URL(String(onSend.mock.calls[0]?.[0]));
    expect(url.searchParams.get('subject')).toBe('[Portfolio] A contract role');
    expect(url.searchParams.get('body')).toContain('From: ana@company.com');
    expect(await screen.findByText('Request sent · status 202')).toBeInTheDocument();
  });
});

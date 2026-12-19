import { act, fireEvent, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { FORMSPREE_ENDPOINT } from '../../content/contact';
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
  const fill = async (user: ReturnType<typeof userEvent.setup>) => {
    await user.selectOptions(screen.getByLabelText("I'm reaching out about"), 'contract');
    await user.type(screen.getByLabelText('Your email'), 'ana@company.example');
    await user.type(screen.getByLabelText('Message'), 'Platform team, React and Node.');
    await user.click(screen.getByRole('button', { name: 'Request access' }));
  };

  it('shows inline errors and focuses the first invalid field', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    renderWithApp(<AccessRequestForm />);
    await user.click(screen.getByRole('button', { name: 'Request access' }));

    const email = screen.getByLabelText('Your email');
    expect(email).toHaveFocus();
    expect(email).toHaveAttribute('aria-invalid', 'true');
    expect(email).toHaveAccessibleDescription('Enter an email like name@company.com.');
    expect(screen.getByLabelText('Message')).toHaveAccessibleDescription(
      'Write a short message (at least 10 characters).',
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('POSTs the request to Formspree as JSON and confirms with a toast', async () => {
    const user = userEvent.setup();
    let resolve: (response: Response) => void = () => undefined;
    const fetchMock = vi.fn(
      () =>
        new Promise<Response>((r) => {
          resolve = r;
        }),
    );
    vi.stubGlobal('fetch', fetchMock);
    renderWithApp(<AccessRequestForm />);
    await fill(user);

    // In flight: the button is disabled and says so.
    expect(screen.getByRole('button', { name: 'Sending…' })).toBeDisabled();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(FORMSPREE_ENDPOINT);
    expect(init.method).toBe('POST');
    expect(init.headers).toEqual({
      'Content-Type': 'application/json',
      Accept: 'application/json',
    });
    expect(JSON.parse(init.body as string)).toEqual({
      reason: 'A contract role',
      email: 'ana@company.example',
      message: 'Platform team, React and Node.',
      _subject: '[Portfolio] A contract role',
    });

    await act(async () => {
      resolve(new Response('{"ok":true}', { status: 200 }));
      await Promise.resolve();
    });
    expect(await screen.findByText('Request sent · status 202')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Request access' })).toBeEnabled();
    expect(screen.getByLabelText('Message')).toHaveValue('');
  });

  it('offers the email and the mailto link when the network fails', async () => {
    const user = userEvent.setup();
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    renderWithApp(<AccessRequestForm />);
    await fill(user);

    expect(await screen.findByText(/The request didn't go through/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /casarim\.dev@gmail\.com/ })).toBeInTheDocument();
    const mailto = new URL(
      screen.getByRole('link', { name: 'Open in your mail app' }).getAttribute('href') ?? '',
    );
    expect(mailto.protocol).toBe('mailto:');
    expect(mailto.searchParams.get('subject')).toBe('[Portfolio] A contract role');
    expect(mailto.searchParams.get('body')).toContain('From: ana@company.example');
    // The typed request stays, so a retry is one click.
    expect(screen.getByLabelText('Message')).toHaveValue('Platform team, React and Node.');
    expect(screen.queryByText('Request sent · status 202')).not.toBeInTheDocument();
  });

  it('shows the fallback when Formspree answers with an error', async () => {
    const user = userEvent.setup();
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValue(
          new Response('{"errors":[{"message":"Form not found"}]}', { status: 422 }),
        ),
    );
    renderWithApp(<AccessRequestForm />);
    await fill(user);

    expect(await screen.findByText(/The request didn't go through/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Open in your mail app' })).toBeInTheDocument();
  });

  it('drops the request silently when the honeypot is filled', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const { container } = renderWithApp(<AccessRequestForm />);
    const honeypot = container.querySelector<HTMLInputElement>('input[name="_gotcha"]');
    if (!honeypot) throw new Error('honeypot missing');
    expect(honeypot).toHaveAttribute('tabindex', '-1');
    expect(honeypot.closest('[aria-hidden="true"]')).not.toBeNull();
    fireEvent.change(honeypot, { target: { value: 'spam' } });
    await fill(user);

    expect(await screen.findByText('Request sent · status 202')).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

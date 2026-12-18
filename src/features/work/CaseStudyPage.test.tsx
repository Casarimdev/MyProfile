import { screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Route, Routes } from 'react-router';
import { CASE_ORDER, neighbours } from '../../content/case-studies';
import { renderWithApp } from '../../test/render';
import CaseStudyPage from './CaseStudyPage';

const renderAt = (path: string) =>
  renderWithApp(
    <Routes>
      <Route path="/work/:slug" element={<CaseStudyPage />} />
    </Routes>,
    { route: path },
  );

describe('case order', () => {
  it('has the seven cases and wraps from 07 back to 01', () => {
    expect(CASE_ORDER).toHaveLength(7);
    expect(neighbours('cross-org')).toEqual({ index: 4, total: 7, next: 'n-plus-one' });
    expect(neighbours('users-v2').next).toBe('feedback-engine');
  });
});

describe('CaseStudyPage', () => {
  it.each(CASE_ORDER)('renders %s with its facts, decisions and next case', async (slug) => {
    renderAt(`/work/${slug}`);
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1.textContent.length).toBeGreaterThan(10);
    expect(screen.getAllByRole('term')).toHaveLength(4);
    expect(screen.getByRole('heading', { name: 'design decisions' })).toBeInTheDocument();
    expect(screen.getAllByText(/illustrative/).length).toBeGreaterThan(0);
    await waitFor(() => {
      expect(document.title).toContain(h1.textContent);
    });
  });

  it('matches the mockup breadcrumb on case 04', () => {
    renderAt('/work/cross-org');
    const nav = screen.getByRole('navigation', { name: 'Case navigation' });
    expect(nav).toHaveTextContent('case 04 / 07 · authorization design');
    expect(screen.getByRole('link', { name: /next: N\+1 fix/ })).toHaveAttribute(
      'href',
      '/work/n-plus-one',
    );
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Cross-org unit access: grant a role without owning the user.',
    );
  });

  it('shows the 404 page for an unknown slug', () => {
    renderAt('/work/does-not-exist');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'This route has no permission set.',
    );
  });
});

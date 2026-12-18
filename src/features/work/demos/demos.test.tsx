import { act, fireEvent, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderWithApp } from '../../../test/render';
import { PENDING_MS, RUNNING_MS } from '../../hero/useGraphOperation';
import CrossOrgDemo from './CrossOrgDemo';
import { eventsFor, failedRules, type FeedbackContext } from './feedback-rules';
import FeedbackDemo from './FeedbackDemo';
import NPlusOneDemo from './NPlusOneDemo';
import SplitMergeDemo from './SplitMergeDemo';

const base: FeedbackContext = {
  trigger: 'addUser',
  surface: 'embedded',
  answeredThisSession: false,
  daysSinceLastSurvey: 120,
  newOrg: false,
  killSwitch: false,
};

describe('feedback rules', () => {
  it('opens when every guardrail passes and emits open first', () => {
    expect(failedRules(base)).toEqual([]);
    expect(eventsFor(base)[0]).toBe(
      'feedback.open { module: "users", surface: "embedded", trigger: "user.created" }',
    );
  });

  it('reports every failing rule in display order and emits nothing', () => {
    const ctx = { ...base, killSwitch: true, daysSinceLastSurvey: 30, answeredThisSession: true };
    expect(failedRules(ctx)).toEqual(['session_cap', 'cooldown', 'kill_switch']);
    expect(eventsFor(ctx)).toEqual([]);
  });

  it('treats exactly 90 days as past the cooldown', () => {
    expect(failedRules({ ...base, daysSinceLastSurvey: 90 })).toEqual([]);
    expect(failedRules({ ...base, daysSinceLastSurvey: 89 })).toEqual(['cooldown']);
  });
});

describe('CrossOrgDemo', () => {
  it('starts on Dave: external, fields locked, hidden assignment, profile update skipped', () => {
    renderWithApp(<CrossOrgDemo />);
    expect(screen.getByRole('radio', { name: /Dave Rocha/ })).toHaveAttribute(
      'aria-checked',
      'true',
    );
    expect(screen.getByText(/isExternal:/)).toHaveTextContent('isExternal: true');
    expect(screen.getByLabelText('First name')).toHaveAttribute('readonly');
    expect(screen.getByText(/1 assignment outside your scope/)).toBeInTheDocument();
    expect(screen.getByText(/updateUser: skipped \(external user\)/)).toBeInTheDocument();
  });

  it('switching to Eve unlocks the fields and applies the update', async () => {
    const user = userEvent.setup();
    renderWithApp(<CrossOrgDemo />);
    await user.click(screen.getByRole('radio', { name: /Eve Martins/ }));
    expect(screen.getByText(/isInScope:/)).toHaveTextContent('isInScope: true');
    expect(screen.getByLabelText('First name')).not.toHaveAttribute('readonly');
    expect(screen.getByLabelText('First name')).toHaveValue('Eve');
    expect(screen.queryByText(/outside your scope/)).not.toBeInTheDocument();
    expect(screen.getByText(/updateUser: applied/)).toBeInTheDocument();
  });
});

describe('SplitMergeDemo', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('logs PENDING → RUNNING → COMPLETED for a merge', () => {
    vi.useFakeTimers();
    renderWithApp(<SplitMergeDemo />);
    const graph = screen.getByRole('region', { name: /org_graph/ });
    fireEvent.click(within(graph).getByRole('button', { name: 'merge(rota → nova)' }));
    expect(within(graph).getByRole('status')).toHaveTextContent('MERGE · PENDING');
    act(() => {
      vi.advanceTimersByTime(PENDING_MS + RUNNING_MS);
    });
    expect(within(graph).getByRole('status')).toHaveTextContent('MERGE · COMPLETED');
    const log = screen.getByRole('region', { name: 'operation log' });
    expect(log).toHaveTextContent('POST startHierarchyMerge → op_7f3a_01 · PENDING');
    expect(log).toHaveTextContent('GET op_7f3a_01 → COMPLETED');
  });

  it('simulated failure rolls the hierarchy back and tells the operator what to do', () => {
    vi.useFakeTimers();
    renderWithApp(<SplitMergeDemo />);
    fireEvent.click(screen.getByRole('switch', { name: /Simulate failure/ }));
    const graph = screen.getByRole('region', { name: /org_graph/ });
    fireEvent.click(within(graph).getByRole('button', { name: 'merge(rota → nova)' }));
    act(() => {
      vi.advanceTimersByTime(PENDING_MS + RUNNING_MS);
    });
    expect(within(graph).getByRole('status')).toHaveTextContent('MERGE · FAILED');
    // Rolled back: the button still offers the merge.
    expect(within(graph).getByRole('button', { name: 'merge(rota → nova)' })).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('Merge failed. Nothing was moved.');
    expect(screen.getByRole('region', { name: 'operation log' })).toHaveTextContent(
      'rollback · hierarchy unchanged',
    );
  });
});

describe('FeedbackDemo', () => {
  it('flipping the kill switch closes the survey and drops the events', async () => {
    const user = userEvent.setup();
    renderWithApp(<FeedbackDemo />);
    expect(screen.getByText('Survey opens')).toBeInTheDocument();
    expect(screen.getByText(/feedback\.open/)).toBeInTheDocument();
    await user.click(screen.getByRole('switch', { name: 'Kill switch on' }));
    expect(screen.getByText('Survey stays closed')).toBeInTheDocument();
    expect(screen.getByText('Blocked by: kill switch')).toBeInTheDocument();
    expect(screen.queryByText(/feedback\.open/)).not.toBeInTheDocument();
  });
});

describe('NPlusOneDemo', () => {
  it('compares 1 + N requests with 1 and follows the row count', () => {
    renderWithApp(<NPlusOneDemo />);
    expect(screen.getByRole('region', { name: 'before · 1 + N requests' })).toHaveTextContent(
      '13 requests',
    );
    expect(screen.getByRole('region', { name: 'after · 1 request' })).toHaveTextContent(
      '1 request',
    );
    fireEvent.change(screen.getByLabelText('Rows on the page'), { target: { value: '6' } });
    expect(screen.getByRole('region', { name: 'before · 1 + N requests' })).toHaveTextContent(
      '7 requests',
    );
  });
});

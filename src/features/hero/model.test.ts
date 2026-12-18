import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { edgePath, edgesOf, managedBy, NODES, rootsOf } from './graph-model';
import { RUNNING_MS, SETTLE_MS, statusText, useGraphOperation } from './useGraphOperation';
import { detectView } from './view-as';

describe('detectView', () => {
  it('prefers ?view=, then storage, then recruiter', () => {
    expect(detectView({ search: '?view=engineer', stored: 'client' })).toBe('engineer');
    expect(detectView({ search: '?view=CLIENT', stored: null })).toBe('client');
    expect(detectView({ search: '?view=ceo', stored: 'client' })).toBe('client');
    expect(detectView({ search: '', stored: 'nonsense' })).toBe('recruiter');
  });
});

describe('graph model', () => {
  it('starts with 8 nodes, 6 edges and 2 roots (docs/PROMPT.md)', () => {
    expect(NODES).toHaveLength(8);
    expect(edgesOf('split')).toHaveLength(6);
    expect(rootsOf('split')).toBe(2);
  });

  it('merge adds exactly the nova → rota edge and leaves one root', () => {
    const before = new Set(edgesOf('split').map((e) => e.id));
    const added = edgesOf('merged').filter((e) => !before.has(e.id));
    expect(added.map((e) => e.id)).toEqual(['nova-rota']);
    expect(rootsOf('merged')).toBe(1);
    expect(managedBy('merged', 'rota')).toBe('nova-fleet');
    expect(managedBy('split', 'rota')).toBe('directory');
  });

  it('edge paths keep the same shape in both layouts (so Motion can tween them)', () => {
    const shape = (d: string) => d.replace(/[\d.-]+/g, 'n');
    const edge = edgesOf('split')[0];
    if (!edge) throw new Error('no edges');
    expect(shape(edgePath('split', edge))).toBe(shape(edgePath('merged', edge)));
  });
});

describe('useGraphOperation', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('walks merge through RUNNING (polling…) to COMPLETED in ~900ms', () => {
    const { result } = renderHook(() => useGraphOperation());
    expect(result.current.status).toBe('idle · 2 roots');
    expect(result.current.nextOp).toBe('merge');

    act(() => {
      result.current.run();
    });
    expect(result.current.status).toBe('MERGE · RUNNING (polling…)');
    expect(result.current.state.layout).toBe('merged');
    expect(result.current.busy).toBe(true);

    act(() => {
      result.current.run(); // ignored while running
      vi.advanceTimersByTime(RUNNING_MS - 1);
    });
    expect(result.current.status).toBe('MERGE · RUNNING (polling…)');

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(result.current.status).toBe('MERGE · COMPLETED');
    expect(result.current.nextOp).toBe('split');
  });

  it('split completes and settles back to idle with 2 roots', () => {
    const { result } = renderHook(() => useGraphOperation());
    act(() => {
      result.current.run();
      vi.advanceTimersByTime(RUNNING_MS);
    });
    act(() => {
      result.current.run();
    });
    expect(result.current.status).toBe('SPLIT · RUNNING (polling…)');
    act(() => {
      vi.advanceTimersByTime(RUNNING_MS);
    });
    expect(result.current.status).toBe('SPLIT · COMPLETED');
    act(() => {
      vi.advanceTimersByTime(SETTLE_MS);
    });
    expect(result.current.status).toBe('idle · 2 roots');
  });

  it('formats a single root without the plural', () => {
    expect(statusText({ layout: 'merged', phase: 'idle', op: null })).toBe('idle · 1 root');
  });
});

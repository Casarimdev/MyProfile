import { useCallback, useEffect, useRef, useState } from 'react';
import { rootsOf, type Layout } from './graph-model';

/** How long the fake async operation "polls" before it completes (docs/PROMPT.md: ~900ms). */
export const RUNNING_MS = 900;
/** After a split completes, the status settles back to idle. */
export const SETTLE_MS = 1600;

type Operation = 'merge' | 'split';
type Phase = 'idle' | 'running' | 'completed';

export type GraphState = { layout: Layout; phase: Phase; op: Operation | null };

/** Status line shown in the panel header (a log line: stays in English in every language). */
export function statusText({ layout, phase, op }: GraphState): string {
  if (phase === 'idle' || !op) {
    const roots = rootsOf(layout);
    return `idle · ${String(roots)} ${roots === 1 ? 'root' : 'roots'}`;
  }
  const name = op.toUpperCase();
  return phase === 'running' ? `${name} · RUNNING (polling…)` : `${name} · COMPLETED`;
}

/**
 * The merge/split operation as a tiny state machine, mirroring the async-operation polling
 * shipped at work: start → RUNNING while "polling" → COMPLETED. The layout switches at start,
 * so nodes travel while the status says RUNNING.
 */
export function useGraphOperation() {
  const [state, setStateRaw] = useState<GraphState>({ layout: 'split', phase: 'idle', op: null });
  // Mirror of the state for the click handler: timers are scheduled outside any updater,
  // so StrictMode's double-invoked updaters can't schedule them twice.
  const stateRef = useRef(state);
  const timers = useRef<number[]>([]);

  const setState = useCallback((next: GraphState) => {
    stateRef.current = next;
    setStateRaw(next);
  }, []);

  const clearTimers = () => {
    for (const id of timers.current) window.clearTimeout(id);
    timers.current = [];
  };

  useEffect(() => clearTimers, []);

  const run = useCallback(() => {
    const current = stateRef.current;
    if (current.phase === 'running') return;
    clearTimers();
    const op: Operation = current.layout === 'split' ? 'merge' : 'split';
    const layout: Layout = op === 'merge' ? 'merged' : 'split';
    setState({ layout, phase: 'running', op });

    timers.current.push(
      window.setTimeout(() => {
        setState({ layout, phase: 'completed', op });
        if (op === 'split') {
          timers.current.push(
            window.setTimeout(() => {
              setState({ layout, phase: 'idle', op: null });
            }, SETTLE_MS),
          );
        }
      }, RUNNING_MS),
    );
  }, [setState]);

  /** The next operation the button offers. */
  const nextOp: Operation = state.layout === 'split' ? 'merge' : 'split';

  return { state, status: statusText(state), nextOp, run, busy: state.phase === 'running' };
}

import { useCallback, useEffect, useRef, useState } from 'react';
import { rootsOf, type Layout } from './graph-model';

/** How long the fake async operation "polls" before it completes (docs/PROMPT.md: ~900ms). */
export const RUNNING_MS = 900;
/** Optional queue time before RUNNING (case-study demo only). */
export const PENDING_MS = 350;
/** After a split completes, the status settles back to idle. */
export const SETTLE_MS = 1600;
const POLL_MS = 300;

type Operation = 'merge' | 'split';
type Phase = 'idle' | 'pending' | 'running' | 'completed' | 'failed';

export type GraphState = { layout: Layout; phase: Phase; op: Operation | null };
export type LogEntry = { id: number; at: number; text: string; tone: 'info' | 'ok' | 'error' };

/** Status line shown in the panel header (a log line: stays in English in every language). */
export function statusText({ layout, phase, op }: GraphState): string {
  if (phase === 'idle' || !op) {
    const roots = rootsOf(layout);
    return `idle · ${String(roots)} ${roots === 1 ? 'root' : 'roots'}`;
  }
  const name = op.toUpperCase();
  if (phase === 'pending') return `${name} · PENDING`;
  if (phase === 'running') return `${name} · RUNNING (polling…)`;
  if (phase === 'failed') return `${name} · FAILED`;
  return `${name} · COMPLETED`;
}

type Options = {
  /** Show a PENDING step and keep an operation log (the case-study demo). */
  detailed?: boolean;
};

/**
 * The merge/split operation as a small state machine, mirroring the async-operation polling
 * shipped at work: start → (PENDING) → RUNNING while polling → COMPLETED, or FAILED with the
 * hierarchy rolled back. Nodes travel while the status says RUNNING.
 */
export function useGraphOperation({ detailed = false }: Options = {}) {
  const [state, setStateRaw] = useState<GraphState>({ layout: 'split', phase: 'idle', op: null });
  const [log, setLog] = useState<LogEntry[]>([]);
  // Mirror of the state for the click handler: timers are scheduled outside any updater,
  // so StrictMode's double-invoked updaters can't schedule them twice.
  const stateRef = useRef(state);
  const timers = useRef<number[]>([]);
  const runCount = useRef(0);

  const setState = useCallback((next: GraphState) => {
    stateRef.current = next;
    setStateRaw(next);
  }, []);

  const clearTimers = () => {
    for (const id of timers.current) window.clearTimeout(id);
    timers.current = [];
  };

  useEffect(() => clearTimers, []);

  const run = useCallback(
    ({ fail = false }: { fail?: boolean } = {}) => {
      const current = stateRef.current;
      if (current.phase === 'running' || current.phase === 'pending') return;
      clearTimers();
      const from = current.layout;
      const op: Operation = from === 'split' ? 'merge' : 'split';
      const to: Layout = op === 'merge' ? 'merged' : 'split';
      runCount.current += 1;
      const opId = `op_7f3a_${String(runCount.current).padStart(2, '0')}`;
      const mutation = op === 'merge' ? 'startHierarchyMerge' : 'startHierarchySplit';
      const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
      let seq = 0;
      const write = (ms: number, text: string, tone: LogEntry['tone'] = 'info') => {
        if (!detailed) return;
        seq += 1;
        const entry = { id: runCount.current * 100 + seq, at: ms, text, tone };
        setLog((prev) => [...prev, entry].slice(-12));
      };

      const queued = detailed ? PENDING_MS : 0;
      if (detailed) {
        setLog([]);
        setState({ layout: from, phase: 'pending', op });
        write(0, `POST ${mutation} → ${opId} · PENDING`);
      }

      const startRunning = () => {
        setState({ layout: to, phase: 'running', op });
        write(queued, `GET ${opId} → RUNNING`);
      };
      // Without a PENDING step (the hero) RUNNING starts on the click itself.
      if (queued === 0) startRunning();
      else at(queued, startRunning);
      if (detailed) {
        for (let t = queued + POLL_MS; t < queued + RUNNING_MS; t += POLL_MS) {
          const when = t;
          at(when, () => {
            write(when, `GET ${opId} → RUNNING`);
          });
        }
      }

      const end = queued + RUNNING_MS;
      at(end, () => {
        if (fail) {
          // The job failed: nothing was applied, the hierarchy goes back where it was.
          setState({ layout: from, phase: 'failed', op });
          write(end, `GET ${opId} → FAILED · UNIT_HAS_ACTIVE_SSO`, 'error');
          write(end, 'rollback · hierarchy unchanged', 'error');
          return;
        }
        setState({ layout: to, phase: 'completed', op });
        write(end, `GET ${opId} → COMPLETED`, 'ok');
        if (op === 'split' && !detailed) {
          // Scheduled from inside the end callback, so the delay is relative to now.
          at(SETTLE_MS, () => {
            setState({ layout: to, phase: 'idle', op: null });
          });
        }
      });
    },
    [detailed, setState],
  );

  /** The next operation the button offers. */
  const nextOp: Operation = state.layout === 'split' ? 'merge' : 'split';
  const busy = state.phase === 'running' || state.phase === 'pending';

  return { state, status: statusText(state), nextOp, run, busy, log };
}

export type GraphController = ReturnType<typeof useGraphOperation>;

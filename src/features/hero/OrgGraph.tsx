import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../lib/cx';
import {
  CANVAS,
  edgePath,
  edgesOf,
  LAYOUTS,
  managedBy,
  NODES,
  type GraphNode,
  type Layout,
  type NodeKind,
} from './graph-model';
import type { GraphController } from './useGraphOperation';

const TRAVEL = { duration: 0.65, ease: [0.65, 0, 0.35, 1] as const };

/** Canvas units → % of the canvas box (node anchors). */
const pctX = (x: number) => `${String((x / CANVAS.width) * 100)}%`;
const pctY = (y: number) => `${String((y / CANVAS.height) * 100)}%`;
/** Canvas units → container-relative length, so nodes scale with the panel. */
const cq = (px: number) => `${String((px / CANVAS.width) * 100)}cqw`;

const KIND_STYLE: Record<NodeKind, string> = {
  org: 'border-graph-root-line bg-graph-root text-text',
  unit: 'border-line bg-surface-2 text-muted',
  role: 'border-graph-role-line bg-surface-2 text-dim',
};

/**
 * Interactive org hierarchy (docs/PROMPT.md, Hero). Merge and split move the nodes,
 * draw or erase the new edge and walk the status through RUNNING → COMPLETED.
 * SVG + DOM only; keyboard: Tab into the nodes, arrows to move between them.
 */
export function OrgGraph({
  controller,
  className,
  failNext = false,
}: {
  controller: GraphController;
  className?: string;
  /** Case-study demo: the next run fails. */
  failNext?: boolean;
}) {
  const { t } = useTranslation();
  const { state, status, nextOp, run, busy } = controller;
  const { layout, phase } = state;
  const titleId = useId();
  const edges = useMemo(() => edgesOf(layout), [layout]);

  // Visual reading order (top to bottom, left to right) for arrow-key navigation.
  const order = useMemo(
    () =>
      [...NODES].sort((a, b) => {
        const pa = LAYOUTS[layout][a.id];
        const pb = LAYOUTS[layout][b.id];
        return pa.y - pb.y || pa.x - pb.x;
      }),
    [layout],
  );
  const [focusId, setFocusId] = useState(order[0]?.id ?? 'nova');
  const nodeRefs = useRef(new Map<string, HTMLButtonElement>());

  const onNodesKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = order.findIndex((node) => node.id === focusId);
    const step: Record<string, number> = {
      ArrowRight: 1,
      ArrowDown: 1,
      ArrowLeft: -1,
      ArrowUp: -1,
    };
    let next: GraphNode | undefined;
    if (event.key in step)
      next = order[(index + (step[event.key] ?? 0) + order.length) % order.length];
    else if (event.key === 'Home') next = order[0];
    else if (event.key === 'End') next = order[order.length - 1];
    if (!next) return;
    event.preventDefault();
    setFocusId(next.id);
    nodeRefs.current.get(next.id)?.focus();
  };

  return (
    <section
      aria-labelledby={titleId}
      className={cx(
        'flex flex-col overflow-hidden rounded-xl border border-line-strong bg-surface',
        className,
      )}
    >
      <header className="eyebrow flex h-11 items-center justify-between gap-4 border-b border-line px-4 text-dim">
        <p id={titleId} translate="no">
          <span className="sr-only">{t('hero.graph.title')}: </span>
          org_graph · tenant 7f3a
        </p>
        <p
          role="status"
          aria-live="polite"
          translate="no"
          className={cx(
            'tabular whitespace-nowrap transition-colors duration-[200ms]',
            (phase === 'running' || phase === 'pending') && 'text-info',
            phase === 'completed' && 'text-accent',
            phase === 'failed' && 'text-accent-soft-text',
          )}
        >
          {status}
        </p>
      </header>

      <div
        className="@container relative aspect-[572/420] w-full"
        style={{
          backgroundImage: 'radial-gradient(circle, var(--color-graph-dot) 1px, transparent 1.2px)',
          backgroundSize: `${cq(20)} ${cq(20)}`,
          backgroundPosition: `${cq(4)} ${cq(-1)}`,
        }}
      >
        <svg
          viewBox={`0 0 ${String(CANVAS.width)} ${String(CANVAS.height)}`}
          className="absolute inset-0 size-full"
          aria-hidden="true"
          focusable="false"
        >
          <AnimatePresence initial={false}>
            {edges.map((edge) => (
              <Edge key={edge.id} layout={layout} edge={edge} />
            ))}
          </AnimatePresence>
        </svg>

        <div
          role="group"
          aria-label={t('hero.graph.nodes')}
          onKeyDown={onNodesKey}
          className="absolute inset-0"
        >
          {NODES.map((node) => (
            <Node
              key={node.id}
              node={node}
              layout={layout}
              tabbable={node.id === focusId}
              onFocus={() => {
                setFocusId(node.id);
              }}
              buttonRef={(el) => {
                if (el) nodeRefs.current.set(node.id, el);
                else nodeRefs.current.delete(node.id);
              }}
            />
          ))}
        </div>
      </div>

      <footer className="flex min-h-[59px] items-center justify-between gap-4 border-t border-line px-4 py-3">
        <p className="text-small text-muted">{t('hero.graph.caption')}</p>
        <button
          type="button"
          onClick={() => {
            run({ fail: failNext });
          }}
          aria-disabled={busy}
          translate="no"
          className={cx(
            'eyebrow h-9 shrink-0 rounded-sm border border-accent-line bg-graph-root px-3.5 text-accent',
            'transition-[border-color,opacity,transform] duration-[140ms] ease-ui',
            'pointer-fine:hover:border-accent/50 active:scale-[0.985]',
            busy && 'cursor-progress opacity-60',
          )}
        >
          {nextOp === 'merge' ? 'merge(rota → nova)' : 'split(rota)'}
        </button>
      </footer>
    </section>
  );
}

function Edge({ layout, edge }: { layout: Layout; edge: ReturnType<typeof edgesOf>[number] }) {
  const d = edgePath(layout, edge);
  return (
    <m.path
      d={d}
      fill="none"
      stroke="var(--color-graph-edge)"
      strokeWidth={1}
      vectorEffect="non-scaling-stroke"
      initial={{ pathLength: 0, d }}
      animate={{ pathLength: 1, d }}
      exit={{ pathLength: 0, transition: { duration: 0.25 } }}
      transition={{ d: TRAVEL, pathLength: { delay: 0.35, duration: 0.5, ease: 'easeOut' } }}
    />
  );
}

type NodeProps = {
  node: GraphNode;
  layout: Layout;
  tabbable: boolean;
  onFocus: () => void;
  buttonRef: (el: HTMLButtonElement | null) => void;
};

function Node({ node, layout, tabbable, onFocus, buttonRef }: NodeProps) {
  const tipId = useId();
  const { x, y, kind } = LAYOUTS[layout][node.id];
  // Tooltips near the canvas edges align inward so they never leave the panel.
  const tipAlign = x < 150 ? 'left-0' : x > 420 ? 'right-0' : 'left-1/2 -translate-x-1/2';

  return (
    <m.div
      layout
      transition={{ layout: TRAVEL }}
      // CSS `translate` (not `transform`) centres the node, so Motion's layout FLIP can own transform.
      style={{ left: pctX(x), top: pctY(y), translate: '-50% -50%' }}
      className="group/node absolute z-10 focus-within:z-30 hover:z-30"
    >
      <button
        ref={buttonRef}
        type="button"
        tabIndex={tabbable ? 0 : -1}
        onFocus={onFocus}
        aria-describedby={tipId}
        translate="no"
        className={cx(
          'flex items-center rounded-sm border font-mono whitespace-nowrap',
          'transition-[border-color,color,background-color] duration-[140ms] ease-ui',
          'pointer-fine:hover:border-line-input focus-visible:border-accent',
          KIND_STYLE[kind],
        )}
        style={{
          // Scales with the panel; floors keep labels at the 11px minimum on phones.
          // Measured from 01-main.png (labels ~11.5px mono, 10px padding: "unit: sp-south" 118px).
          height: `max(22px, ${cq(32)})`,
          paddingInline: `max(5px, ${cq(10)})`,
          fontSize: `max(11px, ${cq(11.5)})`,
        }}
      >
        <span className="@max-[30rem]:sr-only">{kind}:&nbsp;</span>
        {node.name}
      </button>
      <span
        id={tipId}
        role="tooltip"
        className={cx(
          'pointer-events-none absolute top-full mt-2 rounded-md border border-line-strong bg-surface-2 px-2.5 py-2',
          'font-mono text-[11px] leading-[1.6] whitespace-nowrap text-text-2 shadow-[0_12px_32px_rgb(0_0_0/0.45)]',
          'opacity-0 transition-opacity duration-[140ms]',
          'group-focus-within/node:opacity-100 pointer-fine:group-hover/node:opacity-100',
          tipAlign,
        )}
      >
        <span className="block">
          <span className="text-dim">org_unit_id:</span> {node.orgUnitId}
        </span>{' '}
        <span className="block">
          <span className="text-dim">managed_by:</span> {managedBy(layout, node.id)}
        </span>
      </span>
    </m.div>
  );
}

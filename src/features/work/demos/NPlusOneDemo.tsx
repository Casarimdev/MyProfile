import { RotateCcw } from 'lucide-react';
import { useId, useState, type CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../../../components/Button';
import { cx } from '../../../lib/cx';

/** Illustrative timings (ms). The browser runs ~6 requests per host at once. */
const LIST_MS = 120;
const LIST_AFTER_MS = 140; // the list carries a little more data
const ROLE_MS = 70;
const PARALLEL = 6;
/** Slow the replay down so the difference is visible. */
const SLOW = 4;

type Bar = { label: string; start: number; duration: number; tone: 'list' | 'role' };

function waterfall(rows: number, nPlusOne: boolean): Bar[] {
  if (!nPlusOne)
    return [{ label: 'GET /role-assignments', start: 0, duration: LIST_AFTER_MS, tone: 'list' }];
  const bars: Bar[] = [
    { label: 'GET /role-assignments', start: 0, duration: LIST_MS, tone: 'list' },
  ];
  for (let i = 0; i < rows; i += 1) {
    bars.push({
      label: `GET /roles/r_${String(i + 1).padStart(2, '0')}`,
      start: LIST_MS + Math.floor(i / PARALLEL) * ROLE_MS,
      duration: ROLE_MS,
      tone: 'role',
    });
  }
  return bars;
}

const totalOf = (bars: Bar[]) => Math.max(...bars.map((b) => b.start + b.duration));

/** Two request waterfalls for the same page: N+1 lookups vs. one list response. */
export default function NPlusOneDemo() {
  const { t } = useTranslation();
  const rowsId = useId();
  const [rows, setRows] = useState(12);
  const [run, setRun] = useState(0);

  const before = waterfall(rows, true);
  const after = waterfall(rows, false);
  // Both panels share one time axis, so their lengths compare directly.
  const scale = Math.max(totalOf(before), totalOf(after));
  const k = 'caseStudy.demos.nPlusOne';

  return (
    <div className="rounded-lg border border-line-strong bg-surface">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line px-5 py-4">
        <div className="w-full max-w-[360px] min-w-[220px]">
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor={rowsId} className="text-[15px] text-text-2">
              {t(`${k}.rows`)}
            </label>
            <output htmlFor={rowsId} className="eyebrow tabular text-text">
              {rows}
            </output>
          </div>
          <input
            id={rowsId}
            type="range"
            min={4}
            max={18}
            value={rows}
            onChange={(event) => {
              setRows(Number(event.target.value));
              setRun((r) => r + 1);
            }}
            className="mt-2 h-11 w-full cursor-pointer accent-accent"
          />
        </div>
        <Button
          variant="secondary"
          onClick={() => {
            setRun((r) => r + 1);
          }}
          trailingIcon={<RotateCcw size={15} />}
        >
          {t(`${k}.replay`)}
        </Button>
      </div>

      <div className="grid md:grid-cols-2">
        <Waterfall key={`b${String(run)}`} title={t(`${k}.before`)} bars={before} scale={scale} />
        <Waterfall
          key={`a${String(run)}`}
          title={t(`${k}.after`)}
          bars={after}
          scale={scale}
          className="border-t border-line md:border-t-0 md:border-l"
        />
      </div>
    </div>
  );
}

function Waterfall({
  title,
  bars,
  scale,
  className,
}: {
  title: string;
  bars: Bar[];
  scale: number;
  className?: string;
}) {
  const { t } = useTranslation();
  const total = totalOf(bars);
  const k = 'caseStudy.demos.nPlusOne';

  return (
    <section aria-label={title} className={cx('min-w-0 px-5 py-4', className)}>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="eyebrow font-normal text-dim">{title}</h3>
        <p className="eyebrow tabular text-text" aria-live="polite">
          {t(`${k}.requests`, { count: bars.length })} · {t(`${k}.done`, { ms: total })}
        </p>
      </div>
      <ol className="mt-3 flex flex-col gap-1" translate="no">
        {bars.map((bar) => (
          <li
            key={bar.label}
            className="grid grid-cols-[140px_minmax(0,1fr)] items-center gap-3 font-mono text-[11.5px] text-muted"
          >
            <span className="truncate">{bar.label}</span>
            <span className="relative h-2.5">
              <span
                aria-hidden="true"
                className={cx(
                  'waterfall-bar absolute inset-y-0 origin-left rounded-[3px]',
                  bar.tone === 'list' ? 'bg-info' : 'bg-accent',
                )}
                style={
                  {
                    left: `${String((bar.start / scale) * 100)}%`,
                    width: `${String((bar.duration / scale) * 100)}%`,
                    '--bar-delay': `${String(bar.start * SLOW)}ms`,
                    '--bar-duration': `${String(bar.duration * SLOW)}ms`,
                  } as CSSProperties
                }
              />
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

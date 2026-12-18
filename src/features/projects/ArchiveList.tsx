import { ArrowUpRight } from 'lucide-react';
import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { useTranslation } from 'react-i18next';
import { ARCHIVE, type ArchiveEntry } from '../../content/projects';
import { cx } from '../../lib/cx';
import { highlightClass, useHighlight } from '../stack/highlight-context';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const PREVIEW_W = 280;
const PREVIEW_H = Math.round((PREVIEW_W * 229) / 480);

type Preview = string | null;

/**
 * Archive 2022–2023. Hovering a row floats a preview of the old site near the cursor
 * (fine pointers only); keyboard focus shows it beside the row. Decorative: the row's
 * own text carries the meaning, so the preview image has empty alt text.
 */
export function ArchiveList() {
  const { t } = useTranslation();
  const [preview, setPreview] = useState<Preview>(null);
  const floating = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
    },
    [],
  );

  const place = (x: number, y: number) => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const el = floating.current;
      if (!el) return;
      // Keep the card inside the viewport, offset from the cursor so it never covers it.
      const left = Math.min(x + 24, window.innerWidth - PREVIEW_W - 16);
      const top = Math.max(16, Math.min(y - PREVIEW_H / 2, window.innerHeight - PREVIEW_H - 16));
      el.style.transform = `translate3d(${String(left)}px, ${String(top)}px, 0)`;
    });
  };

  const onMove = (entry: ArchiveEntry) => (event: ReactPointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    if (preview !== entry.id) setPreview(entry.id);
    place(event.clientX, event.clientY);
  };

  const onFocus = (entry: ArchiveEntry) => (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.matches(':focus-visible')) return;
    const box = event.currentTarget.getBoundingClientRect();
    setPreview(entry.id);
    place(box.right - PREVIEW_W - 64, box.top + box.height / 2);
  };

  const current = ARCHIVE.find((entry) => entry.id === preview);

  return (
    <div className="mt-12 border-t border-line pt-5">
      <p className="eyebrow text-dim">{t('projects.archive.label')}</p>
      <ul className="mt-3">
        {ARCHIVE.map((entry) => (
          <ArchiveRow
            key={entry.id}
            entry={entry}
            onPointerMove={onMove(entry)}
            onPointerLeave={() => {
              setPreview(null);
            }}
            onFocus={onFocus(entry)}
            onBlur={() => {
              setPreview(null);
            }}
          />
        ))}
      </ul>

      <div
        ref={floating}
        aria-hidden="true"
        className={cx(
          'pointer-events-none fixed top-0 left-0 z-50 hidden overflow-hidden rounded-md border border-line-strong bg-surface shadow-[0_24px_60px_rgb(0_0_0/0.55)] pointer-fine:block',
          'transition-opacity duration-[160ms]',
          current ? 'opacity-100' : 'opacity-0',
        )}
        style={{ width: PREVIEW_W, height: PREVIEW_H }}
      >
        {current && (
          <img
            src={asset(current.preview)}
            alt=""
            width={PREVIEW_W}
            height={PREVIEW_H}
            className="size-full object-cover object-top"
          />
        )}
      </div>
    </div>
  );
}

type RowHandlers = {
  onPointerMove: (event: ReactPointerEvent) => void;
  onPointerLeave: () => void;
  onFocus: (event: FocusEvent<HTMLElement>) => void;
  onBlur: () => void;
};

function ArchiveRow({ entry, ...handlers }: { entry: ArchiveEntry } & RowHandlers) {
  const { t } = useTranslation();
  const highlight = useHighlight(entry.stack);
  const content = (
    <>
      <span className="eyebrow tabular text-dim">{entry.year}</span>
      <span className="min-w-0 text-body">
        <span className="text-text">{t(`projects.archive.${entry.id}`)}</span>
        <span className="text-muted" translate="no">
          {' '}
          · {entry.tech}
        </span>
      </span>
      {entry.url && (
        <ArrowUpRight
          aria-hidden="true"
          size={16}
          className="justify-self-end text-dim transition-[color,transform] duration-[140ms] group-hover/arow:text-text pointer-fine:group-hover/arow:translate-x-px pointer-fine:group-hover/arow:-translate-y-px"
        />
      )}
    </>
  );
  const rowClass =
    'group/arow grid min-h-[58px] grid-cols-[64px_minmax(0,1fr)_20px] items-center gap-x-4 px-3 py-3 sm:grid-cols-[110px_minmax(0,1fr)_20px] sm:gap-x-6';

  return (
    <li
      className={cx(
        'border-b border-line transition-opacity duration-200',
        highlightClass(highlight),
      )}
    >
      {entry.url ? (
        <a
          href={entry.url}
          target="_blank"
          rel="noreferrer"
          className={cx(
            rowClass,
            'transition-colors duration-[140ms] pointer-fine:hover:bg-surface',
          )}
          {...handlers}
        >
          {content}
          <span className="sr-only">{t('projects.archive.opens')}</span>
        </a>
      ) : (
        <div className={rowClass}>{content}</div>
      )}
    </li>
  );
}

import { CircleAlert } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Switch } from '../../../components/Switch';
import { cx } from '../../../lib/cx';
import { OrgGraph } from '../../hero/OrgGraph';
import { useGraphOperation } from '../../hero/useGraphOperation';

/**
 * Split & Merge with the operation log: PENDING → RUNNING (polling) → COMPLETED, or FAILED
 * with the hierarchy rolled back and a message that tells the operator what to do.
 */
export default function SplitMergeDemo() {
  const { t } = useTranslation();
  const controller = useGraphOperation({ detailed: true });
  const [failNext, setFailNext] = useState(false);
  const failed = controller.state.phase === 'failed';
  const k = 'caseStudy.demos.splitMerge';

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,572px)_minmax(0,1fr)]">
      <OrgGraph controller={controller} failNext={failNext} />

      <div className="flex min-w-0 flex-col gap-4">
        <div className="rounded-lg border border-line-strong bg-surface px-5 py-3">
          <Switch
            label={t(`${k}.fail`)}
            hint={t(`${k}.failHint`)}
            checked={failNext}
            onChange={setFailNext}
          />
        </div>

        <section
          aria-labelledby="sm-log"
          className="flex min-h-[220px] flex-1 flex-col rounded-lg border border-line-strong bg-surface"
        >
          <h3 id="sm-log" className="eyebrow border-b border-line px-4 py-3.5 font-normal text-dim">
            {t(`${k}.log`)}
          </h3>
          <ol
            aria-live="polite"
            translate="no"
            className="flex flex-1 flex-col gap-1 px-4 py-3 font-mono text-[12.5px] leading-[1.8]"
          >
            {controller.log.length === 0 && (
              <li className="font-sans text-small text-dim">{t(`${k}.empty`)}</li>
            )}
            {controller.log.map((entry) => (
              <li
                key={entry.id}
                className={cx(
                  'grid grid-cols-[52px_minmax(0,1fr)] gap-2',
                  entry.tone === 'ok' && 'text-accent',
                  entry.tone === 'error' && 'text-accent-soft-text',
                  entry.tone === 'info' && 'text-text-2',
                )}
              >
                <span className="tabular text-dim">+{(entry.at / 1000).toFixed(2)}s</span>
                <span className="break-words">{entry.text}</span>
              </li>
            ))}
          </ol>
        </section>

        {failed && (
          <div
            role="alert"
            className="flex gap-3 rounded-lg border border-accent/40 bg-accent-soft px-4 py-4"
          >
            <CircleAlert aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-accent" />
            <div>
              <p className="text-[15px] font-medium text-accent-soft-text">
                {t(`${k}.errorTitle`)}
              </p>
              <p className="mt-1 text-small text-text-2">{t(`${k}.errorBody`)}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

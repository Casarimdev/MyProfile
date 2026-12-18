import { Check, X } from 'lucide-react';
import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Segmented } from '../../../components/Segmented';
import { Switch } from '../../../components/Switch';
import { cx } from '../../../lib/cx';
import {
  RULE_CODE,
  eventsFor,
  failedRules,
  RULES,
  TRIGGERS,
  triggerId,
  type FeedbackContext,
  type Surface,
  type Trigger,
} from './feedback-rules';

const panel = 'rounded-lg border border-line-strong bg-surface';

/** Eligibility simulator: change the context, see whether the survey would open and why. */
export default function FeedbackDemo() {
  const { t } = useTranslation();
  const ids = { trigger: useId(), days: useId() };
  const [ctx, setCtx] = useState<FeedbackContext>({
    trigger: 'addUser',
    surface: 'embedded',
    answeredThisSession: false,
    daysSinceLastSurvey: 120,
    newOrg: false,
    killSwitch: false,
  });
  const set =
    <K extends keyof FeedbackContext>(key: K) =>
    (value: FeedbackContext[K]) => {
      setCtx((prev) => ({ ...prev, [key]: value }));
    };

  const fails = failedRules(ctx);
  const open = fails.length === 0;
  const events = eventsFor(ctx);
  const k = 'caseStudy.demos.feedback';

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <section aria-labelledby="fb-context" className={cx(panel, 'p-5')}>
        <h3 id="fb-context" className="eyebrow font-normal text-dim">
          {t(`${k}.context`)}
        </h3>

        <label htmlFor={ids.trigger} className="mt-4 block text-small leading-5 text-text-2">
          {t(`${k}.trigger`)}
        </label>
        <select
          id={ids.trigger}
          value={ctx.trigger}
          onChange={(event) => {
            set('trigger')(event.target.value as Trigger);
          }}
          className="mt-1.5 h-11 w-full rounded-sm border border-line-input bg-bg px-3.5 text-body text-text focus-visible:border-accent focus-visible:outline-none"
        >
          {TRIGGERS.map((trigger) => (
            <option key={trigger} value={trigger}>
              {t(`${k}.triggers.${trigger}`)}
            </option>
          ))}
        </select>

        <Segmented<Surface>
          label={t(`${k}.surface`)}
          showLabel
          className="mt-4"
          options={[
            { value: 'standalone', label: t(`${k}.surfaces.standalone`) },
            { value: 'embedded', label: t(`${k}.surfaces.embedded`) },
          ]}
          value={ctx.surface}
          onChange={set('surface')}
        />

        <div className="mt-4 flex flex-col border-t border-line pt-2">
          <Switch
            label={t(`${k}.answered`)}
            checked={ctx.answeredThisSession}
            onChange={set('answeredThisSession')}
          />
          <Switch label={t(`${k}.newOrg`)} checked={ctx.newOrg} onChange={set('newOrg')} />
          <Switch
            label={t(`${k}.killSwitch`)}
            checked={ctx.killSwitch}
            onChange={set('killSwitch')}
          />
        </div>

        <div className="mt-3 border-t border-line pt-4">
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor={ids.days} className="text-[15px] text-text-2">
              {t(`${k}.lastSurvey`)}
            </label>
            <output htmlFor={ids.days} className="eyebrow tabular text-text">
              {t(`${k}.daysAgo`, { count: ctx.daysSinceLastSurvey })}
            </output>
          </div>
          <input
            id={ids.days}
            type="range"
            min={0}
            max={180}
            step={5}
            value={ctx.daysSinceLastSurvey}
            onChange={(event) => {
              set('daysSinceLastSurvey')(Number(event.target.value));
            }}
            className="mt-3 h-11 w-full cursor-pointer accent-accent"
          />
        </div>
      </section>

      <section aria-labelledby="fb-verdict" className={cx(panel, 'flex flex-col p-5')}>
        <p
          id="fb-verdict"
          aria-live="polite"
          className={cx(
            'text-[24px] leading-[1.2] font-semibold tracking-[-0.02em]',
            open ? 'text-accent' : 'text-text',
          )}
        >
          {open ? t(`${k}.open`) : t(`${k}.closed`)}
          {!open && (
            <span className="mt-1 block text-small font-normal tracking-normal text-muted">
              {t(`${k}.blockedBy`, {
                rule: fails.map((rule) => t(`${k}.rules.${rule}`)).join(', '),
              })}
            </span>
          )}
        </p>

        <pre
          tabIndex={0}
          translate="no"
          className="mt-5 overflow-x-auto rounded-md border border-line bg-bg px-4 py-3.5 font-mono text-[12.5px] leading-[2.1] text-text-2"
        >
          <span className="text-info">{triggerId(ctx.trigger)}</span>
          {' → eligible?\n'}
          {RULES.map((rule, i) => {
            const failed = fails.includes(rule);
            return (
              <span key={rule} className="flex items-center gap-2">
                <span className="text-dim">{i === RULES.length - 1 ? '└' : '├'}</span>
                <span className={failed ? 'text-accent-soft-text' : undefined}>
                  {RULE_CODE[rule]}
                </span>
                {failed ? (
                  <X aria-hidden="true" size={13} className="text-accent-soft-text" />
                ) : (
                  <Check aria-hidden="true" size={13} className="text-accent" />
                )}
              </span>
            );
          })}
          <span className={open ? 'text-accent' : 'text-dim'}>
            {open ? '→ show survey' : '→ do nothing'}
          </span>
        </pre>

        <h3 className="eyebrow mt-5 font-normal text-dim">{t(`${k}.events`)}</h3>
        {events.length === 0 ? (
          <p className="mt-2 text-small text-muted">{t(`${k}.noEvents`)}</p>
        ) : (
          <ol
            translate="no"
            className="mt-2 flex flex-col gap-1 font-mono text-[12.5px] leading-[1.8] text-text-2"
          >
            {events.map((event, i) => (
              <li key={event} className="break-words">
                <span className="tabular mr-2 text-dim">{i + 1}</span>
                {event}
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}

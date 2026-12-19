import { ArrowRight } from 'lucide-react';
import { useId, useRef, useState, type SubmitEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../../components/Button';
import { useToast } from '../../components/toast-context';
import { EMAIL, FORMSPREE_ENDPOINT } from '../../content/contact';
import { cx } from '../../lib/cx';
import {
  mailtoHref,
  REASONS,
  submitAccessRequest,
  validate,
  type FieldError,
  type Reason,
} from './access-request';
import { useCopyEmail } from './useCopyEmail';

const field =
  'w-full rounded-sm border bg-bg px-3.5 text-body text-text placeholder:text-dim ' +
  'transition-[border-color,box-shadow] duration-[140ms] ease-ui ' +
  'focus-visible:border-accent';

type Status = 'idle' | 'sending' | 'failed';

/**
 * "POST /access-requests": validates in the browser, then POSTs to Formspree. When sending
 * fails, the visitor gets the address to copy and the old mailto link as a way out.
 */
export function AccessRequestForm() {
  const { t } = useTranslation();
  const toast = useToast();
  const copyEmail = useCopyEmail();
  const id = useId();
  const [reason, setReason] = useState<Reason>('fulltime');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldError[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);

  const revalidate = (next: { email?: string; message?: string }) => {
    if (!submitted) return;
    setErrors(validate({ reason, email: next.email ?? email, message: next.message ?? message }));
  };

  const reasonLabel = (value: Reason) => t(`contact.form.reasons.${value}`, { lng: 'en' });

  const onSent = () => {
    toast.show(t('contact.form.sent'));
    setStatus('idle');
    setSubmitted(false);
    setEmail('');
    setMessage('');
  };

  const onSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;
    setSubmitted(true);
    const request = { reason, email, message };
    const found = validate(request);
    setErrors(found);
    const first = found[0];
    if (first) {
      // Focus the first invalid field (web-design-guidelines: forms).
      (first === 'email' ? emailRef : messageRef).current?.focus();
      return;
    }
    // Honeypot filled: a bot. Look successful, send nothing.
    if (honeypotRef.current?.value) {
      onSent();
      return;
    }
    setStatus('sending');
    const ok = await submitAccessRequest(FORMSPREE_ENDPOINT, request, reasonLabel(reason));
    if (ok) {
      onSent();
    } else {
      setStatus('failed');
    }
  };

  const errorId = (name: FieldError) => `${id}-${name}-error`;
  const hasError = (name: FieldError) => errors.includes(name);

  return (
    <form
      noValidate
      onSubmit={(event) => void onSubmit(event)}
      aria-labelledby={`${id}-title`}
      className="rounded-xl border border-line-strong bg-surface p-5 sm:p-7"
    >
      <div className="eyebrow flex items-center justify-between gap-4 text-dim" translate="no">
        <p id={`${id}-title`}>POST /access-requests</p>
        <p aria-hidden="true">{t('contact.form.required')}</p>
      </div>

      <div className="mt-5 flex flex-col gap-5">
        <div>
          <label htmlFor={`${id}-reason`} className="block text-small leading-5 text-text-2">
            {t('contact.form.reason')}
          </label>
          <select
            id={`${id}-reason`}
            name="reason"
            value={reason}
            onChange={(event) => {
              setReason(event.target.value as Reason);
            }}
            className={cx(field, 'mt-1.5 h-11 border-line-input')}
          >
            {REASONS.map((value) => (
              <option key={value} value={value}>
                {t(`contact.form.reasons.${value}`)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${id}-email`} className="block text-small leading-5 text-text-2">
            {t('contact.form.email')}
          </label>
          <input
            ref={emailRef}
            id={`${id}-email`}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            spellCheck={false}
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              revalidate({ email: event.target.value });
            }}
            placeholder={t('contact.form.emailPlaceholder')}
            aria-invalid={hasError('email')}
            aria-describedby={hasError('email') ? errorId('email') : undefined}
            className={cx(
              field,
              'mt-1.5 h-11',
              hasError('email') ? 'border-accent' : 'border-line-input',
            )}
          />
          {hasError('email') && (
            <p id={errorId('email')} className="mt-2 text-small text-accent-soft-text">
              {t('contact.form.errors.email')}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${id}-message`} className="block text-small leading-5 text-text-2">
            {t('contact.form.message')}
          </label>
          <textarea
            ref={messageRef}
            id={`${id}-message`}
            name="message"
            rows={4}
            required
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              revalidate({ message: event.target.value });
            }}
            placeholder={t('contact.form.messagePlaceholder')}
            aria-invalid={hasError('message')}
            aria-describedby={hasError('message') ? errorId('message') : undefined}
            className={cx(
              field,
              'mt-1.5 min-h-[118px] resize-y py-3',
              hasError('message') ? 'border-accent' : 'border-line-input',
            )}
          />
          {hasError('message') && (
            <p id={errorId('message')} className="mt-2 text-small text-accent-soft-text">
              {t('contact.form.errors.message')}
            </p>
          )}
        </div>

        {/* Honeypot (Formspree _gotcha): invisible, unreachable by Tab and screen readers. */}
        <div aria-hidden="true" className="sr-only">
          <input ref={honeypotRef} type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
        </div>

        <Button
          type="submit"
          size="lg"
          block
          disabled={status === 'sending'}
          trailingIcon={<ArrowRight size={16} />}
        >
          {status === 'sending' ? t('contact.form.sending') : t('contact.form.submit')}
        </Button>

        <div aria-live="polite">
          {status === 'failed' && (
            <div className="rounded-md border border-line-strong bg-bg p-4 text-small text-text-2">
              <p>{t('contact.form.failed')}</p>
              <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
                <button
                  type="button"
                  onClick={() => void copyEmail()}
                  translate="no"
                  className="inline-flex min-h-11 items-center font-mono text-text underline-offset-4 pointer-fine:hover:underline"
                >
                  {EMAIL}
                  <span className="sr-only"> {t('hero.copyEmail')}</span>
                </button>
                <a
                  href={mailtoHref(
                    EMAIL,
                    { reason, email, message },
                    reasonLabel(reason),
                    t('contact.form.from'),
                  )}
                  className="inline-flex min-h-11 items-center text-accent underline-offset-4 pointer-fine:hover:underline"
                >
                  {t('contact.form.openMail')}
                </a>
              </p>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}

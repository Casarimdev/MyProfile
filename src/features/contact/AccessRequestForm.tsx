import { ArrowRight } from 'lucide-react';
import { useId, useRef, useState, type SubmitEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../../components/Button';
import { useToast } from '../../components/toast-context';
import { EMAIL } from '../../content/contact';
import { cx } from '../../lib/cx';
import { mailtoHref, REASONS, validate, type FieldError, type Reason } from './access-request';

const field =
  'w-full rounded-sm border bg-bg px-3.5 text-body text-text placeholder:text-dim ' +
  'transition-[border-color,box-shadow] duration-[140ms] ease-ui ' +
  'focus-visible:border-accent focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent/20';

/**
 * "POST /access-requests": validates in the browser, then opens the visitor's mail client
 * with a prefilled message. No backend (docs/PROMPT.md).
 */
/** Opens the visitor's mail client. Injected in tests, where navigation isn't available. */
const openMailClient = (href: string) => {
  window.location.href = href;
};

export function AccessRequestForm({
  onSend = openMailClient,
}: {
  onSend?: (href: string) => void;
}) {
  const { t } = useTranslation();
  const toast = useToast();
  const id = useId();
  const [reason, setReason] = useState<Reason>('fulltime');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldError[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const revalidate = (next: { email?: string; message?: string }) => {
    if (!submitted) return;
    setErrors(validate({ reason, email: next.email ?? email, message: next.message ?? message }));
  };

  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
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
    onSend(
      mailtoHref(
        EMAIL,
        request,
        t(`contact.form.reasons.${reason}`, { lng: 'en' }),
        t('contact.form.from'),
      ),
    );
    toast.show(t('contact.form.sent'));
  };

  const errorId = (name: FieldError) => `${id}-${name}-error`;
  const hasError = (name: FieldError) => errors.includes(name);

  return (
    <form
      noValidate
      onSubmit={onSubmit}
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

        <Button type="submit" size="lg" block trailingIcon={<ArrowRight size={16} />}>
          {t('contact.form.submit')}
        </Button>
      </div>
    </form>
  );
}

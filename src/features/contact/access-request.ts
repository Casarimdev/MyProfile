export const REASONS = ['fulltime', 'freelance', 'contract', 'other'] as const;
export type Reason = (typeof REASONS)[number];

export type AccessRequest = { reason: Reason; email: string; message: string };
export type FieldError = 'email' | 'message';

/** Pragmatic check: something@something.tld, no spaces. */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const MIN_MESSAGE = 10;

export function validate({ email, message }: AccessRequest): FieldError[] {
  const errors: FieldError[] = [];
  if (!EMAIL_RE.test(email.trim())) errors.push('email');
  if (message.trim().length < MIN_MESSAGE) errors.push('message');
  return errors;
}

/** Fallback mailto: link (shown when sending fails) with the subject "[Portfolio] <reason>" and the message in the body. */
export function mailtoHref(
  to: string,
  { email, message }: AccessRequest,
  reasonLabel: string,
  fromLabel: string,
): string {
  const subject = `[Portfolio] ${reasonLabel}`;
  const body = `${message.trim()}\n\n${fromLabel}: ${email.trim()}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * POSTs the request to Formspree as JSON. `email` doubles as the reply-to address.
 * Resolves to true on a 2xx; network failures and Formspree errors resolve to false.
 */
export async function submitAccessRequest(
  endpoint: string,
  { email, message }: AccessRequest,
  reasonLabel: string,
): Promise<boolean> {
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        reason: reasonLabel,
        email: email.trim(),
        message: message.trim(),
        _subject: `[Portfolio] ${reasonLabel}`,
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

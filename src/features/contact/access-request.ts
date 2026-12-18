export const REASONS = ['fulltime', 'freelance', 'contract', 'other'] as const;
export type Reason = (typeof REASONS)[number];

export type AccessRequest = { reason: Reason; email: string; message: string };
export type FieldError = 'email' | 'message';

/** Pragmatic check: something@something.tld, no spaces. The mail client does the rest. */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const MIN_MESSAGE = 10;

export function validate({ email, message }: AccessRequest): FieldError[] {
  const errors: FieldError[] = [];
  if (!EMAIL_RE.test(email.trim())) errors.push('email');
  if (message.trim().length < MIN_MESSAGE) errors.push('message');
  return errors;
}

/** mailto: link with the subject "[Portfolio] <reason>" and the message in the body. */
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

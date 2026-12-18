import { describe, expect, it } from 'vitest';
import { mailtoHref, validate } from './access-request';

describe('validate', () => {
  it('flags a bad email and a too-short message', () => {
    expect(validate({ reason: 'fulltime', email: 'nope', message: 'hi' })).toEqual([
      'email',
      'message',
    ]);
    expect(validate({ reason: 'fulltime', email: 'a@b', message: 'long enough text' })).toEqual([
      'email',
    ]);
  });

  it('accepts a normal request (whitespace trimmed)', () => {
    expect(
      validate({ reason: 'other', email: ' ana@company.com ', message: '  We use React.  ' }),
    ).toEqual([]);
  });
});

describe('mailtoHref', () => {
  it('builds "[Portfolio] <reason>" and puts the sender under the message', () => {
    const href = mailtoHref(
      'me@example.com',
      { reason: 'freelance', email: 'ana@company.com', message: 'Hello & welcome' },
      'A freelance project',
      'From',
    );
    const url = new URL(href);
    expect(url.protocol).toBe('mailto:');
    expect(url.searchParams.get('subject')).toBe('[Portfolio] A freelance project');
    expect(url.searchParams.get('body')).toBe('Hello & welcome\n\nFrom: ana@company.com');
  });
});

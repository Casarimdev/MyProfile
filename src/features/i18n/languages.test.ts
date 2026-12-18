import { describe, expect, it } from 'vitest';
import { detectLanguage, fromBrowserTag } from './languages';

const none = { search: '', stored: null, browser: [] as string[] };

describe('detectLanguage', () => {
  it('falls back to English', () => {
    expect(detectLanguage(none)).toBe('en');
    expect(detectLanguage({ ...none, browser: ['fr-FR', 'de'] })).toBe('en');
  });

  it('reads ?lang= first, even over storage and browser', () => {
    expect(detectLanguage({ search: '?lang=es', stored: 'pt', browser: ['en-US'] })).toBe('es');
    expect(detectLanguage({ ...none, search: '?lang=PT' })).toBe('pt');
  });

  it('ignores an unsupported ?lang= and moves on to storage', () => {
    expect(detectLanguage({ ...none, search: '?lang=fr', stored: 'pt' })).toBe('pt');
  });

  it('uses localStorage before the browser languages', () => {
    expect(detectLanguage({ ...none, stored: 'es', browser: ['pt-BR'] })).toBe('es');
  });

  it('ignores garbage in storage', () => {
    expect(detectLanguage({ ...none, stored: 'klingon', browser: ['es-419'] })).toBe('es');
  });

  it('maps pt* and es* browser tags, taking the first supported one', () => {
    expect(detectLanguage({ ...none, browser: ['pt-BR', 'en'] })).toBe('pt');
    expect(detectLanguage({ ...none, browser: ['fr', 'es-AR', 'pt'] })).toBe('es');
  });
});

describe('fromBrowserTag', () => {
  it('normalises case and region', () => {
    expect(fromBrowserTag('PT-br')).toBe('pt');
    expect(fromBrowserTag('en-GB')).toBe('en');
    expect(fromBrowserTag('it')).toBeUndefined();
  });
});

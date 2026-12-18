import { describe, expect, it } from 'vitest';
import { matchesSudo, rankCommands, type PaletteCommand } from './rank';

const noop = () => undefined;
const cmd = (id: string, label: string, extra: Partial<PaletteCommand> = {}): PaletteCommand => ({
  id,
  label,
  group: 'navigate',
  glyph: '§',
  run: noop,
  ...extra,
});

const COMMANDS = [
  cmd('work', 'Selected work', { shortcut: 'g w' }),
  cmd('contact', 'Contact', { shortcut: 'g c' }),
  cmd('case', 'Case: Cross-org unit access'),
  cmd('email', 'Copy email address', { shortcut: 'c', keywords: ['mail'] }),
  cmd('pt', 'Switch language: Português', { shortcut: 'l pt' }),
];

const ids = (query: string) => rankCommands(COMMANDS, query).visible.map((c) => c.id);

describe('rankCommands', () => {
  it('shows everything for an empty query, first command preselected', () => {
    expect(ids('  ')).toHaveLength(COMMANDS.length);
    expect(rankCommands(COMMANDS, '').best).toBe('work');
  });

  it('preselects the command whose shortcut is typed exactly', () => {
    expect(rankCommands(COMMANDS, 'c').best).toBe('email');
    expect(rankCommands(COMMANDS, 'G  W').best).toBe('work');
    expect(rankCommands(COMMANDS, 'l pt').best).toBe('pt');
  });

  it('matches every word, in any order, ignoring case and accents', () => {
    expect(ids('access cross')).toEqual(['case']);
    expect(ids('portugues')).toEqual(['pt']);
    expect(ids('cross banana')).toEqual([]);
  });

  it('prefers a label prefix over a match in the middle', () => {
    expect(rankCommands(COMMANDS, 'co').best).toBe('contact');
  });

  it('searches hidden keywords too', () => {
    expect(ids('mail')).toEqual(['email']);
  });
});

describe('matchesSudo', () => {
  it('reveals the easter egg from "sudo" on, only for its own prefix', () => {
    expect(matchesSudo('sud')).toBe(false);
    expect(matchesSudo('sudo')).toBe(true);
    expect(matchesSudo('  SUDO hire Lucas ')).toBe(true);
    expect(matchesSudo('sudo rm')).toBe(false);
  });
});

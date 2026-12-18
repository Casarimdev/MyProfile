export const GROUPS = ['navigate', 'actions', 'elsewhere'] as const;
export type CommandGroup = (typeof GROUPS)[number];

export type PaletteCommand = {
  id: string;
  group: CommandGroup;
  label: string;
  /** One or two characters shown before the label (decorative). */
  glyph: string;
  /** Typed into the input, e.g. "g w" or "l pt", it ranks this command first. */
  shortcut?: string;
  /** Extra words that match without being shown. */
  keywords?: readonly string[];
  run: () => void;
};

export const SUDO_COMMAND = 'sudo hire lucas';

/** Lower case, no accents, single spaces: "  Português " → "portugues". */
export function normalize(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim().replace(/\s+/g, ' ');
}

/**
 * 0 = hidden. An exact shortcut wins (3); then a label that starts with the query (2);
 * then every word of the query found at the start of a word (1.5) or anywhere (1).
 */
export function scoreCommand(
  command: Pick<PaletteCommand, 'label' | 'shortcut' | 'keywords'>,
  query: string,
): number {
  const q = normalize(query);
  if (!q) return 1;
  if (command.shortcut && normalize(command.shortcut) === q) return 3;

  const label = normalize(command.label);
  if (label.startsWith(q)) return 2;

  const haystack = normalize([command.label, ...(command.keywords ?? [])].join(' '));
  const words = haystack.split(/[\s:()·/,.-]+/);
  const tokens = q.split(' ');
  if (!tokens.every((token) => haystack.includes(token))) return 0;
  return tokens.every((token) => words.some((word) => word.startsWith(token))) ? 1.5 : 1;
}

/** Visible commands in their original order, plus the id of the best match to preselect. */
export function rankCommands<T extends PaletteCommand>(
  commands: readonly T[],
  query: string,
): { visible: T[]; best: string | undefined } {
  let best: { id: string; score: number } | undefined;
  const visible = commands.filter((command) => {
    const score = scoreCommand(command, query);
    if (score > 0 && (!best || score > best.score)) best = { id: command.id, score };
    return score > 0;
  });
  return { visible, best: best?.id };
}

/** The easter egg shows up once the query is a prefix of "sudo hire lucas" (at least "sudo"). */
export function matchesSudo(query: string): boolean {
  const q = normalize(query);
  return q.length >= 4 && SUDO_COMMAND.startsWith(q);
}

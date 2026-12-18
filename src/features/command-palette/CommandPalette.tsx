import { Command } from 'cmdk';
import { Search } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { EMAIL } from '../../content/contact';
import { GROUPS, matchesSudo, rankCommands, SUDO_COMMAND, type PaletteCommand } from './rank';
import { useCommands } from './useCommands';

const SUDO_ID = 'sudo';
/** Long enough to read the terminal reply before the mail client takes over. */
const SUDO_DELAY_MS = 1100;

type Props = { open: boolean; onClose: () => void };

/**
 * ⌘K palette, 03-command-palette.png. Native modal <dialog> (focus trap, Esc, inert page)
 * with cmdk for the listbox and arrow-key navigation. Filtering is ours (rank.ts): typing a
 * shortcut such as "g w" or "l pt" preselects its command, so the hints are never decoration.
 * Loaded on demand (PaletteProvider), never part of the first paint.
 */
export default function CommandPalette({ open, onClose }: Props) {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const commands = useCommands();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('');
  const [granted, setGranted] = useState(false);

  const { visible, best } = rankCommands(commands, query);
  const sudo = matchesSudo(query);
  const count = visible.length + (sudo ? 1 : 0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const onQueryChange = (next: string) => {
    setQuery(next);
    setSelected(matchesSudo(next) ? SUDO_ID : (rankCommands(commands, next).best ?? ''));
  };

  const reset = () => {
    setQuery('');
    setSelected('');
    setGranted(false);
  };

  const run = (command: PaletteCommand) => {
    dialogRef.current?.close();
    // After close: the page is scrollable again and focus is back where it was.
    requestAnimationFrame(command.run);
  };

  const runSudo = () => {
    if (granted) return;
    setGranted(true);
    const subject = encodeURIComponent(t('palette.sudo.subject'));
    window.setTimeout(() => {
      window.location.href = `mailto:${EMAIL}?subject=${subject}`;
      dialogRef.current?.close();
    }, SUDO_DELAY_MS);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={t('palette.label')}
      data-lenis-prevent
      onClose={() => {
        reset();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
      className="palette m-0 mx-auto mt-4 w-[calc(100%-24px)] max-w-[640px] overflow-hidden rounded-xl border border-line-strong bg-surface p-0 text-text backdrop:bg-bg/75 backdrop:backdrop-blur-[6px] sm:mt-[min(122px,14vh)]"
    >
      <Command
        label={t('palette.label')}
        shouldFilter={false}
        loop
        value={selected === '' ? (best ?? '') : selected}
        onValueChange={setSelected}
      >
        <div className="flex h-[62px] items-center gap-3 border-b border-line pr-4 pl-[18px]">
          <Search aria-hidden="true" size={16} className="shrink-0 text-muted" />
          <Command.Input
            ref={inputRef}
            value={query}
            onValueChange={onQueryChange}
            placeholder={t('palette.placeholder')}
            className="h-full min-w-0 flex-1 bg-transparent text-[17px] text-text outline-none placeholder:text-dim"
          />
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="grid h-11 shrink-0 place-items-center"
          >
            <kbd className="eyebrow rounded-[5px] border border-line-strong px-1.5 py-0.5 text-[11px] text-dim">
              esc
            </kbd>
            <span className="sr-only"> {t('palette.close')}</span>
          </button>
        </div>

        <Command.List
          data-lenis-prevent
          className="max-h-[min(474px,calc(100dvh-160px))] overflow-y-auto overscroll-contain px-2 pb-2"
        >
          {sudo && (
            <Command.Group heading="sudo" className="palette-group">
              <Command.Item value={SUDO_ID} onSelect={runSudo} className="palette-item">
                <span aria-hidden="true" className="palette-glyph">
                  $
                </span>
                <span className="eyebrow min-w-0 flex-1 text-[14px] text-text">{SUDO_COMMAND}</span>
              </Command.Item>
              <p role="status" className="eyebrow px-2.5 py-2 text-[13px] text-accent">
                {granted ? t('palette.sudo.response') : ''}
              </p>
            </Command.Group>
          )}

          {count === 0 && (
            <p className="px-2.5 py-8 text-center text-small text-muted">
              {t('palette.empty', { query: query.trim() })}
            </p>
          )}

          {GROUPS.map((group) => {
            const items = visible.filter((command) => command.group === group);
            if (items.length === 0) return null;
            return (
              <Command.Group
                key={group}
                heading={t(`palette.groups.${group}`)}
                className="palette-group"
              >
                {items.map((command) => (
                  <Command.Item
                    key={command.id}
                    value={command.id}
                    onSelect={() => {
                      run(command);
                    }}
                    className="palette-item"
                  >
                    <span aria-hidden="true" className="palette-glyph">
                      {command.glyph}
                    </span>
                    <span className="min-w-0 flex-1 truncate">{command.label}</span>
                    {command.shortcut && (
                      <kbd aria-hidden="true" className="eyebrow shrink-0 text-dim">
                        {command.shortcut}
                      </kbd>
                    )}
                  </Command.Item>
                ))}
              </Command.Group>
            );
          })}
        </Command.List>

        <div className="eyebrow flex h-9 items-center justify-between gap-4 border-t border-line px-4 text-dim">
          <span aria-hidden="true">{t('palette.hint')}</span>
          <span aria-live="polite">{t('palette.count', { count })}</span>
        </div>
      </Command>
    </dialog>
  );
}

/**
 * Per-page <title> override. Child pages set it in an effect; the layout's language sync
 * (a parent effect, which runs after the child's) reads it instead of overwriting it.
 */
let override: string | null = null;

export function setPageTitle(title: string | null): void {
  override = title;
  if (title) document.title = title;
}

export function pageTitleOverride(): string | null {
  return override;
}

import 'i18next';
import type en from '../../locales/en.json';

declare module 'i18next' {
  // Module augmentation needs declaration merging, which only `interface` supports.
  // eslint-disable-next-line @typescript-eslint/consistent-type-definitions
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: { translation: typeof en };
  }
}

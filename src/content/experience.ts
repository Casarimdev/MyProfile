import type { TechId } from './tech';

export type ExperienceId = 'alignerr' | 'uber' | 'uberEats' | 'ultra' | 'freelance';

export type ExperienceEntry = {
  id: ExperienceId;
  from: string;
  /** A year, or 'now' for an ongoing role (translated); omitted for a single year. */
  to?: string;
  tech: TechId[];
};

export const EXPERIENCE: readonly ExperienceEntry[] = [
  { id: 'alignerr', from: '2026', to: 'now', tech: ['typescript', 'python'] },
  {
    id: 'uber',
    from: '2024',
    to: '2026',
    tech: ['react', 'typescript', 'graphql', 'node', 'rbac', 'ssoScim', 'iam', 'multiTenancy'],
  },
  { id: 'uberEats', from: '2024', tech: ['python'] },
  { id: 'ultra', from: '2023', tech: ['htmlCss', 'javascript'] },
  { id: 'freelance', from: '2023', tech: ['htmlCss', 'javascript'] },
];

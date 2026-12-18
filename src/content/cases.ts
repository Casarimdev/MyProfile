import type { TechId } from './tech';

export type CaseSlug =
  | 'feedback-engine'
  | 'split-merge'
  | 'directory-migration'
  | 'cross-org'
  | 'n-plus-one'
  | 'e2e-lint'
  | 'users-v2';

export type CaseEntry = {
  /** Grid cases only; the featured case (01) has its own entry below. */
  slug: Exclude<CaseSlug, 'feedback-engine'>;
  /** "02", "03"… as printed on the card. */
  number: string;
  /** Mono line at the bottom of the card. Technical shorthand: the same in every language. */
  stackLine: string;
  /** Tools used, for the Stack cross-highlight. */
  tech: TechId[];
};

/** Case 01 is the featured card; texts live in locales under work.featured / work.cases. */
export const FEATURED_CASE = {
  slug: 'feedback-engine',
  number: '01',
  chips: ['React', 'TypeScript', 'Feature flags', 'Analytics events', 'postMessage / iframe'],
  responses: 2482,
  satisfaction: 96.3,
  tech: ['react', 'typescript', 'featureFlags', 'observability', 'systemDesign'],
} as const satisfies { slug: CaseSlug; tech: TechId[] } & Record<string, unknown>;

export const CASES: readonly CaseEntry[] = [
  {
    slug: 'split-merge',
    number: '02',
    stackLine: 'GraphQL · polling · React',
    tech: ['graphql', 'asyncWorkflows', 'react', 'typescript', 'iam', 'multiTenancy', 'restRpc'],
  },
  {
    slug: 'directory-migration',
    number: '03',
    stackLine: 'workflow API · progress UI · errors',
    tech: ['asyncWorkflows', 'react', 'typescript', 'restRpc', 'iam', 'multiTenancy'],
  },
  {
    slug: 'cross-org',
    number: '04',
    stackLine: 'RBAC · GraphQL schema · flags',
    tech: [
      'rbac',
      'graphql',
      'featureFlags',
      'iam',
      'multiTenancy',
      'react',
      'typescript',
      'node',
      'restRpc',
      'systemDesign',
    ],
  },
  {
    slug: 'n-plus-one',
    number: '05',
    stackLine: 'N requests → 1 · RPC',
    tech: ['restRpc', 'graphql', 'react', 'typescript', 'rbac'],
  },
  {
    slug: 'e2e-lint',
    number: '06',
    stackLine: 'Playwright · Jest · RTL',
    tech: ['playwright', 'jest', 'rtl', 'ciCd', 'typescript', 'javascript'],
  },
  {
    slug: 'users-v2',
    number: '07',
    stackLine: 'React · responsive · UX states',
    tech: ['react', 'typescript', 'rbac', 'htmlCss', 'iam', 'multiTenancy', 'rtl'],
  },
];

export const CASE_COUNT = CASES.length + 1;

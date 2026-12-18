import type { TechId } from './tech';

export type StackGroup = { id: 'frontend' | 'backend' | 'identity' | 'quality'; tech: TechId[] };

/** 01-main.png, "Tools, by layer." */
export const STACK: readonly StackGroup[] = [
  {
    id: 'frontend',
    tech: ['react', 'typescript', 'javascript', 'htmlCss', 'reactNative', 'astro'],
  },
  { id: 'backend', tech: ['node', 'graphql', 'restRpc', 'fastify', 'python', 'postgres', 'sql'] },
  {
    id: 'identity',
    tech: ['iam', 'rbac', 'ssoScim', 'multiTenancy', 'systemDesign', 'asyncWorkflows'],
  },
  {
    id: 'quality',
    tech: ['jest', 'rtl', 'playwright', 'vitest', 'featureFlags', 'observability', 'ciCd'],
  },
];

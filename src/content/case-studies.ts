import { CASES, FEATURED_CASE, type CaseSlug } from './cases';

/**
 * Case page data that is not prose: order, demo, snippet. Prose lives in the locales under
 * caseStudy.<slug>.*. Every snippet is written from scratch and marked as illustrative;
 * identifiers are invented and generic (CLAUDE.md, confidentiality).
 */
export type DemoId = 'cross-org' | 'split-merge' | 'feedback-engine' | 'n-plus-one';

export type CaseStudy = {
  slug: CaseSlug;
  number: string;
  demo: DemoId | null;
  snippet: { lang: 'ts' | 'tsx' | 'graphql'; code: string };
};

export const CASE_ORDER: readonly CaseSlug[] = [FEATURED_CASE.slug, ...CASES.map((c) => c.slug)];

export const CASE_STUDIES: Record<CaseSlug, CaseStudy> = {
  'feedback-engine': {
    slug: 'feedback-engine',
    number: '01',
    demo: 'feedback-engine',
    snippet: {
      lang: 'ts',
      code: `// illustrative
function isEligible(ctx: TriggerContext): Verdict {
  if (flags.feedbackKillSwitch) return blocked('kill_switch');
  if (ctx.session.surveysShown >= 1) return blocked('session_cap');
  if (daysSince(ctx.lastSurveyAt[ctx.module]) < 90) return blocked('cooldown');
  if (ctx.org.isBrandNew) return blocked('new_org');
  return open({ module: ctx.module, surface: ctx.surface, trigger: ctx.trigger });
}`,
    },
  },
  'split-merge': {
    slug: 'split-merge',
    number: '02',
    demo: 'split-merge',
    snippet: {
      lang: 'graphql',
      code: `# illustrative
type Mutation {
  startHierarchyMerge(input: MergeInput!): HierarchyOperation!
}

type HierarchyOperation {
  id: ID!
  status: OperationStatus! # PENDING | RUNNING | COMPLETED | FAILED
  error: OperationError    # what failed and what to do next
}`,
    },
  },
  'directory-migration': {
    slug: 'directory-migration',
    number: '03',
    demo: null,
    snippet: {
      lang: 'ts',
      code: `// illustrative
type MigrationStep = 'validate' | 'copyUsers' | 'copyRoles' | 'switchSource';

type StepState = {
  step: MigrationStep;
  status: 'pending' | 'running' | 'done' | 'failed';
  error?: { message: string; retryable: boolean };
};`,
    },
  },
  'cross-org': {
    slug: 'cross-org',
    number: '04',
    demo: 'cross-org',
    snippet: {
      lang: 'graphql',
      code: `# illustrative schema change
type User {
  # ...existing fields
  isExternal: Boolean!
}`,
    },
  },
  'n-plus-one': {
    slug: 'n-plus-one',
    number: '05',
    demo: 'n-plus-one',
    snippet: {
      lang: 'tsx',
      code: `// illustrative
// before: every row fetched its own role
function RoleRow({ assignment }: RowProps) {
  const { data: role } = useRole(assignment.roleId); // 1 request per row
  return <Row name={role?.name} scope={assignment.scope} />;
}

// after: the list response already carries it
function RoleRow({ assignment }: RowProps) {
  return <Row name={assignment.role.name} scope={assignment.scope} />; // 0 extra requests
}`,
    },
  },
  'e2e-lint': {
    slug: 'e2e-lint',
    number: '06',
    demo: null,
    snippet: {
      lang: 'ts',
      code: `// illustrative
for (const backend of ['legacy', 'directory'] as const) {
  test.describe(\`users list · \${backend}\`, () => {
    test.use({ storageState: adminSessionFor(backend) });

    test('filters by role and keeps the page', async ({ page }) => {
      await page.goto('/users?page=2');
      await page.getByRole('combobox', { name: 'Role' }).selectOption('admin');
      await expect(page.getByRole('row')).not.toHaveCount(0);
    });
  });
}`,
    },
  },
  'users-v2': {
    slug: 'users-v2',
    number: '07',
    demo: null,
    snippet: {
      lang: 'tsx',
      code: `// illustrative
const reason = unsupportedReason('users.bulkEdit', org); // e.g. 'directory-managed'

<Button disabled={Boolean(reason)} aria-describedby="bulk-edit-hint">
  Bulk edit
</Button>
{reason && <Hint id="bulk-edit-hint">{t(\`unsupported.\${reason}\`)}</Hint>}`,
    },
  },
};

export function isCaseSlug(value: string | undefined): value is CaseSlug {
  return value !== undefined && value in CASE_STUDIES;
}

export function neighbours(slug: CaseSlug) {
  const i = CASE_ORDER.indexOf(slug);
  const next = CASE_ORDER[(i + 1) % CASE_ORDER.length] ?? CASE_ORDER[0];
  return { index: i + 1, total: CASE_ORDER.length, next: next ?? slug };
}

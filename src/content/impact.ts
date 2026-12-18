/** Impact strip (01-main.png). Figures from the CV only. */
export type ImpactId = 'orgs' | 'csat' | 'prs' | 'automations' | 'coverage';

export type ImpactEntry = {
  id: ImpactId;
  value: number;
  decimals: number;
  prefix: string;
  suffix: string;
  /** Hidden on phones (04-mobile.png shows four figures). */
  desktopOnly?: boolean;
};

export const IMPACT: readonly ImpactEntry[] = [
  { id: 'orgs', value: 2, decimals: 0, prefix: '', suffix: 'M+' },
  { id: 'csat', value: 96.3, decimals: 1, prefix: '', suffix: '%' },
  { id: 'prs', value: 300, decimals: 0, prefix: '', suffix: '+' },
  { id: 'automations', value: 40, decimals: 0, prefix: '~', suffix: '' },
  { id: 'coverage', value: 2.91, decimals: 2, prefix: '+', suffix: 'pp', desktopOnly: true },
];

export const COVERAGE = { from: 86.87, to: 89.7 } as const;
export const CSAT_RESPONSES = 2482;

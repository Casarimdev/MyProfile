/** Eligibility rules of the in-workflow feedback engine, as an illustrative pure function. */
export const TRIGGERS = ['addUser', 'editUser', 'bulk', 'sso', 'scim'] as const;
export type Trigger = (typeof TRIGGERS)[number];
export type Surface = 'standalone' | 'embedded';
export type Rule = 'session_cap' | 'cooldown' | 'new_org' | 'kill_switch';

export const COOLDOWN_DAYS = 90;

/** Rule lines of the pseudo-code tree (01-main.png guardrails block): code, always English. */
export const RULE_CODE: Record<'session_cap' | 'cooldown' | 'new_org' | 'kill_switch', string> = {
  session_cap: 'max 1 survey per session',
  cooldown: `${String(COOLDOWN_DAYS)}-day cooldown per module`,
  new_org: 'exclude brand-new orgs',
  kill_switch: 'kill switch (single flag, instant rollback)',
};
/** Evaluation order shown in the UI (01-main.png guardrails block). */
export const RULES: readonly Rule[] = ['session_cap', 'cooldown', 'new_org', 'kill_switch'];

export type FeedbackContext = {
  trigger: Trigger;
  surface: Surface;
  answeredThisSession: boolean;
  daysSinceLastSurvey: number;
  newOrg: boolean;
  killSwitch: boolean;
};

const MODULE: Record<Trigger, string> = {
  addUser: 'users',
  editUser: 'users',
  bulk: 'users',
  sso: 'security',
  scim: 'security',
};

const TRIGGER_ID: Record<Trigger, string> = {
  addUser: 'user.created',
  editUser: 'user.updated',
  bulk: 'bulk.completed',
  sso: 'sso.configured',
  scim: 'scim.toggled',
};

export function failedRules(ctx: FeedbackContext): Rule[] {
  const fails: Record<Rule, boolean> = {
    session_cap: ctx.answeredThisSession,
    cooldown: ctx.daysSinceLastSurvey < COOLDOWN_DAYS,
    new_org: ctx.newOrg,
    kill_switch: ctx.killSwitch,
  };
  return RULES.filter((rule) => fails[rule]);
}

/** Analytics events the engine would emit, in order. Empty when the survey stays closed. */
export function eventsFor(ctx: FeedbackContext): string[] {
  if (failedRules(ctx).length > 0) return [];
  const payload = `{ module: "${MODULE[ctx.trigger]}", surface: "${ctx.surface}", trigger: "${TRIGGER_ID[ctx.trigger]}" }`;
  return [`feedback.open ${payload}`, 'feedback.click', 'feedback.complete | feedback.close'];
}

export function triggerId(trigger: Trigger): string {
  return TRIGGER_ID[trigger];
}

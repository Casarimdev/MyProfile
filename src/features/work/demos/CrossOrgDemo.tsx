import { Lock } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Tag } from '../../../components/Tag';
import { cx } from '../../../lib/cx';

type UserId = 'eve' | 'dave';

/** Invented people and orgs; identifiers are generic (CLAUDE.md, confidentiality). */
const USERS: Record<UserId, { first: string; last: string; email: string; external: boolean }> = {
  eve: { first: 'Eve', last: 'Martins', email: 'eve@nova-fleet.example', external: false },
  dave: { first: 'Dave', last: 'Rocha', email: 'dave@nova-fleet.example', external: true },
};

const panel = 'flex flex-col rounded-lg border border-line-strong bg-surface';
const code = 'overflow-x-auto font-mono text-[12.5px] leading-[2] text-text-2';

/**
 * Cross-org unit access (02-case-study.png). You are Bob, admin of OU-2. Picking a user
 * changes what the resolver returns, which fields lock, which assignments are hidden and
 * what the save would send.
 */
export default function CrossOrgDemo() {
  const { t } = useTranslation();
  const [selected, setSelected] = useState<UserId>('dave');
  const user = USERS[selected];
  const k = 'caseStudy.demos.crossOrg';

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <section aria-labelledby="xo-users" className={panel}>
        <h3 id="xo-users" className="eyebrow border-b border-line px-4 py-3.5 font-normal text-dim">
          {t(`${k}.usersVisible`)}
        </h3>
        <div role="radiogroup" aria-labelledby="xo-users">
          {(Object.keys(USERS) as UserId[]).map((id) => {
            const u = USERS[id];
            const active = id === selected;
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => {
                  setSelected(id);
                }}
                className={cx(
                  'flex w-full items-center justify-between gap-4 border-b border-l-2 border-b-line px-4 py-4 text-left transition-colors duration-[140ms]',
                  active
                    ? 'border-l-accent bg-surface-hover'
                    : 'border-l-transparent pointer-fine:hover:bg-surface-hover',
                )}
              >
                <span className="flex min-w-0 flex-col">
                  <span className="text-body font-medium text-text">
                    {u.first} {u.last}
                  </span>
                  <span className="truncate text-small text-muted" translate="no">
                    {u.email}
                  </span>
                </span>
                {u.external ? (
                  <Tag tone="accent">{t(`${k}.external`)}</Tag>
                ) : (
                  <Tag>{t(`${k}.inUnit`)}</Tag>
                )}
              </button>
            );
          })}
        </div>
        <pre tabIndex={0} className={cx(code, 'px-4 py-4')} translate="no" aria-live="polite">
          <span className="text-dim">{'// what the resolver returned'}</span>
          {'\n'}isInScope: <span className="text-accent">{String(!user.external)}</span>
          {'\n'}isExternal: <span className="text-accent">{String(user.external)}</span>
        </pre>
      </section>

      <section aria-labelledby="xo-edit" className={cx(panel, 'p-5')}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 id="xo-edit" className="eyebrow font-normal text-dim">
            {t(`${k}.editUser`)} · {user.first} {user.last}
          </h3>
          {user.external && (
            <p className="eyebrow flex items-center gap-1.5 text-accent">
              <Lock aria-hidden="true" size={12} />
              {t(`${k}.locked`)}
            </p>
          )}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <NameField
            id="xo-first"
            label={t(`${k}.firstName`)}
            value={user.first}
            locked={user.external}
          />
          <NameField
            id="xo-last"
            label={t(`${k}.lastName`)}
            value={user.last}
            locked={user.external}
          />
        </div>

        <p className="mt-4 text-small text-text-2">{t(`${k}.roles`)}</p>
        <div className="mt-2 flex h-[50px] items-center justify-between rounded-sm border border-line-input bg-bg px-3.5">
          <span className="text-body text-text" translate="no">
            Admin · OU-2
          </span>
          <span className="text-small text-accent">{t(`${k}.editable`)}</span>
        </div>
        {user.external && (
          <p className="mt-2 rounded-sm border border-dashed border-line-input px-3.5 py-2.5 text-small text-text-2">
            {t(`${k}.hidden`)}
          </p>
        )}

        <pre
          tabIndex={0}
          className={cx(code, 'mt-3 rounded-sm bg-bg px-3.5 py-3')}
          translate="no"
          aria-live="polite"
        >
          <span className="text-dim">{'// on save'}</span>
          {'\n'}
          {user.external ? 'updateUser: skipped (external user)' : 'updateUser: applied'}
          {'\n'}applyRoleAssignments(scope: OU-2)
        </pre>
      </section>
    </div>
  );
}

function NameField({
  id,
  label,
  value,
  locked,
}: {
  id: string;
  label: string;
  value: string;
  locked: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-small leading-5 text-text-2">
        {label}
      </label>
      {/* Uncontrolled on purpose: the demo resets it when the selected user changes. */}
      <input
        key={value}
        id={id}
        defaultValue={value}
        readOnly={locked}
        aria-readonly={locked}
        autoComplete="off"
        className={cx(
          'mt-1.5 h-11 w-full rounded-sm border border-line-input bg-bg px-3.5 text-body',
          'focus-visible:border-accent focus-visible:outline-none',
          locked ? 'cursor-not-allowed text-dim' : 'text-text',
        )}
      />
    </div>
  );
}

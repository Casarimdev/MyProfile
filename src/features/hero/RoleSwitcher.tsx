import { useTranslation } from 'react-i18next';
import { Segmented } from '../../components/Segmented';
import { VIEWS, type View } from './view-as';

type RoleSwitcherProps = { value: View; onChange: (view: View) => void; className?: string };

/** "View as" Recruiter / Engineer / Client: rewrites the hero sub-line (an RBAC joke). */
export function RoleSwitcher({ value, onChange, className }: RoleSwitcherProps) {
  const { t } = useTranslation();
  return (
    <Segmented
      label={t('hero.viewAs')}
      showLabel
      options={VIEWS.map((view) => ({ value: view, label: t(`hero.roles.${view}`) }))}
      value={value}
      onChange={onChange}
      className={className}
      blockOnMobile
    />
  );
}

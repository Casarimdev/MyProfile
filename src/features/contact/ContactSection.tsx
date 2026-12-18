import { ArrowDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Reveal } from '../../components/Reveal';
import { cvHref, GITHUB_URL, LINKEDIN_URL } from '../../content/contact';
import { useLanguage } from '../i18n/useLanguage';
import { ExternalLink } from '../projects/FeaturedProject';
import { AccessRequestForm } from './AccessRequestForm';

/** 05 · Contact. */
export function ContactSection() {
  const { t } = useTranslation();
  const { lang } = useLanguage();

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="container-page grid gap-10 pt-6 pb-16 sm:pt-16 sm:pb-24 lg:grid-cols-[minmax(0,1fr)_572px] lg:gap-[68px]"
    >
      <Reveal className="min-w-0">
        <p className="eyebrow text-accent">{t('sections.contact.eyebrow')}</p>
        <h2
          id="contact-title"
          className="mt-3 text-h2-m text-text sm:text-h2 lg:text-[52px] lg:leading-[1.05]"
        >
          {t('sections.contact.title')}
        </h2>
        <p className="mt-6 max-w-[460px] text-body text-muted">{t('contact.body')}</p>
        <p className="mt-5 flex flex-wrap gap-x-6 text-body">
          <ExternalLink href={LINKEDIN_URL}>LinkedIn</ExternalLink>
          <ExternalLink href={GITHUB_URL}>GitHub</ExternalLink>
          <a
            href={cvHref(lang)}
            download
            className="group/cv inline-flex min-h-11 items-center gap-1 text-text underline-offset-4 pointer-fine:hover:underline"
          >
            {t('contact.cv')}
            <ArrowDown
              aria-hidden="true"
              size={15}
              className="transition-transform duration-[140ms] ease-ui pointer-fine:group-hover/cv:translate-y-px"
            />
          </a>
        </p>
      </Reveal>
      <Reveal index={1} className="min-w-0">
        <AccessRequestForm />
      </Reveal>
    </section>
  );
}

import type { Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { address, profile, SITE_URL } from './content';

const PERSON_ID = `${SITE_URL}/#person`;
const COMPANY_ID = `${SITE_URL}/#company`;

/** Structured data that tells search engines who runs the site, what is offered and where. */
export function JsonLd({ lang }: { lang: Locale }) {
  const { meta } = getDictionary(lang);
  const image = `${SITE_URL}${profile.avatar}`;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'sprotte.dev',
        alternateName: profile.company,
        publisher: { '@id': COMPANY_ID },
      },
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: profile.displayName,
        alternateName: profile.name,
        url: SITE_URL,
        image,
        knowsAbout: profile.stack,
        sameAs: [profile.linkedin, profile.github],
      },
      {
        '@type': 'ProfessionalService',
        '@id': COMPANY_ID,
        name: profile.company,
        description: meta.description,
        url: SITE_URL,
        image,
        founder: { '@id': PERSON_ID },
        address: {
          '@type': 'PostalAddress',
          streetAddress: address.street,
          postalCode: address.postalCode,
          addressLocality: address.city,
          addressCountry: 'DE',
        },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps the text from closing the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

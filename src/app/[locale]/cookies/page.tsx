import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import CookiesClient from './CookiesClient';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: 'Cookies' });
  const siteUrl = 'https://www.nadinezeverino.com';
  const locale = params.locale;
  const canonicalUrl = `${siteUrl}/${locale}/cookies`;

  return {
    metadataBase: new URL(siteUrl),
    title: t('pageTitle'),
    description: t('pageSubtitle'),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        pt: `${siteUrl}/pt/cookies`,
        en: `${siteUrl}/en/cookies`,
        nl: `${siteUrl}/nl/cookies`,
        'x-default': `${siteUrl}/pt/cookies`,
      },
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function CookiesPage() {
  return <CookiesClient />;
}

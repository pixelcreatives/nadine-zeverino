import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import PrivacyClient from './PrivacyClient';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: 'Privacy' });
  const siteUrl = 'https://www.nadinezeverino.com';
  const locale = params.locale;
  const canonicalUrl = `${siteUrl}/${locale}/privacy`;

  return {
    metadataBase: new URL(siteUrl),
    title: t('pageTitle'),
    description: t('pageSubtitle'),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        pt: `${siteUrl}/pt/privacy`,
        en: `${siteUrl}/en/privacy`,
        nl: `${siteUrl}/nl/privacy`,
        'x-default': `${siteUrl}/pt/privacy`,
      },
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function PrivacyPage() {
  return <PrivacyClient />;
}

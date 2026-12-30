import { getTranslations } from 'next-intl/server';
import { Metadata } from 'next';
import BioClient from './BioClient';

// This is a Server Component for metadata generation

export async function generateMetadata({
    params
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'LegalPoint.Bio' });

    const siteUrl = 'https://www.nadinezeverino.com';
    const canonicalUrl = `${siteUrl}/${locale}/bio`;

    return {
        metadataBase: new URL(siteUrl),
        title: t('metaTitle'),
        description: t('metaDescription'),
        alternates: {
            canonical: canonicalUrl,
            languages: {
                'pt': `${siteUrl}/pt/bio`,
                'en': `${siteUrl}/en/bio`,
                'nl': `${siteUrl}/nl/bio`,
                'x-default': `${siteUrl}/pt/bio`,
            }
        },
        robots: {
            index: false,
            follow: true,
        },
        openGraph: {
            title: t('metaTitle'),
            description: t('metaDescription'),
            url: canonicalUrl,
            siteName: 'Nadine Isabel Zeverino - Advogada',
            locale,
            type: 'website',
            images: [{ url: `${siteUrl}/media/og-nadine.jpg`, width: 1200, height: 630, alt: t('metaTitle') }],
        },
    };
}

export default function BioPage() {
    return <BioClient />;
}

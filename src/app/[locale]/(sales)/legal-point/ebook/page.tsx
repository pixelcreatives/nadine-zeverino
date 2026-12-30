import EbookHero from '@/components/legal-point/EbookHero';
import EbookIntroduction from '@/components/legal-point/EbookIntroduction';
import EbookFeatures from '@/components/legal-point/EbookFeatures';
import LegalNavbar from '@/components/legal-point/LegalNavbar';
import TrustBadges from '@/components/legal-point/TrustBadges';
import FinalCTA from '@/components/legal-point/FinalCTA';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'LegalPoint.Ebook.Metadata' });
  const siteUrl = 'https://www.nadinezeverino.com';
  const canonicalUrl = `${siteUrl}/${locale}/legal-point/ebook`;

  return {
    metadataBase: new URL(siteUrl),
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        pt: `${siteUrl}/pt/legal-point/ebook`,
        en: `${siteUrl}/en/legal-point/ebook`,
        nl: `${siteUrl}/nl/legal-point/ebook`,
        'x-default': `${siteUrl}/pt/legal-point/ebook`,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: canonicalUrl,
      siteName: 'Legal Point by Nadine Zeverino',
      type: 'website',
      locale,
      images: [
        {
          url: `${siteUrl}/media/og-legal.jpg`,
          width: 1200,
          height: 630,
          alt: t('title'),
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
      images: [`${siteUrl}/media/og-legal.jpg`],
    },
  };
}

export default async function EbookPage() {
  return (
    <div className="bg-black min-h-screen text-white selection:bg-[#C5A065] selection:text-black">
      <LegalNavbar />
      <EbookHero />
      <EbookIntroduction />
      <EbookFeatures />
      <div className="py-12 border-y border-white/5">
        <TrustBadges />
      </div>
      <div id="contact">
        <FinalCTA />
      </div>
    </div>
  );
}

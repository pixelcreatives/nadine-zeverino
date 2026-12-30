type Props = {
  locale: string;
};

export default function LegalSchema({ locale }: Props) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    '@id': `https://www.nadinezeverino.com/${locale}/legal-point#service`,
    name: 'Legal Point by Nadine Zeverino',
    description:
      'Legal Point is the international client service of Nadine Isabel Zeverino, supporting property acquisition, relocations, visas, nationality and legal matters in Portugal.',
    url: `https://www.nadinezeverino.com/${locale}/legal-point`,
    image: 'https://www.nadinezeverino.com/media/og-legal.jpg',
    logo: 'https://www.nadinezeverino.com/media/legal-point-logo.png',
    telephone: '+351964022222',
    email: 'niz@nadinezeverino.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Largo de Heliodoro Salgado Nº 8',
      addressLocality: 'Portimão',
      addressRegion: 'Algarve',
      postalCode: '8500-537',
      addressCountry: 'PT',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 37.138407,
      longitude: -8.537578,
    },
    areaServed: [
      { '@type': 'Country', name: 'Portugal' },
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'Country', name: 'Netherlands' },
    ],
    availableLanguage: ['Portuguese', 'English', 'Dutch'],
    provider: {
      '@type': 'Person',
      '@id': 'https://www.nadinezeverino.com/#nadine-zeverino',
      name: 'Nadine Isabel Zeverino',
      jobTitle: 'Advogada',
    },
    parentOrganization: {
      '@id': 'https://www.nadinezeverino.com/#business',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    sameAs: [
      'https://www.facebook.com/nadinezeverino',
      'https://www.instagram.com/nadinezeverino',
      'https://www.linkedin.com/in/nadine-zeverino',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Legal Services',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Real Estate Law' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'International Successions' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Visas & Nationality' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Commercial Law' } },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

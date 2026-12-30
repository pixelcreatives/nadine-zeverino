import Script from 'next/script';

export default function LocalBusinessSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['LegalService', 'LocalBusiness'],
        '@id': 'https://www.nadinezeverino.com/#business',
        name: 'Nadine Isabel Zeverino - Advogada',
        legalName: 'Nadine Isabel Zeverino',
        description:
          'Advogada em Portimão, Algarve. Serviços jurídicos para particulares e empresas, incluindo imobiliário, família, sucessões, vistos e apoio a clientes internacionais através da Legal Point.',
        image: 'https://www.nadinezeverino.com/media/og-nadine.jpg',
        logo: 'https://www.nadinezeverino.com/media/logo.png',
        url: 'https://www.nadinezeverino.com',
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
          { '@type': 'City', name: 'Portimão' },
          { '@type': 'AdministrativeArea', name: 'Algarve' },
          { '@type': 'Country', name: 'Portugal' },
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '18:00',
          },
        ],
        knowsLanguage: ['pt-PT', 'en', 'nl'],
        priceRange: '$$',
        founder: {
          '@type': 'Person',
          '@id': 'https://www.nadinezeverino.com/#nadine-zeverino',
          name: 'Nadine Isabel Zeverino',
          jobTitle: 'Advogada',
          url: 'https://www.nadinezeverino.com',
          image: 'https://www.nadinezeverino.com/media/profile.jpg',
          knowsLanguage: ['pt-PT', 'en', 'nl'],
          worksFor: {
            '@id': 'https://www.nadinezeverino.com/#business',
          },
        },
        brand: {
          '@type': 'Brand',
          name: 'Legal Point',
          url: 'https://www.nadinezeverino.com/pt/legal-point',
        },
        sameAs: [
          'https://www.facebook.com/nadinezeverino',
          'https://www.instagram.com/nadinezeverino',
          'https://www.linkedin.com/in/nadine-zeverino',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': 'https://www.nadinezeverino.com/#website',
        url: 'https://www.nadinezeverino.com',
        name: 'Nadine Isabel Zeverino - Advogada',
        inLanguage: ['pt-PT', 'en', 'nl'],
        publisher: {
          '@id': 'https://www.nadinezeverino.com/#business',
        },
      },
    ],
  };

  return (
    <Script
      id="local-business-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

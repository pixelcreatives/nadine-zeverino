import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/:locale/practice-areas',
        destination: '/:locale/pratice-areas',
        permanent: true,
      },
      {
        source: '/practice-areas',
        destination: '/pt/pratice-areas',
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);

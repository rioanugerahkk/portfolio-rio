export default function StructuredData() {
  const jsonLd = {
    '@context': 'https://schema.org',

    '@type': 'Person',

    name: 'Rio Anugerah Kusbianto',

    url: 'https://portfolio-rio.vercel.app',

    image: 'https://portfolio-rio.vercel.app/og-image.png',

    jobTitle: 'Software Engineer',

    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Institut Teknologi Nasional Bandung',
    },

    sameAs: ['https://github.com/rioanugerahkk', 'https://www.linkedin.com/in/rio-anugerah-kusbianto-639b03291/'],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd),
      }}
    />
  );
}

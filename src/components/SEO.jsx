import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, url, type = 'website', schema }) => {
  const siteName = 'Handmath Technologies India';
  const defaultDesc =
    'Handmath builds custom software and reporting systems for businesses across India.';

  const fullTitle = title ? `${title} | ${siteName}` : `Home | ${siteName}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description || defaultDesc} />
      {url && <link rel="canonical" href={`https://handmathtechnologiesindia.com${url}`} />}

      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || defaultDesc} />
      {url && <meta property="og:url" content={`https://handmathtechnologiesindia.com${url}`} />}
      <meta property="og:image" content="https://handmathtechnologiesindia.com/logo.png" />

      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={description || defaultDesc} />
      <meta property="twitter:image" content="https://handmathtechnologiesindia.com/logo.png" />

      {schema && (
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      )}
    </Helmet>
  );
};

export default SEO;

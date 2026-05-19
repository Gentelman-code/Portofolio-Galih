import { Helmet } from 'react-helmet-async';

interface SEOHelmetProps {
  title: string;
  description: string;
  path?: string;

  /** Absolute or relative to /public, e.g. '/assets/og.png' or 'https://...' */
  imageUrl?: string;

  /** robots directives, e.g. 'index,follow' */
  robots?: string;
}

export function SEOHelmet({
  title,
  description,
  path = '',
  imageUrl = '/assets/logo-gal.png',
  robots,
}: SEOHelmetProps) {


  const siteUrl = 'https://galihadam.design';
  const fullUrl = `${siteUrl}${path}`;
  const normalizedImageUrl = imageUrl.startsWith('http')
    ? imageUrl
    : `${siteUrl}${imageUrl.startsWith('/') ? imageUrl : `/${imageUrl}`}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={fullUrl} />

      {robots ? <meta name="robots" content={robots} /> : null}

      <meta property="og:site_name" content="Galih Adam" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={normalizedImageUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={normalizedImageUrl} />
    </Helmet>
  );
}

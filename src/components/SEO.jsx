import { Helmet } from 'react-helmet-async'
import { practice } from '../data'

export default function SEO({ title, description, path = '/' }) {
  const canonical = `https://oxforddentalcentre.co.uk${path}`
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: practice.name,
    url: 'https://oxforddentalcentre.co.uk/',
    telephone: practice.phone,
    email: practice.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '162 Banbury Road',
      addressLocality: 'Oxford',
      postalCode: 'OX2 7BT',
      addressCountry: 'GB'
    },
    areaServed: 'Oxford'
  }
  return <Helmet>
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={canonical} />
    <meta property="og:type" content="website" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={canonical} />
    <script type="application/ld+json">{JSON.stringify(schema)}</script>
  </Helmet>
}
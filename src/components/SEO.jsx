import { Helmet } from 'react-helmet-async'
import { practice } from '../data'

export default function SEO({ title, description, path = '/', robots = 'index,follow', faqItems }) {
  const canonical = `https://oxforddentalcentre.co.uk${path}`
  const image = 'https://oxforddentalcentre.co.uk/images/hero-dental.jpg'
  const optimizedImage = 'https://oxforddentalcentre.co.uk/images/hero-dental.webp'
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': 'https://oxforddentalcentre.co.uk/#dentist',
    name: practice.name,
    url: 'https://oxforddentalcentre.co.uk/',
    image,
    telephone: practice.phone,
    email: practice.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '162 Banbury Road',
      addressLocality: 'Oxford',
      postalCode: 'OX2 7BT',
      addressCountry: 'GB'
    },
    areaServed: 'Oxford',
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'https://schema.org/Monday',
        'https://schema.org/Tuesday',
        'https://schema.org/Wednesday',
        'https://schema.org/Thursday',
        'https://schema.org/Friday'
      ],
      opens: '09:00',
      closes: '17:00'
    }]
  }
  const faqSchema = faqItems?.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer
      }
    }))
  } : null
  return <Helmet>
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta name="robots" content={robots} />
    <link rel="canonical" href={canonical} />
    {path === '/' && <link rel="preload" as="image" href={optimizedImage} type="image/webp" />}
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content={practice.name} />
    <meta property="og:locale" content="en_GB" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={canonical} />
    <meta property="og:image" content={image} />
    <meta property="og:image:alt" content="Dental treatment room at Oxford Dental Centre" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={image} />
    <script type="application/ld+json">{JSON.stringify(schema)}</script>
    {faqSchema && <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>}
  </Helmet>
}
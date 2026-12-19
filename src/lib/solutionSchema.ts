import { SEOS } from '@lib/seos';

export interface SolutionSchemaInput {
  slug: string;
  name: string;
  title: string;
  description: string;
  category: string;
  schemaType?: string;
  compliance?: boolean;
  modules: Array<{ title: string; summary: string }>;
}

export function isServiceSolution(
  solution: Pick<SolutionSchemaInput, 'schemaType' | 'compliance'>
) {
  return solution.schemaType === 'Service' || !solution.compliance;
}

export function buildSolutionSchema(solution: SolutionSchemaInput) {
  const breadcrumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Beranda',
        item: SEOS.url,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Solusi',
        item: `${SEOS.url}/solusi`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: solution.name,
        item: `${SEOS.url}/solusi/${solution.slug}`,
      },
    ],
  };

  if (isServiceSolution(solution)) {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': `${SEOS.url}/solusi/${solution.slug}#service`,
          name: solution.name,
          alternateName: solution.title,
          description: solution.description,
          serviceType: solution.category,
          provider: {
            '@type': 'Organization',
            name: SEOS.legalName,
            alternateName: SEOS.name,
            url: SEOS.url,
            logo: `${SEOS.url}/favicon.svg`,
            telephone: SEOS.phone,
            email: SEOS.email,
          },
          areaServed: 'ID',
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: solution.name,
            itemListElement: solution.modules.map((m, idx) => ({
              '@type': 'Offer',
              position: idx + 1,
              itemOffered: {
                '@type': 'Service',
                name: m.title,
                description: m.summary,
              },
            })),
          },
        },
        breadcrumbs,
      ],
    };
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: solution.name,
    alternateName: 'Sistem ERP Lembaga Amil Zakat Kriya',
    description: solution.description,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Enterprise Resource Planning (ERP)',
    operatingSystem: 'Web-based Cloud ERP',
    url: `${SEOS.url}/solusi/${solution.slug}`,
    provider: {
      '@type': 'Organization',
      name: SEOS.legalName,
      alternateName: SEOS.name,
      url: SEOS.url,
      logo: `${SEOS.url}/favicon.svg`,
      telephone: SEOS.phone,
      email: SEOS.email,
    },
    featureList: solution.modules.map((m) => m.title),
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'IDR',
      description: 'Sesi konsultasi kebutuhan dan demonstrasi sistem gratis via WhatsApp.',
    },
  };
}

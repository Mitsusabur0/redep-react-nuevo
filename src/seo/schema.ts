/** JSON-LD structured data, built at prerender time from the site content. */
import type { ReactNode } from 'react';
import { CLINICAL_PROBLEMS, MEDICAL_REVIEW, RESOURCES, SOCIAL_LINKS, SURGERIES, TEAM, type Faq } from '../data/content';
import { getRouteTrail, type RouteMeta } from './routes';
import { SITE, absoluteUrl } from './site';
import { toSingleLine } from './text';

type Json = Record<string, unknown>;

const ORG_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;

function imageUrl(src: string | undefined) {
  return src && !src.startsWith('data:') ? absoluteUrl(src) : undefined;
}

function sectionText(sections: { title: string; content: ReactNode }[], title: string) {
  const section = sections.find((s) => s.title === title);
  return section ? toSingleLine(section.content) : undefined;
}

export function organization(): Json {
  const sameAs = [SOCIAL_LINKS.instagram, SOCIAL_LINKS.youtube].filter(Boolean);
  return {
    '@type': 'MedicalOrganization',
    '@id': ORG_ID,
    name: SITE.name,
    alternateName: [SITE.legalName, 'REDEP'],
    url: `${SITE.url}/`,
    logo: { '@type': 'ImageObject', url: absoluteUrl(SITE.logo), width: 512, height: 512 },
    image: absoluteUrl(SITE.ogImage),
    description: SITE.summary,
    email: SITE.email,
    telephone: SITE.telephone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.locality,
      addressRegion: SITE.region,
      addressCountry: SITE.country,
    },
    areaServed: SITE.areaServed.map((name) => ({ '@type': 'Place', name })),
    medicalSpecialty: ['Gynecologic', 'Physiotherapy', 'Psychiatric', 'DietNutrition'],
    knowsAbout: [
      ...CLINICAL_PROBLEMS.map((p) => p.title),
      'Cirugía laparoscópica mínimamente invasiva',
      'Kinesiología de piso pélvico',
      'Clasificación #Enzian',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Atención a pacientes',
      email: SITE.email,
      telephone: SITE.telephone,
      url: absoluteUrl('/contacto'),
      availableLanguage: 'es',
      areaServed: SITE.country,
    },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

function website(): Json {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE.url}/`,
    name: SITE.name,
    alternateName: SITE.legalName,
    inLanguage: SITE.language,
    publisher: { '@id': ORG_ID },
  };
}

function breadcrumb(meta: RouteMeta): Json | undefined {
  const trail = getRouteTrail(meta.path);
  if (trail.length < 2) return undefined;
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(meta.path)}#breadcrumb`,
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.path),
    })),
  };
}

const PAGE_TYPES: Record<string, string> = {
  '/quienes-somos': 'AboutPage',
  '/contacto': 'ContactPage',
};

function webPage(meta: RouteMeta, extra: Json): Json {
  const url = absoluteUrl(meta.path);
  const review =
    meta.medical && MEDICAL_REVIEW.approved && MEDICAL_REVIEW.lastReviewed
      ? {
          lastReviewed: MEDICAL_REVIEW.lastReviewed,
          reviewedBy: { '@type': 'Person', name: MEDICAL_REVIEW.reviewerName, jobTitle: MEDICAL_REVIEW.reviewerRole },
        }
      : {};
  return {
    '@type': meta.medical ? 'MedicalWebPage' : PAGE_TYPES[meta.path] ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: meta.title,
    description: meta.description,
    inLanguage: SITE.language,
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': ORG_ID },
    primaryImageOfPage: absoluteUrl(SITE.ogImage),
    ...(breadcrumb(meta) ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
    ...review,
    ...extra,
  };
}

function faqPage(url: string, faqs: Faq[]): Json {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    url,
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

function conditions(pageUrl: string): Json[] {
  return CLINICAL_PROBLEMS.map((problem) => {
    const signs = sectionText(problem.sections, 'Señales');
    const diagnosis = sectionText(problem.sections, 'Diagnóstico');
    const treatment = sectionText(problem.sections, 'Qué hacemos');
    const causes = sectionText(problem.sections, 'Causas');
    return {
      '@type': 'MedicalCondition',
      '@id': `${pageUrl}#${problem.id}`,
      name: problem.title,
      url: `${pageUrl}#${problem.id}`,
      description: toSingleLine(problem.description),
      image: imageUrl(problem.image),
      ...(signs ? { signOrSymptom: { '@type': 'MedicalSymptom', name: signs } } : {}),
      ...(causes ? { cause: { '@type': 'MedicalCause', name: causes } } : {}),
      ...(diagnosis ? { typicalTest: { '@type': 'MedicalTest', name: diagnosis } } : {}),
      ...(treatment ? { possibleTreatment: { '@type': 'MedicalTherapy', name: treatment } } : {}),
    };
  });
}

function procedures(pageUrl: string): Json[] {
  return SURGERIES.map((surgery) => {
    const details = [
      ...(surgery.steps ?? []).map((s) => `${s.title}: ${s.text}`),
      ...(surgery.subParts ?? []).map((s) => `${s.title}: ${s.text}`),
      ...(surgery.options ?? []).map((s) => `${s.title}: ${s.text}`),
    ];
    return {
      '@type': 'SurgicalProcedure',
      '@id': `${pageUrl}#${surgery.id}`,
      name: surgery.detailTitle ?? surgery.title,
      url: `${pageUrl}#${surgery.id}`,
      description: surgery.intro,
      image: imageUrl(surgery.image),
      ...(details.length ? { howPerformed: details.join(' ') } : {}),
      ...(surgery.reference
        ? { subjectOf: { '@type': 'DigitalDocument', name: surgery.reference.label, url: surgery.reference.href } }
        : {}),
    };
  });
}

function splitName(fullName: string) {
  let name = fullName;
  let honorificPrefix: string | undefined;
  let honorificSuffix: string | undefined;
  if (name.startsWith('Dr. ')) {
    honorificPrefix = 'Dr.';
    name = name.slice(4);
  }
  if (name.endsWith(' Ph.D.')) {
    honorificSuffix = 'Ph.D.';
    name = name.slice(0, -6);
  }
  return { name, honorificPrefix, honorificSuffix };
}

function people(pageUrl: string): Json[] {
  return TEAM.map((member, index) => {
    const { name, honorificPrefix, honorificSuffix } = splitName(member.name);
    return {
      '@type': 'Person',
      '@id': `${pageUrl}#persona-${index + 1}`,
      name,
      ...(honorificPrefix ? { honorificPrefix } : {}),
      ...(honorificSuffix ? { honorificSuffix } : {}),
      jobTitle: member.role,
      description: toSingleLine(member.bio),
      image: imageUrl(member.image),
      worksFor: { '@id': ORG_ID },
    };
  });
}

function resources(pageUrl: string): Json {
  return {
    '@type': 'ItemList',
    '@id': `${pageUrl}#recursos`,
    name: 'Recursos de apoyo al paciente',
    itemListElement: RESOURCES.map((resource, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: resource.title,
      description: resource.description,
      url: absoluteUrl(resource.href),
    })),
  };
}

function webApplication(meta: RouteMeta): Json {
  return {
    '@type': 'WebApplication',
    '@id': `${absoluteUrl(meta.path)}#app`,
    name: meta.label,
    description: meta.description,
    url: absoluteUrl(meta.path),
    applicationCategory: 'HealthApplication',
    operatingSystem: 'Web',
    inLanguage: SITE.language,
    isAccessibleForFree: true,
    educationalUse: 'Educación de pacientes',
    provider: { '@id': ORG_ID },
  };
}

/** The complete JSON-LD graph for one route. */
export function buildJsonLd(meta: RouteMeta): Json {
  const url = absoluteUrl(meta.path);
  const graph: Json[] = [organization(), website()];

  switch (meta.path) {
    case '/problemas-clinicos': {
      const items = conditions(url);
      graph.push(webPage(meta, { about: items.map((c) => ({ '@id': c['@id'] })) }), ...items);
      graph.push(faqPage(url, CLINICAL_PROBLEMS.flatMap((p) => p.faq)));
      break;
    }
    case '/cirugias': {
      const items = procedures(url);
      graph.push(webPage(meta, { about: items.map((c) => ({ '@id': c['@id'] })) }), ...items);
      graph.push(faqPage(url, SURGERIES.flatMap((s) => s.faq)));
      break;
    }
    case '/equipo': {
      const items = people(url);
      graph.push(webPage(meta, { mainEntity: items.map((p) => ({ '@id': p['@id'] })) }), ...items);
      break;
    }
    case '/apoyo-al-paciente': {
      const list = resources(url);
      graph.push(webPage(meta, { mainEntity: { '@id': list['@id'] } }), list);
      break;
    }
    case '/apoyo-al-paciente/modelo-enzian':
    case '/apoyo-al-paciente/pemp': {
      const app = webApplication(meta);
      graph.push(webPage(meta, { mainEntity: { '@id': app['@id'] } }), app);
      break;
    }
    default:
      graph.push(webPage(meta, meta.path === '/' ? { about: { '@id': ORG_ID } } : {}));
  }

  const crumbs = breadcrumb(meta);
  if (crumbs) graph.push(crumbs);

  return { '@context': 'https://schema.org', '@graph': graph };
}

/** Facts about REDEP Chile shared by page metadata, structured data, robots.txt, sitemap.xml and llms.txt. */
export const SITE = {
  url: 'https://redepchile.com',
  name: 'REDEP Chile',
  legalName: 'Red de Endometriosis y Dolor Pélvico',
  tagline: 'Red de Endometriosis y Dolor Pélvico',
  locale: 'es_CL',
  language: 'es-CL',
  email: 'contacto@redepchile.com',
  telephone: '+56951798699',
  locality: 'Valdivia',
  region: 'Los Ríos',
  country: 'CL',
  areaServed: ['Valdivia', 'Osorno', 'Puerto Montt', 'Sur de Chile'],
  ogImage: '/og-image.jpg',
  logo: '/icon-512.png',
  summary:
    'REDEP Chile (Red de Endometriosis y Dolor Pélvico) es un equipo clínico multidisciplinario con base en Valdivia, Chile, ' +
    'especializado en endometriosis, adenomiosis y dolor pélvico persistente. Integra cirugía ginecológica mínimamente ' +
    'invasiva, kinesiología de piso pélvico, psicología, nutrición, psiquiatría, matronería e investigación, con una ' +
    'toma de decisiones compartida con cada paciente. Atiende en Valdivia, Osorno y Puerto Montt.',
} as const;

export function absoluteUrl(path: string) {
  return path.startsWith('http') ? path : `${SITE.url}${path === '/' ? '/' : path}`;
}

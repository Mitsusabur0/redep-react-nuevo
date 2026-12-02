/**
 * Per-route metadata: the single source for prerendered <head> tags, client-side title updates,
 * sitemap.xml and llms.txt. Keep titles under ~60 characters and descriptions around 150.
 */
export type RouteMeta = {
  path: string;
  /** Short label used in breadcrumbs and llms.txt. */
  label: string;
  title: string;
  description: string;
  noindex?: boolean;
  changefreq?: 'weekly' | 'monthly' | 'yearly';
  priority?: number;
  /** Clinical content that carries the medical-review attribution. */
  medical?: boolean;
};

export const ROUTES: RouteMeta[] = [
  {
    path: '/',
    label: 'Inicio',
    title: 'REDEP Chile | Endometriosis y dolor pélvico en Valdivia',
    description:
      'Equipo multidisciplinario experto en endometriosis, adenomiosis y dolor pélvico persistente en Valdivia y el sur de Chile. Cirugía mínimamente invasiva y terapias de apoyo.',
    changefreq: 'monthly',
    priority: 1,
  },
  {
    path: '/quienes-somos',
    label: 'Quiénes Somos',
    title: 'Quiénes somos | REDEP Chile',
    description:
      'REDEP es una red clínica y académica que integra cirugía especializada, terapias de apoyo e investigación en endometriosis y dolor pélvico en Valdivia, Osorno y Puerto Montt.',
    changefreq: 'yearly',
    priority: 0.7,
  },
  {
    path: '/cirugias',
    label: 'Cirugías',
    title: 'Cirugía de endometriosis, histerectomía y miomas | REDEP',
    description:
      'Cirugía laparoscópica multidisciplinaria de endometriosis, histerectomía, preservación uterina, quistes ováricos y miomas en Valdivia, con indicación clara y decisión compartida.',
    changefreq: 'monthly',
    priority: 0.9,
    medical: true,
  },
  {
    path: '/problemas-clinicos',
    label: 'Problemas Clínicos',
    title: 'Endometriosis, adenomiosis y dolor pélvico | REDEP Chile',
    description:
      'Señales, diagnóstico y tratamiento de endometriosis, adenomiosis, dolor menstrual invalidante, sangrado abundante, dolor pélvico persistente y dolor sexual.',
    changefreq: 'monthly',
    priority: 0.9,
    medical: true,
  },
  {
    path: '/apoyo-al-paciente',
    label: 'Apoyo al Paciente',
    title: 'Recursos para pacientes con endometriosis | REDEP Chile',
    description:
      'Material educativo para pacientes: modelo 3D de endometriosis según clasificación #Enzian, cuestionario PEMP de mecanismos del dolor pélvico y guías SOCHOG.',
    changefreq: 'monthly',
    priority: 0.7,
  },
  {
    path: '/apoyo-al-paciente/modelo-enzian',
    label: 'Modelo 3D #Enzian',
    title: 'Modelo 3D de endometriosis según clasificación #Enzian | REDEP',
    description:
      'Modelo educativo interactivo que reconstruye en 3D la endometriosis según la clasificación #Enzian, para entender la ubicación y extensión de las lesiones.',
    changefreq: 'yearly',
    priority: 0.5,
  },
  {
    path: '/apoyo-al-paciente/pemp',
    label: 'Brújula del Dolor Pélvico (PEMP)',
    title: 'Brújula del Dolor Pélvico: cuestionario PEMP | REDEP Chile',
    description:
      'Cuestionario educativo de auto-reporte (PEMP) que orienta sobre los mecanismos del dolor pélvico crónico: nociceptivo, neuropático y nociplástico.',
    changefreq: 'yearly',
    priority: 0.6,
  },
  {
    path: '/equipo',
    label: 'Equipo',
    title: 'Equipo médico en endometriosis y dolor pélvico | REDEP',
    description:
      'Ginecólogos, cirujano en endometriosis, kinesiólogas de piso pélvico, psicóloga, nutricionista, psiquiatra y matrona: conoce al equipo REDEP en el sur de Chile.',
    changefreq: 'monthly',
    priority: 0.8,
  },
  {
    path: '/contacto',
    label: 'Contacto',
    title: 'Contacto y evaluación | REDEP Chile',
    description:
      'Solicita una evaluación con el equipo REDEP en Valdivia. Escríbenos por formulario, correo o WhatsApp y una coordinadora clínica orientará tu siguiente paso.',
    changefreq: 'yearly',
    priority: 0.8,
  },
];

export const NOT_FOUND_META: RouteMeta = {
  path: '/404',
  label: 'Página no encontrada',
  title: 'Página no encontrada | REDEP Chile',
  description: 'La página que buscas no existe o fue movida. Vuelve al inicio de REDEP Chile.',
  noindex: true,
};

export function normalizePath(pathname: string) {
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

export function getRouteMeta(pathname: string): RouteMeta {
  const path = normalizePath(pathname);
  return ROUTES.find((route) => route.path === path) ?? NOT_FOUND_META;
}

/** Ancestors of a route that are themselves routes, root first (used for breadcrumbs). */
export function getRouteTrail(path: string): RouteMeta[] {
  const trail: RouteMeta[] = [];
  const segments = normalizePath(path).split('/').filter(Boolean);
  for (let i = 0; i <= segments.length; i += 1) {
    const ancestor = '/' + segments.slice(0, i).join('/');
    const meta = ROUTES.find((route) => route.path === ancestor);
    if (meta) trail.push(meta);
  }
  return trail;
}

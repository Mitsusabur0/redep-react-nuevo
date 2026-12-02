/**
 * llms.txt (short index) and llms-full.txt (all site content as Markdown) for AI assistants.
 * Built from the same data as the pages, so they never drift from what visitors see.
 */
import { ABOUT, CLINICAL_PROBLEMS, MEDICAL_REVIEW, RESOURCES, SURGERIES, TEAM } from '../data/content';
import { ROUTES } from './routes';
import { SITE, absoluteUrl } from './site';
import { toPlainText, toSingleLine } from './text';

const WHATSAPP_DISPLAY = '+56 9 5179 8699';

function keyFacts() {
  return [
    `- Nombre: ${SITE.name} (${SITE.legalName}).`,
    `- Ubicación: ${SITE.locality}, Región de ${SITE.region}, Chile. Terapias también en Osorno y Puerto Montt; investigación con profesionales de Santiago.`,
    `- Enfoque: endometriosis, adenomiosis y dolor pélvico persistente, con un equipo multidisciplinario y decisiones compartidas con cada paciente. Solo se opera cuando hay una indicación clara.`,
    `- Director clínico: ${TEAM[0].name}, ${TEAM[0].role}. Las cirugías se realizan en Valdivia.`,
    `- Contacto: ${SITE.email} · WhatsApp ${WHATSAPP_DISPLAY} · formulario en ${absoluteUrl('/contacto')}`,
    `- Sitio web: ${SITE.url}/`,
  ].join('\n');
}

function pageDescription(path: string) {
  return ROUTES.find((route) => route.path === path)?.description ?? '';
}

export function buildLlmsTxt() {
  const pages = ROUTES.map((route) => `- [${route.label}](${absoluteUrl(route.path)}): ${route.description}`);
  const problems = CLINICAL_PROBLEMS.map(
    (p) => `- [${p.title}](${absoluteUrl(`/problemas-clinicos#${p.id}`)}): ${toSingleLine(p.description)}`,
  );
  const surgeries = SURGERIES.map(
    (s) => `- [${s.detailTitle ?? s.title}](${absoluteUrl(`/cirugias#${s.id}`)}): ${s.intro}`,
  );
  const team = TEAM.map((m) => `- ${m.name} — ${m.role}`);

  return `# ${SITE.name} — ${SITE.legalName}

> ${SITE.summary}

${keyFacts()}

## Páginas

${pages.join('\n')}

## Problemas clínicos

${problems.join('\n')}

## Cirugías

${surgeries.join('\n')}

## Equipo

${team.join('\n')}

## Opcional

- [Contenido completo del sitio](${absoluteUrl('/llms-full.txt')}): todo el texto del sitio en Markdown, incluidas preguntas frecuentes y biografías del equipo.
`;
}

function faqMarkdown(faq: { question: string; answer: string }[]) {
  if (!faq.length) return '';
  return `\n**Preguntas frecuentes**\n\n${faq.map((f) => `- **${f.question}** ${f.answer}`).join('\n')}\n`;
}

export function buildLlmsFullTxt() {
  const review =
    MEDICAL_REVIEW.approved && MEDICAL_REVIEW.lastReviewed
      ? `\nContenido clínico revisado por ${MEDICAL_REVIEW.reviewerName} (${MEDICAL_REVIEW.reviewerRole}), ${MEDICAL_REVIEW.lastReviewed}.\n`
      : '';

  const about = `## Quiénes somos

${ABOUT.intro.join('\n\n')}

**Principios**

${ABOUT.principles.map((p) => `- ${p}`).join('\n')}

**Misión:** ${ABOUT.mission.title} ${ABOUT.mission.text}

**Visión:** ${ABOUT.vision.title} ${ABOUT.vision.text}

**Líneas de trabajo.** ${ABOUT.pillarsIntro}

${ABOUT.pillars.map((p) => `- **${p.title}** (${p.locations}): ${p.text} ${p.note}`).join('\n')}
`;

  const problems = CLINICAL_PROBLEMS.map((p) => {
    const sections = p.sections.map((s) => `- **${s.title}:** ${toSingleLine(s.content)}`).join('\n');
    return `### ${p.title}

URL: ${absoluteUrl(`/problemas-clinicos#${p.id}`)}

${toPlainText(p.description).split('\n').join('\n\n')}

${sections}
${faqMarkdown(p.faq)}`;
  }).join('\n');

  const surgeries = SURGERIES.map((s) => {
    const parts = [
      ...(s.steps ?? []).map((step, i) => `${i + 1}. **${step.title}:** ${step.text}`),
      ...(s.subParts ?? []).map((part) => `- **${part.title}:** ${part.text}`),
      ...(s.options ?? []).map((option) => `- **${option.title}:** ${option.text}`),
    ].join('\n');
    const callout = s.callout ? `\n${s.callout}\n` : '';
    const reference = s.reference ? `\nReferencia: [${s.reference.label}](${s.reference.href})\n` : '';
    return `### ${s.detailTitle ?? s.title}

URL: ${absoluteUrl(`/cirugias#${s.id}`)}

${s.intro}
${parts ? `\n${parts}\n` : ''}${callout}${reference}${faqMarkdown(s.faq)}`;
  }).join('\n');

  const team = TEAM.map((m) => {
    const bio = toPlainText(m.bio);
    return `### ${m.name} — ${m.role}\n\n${bio}\n`;
  }).join('\n');

  const resources = RESOURCES.map((r) => `- [${r.title}](${absoluteUrl(r.href)}): ${r.description}`).join('\n');

  return `# ${SITE.name} — ${SITE.legalName}

> ${SITE.summary}

${keyFacts()}
${review}
${about}
## Problemas clínicos

${pageDescription('/problemas-clinicos')}

${problems}
## Cirugías

${pageDescription('/cirugias')} Cirugías realizadas por el Dr. Mauricio Correa junto a un equipo de referencia: ginecología, urología, coloproctología, cirugía de pared, entre otros. No toda endometriosis se opera: el tratamiento médico resuelve muchos casos y la cirugía se reserva para indicaciones precisas.

${surgeries}
## Equipo

${team}
## Recursos de apoyo al paciente

${resources}

## Contacto

- Correo: ${SITE.email}
- WhatsApp: ${WHATSAPP_DISPLAY} (https://wa.me/56951798699)
- Formulario: ${absoluteUrl('/contacto')}
- Ubicación: ${SITE.locality}, Chile
`.replace(/\n{3,}/g, '\n\n');
}

import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Eye, Microscope, SearchCheck, Stethoscope } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CTAButton } from '../components/CTAButton';
import { EndometriosisAdenomyosisDiagram } from '../components/EndometriosisAdenomyosisDiagram';
import { FaqList } from '../components/FaqList';
import { MedicalReviewNote } from '../components/MedicalReviewNote';
import { CLINICAL_PROBLEMS } from '../data/content';
import { useReveal } from '../hooks/useReveal';

const SECTION_ICONS: Record<string, typeof Eye> = {
  Señales: Eye,
  Diagnóstico: Microscope,
  Causas: SearchCheck,
  'Qué hacemos': Stethoscope,
};

export default function ProblemasClinicos() {
  const location = useLocation();
  // Start from the first topic on both server and client so hydration matches; the URL selection is applied after mount.
  const [active, setActive] = useState(CLINICAL_PROBLEMS[0].id);

  useEffect(() => {
    const selected = getSelectedClinicalProblemId(location.search, location.hash);
    if (selected) setActive(selected);
  }, [location.search, location.hash]);

  return (
    <>
      <PageHero
        title="Problemas clínicos"
        titleSize="small"
        subtitle="Evaluación especializada para tu condición."
      />

      <section className="pb-16 md:pb-24">
        <div className="container-page">

          <div className="grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-12">
            {/* Selector list */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-ink-400">
                Selecciona un problema
              </p>
              <nav className="flex flex-row flex-wrap gap-2 lg:flex-col" aria-label="Problemas clínicos">
                {CLINICAL_PROBLEMS.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActive(p.id)}
                    aria-controls={p.id}
                    aria-pressed={active === p.id}
                    className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium transition-all ${
                      active === p.id
                        ? 'bg-sage-600 text-white shadow-soft'
                        : 'bg-white text-ink-700 ring-1 ring-sand-200 hover:bg-sand-100'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${
                        active === p.id ? 'bg-white/20 text-white' : 'bg-sage-100 text-sage-700'
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span className="leading-snug">{p.title}</span>
                  </button>
                ))}
              </nav>
            </aside>

            {/* Every topic is in the page markup (for search engines and AI assistants); only the selected one is shown. */}
            <div>
              {CLINICAL_PROBLEMS.map((problem) => (
                <ProblemPanel key={problem.id} problem={problem} isActive={problem.id === active} />
              ))}
              <MedicalReviewNote />
            </div>
          </div>
        </div>
      </section>

      <ClinicalProblemsContactCTA />
    </>
  );
}

function ProblemPanel({ problem, isActive }: { problem: (typeof CLINICAL_PROBLEMS)[number]; isActive: boolean }) {
  return (
    <article id={problem.id} hidden={!isActive} className="animate-fade-in scroll-mt-28">
      <div className="overflow-hidden rounded-4xl bg-white shadow-card ring-1 ring-sand-200">
        <div className="grid gap-0 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto">
            <img
              src={problem.image}
              alt={problem.imageAlt}
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="flex flex-col justify-center p-7 md:p-10">
            <h2 className="text-2xl font-semibold leading-tight text-ink-900 md:text-3xl">
              {problem.title}
            </h2>
            <div className="mt-4 leading-relaxed text-ink-600 [&_strong]:font-semibold [&_strong]:text-ink-800">
              {problem.description}
            </div>
          </div>
        </div>

        {/* Sub-points: Señales / Diagnóstico / Qué hacemos */}
        <div className="border-t border-sand-200 p-7 md:p-10">
          <div
            className={`mx-auto grid gap-5 md:grid-cols-2 ${
              problem.sections.length === 2 ? 'lg:max-w-3xl' : 'lg:grid-cols-3'
            }`}
          >
            {problem.sections.map((sec) => {
              const Icon = SECTION_ICONS[sec.title] ?? Eye;
              return (
                <div key={sec.title} className="rounded-2xl p-6 ring-1 ring-sand-200">
                  <div className="mb-3 flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sage-100 text-sage-700">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-sage-800">{sec.title}</h3>
                  </div>
                  <div className="text-sm leading-relaxed text-ink-600 [&_strong]:font-semibold [&_strong]:text-ink-800">
                    {sec.content}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {problem.faq.length > 0 && (
          <div className="border-t border-sand-200 p-7 md:p-10">
            <FaqList items={problem.faq} title={`Preguntas frecuentes sobre ${problem.title.toLowerCase()}`} />
          </div>
        )}

        {/* The interactive diagram is an iframe, so it is only mounted for the visible topic. */}
        {isActive && (problem.id === 'endometriosis' || problem.id === 'adenomiosis') && (
          <div className="border-t border-sand-200">
            <EndometriosisAdenomyosisDiagram initialCondition={problem.id} />
          </div>
        )}
      </div>
    </article>
  );
}

function getSelectedClinicalProblemId(search: string, hash: string) {
  const selected = new URLSearchParams(search).get('seleccion') ?? hash.replace('#', '');
  return CLINICAL_PROBLEMS.find((p) => p.id === selected)?.id;
}

function ClinicalProblemsContactCTA() {
  const { ref, visible } = useReveal();

  return (
    <section className="bg-sand-100 py-16 md:py-24">
      <div
        ref={ref}
        className={`reveal ${visible ? 'is-visible' : ''} container-page flex flex-col items-center text-center`}
      >
        <h2 className="max-w-2xl text-3xl font-semibold leading-tight text-[#103F3F] sm:text-4xl">
          ¿Quieres orientación sobre tus síntomas?
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-600">
          Escríbenos para contarnos tu caso y recibir guía sobre la evaluación especializada más adecuada para ti.
        </p>
        <div className="mt-8">
          <CTAButton to="/contacto">Solicitar evaluación</CTAButton>
        </div>
      </div>
    </section>
  );
}

import {
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { useReveal } from '../hooks/useReveal';
import { ABOUT } from '../data/content';

export default function QuienesSomos() {
  return (
    <>
      <HeroSection />
      <MissionVisionSection />
      <PillarsSection />
    </>
  );
}

function HeroSection() {
  return (
    <section className="bg-sand-50 pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.72fr]">
          <div>
            <h1 className="text-3xl font-semibold leading-[1.1] text-[#103F3F] sm:text-4xl md:text-5xl">
              Quiénes Somos
            </h1>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-600">
              {ABOUT.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-4xl shadow-lift ring-1 ring-sand-200">
            <img
              src={ABOUT.image}
              alt={ABOUT.imageAlt}
              className="aspect-square h-full w-full object-cover"
              width={1122}
              height={1122}
              {...{ fetchpriority: 'high' }}
            />
          </div>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT.principles.map((item) => (
            <div key={item} className="rounded-2xl bg-inherit p-5 shadow-soft ring-1 ring-sand-200">
              <CheckCircle2 className="mb-3 h-5 w-5 text-sage-600" />
              <p className="text-sm leading-relaxed text-ink-700">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MissionVisionSection() {
  return (
    <section className="bg-sand-100 py-16 md:py-24">
      <div className="container-page">
        <div className="grid gap-6 md:grid-cols-2">
          <StatementCard eyebrow="Misión" title={ABOUT.mission.title} text={ABOUT.mission.text} />
          <StatementCard eyebrow="Visión" title={ABOUT.vision.title} text={ABOUT.vision.text} />
        </div>
      </div>
    </section>
  );
}

function PillarsSection() {
  return (
    <section className="bg-sand-50 py-16 md:py-24">
      <div className="container-page">
        <SectionHeader
          eyebrow="Qué hacemos"
          title="Tres líneas de trabajo, un mismo objetivo clínico"
          intro={ABOUT.pillarsIntro}
          className="[&_h2]:text-[#103F3F]"
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {ABOUT.pillars.map((pillar) => (
            <PillarCard key={pillar.title} pillar={pillar} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PillarCard({ pillar }: { pillar: (typeof ABOUT.pillars)[number] }) {
  const { ref, visible } = useReveal();

  return (
    <article
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} group overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-sand-200 transition-all hover:-translate-y-1 hover:shadow-card hover:ring-sage-200`}
    >
      <div className="relative aspect-[16/11] overflow-hidden">
        <img
          src={pillar.image}
          alt={pillar.imageAlt}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-ink-900/10" aria-hidden />
      </div>
      <div className="p-6">
        <div className="mb-4">
          <h3 className="font-display text-xl font-semibold leading-tight text-ink-900">{pillar.title}</h3>
        </div>
        <p className="text-sm leading-relaxed text-ink-600">{pillar.text}</p>
        <div className="mt-6 border-t border-sand-200 pt-5 space-y-2">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-sage-700">
            <MapPin className="h-4 w-4 shrink-0 text-sage-600" />
            Dónde
          </p>
          <p className="text-sm font-medium text-ink-800">{pillar.locations}</p>
          <p className="text-xs leading-relaxed text-ink-500">{pillar.note}</p>
        </div>
      </div>
    </article>
  );
}

function StatementCard({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  const { ref, visible } = useReveal();

  return (
    <article
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} rounded-3xl bg-white p-7 shadow-soft ring-1 ring-sand-200 md:p-8`}
    >
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h3 className="font-display text-2xl font-semibold leading-tight text-ink-900">{title}</h3>
      <p className="mt-4 leading-relaxed text-ink-600">{text}</p>
    </article>
  );
}

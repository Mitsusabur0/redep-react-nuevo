import { Link } from 'react-router-dom';
import { CTAButton } from '../components/CTAButton';
import { NAV_LINKS } from '../data/content';

export default function NotFound() {
  return (
    <section className="bg-sand-50 pt-28 pb-20 md:pt-40 md:pb-28">
      <div className="container-page max-w-3xl">
        <p className="eyebrow mb-4">Error 404</p>
        <h1 className="text-3xl font-semibold leading-tight text-[#103F3F] sm:text-4xl md:text-5xl">
          No encontramos esta página
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-ink-600">
          Es posible que la dirección haya cambiado o que el enlace esté incompleto. Puedes volver al inicio o
          visitar una de estas secciones:
        </p>
        <ul className="mt-6 flex flex-wrap gap-3">
          {NAV_LINKS.filter((link) => link.path !== '/').map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-medium text-ink-800 shadow-soft ring-1 ring-sand-200 transition-colors hover:text-sage-800 hover:ring-sage-200"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <CTAButton to="/">Volver al inicio</CTAButton>
        </div>
      </div>
    </section>
  );
}

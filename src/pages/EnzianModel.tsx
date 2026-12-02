import { Suspense, lazy, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { StandaloneAppCloseButton } from '../components/StandaloneAppCloseButton';

// The interactive model is large and browser-only, so it is split out of the main bundle and mounted after hydration.
const EnzianApp = lazy(() => import('../features/enzian/EnzianApp.jsx'));

type ModelLocationState = {
  from?: string;
};

export default function EnzianModel() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as ModelLocationState | null;
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const closeModel = () => {
    navigate(state?.from || '/apoyo-al-paciente', { replace: true });
  };

  return (
    <div className="enzian-app relative bg-white" style={{ minHeight: '100dvh', width: '100%' }}>
      <StandaloneAppCloseButton
        onClick={closeModel}
        ariaLabel="Cerrar modelo y volver a Apoyo al Paciente"
        tone="light"
        compact
      />
      {mounted ? (
        <Suspense fallback={<ModelIntro />}>
          <EnzianApp />
        </Suspense>
      ) : (
        <ModelIntro />
      )}
    </div>
  );
}

/** Shown while the model loads, and the text search engines see for this page. */
function ModelIntro() {
  return (
    <div className="mx-auto max-w-2xl px-6 pt-24 pb-16 text-ink-700">
      <h1 className="font-display text-3xl font-semibold text-ink-900">
        Modelo de reconstrucción 3D basado en clasificación #Enzian
      </h1>
      <p className="mt-4 leading-relaxed">
        Modelo educativo interactivo de REDEP Chile que reconstruye en 3D la ubicación y extensión de la
        endometriosis según la clasificación #Enzian, para ayudar a pacientes a comprender su diagnóstico.
      </p>
      <p className="mt-4 text-sm text-ink-500">Cargando el modelo…</p>
    </div>
  );
}

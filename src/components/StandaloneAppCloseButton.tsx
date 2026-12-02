import { X } from 'lucide-react';

type StandaloneAppCloseButtonProps = {
  onClick: () => void;
  ariaLabel: string;
  /** "brand" uses the site palette; "light" is a white button for apps with their own dark header. */
  tone?: 'brand' | 'light';
  /** Icon-only round button at every breakpoint (no "Cerrar" label). */
  compact?: boolean;
};

const toneClasses = {
  brand:
    'bg-sage-700/95 text-white ring-white/80 hover:bg-sage-800 focus-visible:ring-sage-300',
  light:
    'bg-white/95 text-[#136363] ring-white/40 hover:bg-white focus-visible:ring-white/70',
};

export function StandaloneAppCloseButton({
  onClick,
  ariaLabel,
  tone = 'brand',
  compact = false,
}: StandaloneAppCloseButtonProps) {
  const sizeClasses = compact ? '' : 'sm:h-auto sm:w-auto sm:px-4 sm:py-2.5';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`fixed right-[max(1rem,env(safe-area-inset-right))] top-[max(1rem,env(safe-area-inset-top))] z-[100] inline-flex h-11 min-h-11 w-11 items-center justify-center gap-2 rounded-full p-0 text-sm font-semibold shadow-lift ring-2 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-offset-2 active:translate-y-0 md:right-8 lg:right-10 ${toneClasses[tone]} ${sizeClasses}`}
      aria-label={ariaLabel}
      title={ariaLabel}
    >
      <X className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
      {!compact && <span className="hidden sm:inline">Cerrar</span>}
    </button>
  );
}

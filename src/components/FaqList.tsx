import { ChevronDown } from 'lucide-react';
import type { Faq } from '../data/content';

/** Expandable FAQ. Answers stay in the HTML while collapsed, so crawlers and AI assistants can read them. */
export function FaqList({ items, title = 'Preguntas frecuentes' }: { items: Faq[]; title?: string }) {
  if (!items.length) return null;

  return (
    <div>
      <h3 className="font-display text-xl font-semibold text-ink-900">{title}</h3>
      <div className="mt-4 divide-y divide-sand-200 rounded-2xl ring-1 ring-sand-200">
        {items.map((item) => (
          <details key={item.question} className="group px-5 py-4 md:px-6">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-medium text-ink-800 marker:hidden [&::-webkit-details-marker]:hidden">
              <span>{item.question}</span>
              <ChevronDown
                className="mt-0.5 h-5 w-5 shrink-0 text-sage-600 transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-ink-600 md:text-base">{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

import { MEDICAL_REVIEW } from '../data/content';

const formatter = new Intl.DateTimeFormat('es-CL', { year: 'numeric', month: 'long', timeZone: 'UTC' });

/** "Reviewed by" line for clinical pages. Renders nothing until MEDICAL_REVIEW is approved in content.tsx. */
export function MedicalReviewNote() {
  if (!MEDICAL_REVIEW.approved || !MEDICAL_REVIEW.lastReviewed) return null;

  return (
    <p className="mt-8 text-sm text-ink-500">
      Contenido revisado por {MEDICAL_REVIEW.reviewerName}, {MEDICAL_REVIEW.reviewerRole}. Última revisión:{' '}
      <time dateTime={MEDICAL_REVIEW.lastReviewed}>{formatter.format(new Date(MEDICAL_REVIEW.lastReviewed))}</time>.
    </p>
  );
}

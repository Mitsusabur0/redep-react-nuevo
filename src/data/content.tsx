// Central content for REDEP Chile.
import type { ReactNode } from 'react';
import endometriosisSurgeryImage from '../assets/images/cirugias/c-endometriosis.webp';
import hysterectomyImage from '../assets/images/cirugias/c-histerectomia.webp';
import uterinePreservationImage from '../assets/images/cirugias/c-ablacion-preservacion-uterina.webp';
import ovarianSurgeryImage from '../assets/images/cirugias/c-cirugia-ovarica.webp';
import fibroidsImage from '../assets/images/cirugias/c-miomas.webp';
import endometriosisProblemImage from '../assets/images/problemas/p-endometriosis.webp';
import adenomyosisProblemImage from '../assets/images/problemas/p-adenomiosis.webp';
import menstrualPainImage from '../assets/images/problemas/p-dolor-menstrual.webp';
import heavyBleedingImage from '../assets/images/problemas/p-sangrado.webp';
import pelvicPainImage from '../assets/images/problemas/p-dolor-pelvico.webp';
import sexualPainImage from '../assets/images/problemas/p-dolor-sexual.webp';
import andreaGutierrezImage from '../assets/images/equipo/andrea-gutierrez.webp';
import camilaAlvallayImage from '../assets/images/equipo/camila-alvallay.webp';
import denisseArayaImage from '../assets/images/equipo/denisse-araya.webp';
import diegoDeLaBarraImage from '../assets/images/equipo/diego-de-la-barra.webp';
import francibelFigueroaImage from '../assets/images/equipo/francibel-figueroa.webp';
import karinBerkhoffImage from '../assets/images/equipo/karin-berkhoff.webp';
import macarenaFerrariImage from '../assets/images/equipo/macarena-ferrari.webp';
import marciaAvendanoImage from '../assets/images/equipo/marcia-avendano.webp';
import mauricioImage from '../assets/images/equipo/mauricio-correa-d.webp';
import mauricioMobileImage from '../assets/images/equipo/mauricio-correa-d-mobile.webp';
import octaviaIhnenImage from '../assets/images/equipo/octavia-ihnen.webp';
import pedroFerrandImage from '../assets/images/equipo/pedro-ferrand.webp';
import renanOrellanaImage from '../assets/images/equipo/renan-orellana.webp';
import stephanieQuijadaImage from '../assets/images/equipo/stephanie-quijada.webp';
import enzianThumbnailImage from '../assets/images/apoyo/enzian_thumbnail.webp';
import pempThumbnailImage from '../assets/images/apoyo/pemp_thumbnail.webp';
import manualThumbnailImage from '../assets/images/apoyo/manual_thumbnail.webp';
import aboutSurgeryImage from '../assets/images/cirugias/c-endometriosis-2.webp';
import aboutTherapyImage from '../assets/images/problemas/p-dolor-sexual.webp';
import aboutResearchImage from '../assets/images/quienes_somos/investigacion.webp';
import aboutTeamImage from '../assets/images/quienes_somos/redep_quienes_somos.webp';

export type Faq = {
  question: string;
  answer: string;
};

type ClinicalProblemSection = {
  title: string;
  content: ReactNode;
};

type ClinicalProblem = {
  id: string;
  title: string;
  description: ReactNode;
  image: string;
  imageAlt: string;
  sections: ClinicalProblemSection[];
  faq: Faq[];
};

type TeamMember = {
  name: string;
  role: string;
  bio: ReactNode;
  image: string;
  mobileImage?: string;
  imageAlt: string;
  featured?: boolean;
};

/** Public profiles. Leave a value empty to hide its icon; real URLs also feed structured data (sameAs). */
export const SOCIAL_LINKS = {
  whatsapp: 'https://wa.me/56951798699',
  instagram: '',
  youtube: '',
};

/**
 * Medical-review attribution shown on the clinical pages and published as MedicalWebPage.reviewedBy.
 * Keep `approved` false until a REDEP clinician has actually reviewed the clinical content
 * (see SEO_CONTENT_REVIEW.md), then set the reviewer and the review date (YYYY-MM-DD).
 */
export const MEDICAL_REVIEW = {
  approved: false,
  reviewerName: 'Dr. Mauricio Correa Ph.D.',
  reviewerRole: 'Director Clínico REDEP',
  lastReviewed: '',
};

export const ABOUT = {
  intro: [
    'REDEP es una red especializada de profesionales dedicados al diagnóstico, tratamiento, cirugía, terapias de apoyo e investigación en endometriosis y dolor pélvico.',
    'REDEP reúne profesionales de Santiago, Valdivia, Osorno y Puerto Montt para abordar enfermedades ginecológicas complejas con una mirada multidisciplinaria.',
    'Creamos un plan pensado para cada paciente y para el momento clínico en que se encuentra.',
  ],
  image: aboutTeamImage,
  imageAlt: 'Equipo de profesionales de REDEP Chile',
  principles: [
    'Atención especializada en endometriosis, adenomiosis y dolor pélvico persistente.',
    'Decisiones clínicas compartidas, con indicación quirúrgica solo cuando corresponde.',
    'Trabajo interdisciplinario entre cirugía, rehabilitación, apoyo clínico e investigación.',
    'Acompañamiento orientado a recuperar función, calidad de vida y continuidad del cuidado.',
  ],
  mission: {
    title: 'Acompañar con medicina especializada y decisiones claras.',
    text: 'Entregar evaluación, tratamiento y seguimiento de alta calidad para pacientes con endometriosis y dolor pélvico, combinando evidencia, experiencia clínica y una relación respetuosa con cada persona.',
  },
  vision: {
    title: 'Ser una red de referencia clínica y académica.',
    text: 'Consolidar un modelo de atención que conecte el sur de Chile con investigación, formación y cirugía especializada, elevando el estándar de cuidado para condiciones pélvicas complejas.',
  },
  pillarsIntro:
    'El plan puede incluir evaluación médica, cirugía, rehabilitación, apoyo terapéutico o seguimiento. La indicación depende del diagnóstico, los síntomas y los objetivos de la paciente.',
  pillars: [
    {
      title: 'Cirugía especializada',
      text: 'Evaluación quirúrgica, planificación y cirugía mínimamente invasiva para casos con indicación clara.',
      locations: 'Valdivia',
      note: 'Las cirugías se realizan en Valdivia con un equipo entrenado coordinado por el Doctor Mauricio Correa.',
      image: aboutSurgeryImage,
      imageAlt: 'Equipo quirúrgico realizando una cirugía laparoscópica',
    },
    {
      title: 'Terapias de apoyo',
      text: 'Rehabilitación, acompañamiento clínico y estrategias de apoyo para el manejo del dolor y la recuperación.',
      locations: 'Puerto Montt, Osorno y Valdivia',
      note: 'Las terapias se desarrollan en tres sedes del sur de Chile.',
      image: aboutTherapyImage,
      imageAlt: 'Imagen referencial de atención clínica para dolor pélvico',
    },
    {
      title: 'Investigación',
      text: 'Desarrollo de conocimiento clínico y académico para mejorar diagnóstico, tratamiento y seguimiento.',
      locations: 'Santiago, Valdivia, Osorno y Puerto Montt',
      note: 'La investigación conecta al equipo completo en las cuatro ciudades.',
      image: aboutResearchImage,
      imageAlt: 'Imagen referencial de investigación clínica',
    },
  ],
};

export const NAV_LINKS = [
  { label: 'Inicio', path: '/' },
  { label: 'Quiénes Somos', path: '/quienes-somos' },
  { label: 'Cirugías', path: '/cirugias' },
  { label: 'Problemas Clínicos', path: '/problemas-clinicos' },
  { label: 'Apoyo al Paciente', path: '/apoyo-al-paciente' },
  { label: 'Equipo', path: '/equipo' },
  { label: 'Contacto', path: '/contacto' },
];

export const SURGERIES = [
  {
    id: 'endometriosis-multidisciplinaria',
    faq: [
      {
        question: '¿Cuándo se indica la cirugía de endometriosis?',
        answer:
          'Cuando el dolor no responde al tratamiento médico, cuando hay lesiones que comprometen órganos como intestino, vejiga, uréteres u ovarios, o en algunos casos de infertilidad. La decisión se toma en conjunto contigo, después de mapear la enfermedad.',
      },
      {
        question: '¿Por qué una cirugía multidisciplinaria?',
        answer:
          'La endometriosis profunda puede afectar varios órganos. Operar con ginecología, urología, coloproctología y otros especialistas en un mismo tiempo quirúrgico permite resecar las lesiones de forma completa y segura.',
      },
      {
        question: '¿Cómo es la recuperación?',
        answer:
          'La cirugía se realiza por laparoscopía (mínima invasión), lo que reduce el dolor posoperatorio y acorta la recuperación. El tiempo exacto depende de la extensión de la enfermedad; la prehabilitación y la kinesiología de piso pélvico posterior ayudan a sostener el resultado.',
      },
    ],
    title: 'Cirugía de endometriosis',
    detailTitle: 'Cirugía de endometriosis multidisciplinaria',
    intro:
      'Del síntoma a la recuperación. Cada etapa define la siguiente. Operamos solo cuando hay una indicación clara.',
    image: endometriosisSurgeryImage,
    imageAlt: 'Ilustración de la cirugía de endometriosis multidisciplinaria',
    steps: [
      {
        title: 'Síntomas e impacto',
        text: 'Caracterizamos tu dolor y cómo afecta tu día, tu descanso y tu sexualidad.',
      },
      {
        title: 'Diagnóstico y mapeo',
        text: 'Ecografía especializada y/o resonancia con protocolo de endometriosis para localizar cada lesión.',
      },
      {
        title: '¿Hay indicación de cirugía?',
        text: 'Muchos casos se controlan sin operar. Lo decidimos juntos',
      },
      {
        title: 'Prehabilitación',
        text: 'Preparamos tu cuerpo y el control del dolor para una recuperación más rápida y segura.',
      },
      {
        title: 'Cirugía laparoscópica multidisciplinaria',
        text: 'Resección por mínima invasión con el equipo completo.',
      },
      {
        title: 'Rehabilitación',
        text: 'Kinesiología de piso pélvico y seguimiento para sostener el resultado.',
      },
    ],
    reference: {
      label: 'Guía informativa para el acompañamiento en el manejo quirúrgico de la endometriosis (SOCHOG)',
      href: 'https://sochog.cl/wp-content/uploads/2025/02/GUIA-INFORMATIVA-PARA-EL-ACOMPANAMIENTO-EN-EL-MANEJO-QUIRURGICO-DE-LA-ENDOMETRIOSIS-1.pdf',
      text: 'Ver archivo PDF',
    },
  },
  {
    id: 'histerectomia',
    faq: [
      {
        question: '¿La histerectomía produce menopausia?',
        answer:
          'No, si se conservan los ovarios. Sacar el útero detiene las menstruaciones, pero la función hormonal depende de los ovarios. Siempre que es posible, los conservamos.',
      },
      {
        question: '¿La histerectomía cura la endometriosis?',
        answer:
          'No. La histerectomía resuelve problemas que nacen del útero, como la adenomiosis o los miomas, pero las lesiones de endometriosis están fuera del útero y requieren una resección específica.',
      },
      {
        question: '¿Cómo se realiza la histerectomía?',
        answer:
          'Siempre que es posible, por mínima invasión (laparoscopía o vía vaginal), con menos dolor y una recuperación más rápida que la cirugía abierta.',
      },
    ],
    title: 'Histerectomía (remoción del útero)',
    intro:
      'Una opción para casos específicos. Nunca la primera respuesta, nunca automática.',
    image: hysterectomyImage,
    imageAlt: 'Ilustración de la histerectomía',
    subParts: [
      {
        title: 'Qué es',
        text: 'Cirugía para extirpar el útero. Cuando es posible, conservamos los ovarios para mantener tu función hormonal y evitar una menopausia quirúrgica.',
      },
      {
        title: 'Cuándo se indica',
        text: 'Cuando los síntomas no mejoran con tratamiento médico y ya no buscas embarazo. Causas frecuentes: adenomiosis, miomas y sangrado que no responde a otras terapias.',
      },
      {
        title: 'Cómo la hacemos',
        text: 'Mínima invasión siempre que sea posible — menos dolor y recuperación más rápida que la cirugía abierta.',
      },
    ],
    callout:
      'La histerectomía resuelve lo que nace del útero, pero no cura la endometriosis — sus lesiones están fuera del útero y requieren resección específica.',
    reference: {
      label: 'Guía informativa para la realización de una histerectomía (SOCHOG)',
      href: 'https://sochog.cl/wp-content/uploads/2023/10/GUIA-INFORMATIVA-PARA-LA-REALIZACION-DE-UNA-HISTERECTOMIA.pdf',
      text: 'Ver archivo PDF',
    },
  },
  {
    id: 'preservacion-uterina',
    faq: [
      {
        question: '¿Qué es la ablación endometrial?',
        answer:
          'Es un procedimiento por histeroscopía que trata el revestimiento interno del útero para disminuir el sangrado menstrual abundante. Se indica solo cuando ya no se desea un embarazo.',
      },
      {
        question: '¿Se puede tratar la adenomiosis sin sacar el útero?',
        answer:
          'En casos seleccionados, sí: el tratamiento médico y la resección laparoscópica de la adenomiosis focal permiten conservar el útero.',
      },
    ],
    title: 'Cirugía de preservación uterina',
    intro:
      'La mayoría de las condiciones uterinas pueden tratarse conservando el útero.',
    image: uterinePreservationImage,
    imageAlt: 'Ilustración de la cirugía de preservación uterina',
    options: [
      {
        title: 'Histeroscopía',
        text: 'Por histeroscopía podemos tratar el sangrado actuando sobre el revestimiento interno (ablación endometrial).',
      },
      {
        title: 'Laparoscopía',
        text: 'Por laparoscopía podemos resecar adenomiosis focal en lesiones seleccionadas.',
      },
    ],
  },
  {
    id: 'cirugia-ovarica',
    faq: [
      {
        question: '¿Todos los quistes ováricos se operan?',
        answer:
          'No. Muchos quistes son funcionales y desaparecen solos, por lo que basta con controlarlos con ecografía. Se considera la cirugía cuando el quiste crece, causa síntomas, tiene características sospechosas o es un endometrioma con indicación quirúrgica.',
      },
      {
        question: '¿La cirugía de un quiste afecta la reserva ovárica?',
        answer:
          'Puede afectarla. Por eso el objetivo es retirar el quiste preservando la mayor cantidad posible de tejido ovárico sano, especialmente si deseas un embarazo.',
      },
    ],
    title: 'Cirugía ovárica (quistes ováricos)',
    intro:
      'Algunos quistes solo requieren observación; otros, cirugía. Una evaluación especializada define la conducta. Cuando se opera, el objetivo es retirar el quiste preservando el ovario siempre que sea posible.',
    image: ovarianSurgeryImage,
    imageAlt: 'Ilustración de la cirugía ovárica',
  },
  {
    id: 'miomas',
    faq: [
      {
        question: '¿Los miomas son cáncer?',
        answer:
          'No. Los miomas son tumores benignos del músculo uterino y son muy frecuentes. Muchos no dan síntomas y solo requieren control.',
      },
      {
        question: '¿Cuándo se operan los miomas?',
        answer:
          'Cuando causan sangrado abundante, dolor, presión sobre otros órganos o afectan la fertilidad. Según su tamaño y ubicación se extraen por histeroscopía o laparoscopía (miomectomía), conservando el útero si así lo deseas.',
      },
    ],
    title: 'Miomas',
    intro:
      'Tumores benignos del músculo uterino. Pueden causar sangrado abundante, presión pélvica o infertilidad — o no dar síntomas. Se pueden extraer por laparoscopía o histeroscopía sin quitar el útero cuando se desea preservarlo. El tratamiento es a tu medida.',
    image: fibroidsImage,
    imageAlt: 'Ilustración de la cirugía de miomas',
  },
];

export const CLINICAL_PROBLEMS: ClinicalProblem[] = [
  {
    id: 'endometriosis',
    faq: [
      {
        question: '¿Qué tan frecuente es la endometriosis?',
        answer:
          'Se estima que afecta a alrededor de 1 de cada 10 mujeres en edad reproductiva. Aun así, el diagnóstico suele tardar años, porque el dolor menstrual intenso se normaliza con frecuencia.',
      },
      {
        question: '¿Cómo se diagnostica la endometriosis?',
        answer:
          'El diagnóstico parte de una evaluación clínica detallada de tus síntomas. La ecografía transvaginal realizada por un especialista entrenado y la resonancia magnética con protocolo de endometriosis permiten detectar y mapear muchas lesiones sin necesidad de cirugía. La laparoscopía diagnóstica se reserva para casos seleccionados.',
      },
      {
        question: '¿La endometriosis siempre requiere cirugía?',
        answer:
          'No. La mayoría de las pacientes se maneja con tratamiento médico (hormonal y analgésico), kinesiología de piso pélvico y un plan de manejo del dolor. La cirugía se indica cuando hay lesiones que comprometen órganos, dolor que no responde al tratamiento o en algunos casos de infertilidad.',
      },
      {
        question: '¿La endometriosis afecta la fertilidad?',
        answer:
          'Puede dificultar el embarazo en algunas mujeres, pero muchas pacientes con endometriosis se embarazan de forma espontánea o con apoyo. Si buscas un embarazo, el plan se coordina con especialistas en fertilidad.',
      },
    ],
    title: 'Endometriosis',
    description:
      'Tejido similar al endometrio que crece fuera del útero: ovarios, peritoneo, vejiga, intestino y más.',
    image: endometriosisProblemImage,
    imageAlt: 'Imagen ilustrativa de endometriosis',
    sections: [
      {
        title: 'Señales',
        content: (
          <>
            Dolor menstrual intenso, dolor pélvico persistente, dolor sexual, síntomas digestivos o urinarios
            cíclicos, infertilidad.
          </>
        ),
      },
      // { title: 'Diagnóstico', text: '[Texto de relleno sobre el abordaje diagnóstico de la endometriosis.]' },
      {
        title: 'Qué hacemos',
        content: 'Mapeo de la enfermedad y un plan individualizado de manejo del dolor. La mayoría no requiere cirugía.',
      },
    ],
  },
  {
    id: 'adenomiosis',
    faq: [
      {
        question: '¿Cuál es la diferencia entre adenomiosis y endometriosis?',
        answer:
          'En la adenomiosis el tejido similar al endometrio crece dentro de la pared muscular del útero; en la endometriosis crece fuera del útero. Pueden presentarse juntas y ambas causan dolor menstrual y pélvico.',
      },
      {
        question: '¿Cómo se trata la adenomiosis?',
        answer:
          'Según tus síntomas y si deseas un embarazo: tratamiento hormonal (por ejemplo, dispositivo intrauterino con levonorgestrel o progestágenos), manejo del dolor y, en casos seleccionados, procedimientos conservadores. La histerectomía es la solución definitiva, pero solo se plantea cuando ya no se busca un embarazo y otros tratamientos no han dado resultado.',
      },
      {
        question: '¿Se puede tener hijos con adenomiosis?',
        answer:
          'Sí, muchas mujeres con adenomiosis logran embarazos. En algunos casos puede asociarse a mayor dificultad para concebir, por lo que conviene planificar el tratamiento con el equipo.',
      },
    ],
    title: 'Adenomiosis',
    description:
      'Tejido endometrial dentro del músculo uterino: el útero se agranda, se vuelve más sensible y se contrae con dolor.',
    image: adenomyosisProblemImage,
    imageAlt: 'Imagen ilustrativa de adenomiosis',
    sections: [
      { title: 'Señales', content: 'Sangrado abundante, dolor menstrual progresivo, dolor pélvico crónico y, a veces, dificultad para embarazarse.' },
      { title: 'Diagnóstico', content: 'Ecografía ginecológica avanzada o resonancia.' },
      { title: 'Qué hacemos', content: 'Tratamiento médico, procedimientos conservadores o cirugía, según tus objetivos.' },
    ],
  },
  {
    id: 'dolor-menstrual-invalidante',
    faq: [
      {
        question: '¿Cuándo el dolor menstrual deja de ser normal?',
        answer:
          'Cuando te obliga a faltar al colegio, la universidad o el trabajo, no mejora con analgésicos comunes, empeora con los años o se acompaña de dolor sexual, intestinal o urinario. Esos son motivos para consultar.',
      },
      {
        question: '¿Qué diferencia hay entre el dolor menstrual primario y el secundario?',
        answer:
          'El primario no se asocia a una enfermedad pélvica y suele responder a antiinflamatorios u hormonas. El secundario se debe a una causa como endometriosis, adenomiosis o miomas, y requiere estudiarla para tratarla.',
      },
      {
        question: '¿Qué exámenes se hacen para estudiar el dolor menstrual?',
        answer:
          'Una entrevista clínica, un examen ginecológico y habitualmente una ecografía ginecológica especializada. Según los hallazgos, puede complementarse con una resonancia magnética.',
      },
    ],
    title: 'Dolor menstrual invalidante',
    description:
      'El dolor que te impide estudiar, trabajar o dormir no es normal.',
    image: menstrualPainImage,
    imageAlt: 'Imagen ilustrativa de dolor menstrual invalidante',
    sections: [
      { title: 'Señales', content: 'Puede ser endometriosis, adenomiosis, miomas u otra causa. Tomar analgésicos sin estudiarlo retrasa el diagnóstico. Es frecuente que tras un tiempo, los análgesicos dejen de funcionar.' },
      { title: 'Qué hacemos', content: 'Diferenciamos un dolor menstrual común de uno secundario a una enfermedad pélvica.' },
    ],
  },
  {
    id: 'sangrado-menstrual-abundante',
    faq: [
      {
        question: '¿Cómo saber si mi sangrado menstrual es abundante?',
        answer:
          'Algunas señales: cambiar toalla o tampón cada una o dos horas, usar doble protección, mancharte de noche, expulsar coágulos grandes, tener reglas de más de siete días o sentir cansancio por anemia.',
      },
      {
        question: '¿Qué exámenes se piden por sangrado abundante?',
        answer:
          'Habitualmente un hemograma para descartar anemia, un estudio hormonal según el caso y una ecografía ginecológica para buscar causas estructurales como miomas, pólipos o adenomiosis.',
      },
      {
        question: '¿Qué tratamientos existen para el sangrado menstrual abundante?',
        answer:
          'Dependen de la causa y de si deseas un embarazo: tratamientos hormonales y no hormonales, dispositivo intrauterino con levonorgestrel, procedimientos por histeroscopía (como la resección de pólipos o la ablación endometrial) o cirugía en casos seleccionados.',
      },
    ],
    title: 'Sangrado menstrual abundante',
    description:
      'No hay que normalizarlo cuando afecta tu vida.',
    image: heavyBleedingImage,
    imageAlt: 'Imagen ilustrativa de sangrado menstrual abundante',
    sections: [
      { title: 'Señales', content: 'Menstruaciones muy largas, cambios de protección frecuentes, coágulos, anemia o fatiga.' },
      { title: 'Causas', content: 'Adenomiosis, miomas, pólipos, cambios hormonales entre otros.' },
      { title: 'Qué hacemos', content: 'Identificamos si el origen es estructural, hormonal o mixto, y tratamos según la causa.' },
    ],
  },
  {
    id: 'dolor-pelvico-persistente',
    faq: [
      {
        question: '¿Qué se considera dolor pélvico persistente o crónico?',
        answer:
          'Es el dolor en la pelvis que dura seis meses o más, sea continuo o intermitente, y esté o no relacionado con la menstruación.',
      },
      {
        question: '¿Por qué el tratamiento del dolor pélvico es multidisciplinario?',
        answer:
          'Porque el dolor persistente suele tener varios mecanismos a la vez: lesiones como la endometriosis, tensión del piso pélvico, sensibilización del sistema nervioso y factores vesicales o intestinales. Tratar solo uno rara vez basta; por eso combinamos ginecología, kinesiología, manejo del dolor, psicología y nutrición.',
      },
      {
        question: '¿Qué es la sensibilización del dolor?',
        answer:
          'Cuando el dolor se mantiene en el tiempo, el sistema nervioso puede volverse más sensible y amplificar las señales de dolor, incluso después de tratar la causa inicial. Reconocerlo permite sumar tratamientos específicos para ese mecanismo.',
      },
    ],
    title: 'Dolor pélvico persistente',
    description: (
      <>
        Dolor que se mantiene o reaparece por meses.
        <br /><br />
        Casi nunca tiene una sola causa.
        <br /><br />
        Pueden convivir endometriosis, inflamación, tensión del piso pélvico, sensibilización del sistema nervioso,
        cicatrices, o causas vesicales e intestinales.
        <br /><br />
        <strong>El objetivo no es solo encontrar una lesión, sino entender los mecanismos del dolor.</strong>
      </>
    ),
    image: pelvicPainImage,
    imageAlt: 'Imagen ilustrativa de dolor pélvico persistente',
    sections: [
      { title: 'Señales', content: 'Dolor que se mantiene o reaparece por meses.' },
      // { title: 'Diagnóstico', content: '[Texto de relleno sobre el abordaje diagnóstico del dolor pélvico persistente.]' },
      { title: 'Qué hacemos', content: 'Evaluación integral y un plan que combina un diagnóstico preciso y tratamiento médico, kinesiología, manejo del dolor y apoyo psicológico.' },
    ],
  },
  {
    id: 'dolor-actividad-sexual',
    faq: [
      {
        question: '¿Es normal sentir dolor durante las relaciones sexuales?',
        answer:
          'No. El dolor durante o después del sexo (dispareunia) es frecuente, pero no es normal y tiene tratamiento. Consultar es el primer paso.',
      },
      {
        question: '¿Qué causas puede tener el dolor sexual?',
        answer:
          'El dolor superficial suele relacionarse con el piso pélvico, la vulva o la vagina; el dolor profundo puede asociarse a endometriosis profunda, adenomiosis o sensibilización del dolor. Muchas veces coexisten varias causas.',
      },
      {
        question: '¿Cómo ayuda la kinesiología de piso pélvico?',
        answer:
          'Permite relajar y reeducar los músculos del piso pélvico, disminuir la hipersensibilidad y recuperar la función sexual de forma gradual, junto al tratamiento médico cuando corresponde.',
      },
    ],
    title: 'Dolor en actividad sexual',
    description: (
      <>
        No debe vivirse con culpa ni resignación. Puede originarse en el fondo vaginal, útero, endometriosis profunda, piso pélvico o sensibilización del dolor.
        <br /><br />
        <strong>Un diagnóstico preciso y la kinesiología de piso pélvico son clave en el tratamiento.</strong>
      </>
    ),
    image: sexualPainImage,
    imageAlt: 'Imagen ilustrativa de dolor en actividad sexual',
    sections: [
      { title: 'Señales', content: 'Dolor durante o después del sexo.' },
      { title: 'Qué hacemos', content: 'Precisamos el tipo de dolor (superficial, profundo, posicional o cíclico) y tratamos con un enfoque interdisciplinario y respetuoso.' },
    ],
  },
];

export const TEAM: TeamMember[] = [
  {
    name: 'Dr. Mauricio Correa Ph.D.',
    role: 'Director Clínico REDEP',
    bio: (
      <>
        Cirugía mínimamente invasiva y endometriosis.
        <ul>
          <li>Director Unidad Endometriosis Clínica Alemana Valdivia.</li>
          <li>Ph.D. en Ciencias Médicas.</li>
          <li>Director Instituto Ginecología y Obstetricia Universidad Austral de Chile.</li>
          <li>Miembro Directorio Cirugía Mínimamente Invasiva SOCHOG.</li>
        </ul>
        <p className="mt-3">
          Solicita tu hora: Clínica Alemana Valdivia o a través de una evaluación previa con equipo REDEP.
        </p>
      </>
    ),
    image: mauricioImage,
    mobileImage: mauricioMobileImage,
    imageAlt: 'Foto del Dr. Mauricio Correa',
    featured: true,
  },
  {
    name: 'Denisse Araya',
    role: 'Sicóloga clínica',
    bio: (
      <>
        Formación en endometriosis y terapia de reprocesamiento de dolor.
        <ul>
          <li>Certificada en Pain Reprocessing Therapy (PRT).</li>
          <li>Magíster © terapias psicológicas de tercera generación.</li>
          <li>Presidenta y fundadora de agrupación de mujeres con endometriosis y dolor pélvico crónico.</li>
          <li>Colaboración con fundaciones y grupos de apoyo de mujeres con dolor pélvico crónico y endometriosis.</li>
        </ul>
        <p className="mt-3">
          Solicita tu hora:{' '}
          <a href="https://encuadrado.com/p/denisse-araya-vega" target="_blank" rel="noopener noreferrer">
            encuadrado.com/p/denisse-araya-vega
          </a>
        </p>
      </>
    ),
    image: denisseArayaImage,
    imageAlt: 'Foto de Denisse Araya',
  },
  {
    name: 'Macarena Ferrari',
    role: 'Nutricionista',
    bio: (
      <>
        Apoyo nutricional en pacientes con endometriosis y dolor pélvico.
        <ul>
          <li>Certificada en Nutrición, medicina y salud hormonal de la mujer.</li>
          <li>Experiencia clínica en nutrición pre y post operatoria en atención terciaria.</li>
          <li>Enfoque respetuoso no enfocado en peso.</li>
        </ul>
        <p className="mt-3">
          Solicita tu hora: Clínica Alemana Valdivia (presencial) o{' '}
          <a href="https://www.macaferrari.cl" target="_blank" rel="noopener noreferrer">www.macaferrari.cl</a>{' '}
          (telemedicina).
        </p>
      </>
    ),
    image: macarenaFerrariImage,
    imageAlt: 'Foto de Macarena Ferrari',
  },
  {
    name: 'Stephanie Quijada',
    role: 'Kinesioterapia piso pélvico',
    bio: (
      <>
        Rehabilitación de piso pélvico y acompañamiento terapéutico.
        <ul>
          <li>Kinesiología Universidad Austral de Chile.</li>
          <li>Mg. Educación y Ciencias de la Salud.</li>
          <li>Diplomada en disfunciones pelviperineales de la mujer, Universidad del Desarrollo.</li>
          <li>Fundadora CERKIP (centro de rehabilitación kinésica de piso pélvico).</li>
        </ul>
        <p className="mt-3">
          Solicita tu hora directamente en{' '}
          <a href="https://www.cerkip.cl" target="_blank" rel="noopener noreferrer">www.cerkip.cl</a>.
        </p>
      </>
    ),
    image: stephanieQuijadaImage,
    imageAlt: 'Foto de Stephanie Quijada',
  },
  {
    name: 'Andrea Gutierrez',
    role: 'Kinesioterapia piso pélvico',
    bio: (
      <>
        Rehabilitación funcional y abordaje kinésico del dolor pélvico.
        <ul>
          <li>Magíster en Ciencias de la actividad física.</li>
          <li>Diplomado en reeducación pelviperineal.</li>
          <li>Directorio Sociedad Chilena de Kinesiología y piso pélvico (SOKIP).</li>
          <li>Docente Universidad Austral de Chile.</li>
        </ul>
        <p className="mt-3">Solicitar hora presencial en Clínica Costanera Valdivia.</p>
      </>
    ),
    image: andreaGutierrezImage,
    imageAlt: 'Foto de Andrea Gutierrez',
  },
  {
    name: 'Camila Alvallay',
    role: 'Kinesioterapia piso pélvico',
    bio: (
      <>
        Rehabilitación pélvica en dolor persistente y disfunción del piso pélvico.
        <ul>
          <li>Miembro Sociedad Chilena Uroginecología y Piso Pélvico (SODUP).</li>
          <li>Miembro Sociedad Chilena de Kinesiología y Piso Pelviano.</li>
          <li>Unidad de endometriosis y dolor pélvico Clínica Alemana Valdivia.</li>
        </ul>
        <p className="mt-3">Solicita tu hora directamente en Clínica Alemana Valdivia (presencial).</p>
      </>
    ),
    image: camilaAlvallayImage,
    imageAlt: 'Foto de Camila Alvallay',
  },
  {
    name: 'Karin Berkhoff',
    role: 'Médico cirujano',
    bio: (
      <>
        Dolor crónico. Coordinadora de equipo.
        <ul>
          <li>Atención inicial de pacientes y coordinación con equipo.</li>
          <li>Formación en dolor pélvico crónico.</li>
        </ul>
        <p className="mt-3">
          Solicita tu hora en:{' '}
          <a href="https://www.doctoralia.cl/perfil/karin-berkhoff-krahmer" target="_blank" rel="noopener noreferrer">
            Doctoralia
          </a>.
        </p>
      </>
    ),
    image: karinBerkhoffImage,
    imageAlt: 'Foto de Karin Berkhoff',
  },
  {
    name: 'Marcia Avendaño',
    role: 'Kinesioterapia piso pélvico',
    bio: (
      <>
        Rehabilitación kinésica especializada en piso pélvico.
        <ul>
          <li>Kinesióloga Universidad San Sebastián.</li>
          <li>Rehabilitación Uroginecología y Coloproctología.</li>
          <li>Diplomada en salud Pélvica y Rehabilitación Pelviperineal, Universidad de Concepción.</li>
          <li>Miembro de la Sociedad Latinoamericana de Piso Pélvico (Alapp).</li>
        </ul>
        <p className="mt-3">Solicita tu hora presencial en Clínica Andes Salud Puerto Montt.</p>
      </>
    ),
    image: marciaAvendanoImage,
    imageAlt: 'Foto de Marcia Avendaño',
  },
  {
    name: 'Octavia Ihnen',
    role: 'Matrona integral',
    bio: (
      <>
        Acompañamiento integrativo en la salud de la mujer.
        <ul>
          <li>Magister © Psiconeuroinmunología.</li>
          <li>Especialización en piso pélvico y uroginecología University of British Columbia.</li>
          <li>Diplomada medicina integrativa Instituto Chileno de Fenomenología Médica.</li>
          <li>Diplomada en medicina basada en la evidencia Universidad Católica.</li>
        </ul>
        <p className="mt-3">
          Solicita tu hora presencial: Clínica Alemana Valdivia (632-246100) o Centro Médico Los Torreones
          (632-239258).
        </p>
      </>
    ),
    image: octaviaIhnenImage,
    imageAlt: 'Foto de Octavia Ihnen',
  },
  {
    name: 'Francibel Figueroa',
    role: 'Ginecóloga',
    bio: (
      <>
        Climaterio y endometriosis y coordinación de infertilidad con centros alta complejidad.
        <ul>
          <li>Formación en climaterio y endocrinología ginecológica.</li>
          <li>Acompañamiento integral en procesos relacionados al climaterio y menopausia.</li>
        </ul>
        <p className="mt-3">
          Solicita tu hora: evaluación presencial en Clínica Alemana Valdivia o evaluación telemedicina en{' '}
          <a href="https://www.neopausia.com" target="_blank" rel="noopener noreferrer">www.neopausia.com</a>.
        </p>
      </>
    ),
    image: francibelFigueroaImage,
    imageAlt: 'Foto de Francibel Figueroa',
  },
  {
    name: 'Dr. Pedro Ferrand Miranda',
    role: 'Ginecólogo',
    bio: (
      <>
        Infertilidad.
        <ul>
          <li>Post doctoral research fellowship University of Pennsylvania.</li>
          <li>Director Instituto Ciencias Clínica Osorno Universidad Austral de Chile.</li>
          <li>Acompañamiento integral en procesos relacionados al climaterio y menopausia.</li>
        </ul>
        <p className="mt-3">Solicita tu hora: evaluación presencial en Clínica Alemana Osorno.</p>
      </>
    ),
    image: pedroFerrandImage,
    imageAlt: 'Foto del Dr. Pedro Ferrand Miranda',
  },
  {
    name: 'Dr. Diego de la Barra',
    role: 'Psiquiatría',
    bio: (
      <>
        Dolor crónico y salud mental.
        <ul>
          <li>Diplomado en dolor crónico.</li>
          <li>Master en Psicofarmacología Neuroscience Education Institute (NEI).</li>
          <li>Terapia basada en la Compasión.</li>
        </ul>
        <p className="mt-3">
          Solicita tu hora: evaluación presencial en Clínica Alemana Valdivia o evaluación telemedicina en{' '}
          <a href="https://www.psiquiatrasonline.com" target="_blank" rel="noopener noreferrer">
            www.psiquiatrasonline.com
          </a>.
        </p>
      </>
    ),
    image: diegoDeLaBarraImage,
    imageAlt: 'Foto del Dr. Diego de la Barra',
  },
  {
    name: 'Renan Orellana Ph.D.',
    role: 'Académico',
    bio: (
      <>
        Investigación.
        <ul>
          <li>Director Magíster en Ciencias Químicas-Biológicas Universidad Bernardo O’Higgins.</li>
          <li>Postdoctoral research Endometriosis Université Catholique de Louvain - Bélgica.</li>
          <li>Investigación en ciencias biomédicas relacionada a endometriosis.</li>
        </ul>
      </>
    ),
    image: renanOrellanaImage,
    imageAlt: 'Foto de Renan Orellana',
  },
];

export const RESOURCES = [
  {
    title: 'Modelo de reconstrucción 3D basado en clasificación #Enzian',
    description: 'Modelo educativo interactivo para visualizar una reconstrucción 3D.',
    image: enzianThumbnailImage,
    imageAlt: 'Vista previa del modelo de reconstrucción 3D basado en clasificación #Enzian',
    cta: 'Ver modelo',
    href: '/apoyo-al-paciente/modelo-enzian',
  },
  {
    title: 'PEMP — Perfil Evaluativo de Mecanismos del Dolor Pélvico',
    description: 'Cuestionario educativo de auto-reporte para orientar la comprensión de los mecanismos del dolor pélvico persistente.',
    image: pempThumbnailImage,
    imageAlt: 'Vista previa del cuestionario PEMP sobre mecanismos del dolor pélvico',
    cta: 'Iniciar cuestionario',
    href: '/apoyo-al-paciente/pemp',
  },
  {
    title: 'Guía informativa endometriosis (SOCHOG)',
    description: 'Guía informativa para el acompañamiento en el manejo quirúrgico de la endometriosis.',
    image: manualThumbnailImage,
    imageAlt: 'Vista previa del manual para cirugía de endometriosis',
    cta: 'Ver manual',
    href: 'https://sochog.cl/wp-content/uploads/2025/02/GUIA-INFORMATIVA-PARA-EL-ACOMPANAMIENTO-EN-EL-MANEJO-QUIRURGICO-DE-LA-ENDOMETRIOSIS-1.pdf',
  },
  {
    title: 'Guía informativa histerectomía (SOCHOG)',
    description: 'Guía informativa para la realización de una histerectomía.',
    image: manualThumbnailImage,
    imageAlt: 'Vista previa del manual para histerectomía',
    cta: 'Ver manual',
    href: 'https://sochog.cl/wp-content/uploads/2023/10/GUIA-INFORMATIVA-PARA-LA-REALIZACION-DE-UNA-HISTERECTOMIA.pdf',
  },
];

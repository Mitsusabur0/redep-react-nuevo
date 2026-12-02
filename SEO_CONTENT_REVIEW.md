# Revisión clínica del contenido nuevo del sitio

Este documento reúne **todo el texto clínico y público que se agregó o cambió** durante la optimización para buscadores (Google, Bing) y asistentes de IA (ChatGPT, Claude, Perplexity, etc.). Fue redactado como borrador y **debe revisarlo un profesional de REDEP antes de publicar el sitio**.

Cómo revisar:

1. Marque cada casilla `[ ]` cuando el texto esté aprobado, o anote la corrección debajo.
2. Las correcciones se hacen en `src/data/content.tsx` (preguntas frecuentes) o `src/seo/routes.ts` (títulos y descripciones para Google).
3. Cuando todo el contenido clínico esté aprobado, active la firma de revisión (sección 4).

---

## 1. Preguntas frecuentes (visibles en el sitio)

Se agregaron 31 preguntas frecuentes, visibles como bloque desplegable bajo cada problema clínico y cada cirugía. Además se publican como datos estructurados (`FAQPage`) y en `llms.txt`, por lo que buscadores y asistentes de IA pueden citarlas textualmente. Se redactaron con criterios conservadores y coherentes con las guías SOCHOG ya enlazadas en el sitio; **verifique en especial las cifras y afirmaciones de tratamiento**:

- Endometriosis: "alrededor de 1 de cada 10 mujeres en edad reproductiva".
- Sangrado abundante: "cambiar toalla o tampón cada una o dos horas", "reglas de más de siete días".
- Dolor pélvico persistente: "dura seis meses o más".
- Menciones de tratamientos específicos (DIU con levonorgestrel, progestágenos, ablación endometrial).

### Cirugía de endometriosis

- [ ] **¿Cuándo se indica la cirugía de endometriosis?**  
  Cuando el dolor no responde al tratamiento médico, cuando hay lesiones que comprometen órganos como intestino, vejiga, uréteres u ovarios, o en algunos casos de infertilidad. La decisión se toma en conjunto contigo, después de mapear la enfermedad.
- [ ] **¿Por qué una cirugía multidisciplinaria?**  
  La endometriosis profunda puede afectar varios órganos. Operar con ginecología, urología, coloproctología y otros especialistas en un mismo tiempo quirúrgico permite resecar las lesiones de forma completa y segura.
- [ ] **¿Cómo es la recuperación?**  
  La cirugía se realiza por laparoscopía (mínima invasión), lo que reduce el dolor posoperatorio y acorta la recuperación. El tiempo exacto depende de la extensión de la enfermedad; la prehabilitación y la kinesiología de piso pélvico posterior ayudan a sostener el resultado.

### Histerectomía (remoción del útero)

- [ ] **¿La histerectomía produce menopausia?**  
  No, si se conservan los ovarios. Sacar el útero detiene las menstruaciones, pero la función hormonal depende de los ovarios. Siempre que es posible, los conservamos.
- [ ] **¿La histerectomía cura la endometriosis?**  
  No. La histerectomía resuelve problemas que nacen del útero, como la adenomiosis o los miomas, pero las lesiones de endometriosis están fuera del útero y requieren una resección específica.
- [ ] **¿Cómo se realiza la histerectomía?**  
  Siempre que es posible, por mínima invasión (laparoscopía o vía vaginal), con menos dolor y una recuperación más rápida que la cirugía abierta.

### Cirugía de preservación uterina

- [ ] **¿Qué es la ablación endometrial?**  
  Es un procedimiento por histeroscopía que trata el revestimiento interno del útero para disminuir el sangrado menstrual abundante. Se indica solo cuando ya no se desea un embarazo.
- [ ] **¿Se puede tratar la adenomiosis sin sacar el útero?**  
  En casos seleccionados, sí: el tratamiento médico y la resección laparoscópica de la adenomiosis focal permiten conservar el útero.

### Cirugía ovárica (quistes ováricos)

- [ ] **¿Todos los quistes ováricos se operan?**  
  No. Muchos quistes son funcionales y desaparecen solos, por lo que basta con controlarlos con ecografía. Se considera la cirugía cuando el quiste crece, causa síntomas, tiene características sospechosas o es un endometrioma con indicación quirúrgica.
- [ ] **¿La cirugía de un quiste afecta la reserva ovárica?**  
  Puede afectarla. Por eso el objetivo es retirar el quiste preservando la mayor cantidad posible de tejido ovárico sano, especialmente si deseas un embarazo.

### Miomas

- [ ] **¿Los miomas son cáncer?**  
  No. Los miomas son tumores benignos del músculo uterino y son muy frecuentes. Muchos no dan síntomas y solo requieren control.
- [ ] **¿Cuándo se operan los miomas?**  
  Cuando causan sangrado abundante, dolor, presión sobre otros órganos o afectan la fertilidad. Según su tamaño y ubicación se extraen por histeroscopía o laparoscopía (miomectomía), conservando el útero si así lo deseas.

### Endometriosis

- [ ] **¿Qué tan frecuente es la endometriosis?**  
  Se estima que afecta a alrededor de 1 de cada 10 mujeres en edad reproductiva. Aun así, el diagnóstico suele tardar años, porque el dolor menstrual intenso se normaliza con frecuencia.
- [ ] **¿Cómo se diagnostica la endometriosis?**  
  El diagnóstico parte de una evaluación clínica detallada de tus síntomas. La ecografía transvaginal realizada por un especialista entrenado y la resonancia magnética con protocolo de endometriosis permiten detectar y mapear muchas lesiones sin necesidad de cirugía. La laparoscopía diagnóstica se reserva para casos seleccionados.
- [ ] **¿La endometriosis siempre requiere cirugía?**  
  No. La mayoría de las pacientes se maneja con tratamiento médico (hormonal y analgésico), kinesiología de piso pélvico y un plan de manejo del dolor. La cirugía se indica cuando hay lesiones que comprometen órganos, dolor que no responde al tratamiento o en algunos casos de infertilidad.
- [ ] **¿La endometriosis afecta la fertilidad?**  
  Puede dificultar el embarazo en algunas mujeres, pero muchas pacientes con endometriosis se embarazan de forma espontánea o con apoyo. Si buscas un embarazo, el plan se coordina con especialistas en fertilidad.

### Adenomiosis

- [ ] **¿Cuál es la diferencia entre adenomiosis y endometriosis?**  
  En la adenomiosis el tejido similar al endometrio crece dentro de la pared muscular del útero; en la endometriosis crece fuera del útero. Pueden presentarse juntas y ambas causan dolor menstrual y pélvico.
- [ ] **¿Cómo se trata la adenomiosis?**  
  Según tus síntomas y si deseas un embarazo: tratamiento hormonal (por ejemplo, dispositivo intrauterino con levonorgestrel o progestágenos), manejo del dolor y, en casos seleccionados, procedimientos conservadores. La histerectomía es la solución definitiva, pero solo se plantea cuando ya no se busca un embarazo y otros tratamientos no han dado resultado.
- [ ] **¿Se puede tener hijos con adenomiosis?**  
  Sí, muchas mujeres con adenomiosis logran embarazos. En algunos casos puede asociarse a mayor dificultad para concebir, por lo que conviene planificar el tratamiento con el equipo.

### Dolor menstrual invalidante

- [ ] **¿Cuándo el dolor menstrual deja de ser normal?**  
  Cuando te obliga a faltar al colegio, la universidad o el trabajo, no mejora con analgésicos comunes, empeora con los años o se acompaña de dolor sexual, intestinal o urinario. Esos son motivos para consultar.
- [ ] **¿Qué diferencia hay entre el dolor menstrual primario y el secundario?**  
  El primario no se asocia a una enfermedad pélvica y suele responder a antiinflamatorios u hormonas. El secundario se debe a una causa como endometriosis, adenomiosis o miomas, y requiere estudiarla para tratarla.
- [ ] **¿Qué exámenes se hacen para estudiar el dolor menstrual?**  
  Una entrevista clínica, un examen ginecológico y habitualmente una ecografía ginecológica especializada. Según los hallazgos, puede complementarse con una resonancia magnética.

### Sangrado menstrual abundante

- [ ] **¿Cómo saber si mi sangrado menstrual es abundante?**  
  Algunas señales: cambiar toalla o tampón cada una o dos horas, usar doble protección, mancharte de noche, expulsar coágulos grandes, tener reglas de más de siete días o sentir cansancio por anemia.
- [ ] **¿Qué exámenes se piden por sangrado abundante?**  
  Habitualmente un hemograma para descartar anemia, un estudio hormonal según el caso y una ecografía ginecológica para buscar causas estructurales como miomas, pólipos o adenomiosis.
- [ ] **¿Qué tratamientos existen para el sangrado menstrual abundante?**  
  Dependen de la causa y de si deseas un embarazo: tratamientos hormonales y no hormonales, dispositivo intrauterino con levonorgestrel, procedimientos por histeroscopía (como la resección de pólipos o la ablación endometrial) o cirugía en casos seleccionados.

### Dolor pélvico persistente

- [ ] **¿Qué se considera dolor pélvico persistente o crónico?**  
  Es el dolor en la pelvis que dura seis meses o más, sea continuo o intermitente, y esté o no relacionado con la menstruación.
- [ ] **¿Por qué el tratamiento del dolor pélvico es multidisciplinario?**  
  Porque el dolor persistente suele tener varios mecanismos a la vez: lesiones como la endometriosis, tensión del piso pélvico, sensibilización del sistema nervioso y factores vesicales o intestinales. Tratar solo uno rara vez basta; por eso combinamos ginecología, kinesiología, manejo del dolor, psicología y nutrición.
- [ ] **¿Qué es la sensibilización del dolor?**  
  Cuando el dolor se mantiene en el tiempo, el sistema nervioso puede volverse más sensible y amplificar las señales de dolor, incluso después de tratar la causa inicial. Reconocerlo permite sumar tratamientos específicos para ese mecanismo.

### Dolor en actividad sexual

- [ ] **¿Es normal sentir dolor durante las relaciones sexuales?**  
  No. El dolor durante o después del sexo (dispareunia) es frecuente, pero no es normal y tiene tratamiento. Consultar es el primer paso.
- [ ] **¿Qué causas puede tener el dolor sexual?**  
  El dolor superficial suele relacionarse con el piso pélvico, la vulva o la vagina; el dolor profundo puede asociarse a endometriosis profunda, adenomiosis o sensibilización del dolor. Muchas veces coexisten varias causas.
- [ ] **¿Cómo ayuda la kinesiología de piso pélvico?**  
  Permite relajar y reeducar los músculos del piso pélvico, disminuir la hipersensibilidad y recuperar la función sexual de forma gradual, junto al tratamiento médico cuando corresponde.

---

## 2. Títulos y descripciones que aparecen en Google

Cada página tiene ahora su propio título (pestaña del navegador y resultado de Google) y descripción. Están en `src/seo/routes.ts`.

| Página | Título | Descripción |
| --- | --- | --- |
| Inicio | REDEP Chile \| Endometriosis y dolor pélvico en Valdivia | Equipo multidisciplinario experto en endometriosis, adenomiosis y dolor pélvico persistente en Valdivia y el sur de Chile. Cirugía mínimamente invasiva y terapias de apoyo. |
| Quiénes somos | Quiénes somos \| REDEP Chile | REDEP es una red clínica y académica que integra cirugía especializada, terapias de apoyo e investigación en endometriosis y dolor pélvico en Valdivia, Osorno y Puerto Montt. |
| Cirugías | Cirugía de endometriosis, histerectomía y miomas \| REDEP | Cirugía laparoscópica multidisciplinaria de endometriosis, histerectomía, preservación uterina, quistes ováricos y miomas en Valdivia, con indicación clara y decisión compartida. |
| Problemas clínicos | Endometriosis, adenomiosis y dolor pélvico \| REDEP Chile | Señales, diagnóstico y tratamiento de endometriosis, adenomiosis, dolor menstrual invalidante, sangrado abundante, dolor pélvico persistente y dolor sexual. |
| Apoyo al paciente | Recursos para pacientes con endometriosis \| REDEP Chile | Material educativo para pacientes: modelo 3D de endometriosis según clasificación #Enzian, cuestionario PEMP de mecanismos del dolor pélvico y guías SOCHOG. |
| Modelo #Enzian | Modelo 3D de endometriosis según clasificación #Enzian \| REDEP | Modelo educativo interactivo que reconstruye en 3D la endometriosis según la clasificación #Enzian, para entender la ubicación y extensión de las lesiones. |
| Brújula (PEMP) | Brújula del Dolor Pélvico: cuestionario PEMP \| REDEP Chile | Cuestionario educativo de auto-reporte (PEMP) que orienta sobre los mecanismos del dolor pélvico crónico: nociceptivo, neuropático y nociplástico. |
| Equipo | Equipo médico en endometriosis y dolor pélvico \| REDEP | Ginecólogos, cirujano en endometriosis, kinesiólogas de piso pélvico, psicóloga, nutricionista, psiquiatra y matrona: conoce al equipo REDEP en el sur de Chile. |
| Contacto | Contacto y evaluación \| REDEP Chile | Solicita una evaluación con el equipo REDEP en Valdivia. Escríbenos por formulario, correo o WhatsApp y una coordinadora clínica orientará tu siguiente paso. |

- [ ] Títulos y descripciones aprobados.

## 3. Otros textos nuevos o modificados

- [ ] **Resumen institucional** (en `src/seo/site.ts`; lo leen Google y los asistentes de IA como descripción de REDEP):
  "REDEP Chile (Red de Endometriosis y Dolor Pélvico) es un equipo clínico multidisciplinario con base en Valdivia, Chile, especializado en endometriosis, adenomiosis y dolor pélvico persistente. Integra cirugía ginecológica mínimamente invasiva, kinesiología de piso pélvico, psicología, nutrición, psiquiatría, matronería e investigación, con una toma de decisiones compartida con cada paciente. Atiende en Valdivia, Osorno y Puerto Montt."
- [ ] **Texto de carga del modelo #Enzian** (visible mientras carga el modelo 3D):
  "Modelo educativo interactivo de REDEP Chile que reconstruye en 3D la ubicación y extensión de la endometriosis según la clasificación #Enzian, para ayudar a pacientes a comprender su diagnóstico."
- [ ] **Texto alternativo de la imagen principal del inicio.** Antes decía "Imagen ilustrativa del equipo clínico de REDEP Chile", pero la imagen es una ilustración anatómica. Ahora dice: "Ilustración del aparato reproductor femenino y del recorrido de atención de REDEP Chile".
- [ ] **Página de error 404** (nueva): "No encontramos esta página. Es posible que la dirección haya cambiado o que el enlace esté incompleto…"
- **Eliminado:** el texto de relleno "[Nota destacada: … Texto de relleno …]" de la cirugía de endometriosis en `src/data/content.tsx`. No se mostraba en pantalla, pero se eliminó para que no aparezca en datos para buscadores ni en `llms.txt`.

## 4. Firma de revisión médica (desactivada)

El sitio puede mostrar en Problemas clínicos y Cirugías la línea "Contenido revisado por …, Director Clínico REDEP. Última revisión: …", y publicarla para Google como `reviewedBy`. En contenido de salud, esta señal de autoría y revisión profesional pesa en el posicionamiento.

**Está desactivada a propósito**: solo debe activarse después de una revisión real. Para activarla, en `src/data/content.tsx`:

```ts
export const MEDICAL_REVIEW = {
  approved: true,                      // cambiar a true
  reviewerName: 'Dr. Mauricio Correa Ph.D.',
  reviewerRole: 'Director Clínico REDEP',
  lastReviewed: '2026-12-15',          // fecha real de la revisión (AAAA-MM-DD)
};
```

Luego reconstruir (`npm run build`) y volver a publicar.

## 5. Datos pendientes

- [ ] **Instagram y YouTube**: los íconos del pie de página apuntaban a `#` (enlaces vacíos) y se ocultaron. Agregue las URL reales en `SOCIAL_LINKS` (`src/data/content.tsx`) y volverán a aparecer; también se publicarán como perfiles oficiales para Google.
- [ ] **Dirección física**: el sitio no tiene una dirección de consulta, por lo que la ubicación se publica solo como "Valdivia, Los Ríos, Chile". Si REDEP tiene una dirección de atención, agregarla mejora las búsquedas locales ("endometriosis Valdivia").

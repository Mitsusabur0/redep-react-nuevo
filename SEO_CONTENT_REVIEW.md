# Revisión clínica del contenido nuevo del sitio

Este documento reúne **todo el texto clínico y público que se agregó o cambió** durante la optimización para buscadores (Google, Bing) y asistentes de IA (ChatGPT, Claude, Perplexity, etc.). Fue redactado como borrador y **debe revisarlo un profesional de REDEP antes de publicar el sitio**.

Cómo revisar:

1. Marque cada casilla `[ ]` cuando el texto esté aprobado, o anote la corrección debajo.
2. Las correcciones se hacen en `src/data/content.tsx` (preguntas frecuentes) o `src/seo/routes.ts` (títulos y descripciones para Google).
3. Cuando todo el contenido clínico esté aprobado, active la firma de revisión (sección 4).

---

## 1. Preguntas frecuentes (visibles en el sitio)

Se agregaron 10 preguntas frecuentes, visibles como bloque desplegable bajo algunos problemas clínicos y cirugías. Además se publican como datos estructurados (`FAQPage`) y en `llms.txt`, por lo que buscadores y asistentes de IA pueden citarlas textualmente.

Se conservaron solo respuestas que repiten lo que el sitio ya dice o que son de conocimiento general. Se descartaron, a la espera de revisión médica, las que incluían cifras, nombres de fármacos, exámenes, indicaciones quirúrgicas o promesas de resultado. Si el equipo quiere sumar preguntas sobre esos temas, se agregan en `src/data/content.tsx`.

### Cirugía de endometriosis

- [ ] **¿Cómo es la recuperación?**  
  La cirugía se realiza por laparoscopía (mínima invasión), lo que reduce el dolor posoperatorio y acorta la recuperación. El tiempo exacto depende de la extensión de la enfermedad; la prehabilitación y la kinesiología de piso pélvico posterior ayudan a sostener el resultado.

### Histerectomía (remoción del útero)

- [ ] **¿La histerectomía produce menopausia?**  
  No, si se conservan los ovarios. Sacar el útero detiene las menstruaciones, pero la función hormonal depende de los ovarios. Siempre que es posible, los conservamos.
- [ ] **¿La histerectomía cura la endometriosis?**  
  No. La histerectomía resuelve problemas que nacen del útero, como la adenomiosis o los miomas, pero las lesiones de endometriosis están fuera del útero y requieren una resección específica.

### Cirugía de preservación uterina

- [ ] **¿Se puede tratar la adenomiosis sin sacar el útero?**  
  En casos seleccionados, sí: el tratamiento médico y la resección laparoscópica de la adenomiosis focal permiten conservar el útero.

### Miomas

- [ ] **¿Los miomas son cáncer?**  
  No. Los miomas son tumores benignos del músculo uterino y son muy frecuentes. Muchos no dan síntomas y solo requieren control.

### Adenomiosis

- [ ] **¿Cuál es la diferencia entre adenomiosis y endometriosis?**  
  En la adenomiosis el tejido similar al endometrio crece dentro de la pared muscular del útero; en la endometriosis crece fuera del útero. Pueden presentarse juntas y ambas causan dolor menstrual y pélvico.

### Dolor menstrual invalidante

- [ ] **¿Cuándo el dolor menstrual deja de ser normal?**  
  Cuando te obliga a faltar al colegio, la universidad o el trabajo, no mejora con analgésicos comunes, empeora con los años o se acompaña de dolor sexual, intestinal o urinario. Esos son motivos para consultar.

### Dolor pélvico persistente

- [ ] **¿Por qué el tratamiento del dolor pélvico es multidisciplinario?**  
  Porque el dolor persistente suele tener varios mecanismos a la vez: lesiones como la endometriosis, tensión del piso pélvico, sensibilización del sistema nervioso y factores vesicales o intestinales. Tratar solo uno rara vez basta; por eso combinamos ginecología, kinesiología, manejo del dolor, psicología y nutrición.
- [ ] **¿Qué es la sensibilización del dolor?**  
  Cuando el dolor se mantiene en el tiempo, el sistema nervioso puede volverse más sensible y amplificar las señales de dolor, incluso después de tratar la causa inicial. Reconocerlo permite sumar tratamientos específicos para ese mecanismo.

### Dolor en actividad sexual

- [ ] **¿Es normal sentir dolor durante las relaciones sexuales?**  
  No. El dolor durante o después del sexo (dispareunia) es frecuente, pero no es normal y tiene tratamiento. Consultar es el primer paso.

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

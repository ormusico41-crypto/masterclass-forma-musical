# Masterclass Interactiva: La Arquitectura de la Música
## Colegio CIEDI — Masterclass de Música • Prof. Orlando Gómez Alonso

Aplicación web interactiva (Single-Page Application) diseñada para la masterclass de **Forma Musical: El Plano Arquitectónico del Sonido**, impartida por el docente **Orlando Gómez Alonso** para estudiantes de los diferentes niveles de bachillerato.

---

## 📁 Archivos en tu Carpeta Oficial

* `index.html`: Estructura semántica de la SPA con el encabezado institucional CIEDI, autoría del profesor Orlando Gómez Alonso, navegación reactiva entre las 3 vistas, componentes interactivos y certificados imprimibles.
* `styles.css`: Sistema de diseño con paleta institucional CIEDI (Azul Naval, Oro Cálido, Esmeralda, Ámbar y Carmesí), micro-interacciones, efectos glassmorphism, animaciones de gamificación (`animate-shake`, `animate-success`, `confetti-piece`) y estilos optimizados de exportación e impresión (`@media print`).
* `app.js`: Lógica completa de la aplicación:
  - `SoundEffectsManager`: Sintetizador en tiempo real basado en la **Web Audio API** (sin dependencias de audio externas).
  - Banco oficial de las 20 preguntas con retroalimentación pedagógica detallada.
  - Motor de registro flexible con campo de texto libre para cualquier curso/grado de bachillerato.
  - Generador dinámico de Tarjetas de Calificación (Verde, Amarilla, Roja).
  - Motor de descarga directa de PDF institucional con `html2pdf.js`.
* `Parámetros para la masterclass de forma musical.docx`: Documento original con las especificaciones pedagógicas.

---

## 🏛️ Vistas Principales

### 1. Centro Teórico & Jerarquía Sintáctica
* **Docente**: Orlando Gómez Alonso
* **Unidad 1 (Pirámide Sintáctica)**: Motivo ➔ Semifrase (Inciso) ➔ Frase ➔ Período ➔ Sección ➔ Movimiento ➔ Obra.
* **Unidad 2 (Anatomía del Motivo - Julio Bas)**: Dinámica del **Dar** (peso/reposo en tiempo fuerte) y el **Alzar** (impulso/levare en tiempo débil), con simulador interactivo de compensación de fuerzas y síntesis auditiva.
* **Unidad 3 (Ataque y Desinencia)**: Motivos téticos, anacrúsicos y acéfalos con reproductor de ejemplos sintetizados; desinencias masculinas (conclusivas) y femeninas (suspensivas).
* **Unidad 4 (Anatomía de la Canción Popular)**: Intro, Verso, Precoro (build), Coro (hook), Puente (*Steg*) y Outro.

### 2. Laboratorio de Escucha y Análisis Visual (6 Formas Musicales Oficiales)
Tarjetas interactivas con esquemas arquitectónicos de bloques coloreados, videos interactivos y botones de acceso directo:
1. **Forma Estrófica (`AAA...`)**: [DEI forma Musical A A A (con partitura)](https://www.youtube.com/watch?v=fhUP8n6b3dc) (`fhUP8n6b3dc`)
2. **Forma Binaria (`A - B`)**: [Forma Binaria con Partitura (Rodrigo Cerda)](https://www.youtube.com/watch?v=ikolMzoG4wQ) (`ikolMzoG4wQ`)
3. **Forma Ternaria (`A - B - A`)**: [Forma Ternaria (Mara69)](https://www.youtube.com/watch?v=CKigV11aU64) (`CKigV11aU64`)
4. **Formulario AABA (`A - A - B - A` / 32 compases)**: [The Beatles: From Me to You (Swing this Music)](https://www.youtube.com/watch?v=hMQkhLL0Z5s) (`hMQkhLL0Z5s`)
5. **Rondó Clásico (`ABACADA`)**: [Forma Rondó (Tierrablanca Con Puntillo)](https://www.youtube.com/watch?v=k86WzAAqrmk) (`k86WzAAqrmk`)
6. **Forma Sonata (`Exposición - Desarrollo - Reexposición`)**: [La forma de sonata y sus conceptos clave (Rafael Fernández de Larrinoa)](https://www.youtube.com/watch?v=esPDnZvhnzs) (`esPDnZvhnzs`)

### 3. Zona de Evaluación Gamificada
* **Registro Flexible**: Nombre del estudiante, curso/grado en texto libre (p. ej. 10°, 11°, 9A, etc.) y reflexión conceptual.
* **Quiz de 20 Preguntas**: Una pregunta a la vez con barra de progreso reactiva.
* **Efectos de Gamificación**:
  - Acierto: Efecto elástico verde (`success-pop`) + arpegio ascendente C6-E6-G6.
  - Error: Vibración física roja (`shake`) + zumbido de error en onda de sierra.
* **Triada de Tarjetas de Calificación**:
  - 🟢 **Tarjeta Verde (70 a 100 pts)**: Dominio Sobresaliente (*Arquitecto del Sonido*) + Fanfarria Mayor + Lluvia de confeti.
  - 🟡 **Tarjeta Amarilla (51 a 69 pts)**: En Desarrollo (*Compensando Fuerzas*) + Acorde de advertencia/reintento.
  - 🔴 **Tarjeta Roja (≤ 50 pts)**: Requiere Revisión + Recomendaciones de repaso.
* **Exportación y Descarga de PDF**:
  - Botón **`📥 Descargar Reporte en PDF`**: Descarga automática del archivo PDF oficial membretado (`Reporte_Forma_Musical_CIEDI_[Nombre].pdf`).
  - Botón **`🖨️ Imprimir / Vista Previa`**: Dispara la impresión nativa o guardado en PDF de alta fidelidad.

---

## 🚀 Cómo Ejecutar la Aplicación

Simplemente abre el archivo `index.html` en tu navegador web favorito (Google Chrome, Safari, Microsoft Edge o Firefox) o sírvelo localmente con cualquier servidor HTTP local.

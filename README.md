# ContentLab
Plataforma web de organización estratégica, planificación, producción y análisis de contenido digital multimarca.

## Estado actual del proyecto (v0.2)

- **Fase actual:** Redefinición funcional **v0.2** sobre la base modular en **HTML, CSS y JavaScript puro** (sin dependencias ni servicios externos), operativa al abrir directamente `index.html`.
- **Ubicación local:** `/Users/carlota/Documents/ContentLab`
- **Marcas iniciales configuradas:** **Dietética Lara** y **CH.YORIS**, con espacios de trabajo independientes por `brandId`.

## Definición funcional y módulos

La aplicación centraliza todo el flujo de gestión de contenidos en redes sociales (la generación asistida con IA se realiza en herramientas externas como ChatGPT):

- **Inicio (`#inicio`):** Panel de control general de la marca activa (resumen operativo calculado desde el estado compartido del workspace, próximas publicaciones, actividad reciente y accesos rápidos).
- **Estrategia:**
  - **Plan estratégico (`#estrategia`):** Espacio editable con identidad de marca, misión/visión/valores, público objetivo, objetivos de comunicación y crecimiento, posicionamiento, tono, canales, frecuencia, identidad visual, competencia, referentes, documentación/enlaces y observaciones.
  - **Pilares de contenido (`#pilares`):** Gestión de pilares temáticos por marca (nombre, descripción, objetivo, temáticas relacionadas, color identificativo y observaciones) vinculables a ideas y publicaciones.
- **Creación y producción:**
  - **Banco de ideas (`#ideas`):** Recopilación de propuestas e inspiración con acción futura **«Pasar a producción»** sin duplicar datos.
  - **Tablero de producción (`#tablero`):** Centro operativo tipo Kanban con 8 estados iniciales (*Idea seleccionada*, *Guion en desarrollo*, *Pendiente de grabar*, *Grabado*, *En edición*, *Preparado*, *Programado*, *Publicado*), ficha completa editable y archivo integrado de publicaciones finalizadas.
  - **Calendario editorial (`#calendario`):** Vistas mensual, semanal y lista sincronizadas en tiempo real con el Tablero sobre una única fuente de datos.
- **Rendimiento:**
  - **Análisis y aprendizaje (`#analisis`):** Informes semanales/mensuales manuales, métricas, rendimiento por formato y pilar, conclusiones y preparación futura para informes de Metricool y Muse.
- **Administración:**
  - **Gestión de marcas (`#marcas`):** Cambio entre marcas y base para crear, editar y archivar marcas manteniendo el aislamiento de datos.

## Decisiones técnicas y de almacenamiento

1. **Sin dependencias externas en v0.2:** HTML + CSS + JavaScript modular (`window.ContentLab`) compatible con apertura directa (`file://`).
2. **Base de conexión interna:** `ContentLab.store` mantiene espacios de trabajo aislados por marca (`workspacesByBrand`) y selectores derivados (como `getBrandDashboardSummary(brandId)`) para evitar duplicidades entre módulos.
3. **Propuesta de persistencia (pendiente de aprobación):**
   - **IndexedDB** como almacenamiento local principal (sin servidor remoto ni costes) + `localStorage` para preferencias de interfaz.
   - Colección única `publications` compartida por *Inicio*, *Tablero de producción*, *Calendario editorial* y *Archivo*.
   - Función de **Exportar / Importar JSON** como copia de seguridad local portable.

## Hoja de ruta

1. **Paso actual (v0.2) — Base estructural:** Menú lateral reorganizado, 2 marcas iniciales, nuevos apartados incorporados y base de conexión interna entre módulos. *(Completado, pendiente de validación visual).*
2. **Siguiente paso — Capa de persistencia:** Implementar el repositorio único local (`IndexedDB` + respaldo JSON) tras su aprobación.
3. **Desarrollo progresivo por módulos (uno a uno con validación):**
   - Gestión de marcas (crear, editar, logotipo/color, archivar).
   - Plan estratégico (edición y guardado por marca).
   - Pilares de contenido (CRUD completo y definición aprobada por marca).
   - Banco de ideas + acción «Pasar a producción».
   - Tablero de producción Kanban + ficha completa + archivo de publicaciones.
   - Calendario editorial (mensual, semanal, lista y filtros conectados al Tablero).
   - Análisis y aprendizaje (registro manual de informes y métricas).

## Cómo abrir la aplicación

Abre directamente `index.html` en cualquier navegador moderno (doble clic en Finder o arrastrar al navegador).

## Estructura del proyecto

- `index.html`: Documento principal y shell de la aplicación.
- `css/tokens.css`: Variables provisionales de diseño (colores, tipografía, espaciado).
- `css/layout.css`: Estructura general, barra lateral, barra superior y comportamiento responsive.
- `css/components.css`: Selector de marcas, tarjetas, navegación, resumen operativo y bloques base de módulos.
- `js/data/brands.js`: Marcas iniciales (*Dietética Lara* y *CH.YORIS*), grupos de navegación, rutas y definiciones base.
- `js/state/store.js`: Estado global, espacios de trabajo aislados por marca, selectores derivados y utilidades de UI.
- `js/views/`: Pantallas independientes (`homeView.js`, `strategyView.js`, `pillarsView.js`, `ideasView.js`, `boardView.js`, `calendarView.js`, `analyticsView.js`, `brandsView.js`).
- `js/app.js`: Enrutamiento por hash, menú lateral agrupado, selector de marcas y renderizado principal.

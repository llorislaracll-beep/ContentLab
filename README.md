# ContentLab
Plataforma web privada de organización estratégica, planificación, producción y análisis de contenido digital multimarca, con sincronización en la nube para uso multidispositivo.

## Estado actual del proyecto

- **Versión base actual:** Estructura modular **v0.2** en HTML, CSS y JavaScript puro, operativa en local al abrir `index.html`.
- **Punto de recuperación Git:** Commit local `e5630e2` en rama `main` (`/Users/carlota/Documents/ContentLab`).
- **Almacenamiento actual:** Únicamente la preferencia de marca activa (`content_lab_active_brand`) se guarda en `localStorage`; los espacios de trabajo (`workspacesByBrand`) viven en memoria. No se llegó a implementar IndexedDB.
- **Cambio de dirección aprobado:** Content Lab pasa de ser una aplicación exclusivamente local a una **aplicación web privada en la nube**, accesible desde MacBook, iPhone y otros ordenadores, para **una única usuaria autorizada inicialmente** (sin registro público).

## Definición funcional y módulos

La aplicación centraliza el trabajo de gestión de contenidos en redes sociales (la creación asistida con IA se realiza externamente en herramientas como ChatGPT):

- **Inicio (`#inicio`):** Panel de control general de la marca activa (resumen operativo, próximas publicaciones, actividad reciente y accesos rápidos).
- **Estrategia:**
  - **Plan estratégico (`#estrategia`):** Información estratégica editable de la marca.
  - **Pilares de contenido (`#pilares`):** Gestión de pilares temáticos vinculables a ideas y publicaciones.
- **Creación y producción:**
  - **Banco de ideas (`#ideas`):** Captura de propuestas e inspiración con acción «Pasar a producción» sin duplicar datos.
  - **Tablero de producción (`#tablero`):** Centro operativo tipo Kanban con 8 estados iniciales (*Idea seleccionada*, *Guion en desarrollo*, *Pendiente de grabar*, *Grabado*, *En edición*, *Preparado*, *Programado*, *Publicado*), ficha editable y archivo integrado de publicaciones finalizadas.
  - **Calendario editorial (`#calendario`):** Vistas mensual, semanal y lista sincronizadas con la misma fuente de datos del Tablero.
- **Rendimiento:**
  - **Análisis y aprendizaje (`#analisis`):** Informes semanales/mensuales manuales, métricas, aprendizajes y soporte futuro para informes de Metricool y Muse.
- **Administración:**
  - **Gestión de marcas (`#marcas`):** Administración independiente de **Dietética Lara**, **CH.YORIS** y futuras marcas.

## Arquitectura objetivo en la nube (propuesta pendiente de aprobación)

- **Repositorio privado:** GitHub (repositorio privado existente).
- **Alojamiento web (HTTPS):** **Cloudflare Pages** (plan Free compatible con uso profesional/comercial, ancho de banda estático ilimitado y 500 builds/mes). *Vercel Hobby queda descartado para capa gratuita al prohibir uso comercial.*
- **Backend, Auth, Base de Datos y Archivos:** **Supabase** (PostgreSQL + Auth privado sin registro público + Storage para logotipos, imágenes de referencia y documentos + políticas **Row Level Security / RLS** por usuario y marca).
- **Recursos multimedia pesados:** Vídeos originales mediante enlaces externos (Google Drive u otras plataformas) para optimizar el almacenamiento gratuito (1 GB en Supabase Free).
- **Respaldo:** Exportación/importación de copias de seguridad en JSON.

## Hoja de ruta técnica (en la nube)

1. **Fase 0 — Preparación de cuentas y entorno:** Crear proyecto en Supabase, configurar Auth privado (usuaria única sin registro público) y conectar despliegue privado en Cloudflare Pages desde GitHub.
2. **Fase 1 — Esquema de datos y seguridad (RLS):** Crear tablas en PostgreSQL (`brands`, `strategic_plans`, `content_pillars`, `ideas`, `publications`, `analytics_reports`) y buckets privados en Storage protegidos por RLS.
3. **Fase 2 — Capa de conexión y acceso privado:** Incorporar pantalla de inicio de sesión, cliente Supabase en el frontend con clave pública (`anon`/`publishable`) y adaptación del repositorio de datos (`store.js`) manteniendo la apertura y diseño modular.
4. **Fase 3 — Módulos operativos sincronizados (uno a uno):**
   - Gestión de marcas.
   - Plan estratégico y Pilares de contenido.
   - Banco de ideas + «Pasar a producción».
   - Tablero de producción Kanban + Archivo + Calendario editorial (fuente única).
   - Análisis y aprendizaje + exportación/recuperación de datos JSON + refinamiento móvil (iPhone).

## Cómo abrir la versión actual (v0.2)

Abre directamente `index.html` en cualquier navegador moderno (doble clic en Finder o arrastrar al navegador).

## Estructura del proyecto

- `index.html`: Documento principal y shell de la aplicación.
- `css/tokens.css`, `css/layout.css`, `css/components.css`: Estilos minimalistas y responsive.
- `js/data/brands.js`: Marcas iniciales (*Dietética Lara*, *CH.YORIS*), rutas y definiciones base.
- `js/state/store.js`: Estado global, espacios de trabajo por marca y selectores derivados.
- `js/views/`: Pantallas independientes (`homeView.js`, `strategyView.js`, `pillarsView.js`, `ideasView.js`, `boardView.js`, `calendarView.js`, `analyticsView.js`, `brandsView.js`).
- `js/app.js`: Enrutamiento por hash, menú lateral agrupado y selector de marcas.

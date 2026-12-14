# ContentLab
Plataforma inteligente de gestión, planificación y creación de contenidos multimarca.

## Estado actual del proyecto

- **Fase completada:** Estructura base modular en **HTML, CSS y JavaScript puro** (sin dependencias externas), operativa al abrir directamente `index.html`.
- **Ubicación local:** `/Users/carlota/Documents/ContentLab`
- **Funcionalidad disponible actualmente:**
  - Shell principal responsive (prioridad escritorio) con menú lateral colapsable en móvil y barra superior contextual.
  - Selector de marca activa con tres marcas de ejemplo: **Dietética Lara**, **VIBILINE** y **CH.YORIS**.
  - Navegación funcional por hash entre **Inicio** y las pantallas base independientes de cada módulo:
    - Gestión multimarca (`#marcas`)
    - Perfil estratégico de marca (`#perfil`)
    - Banco de ideas e inspiración (`#ideas`)
    - Estudio creativo con IA (`#estudio`)
    - Calendario editorial (`#calendario`)
    - Tablero de producción (`#tablero`)

## Decisiones tomadas

1. **Metodología incremental:** Construir y validar primero la aplicación en HTML, CSS y JS puro sin dependencias externas antes de introducir herramientas o servicios externos.
2. **Arquitectura objetivo futura:** Cuando se pase a la versión productiva en la nube se contempla React + TypeScript + Tailwind CSS, Supabase (PostgreSQL, Auth, Storage y Supabase Edge Functions para IA con Gemini de forma segura y multi-proveedor) y despliegue en Cloudflare Pages.
3. **Tablero de producción flexible:** Arquitectura prevista con estados personalizables por marca y adaptables por formato. Estados iniciales definidos: *Idea*, *En desarrollo*, *Pendiente de grabación o diseño*, *En edición*, *Pendiente de aprobación*, *Listo para publicar*, *Programado* y *Publicado*.
4. **Perfil estratégico ampliado:** Contempla identidad de marca, identidad visual, voz y tono, público objetivo, buyer persona, propuesta de valor, posicionamiento, productos y servicios, objetivos de marketing, pilares de contenido, referentes, directrices de comunicación y documentación estratégica preparada para alimentar futuras generaciones de IA.
5. **Identidad visual provisional:** Diseño limpio, minimalista y editorial mientras se define la identidad visual definitiva.

## Tareas pendientes

- [ ] Revisar visualmente `index.html` en el navegador y validar la estructura base y navegación.
- [ ] Definir el primer módulo funcional a desarrollar de forma incremental (por ejemplo, Gestión multimarca o Perfil estratégico con persistencia local).
- [ ] Definir la identidad visual definitiva (paleta, tipografía y estilo final).
- [ ] Desarrollar progresivamente cada módulo: Perfil estratégico, Banco de ideas, Tablero de producción, Calendario editorial y Estudio creativo con IA.
- [ ] En fases posteriores, configurar servicios externos (Supabase, Edge Functions con Gemini y despliegue en Cloudflare Pages).

## Cómo abrir la aplicación

Abre directamente `index.html` en cualquier navegador moderno (doble clic en Finder o arrastrar al navegador).

## Estructura del proyecto

- `index.html`: Documento principal y shell de la aplicación.
- `css/tokens.css`: Variables provisionales de diseño (colores, tipografía, espaciado).
- `css/layout.css`: Estructura general, barra lateral, barra superior y comportamiento responsive.
- `css/components.css`: Selector de marcas, tarjetas, navegación y bloques base de módulos.
- `js/data/brands.js`: Datos provisionales de marcas (*Dietética Lara*, *VIBILINE*, *CH.YORIS*) y definición de rutas/módulos.
- `js/state/store.js`: Estado global ligero y utilidades compartidas de interfaz.
- `js/views/`: Pantallas independientes para *Inicio*, *Gestión multimarca*, *Perfil estratégico*, *Banco de ideas*, *Estudio creativo IA*, *Calendario editorial* y *Tablero de producción*.
- `js/app.js`: Enrutamiento por hash, selector de marcas y renderizado principal.

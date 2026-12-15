(function (global) {
  const ContentLab = (global.ContentLab = global.ContentLab || {});

  ContentLab.data = {
    brands: [
      {
        id: 'dietetica-lara',
        name: 'Dietética Lara',
        initials: 'DL',
        color: '#3D6B52',
        sector: 'Salud, nutrición y bienestar',
        description:
          'Espacio de trabajo independiente para la estrategia editorial, planificación y análisis de contenidos de Dietética Lara.'
      },
      {
        id: 'ch-yoris',
        name: 'CH.YORIS',
        initials: 'CY',
        color: '#7C4D3A',
        sector: 'Moda y dirección creativa',
        description:
          'Espacio de trabajo independiente para la estrategia, producción y planificación de contenidos de CH.YORIS.'
      }
    ],

    navGroups: [
      { id: 'inicio', label: 'Inicio' },
      { id: 'estrategia', label: 'Estrategia' },
      { id: 'creacion', label: 'Creación y producción' },
      { id: 'rendimiento', label: 'Rendimiento' },
      { id: 'administracion', label: 'Administración' }
    ],

    routes: [
      {
        id: 'inicio',
        label: 'Inicio',
        group: 'inicio',
        description:
          'Panel de control general de la marca activa con resumen operativo y accesos rápidos.',
        icon: 'home'
      },
      {
        id: 'estrategia',
        label: 'Plan estratégico',
        group: 'estrategia',
        description:
          'Espacio editable para centralizar identidad, posicionamiento, objetivos, canales y referencias de marca.',
        icon: 'compass'
      },
      {
        id: 'pilares',
        label: 'Pilares de contenido',
        group: 'estrategia',
        description:
          'Definición y organización de los pilares temáticos que se vincularán con ideas y publicaciones.',
        icon: 'bookmark'
      },
      {
        id: 'ideas',
        label: 'Banco de ideas',
        group: 'creacion',
        description:
          'Recopilación de inspiración y propuestas todavía no desarrolladas, listas para pasar a producción.',
        icon: 'lightbulb'
      },
      {
        id: 'tablero',
        label: 'Tablero de producción',
        group: 'creacion',
        description:
          'Centro operativo tipo Kanban para gestionar publicaciones desde la idea hasta su archivo final.',
        icon: 'columns'
      },
      {
        id: 'calendario',
        label: 'Calendario editorial',
        group: 'creacion',
        description:
          'Visualización temporal sincronizada con las fichas del tablero de producción.',
        icon: 'calendar'
      },
      {
        id: 'analisis',
        label: 'Análisis y aprendizaje',
        group: 'rendimiento',
        description:
          'Registro de resultados semanales y mensuales, conclusiones y oportunidades de mejora.',
        icon: 'chart'
      },
      {
        id: 'marcas',
        label: 'Gestión de marcas',
        group: 'administracion',
        description:
          'Administración de marcas, identidad básica, color identificativo y archivo de espacios de trabajo.',
        icon: 'layers'
      }
    ],

    strategyFields: [
      { title: 'Identidad de marca', summary: 'Esencia, propósito y personalidad diferencial de la marca.' },
      { title: 'Misión, visión y valores', summary: 'Principios rectores y dirección a largo plazo.' },
      { title: 'Público objetivo', summary: 'Segmentos principales, necesidades y contexto.' },
      { title: 'Objetivos de comunicación', summary: 'Qué busca transmitir y lograr cada mensaje.' },
      { title: 'Objetivos de crecimiento', summary: 'Metas de alcance, comunidad y negocio.' },
      { title: 'Posicionamiento', summary: 'Lugar que ocupa la marca frente a su categoría.' },
      { title: 'Tono de comunicación', summary: 'Registro verbal, estilo y matices editoriales.' },
      { title: 'Canales de comunicación', summary: 'Redes sociales y plataformas prioritarias.' },
      { title: 'Frecuencia de publicación', summary: 'Cadencia prevista por canal y formato.' },
      { title: 'Identidad visual', summary: 'Paleta, tipografía y criterios gráficos aplicables.' },
      { title: 'Competencia', summary: 'Marcas comparables y enfoque diferencial.' },
      { title: 'Referentes', summary: 'Cuentas, formatos y estilos de inspiración.' },
      { title: 'Documentación y enlaces externos', summary: 'Carpetas, documentos guía y recursos externos.' },
      { title: 'Observaciones estratégicas', summary: 'Notas operativas y acuerdos clave de marca.' }
    ],

    pillarFields: [
      { title: 'Nombre', summary: 'Identificador claro y breve del pilar temático.' },
      { title: 'Descripción', summary: 'Enfoque editorial y alcance del pilar.' },
      { title: 'Objetivo', summary: 'Propósito estratégico que cumple dentro de la marca.' },
      { title: 'Temáticas relacionadas', summary: 'Subtemas, ángulos y líneas recurrentes.' },
      { title: 'Color identificativo', summary: 'Etiqueta visual para identificarlo en ideas y calendario.' },
      { title: 'Observaciones', summary: 'Notas de uso, frecuencia recomendada o criterios.' }
    ],

    ideaFields: [
      { title: 'Título', summary: 'Nombre breve para identificar rápidamente la propuesta.' },
      { title: 'Descripción', summary: 'Desarrollo inicial del concepto o ángulo.' },
      { title: 'Pilar de contenido', summary: 'Vinculación con los pilares aprobados de la marca.' },
      { title: 'Formato previsto', summary: 'Reel, carrusel, post, story u otro formato.' },
      { title: 'Plataforma', summary: 'Canal principal al que va orientada la idea.' },
      { title: 'Objetivo', summary: 'Finalidad prevista (educar, inspirar, convertir, etc.).' },
      { title: 'Enlaces de referencia', summary: 'URLs de inspiración o contenido externo.' },
      { title: 'Referencias visuales', summary: 'Notas o recursos visuales de apoyo.' },
      { title: 'Prioridad', summary: 'Nivel de urgencia o relevancia editorial.' },
      { title: 'Fecha de creación', summary: 'Registro temporal de captura de la idea.' },
      { title: 'Observaciones', summary: 'Anotaciones adicionales antes de producir.' }
    ],

    boardStatuses: [
      'Idea seleccionada',
      'Guion en desarrollo',
      'Pendiente de grabar',
      'Grabado',
      'En edición',
      'Preparado',
      'Programado',
      'Publicado'
    ],

    publicationFields: [
      'Título',
      'Descripción',
      'Pilar de contenido',
      'Objetivo',
      'Plataforma',
      'Formato',
      'Estado de producción',
      'Referencias',
      'Hook',
      'Guion',
      'Plan de grabación',
      'Indicaciones de edición',
      'Portada',
      'Copy',
      'CTA',
      'Hashtags',
      'Fecha y hora de publicación',
      'Enlaces externos (Canva, CapCut, Drive...)',
      'Observaciones'
    ],

    analyticsBlocks: [
      {
        title: 'Informes periódicos',
        summary: 'Seguimiento semanal y mensual por marca para comparar evolución.'
      },
      {
        title: 'Métricas principales',
        summary:
          'Crecimiento de seguidores, alcance, reproducciones, interacciones, guardados, compartidos y número de publicaciones.'
      },
      {
        title: 'Rendimiento por formato y pilar',
        summary: 'Lectura comparada según formato de contenido y pilar estratégico.'
      },
      {
        title: 'Contenidos destacados',
        summary: 'Registro de piezas con mejor respuesta para replicar aprendizajes.'
      },
      {
        title: 'Conclusiones y aprendizajes',
        summary: 'Síntesis cualitativa, oportunidades de crecimiento y acciones de mejora.'
      },
      {
        title: 'Importación futura',
        summary: 'Espacio preparado para incorporar en próximas fases informes de Metricool y Muse.'
      }
    ]
  };
})(window);

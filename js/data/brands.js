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
          'Espacio de trabajo para la estrategia editorial, educación nutricional y contenidos de producto de Dietética Lara.'
      },
      {
        id: 'vibiline',
        name: 'VIBILINE',
        initials: 'VB',
        color: '#2F4858',
        sector: 'Marca y estilo de vida',
        description:
          'Espacio de trabajo para la planificación creativa, campañas y comunicación digital de VIBILINE.'
      },
      {
        id: 'ch-yoris',
        name: 'CH.YORIS',
        initials: 'CY',
        color: '#7C4D3A',
        sector: 'Moda y dirección creativa',
        description:
          'Espacio de trabajo para el universo visual, lanzamientos y narrativa de marca de CH.YORIS.'
      }
    ],

    routes: [
      {
        id: 'inicio',
        label: 'Inicio',
        group: 'primary',
        description: 'Resumen general del espacio de trabajo y acceso directo a los módulos de la marca activa.',
        icon: 'home'
      },
      {
        id: 'perfil',
        label: 'Perfil estratégico',
        group: 'primary',
        description: 'Base estratégica, identidad, voz, audiencia y documentación de la marca.',
        icon: 'compass'
      },
      {
        id: 'ideas',
        label: 'Banco de ideas',
        group: 'primary',
        description: 'Captura y clasificación de ideas, referencias, enlaces y tendencias.',
        icon: 'lightbulb'
      },
      {
        id: 'estudio',
        label: 'Estudio creativo IA',
        group: 'primary',
        description: 'Generación asistida de propuestas, hooks, guiones, copies, carruseles y stories.',
        icon: 'sparkles'
      },
      {
        id: 'calendario',
        label: 'Calendario editorial',
        group: 'primary',
        description: 'Planificación temporal de contenidos por fecha, formato, plataforma y objetivo.',
        icon: 'calendar'
      },
      {
        id: 'tablero',
        label: 'Tablero de producción',
        group: 'primary',
        description: 'Seguimiento visual del estado de cada pieza desde la idea hasta su publicación.',
        icon: 'columns'
      },
      {
        id: 'marcas',
        label: 'Gestión multimarca',
        group: 'secondary',
        description: 'Administración de los espacios de trabajo independientes de cada marca.',
        icon: 'layers'
      }
    ],

    profileSections: [
      { title: 'Identidad de marca', summary: 'Propósito, misión, visión y valores esenciales.' },
      { title: 'Identidad visual', summary: 'Paleta, tipografías, logotipo y criterios gráficos.' },
      { title: 'Voz y tono', summary: 'Personalidad verbal, registro y matices de comunicación.' },
      { title: 'Público objetivo', summary: 'Segmentos principales, contexto y necesidades.' },
      { title: 'Buyer persona', summary: 'Arquetipos detallados, puntos de dolor y motivaciones.' },
      { title: 'Propuesta de valor', summary: 'Beneficio diferencial y promesa principal.' },
      { title: 'Posicionamiento', summary: 'Lugar que ocupa la marca frente a su mercado.' },
      { title: 'Productos y servicios', summary: 'Catálogo prioritario, líneas y ofertas clave.' },
      { title: 'Objetivos de marketing', summary: 'Metas de visibilidad, comunidad y conversión.' },
      { title: 'Pilares de contenido', summary: 'Ejes temáticos que estructuran la comunicación.' },
      { title: 'Referentes', summary: 'Cuentas, marcas y estilos de inspiración.' },
      { title: 'Directrices de comunicación', summary: 'Mensajes clave, límites y buenas prácticas.' },
      { title: 'Documentación estratégica', summary: 'Base preparada para adjuntar documentos de marca como contexto IA.' }
    ],

    boardStatuses: [
      'Idea',
      'En desarrollo',
      'Pendiente de grabación o diseño',
      'En edición',
      'Pendiente de aprobación',
      'Listo para publicar',
      'Programado',
      'Publicado'
    ]
  };
})(window);

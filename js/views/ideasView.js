(function (global) {
  const ContentLab = (global.ContentLab = global.ContentLab || {});
  ContentLab.views = ContentLab.views || {};

  ContentLab.views.ideas = function renderIdeasView(brand) {
    const esc = ContentLab.ui.escapeHtml;

    return `
      ${ContentLab.ui.renderViewHeader({
        kicker: `Banco de ideas · ${brand.name}`,
        title: 'Banco de ideas e inspiración',
        description:
          'Pantalla base del módulo de captura creativa para guardar ideas, enlaces, referentes y tendencias de la marca.'
      })}

      <section class="placeholder-panel">
        <div class="card-header-row">
          <div>
            <h3 class="card-title">Repositorio creativo de ${esc(brand.name)}</h3>
            <p class="card-text">
              En su fase de desarrollo incorporará captura rápida, clasificación por pilares, etiquetas, formato sugerido y paso directo a Estudio IA o Producción.
            </p>
          </div>
          <span class="badge">Pendiente de desarrollo</span>
        </div>

        <ul class="checklist-list">
          <li class="checklist-item">
            <strong>Captura rápida</strong>
            <span>Notas de idea, enlaces de inspiración y tendencias.</span>
          </li>
          <li class="checklist-item">
            <strong>Clasificación editorial</strong>
            <span>Asociación con pilares de contenido, formato y etiquetas.</span>
          </li>
          <li class="checklist-item">
            <strong>Conexión directa</strong>
            <span>Promoción de ideas hacia el Estudio IA o el Tablero.</span>
          </li>
        </ul>
      </section>
    `;
  };
})(window);

(function (global) {
  const ContentLab = (global.ContentLab = global.ContentLab || {});
  ContentLab.views = ContentLab.views || {};

  ContentLab.views.analisis = function renderAnalyticsView(brand) {
    const esc = ContentLab.ui.escapeHtml;
    const blocks = ContentLab.data.analyticsBlocks
      .map(
        (item) => `
          <li class="checklist-item">
            <strong>${esc(item.title)}</strong>
            <span>${esc(item.summary)}</span>
          </li>
        `
      )
      .join('');

    return `
      ${ContentLab.ui.renderViewHeader({
        kicker: `Rendimiento · ${brand.name}`,
        title: 'Análisis y aprendizaje',
        description:
          'Espacio para registrar resultados semanales y mensuales, detectar aprendizajes y definir acciones de mejora para la marca.'
      })}

      <section class="placeholder-panel">
        <div class="card-header-row">
          <div>
            <h3 class="card-title">Seguimiento de rendimiento de ${esc(brand.name)}</h3>
            <p class="card-text">
              Registro manual inicial preparado para almacenar en el futuro informes procedentes de Metricool y Muse sin conexiones automáticas todavía.
            </p>
          </div>
          <span class="badge">Base v0.2</span>
        </div>

        <ul class="checklist-list">
          ${blocks}
        </ul>
      </section>
    `;
  };
})(window);

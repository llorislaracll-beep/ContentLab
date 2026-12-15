(function (global) {
  const ContentLab = (global.ContentLab = global.ContentLab || {});
  ContentLab.views = ContentLab.views || {};

  ContentLab.views.estrategia = function renderStrategyView(brand) {
    const esc = ContentLab.ui.escapeHtml;
    const fields = ContentLab.data.strategyFields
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
        kicker: `Estrategia · ${brand.name}`,
        title: 'Plan estratégico',
        description:
          'Espacio editable para consultar y actualizar la base estratégica de la marca: identidad, público, objetivos, canales y referencias.'
      })}

      <section class="placeholder-panel">
        <div class="card-header-row">
          <div>
            <h3 class="card-title">Estructura del plan estratégico de ${esc(brand.name)}</h3>
            <p class="card-text">
              Apartados preparados para edición y consulta directa de la marca activa.
            </p>
          </div>
          <span class="badge">Base v0.2</span>
        </div>

        <ul class="checklist-list">
          ${fields}
        </ul>
      </section>
    `;
  };
})(window);

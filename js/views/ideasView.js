(function (global) {
  const ContentLab = (global.ContentLab = global.ContentLab || {});
  ContentLab.views = ContentLab.views || {};

  ContentLab.views.ideas = function renderIdeasView(brand) {
    const esc = ContentLab.ui.escapeHtml;
    const fields = ContentLab.data.ideaFields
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
        kicker: `Creación y producción · ${brand.name}`,
        title: 'Banco de ideas',
        description:
          'Espacio para recopilar inspiración y propuestas todavía no desarrolladas, con acción «Pasar a producción» conservando todos los datos.'
      })}

      <section class="placeholder-panel">
        <div class="card-header-row">
          <div>
            <h3 class="card-title">Ficha prevista para las ideas de ${esc(brand.name)}</h3>
            <p class="card-text">
              Cada idea podrá convertirse en una publicación del Tablero de producción sin volver a introducir datos manualmente.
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

(function (global) {
  const ContentLab = (global.ContentLab = global.ContentLab || {});
  ContentLab.views = ContentLab.views || {};

  ContentLab.views.pilares = function renderPillarsView(brand) {
    const esc = ContentLab.ui.escapeHtml;
    const fields = ContentLab.data.pillarFields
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
        title: 'Pilares de contenido',
        description:
          'Espacio dedicado a crear, editar, organizar y eliminar los pilares temáticos de cada marca para vincularlos con ideas y publicaciones.'
      })}

      <section class="placeholder-panel">
        <div class="card-header-row">
          <div>
            <h3 class="card-title">Sin pilares definitivos asignados para ${esc(brand.name)}</h3>
            <p class="card-text">
              Los pilares definitivos se crearán y aprobarán directamente para cada marca en la fase funcional de este módulo.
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

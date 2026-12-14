(function (global) {
  const ContentLab = (global.ContentLab = global.ContentLab || {});
  ContentLab.views = ContentLab.views || {};

  ContentLab.views.tablero = function renderBoardView(brand) {
    const esc = ContentLab.ui.escapeHtml;

    const statusColumns = ContentLab.data.boardStatuses
      .map(
        (status, index) => `
          <div class="board-column-stub">
            <div class="board-column-stub-head">
              <span class="board-column-stub-title">${esc(status)}</span>
              <span class="board-column-stub-order">0${index + 1}</span>
            </div>
            <span class="board-column-stub-note">Columna base preparada</span>
          </div>
        `
      )
      .join('');

    return `
      ${ContentLab.ui.renderViewHeader({
        kicker: `Tablero de producción · ${brand.name}`,
        title: 'Tablero de producción',
        description:
          'Pantalla base del módulo de seguimiento de contenidos desde la idea hasta su publicación, con estados personalizables por marca.'
      })}

      <section class="placeholder-panel" style="margin-bottom: 18px;">
        <div class="card-header-row" style="margin-bottom: 0;">
          <div>
            <h3 class="card-title">Flujo inicial previsto para ${esc(brand.name)}</h3>
            <p class="card-text">
              Estructura de los 8 estados iniciales definida para el desarrollo posterior del tablero y su adaptación por formato.
            </p>
          </div>
          <span class="badge">Pendiente de desarrollo</span>
        </div>
      </section>

      <section class="board-preview-strip" aria-label="Estados base del tablero">
        ${statusColumns}
      </section>
    `;
  };
})(window);

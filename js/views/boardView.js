(function (global) {
  const ContentLab = (global.ContentLab = global.ContentLab || {});
  ContentLab.views = ContentLab.views || {};

  ContentLab.views.tablero = function renderBoardView(brand) {
    const esc = ContentLab.ui.escapeHtml;
    const workspace = ContentLab.store.getBrandWorkspace(brand.id);

    const statusColumns = workspace.boardStatuses
      .map(
        (status, index) => `
          <div class="board-column-stub">
            <div class="board-column-stub-head">
              <span class="board-column-stub-title">${esc(status)}</span>
              <span class="board-column-stub-order">0${index + 1}</span>
            </div>
            <span class="board-column-stub-note">Columna preparada</span>
          </div>
        `
      )
      .join('');

    const publicationTags = ContentLab.data.publicationFields
      .map((field) => `<span class="tag-pill">${esc(field)}</span>`)
      .join('');

    return `
      ${ContentLab.ui.renderViewHeader({
        kicker: `Creación y producción · ${brand.name}`,
        title: 'Tablero de producción',
        description:
          'Centro operativo tipo Kanban para gestionar el estado de cada publicación, redactar o pegar textos externos y consultar el archivo final.'
      })}

      <section class="board-preview-strip" aria-label="Estados iniciales del tablero">
        ${statusColumns}
      </section>

      <div class="grid-2" style="margin-top: 18px;">
        <section class="placeholder-panel">
          <div class="card-header-row">
            <div>
              <h3 class="card-title">Ficha editable de publicación</h3>
              <p class="card-text">
                Campos previstos por publicación para ${esc(brand.name)}, vinculados en tiempo real con el Calendario editorial.
              </p>
            </div>
            <span class="badge">Base v0.2</span>
          </div>
          <div class="tag-pills">
            ${publicationTags}
          </div>
        </section>

        <section class="placeholder-panel">
          <div class="card-header-row">
            <div>
              <h3 class="card-title">Archivo de publicaciones</h3>
              <p class="card-text">
                Las publicaciones finalizadas permanecerán integradas en este módulo como archivo consultable de ${esc(brand.name)}.
              </p>
            </div>
            <span class="badge">Integrado</span>
          </div>
          <p class="empty-state-note">
            Los estados del flujo podrán personalizarse en futuras versiones según formato de contenido.
          </p>
        </section>
      </div>
    `;
  };
})(window);

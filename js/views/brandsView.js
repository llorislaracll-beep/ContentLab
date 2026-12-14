(function (global) {
  const ContentLab = (global.ContentLab = global.ContentLab || {});
  ContentLab.views = ContentLab.views || {};

  ContentLab.views.marcas = function renderBrandsView(activeBrand) {
    const esc = ContentLab.ui.escapeHtml;
    const brands = ContentLab.data.brands;

    const brandCards = brands
      .map((brand) => {
        const isCurrent = brand.id === activeBrand.id;
        return `
          <article class="card">
            <div class="card-header-row">
              <div class="brand-switcher-current">
                <span class="brand-avatar" style="background-color: ${esc(brand.color)}">
                  ${esc(brand.initials)}
                </span>
                <div>
                  <h3 class="card-title">${esc(brand.name)}</h3>
                  <span class="card-text">${esc(brand.sector)}</span>
                </div>
              </div>
              <span class="badge ${isCurrent ? 'badge-active' : ''}">
                ${isCurrent ? 'Activa' : 'Disponible'}
              </span>
            </div>

            <p class="card-text" style="margin-bottom: 16px;">${esc(brand.description)}</p>

            <button
              type="button"
              class="btn ${isCurrent ? '' : 'btn-primary'}"
              data-select-brand="${esc(brand.id)}"
              ${isCurrent ? 'disabled' : ''}
            >
              ${isCurrent ? 'Marca seleccionada' : 'Cambiar a esta marca'}
            </button>
          </article>
        `;
      })
      .join('');

    return `
      ${ContentLab.ui.renderViewHeader({
        kicker: 'Módulo · Gestión multimarca',
        title: 'Espacios de trabajo por marca',
        description:
          'Cada marca dispone de su propio espacio aislado. En fases posteriores aquí podrás crear, editar y archivar marcas.'
      })}

      <section class="grid-3" aria-label="Listado de marcas">
        ${brandCards}
      </section>
    `;
  };
})(window);

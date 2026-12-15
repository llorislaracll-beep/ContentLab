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
        kicker: 'Administración · Gestión de marcas',
        title: 'Gestión de marcas',
        description:
          'Administración de espacios independientes. Cada marca conserva de forma aislada su estrategia, ideas, producción y análisis.'
      })}

      <section class="grid-2" aria-label="Marcas disponibles">
        ${brandCards}
      </section>

      <section class="placeholder-panel" style="margin-top: 18px;">
        <div class="card-header-row">
          <div>
            <h3 class="card-title">Capacidades previstas del módulo</h3>
            <p class="card-text">
              En la fase funcional de administración se habilitarán acciones completas de gestión manteniendo el aislamiento de datos.
            </p>
          </div>
          <span class="badge">Base v0.2</span>
        </div>

        <ul class="checklist-list">
          <li class="checklist-item">
            <strong>Crear y editar marcas</strong>
            <span>Personalización de nombre, logotipo, color identificativo y descripción.</span>
          </li>
          <li class="checklist-item">
            <strong>Archivado seguro</strong>
            <span>Posibilidad de archivar marcas sin perder su historial editorial o analítico.</span>
          </li>
        </ul>
      </section>
    `;
  };
})(window);

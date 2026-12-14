(function (global) {
  const ContentLab = (global.ContentLab = global.ContentLab || {});
  ContentLab.views = ContentLab.views || {};

  ContentLab.views.inicio = function renderHomeView(brand) {
    const esc = ContentLab.ui.escapeHtml;
    const modules = ContentLab.data.routes.filter((route) => route.id !== 'inicio');

    const moduleCards = modules
      .map(
        (mod) => `
          <a href="#${esc(mod.id)}" class="card card-interactive" data-route="${esc(mod.id)}">
            <div class="card-header-row">
              <h3 class="card-title">${esc(mod.label)}</h3>
              <span class="badge">Módulo base</span>
            </div>
            <p class="card-text">${esc(mod.description)}</p>
          </a>
        `
      )
      .join('');

    return `
      ${ContentLab.ui.renderViewHeader({
        kicker: `Espacio activo · ${brand.name}`,
        title: `Inicio de ${brand.name}`,
        description:
          'Estructura general operativa. Selecciona una marca en la barra lateral o accede directamente a cualquiera de los módulos de trabajo.',
        actionsHtml: `<a href="#marcas" class="btn" data-route="marcas">Gestionar marcas</a>`
      })}

      <section class="hero-banner" aria-label="Resumen de marca activa">
        <div class="hero-brand-summary">
          <span class="brand-avatar hero-brand-avatar" style="background-color: ${esc(brand.color)}">
            ${esc(brand.initials)}
          </span>
          <div>
            <h3 class="card-title">${esc(brand.name)}</h3>
            <p class="card-text">${esc(brand.sector)} — ${esc(brand.description)}</p>
          </div>
        </div>
        <span class="badge badge-active">Espacio activo</span>
      </section>

      <h3 class="section-heading">Módulos disponibles</h3>
      <section class="grid-3" aria-label="Accesos a módulos">
        ${moduleCards}
      </section>
    `;
  };
})(window);

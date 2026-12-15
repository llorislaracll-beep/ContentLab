(function (global) {
  const ContentLab = (global.ContentLab = global.ContentLab || {});
  ContentLab.views = ContentLab.views || {};

  ContentLab.views.inicio = function renderHomeView(brand) {
    const esc = ContentLab.ui.escapeHtml;
    const summary = ContentLab.store.getBrandDashboardSummary(brand.id);
    const quickLinks = ContentLab.data.routes.filter((route) => route.id !== 'inicio');

    const summaryMetrics = [
      { label: 'Ideas guardadas', value: summary.ideasCount },
      { label: 'Contenidos en desarrollo', value: summary.inDevelopmentCount },
      { label: 'Pendientes de grabar', value: summary.pendingRecordingCount },
      { label: 'Pendientes de editar', value: summary.pendingEditingCount },
      { label: 'Contenidos preparados', value: summary.preparedCount },
      { label: 'Publicaciones programadas', value: summary.scheduledCount }
    ];

    const metricsHtml = summaryMetrics
      .map(
        (metric) => `
          <div class="metric-card">
            <span class="metric-label">${esc(metric.label)}</span>
            <strong class="metric-value">${esc(metric.value)}</strong>
          </div>
        `
      )
      .join('');

    const moduleCards = quickLinks
      .map(
        (mod) => `
          <a href="#${esc(mod.id)}" class="card card-interactive" data-route="${esc(mod.id)}">
            <div class="card-header-row">
              <h3 class="card-title">${esc(mod.label)}</h3>
              <span class="badge">Módulo</span>
            </div>
            <p class="card-text">${esc(mod.description)}</p>
          </a>
        `
      )
      .join('');

    return `
      ${ContentLab.ui.renderViewHeader({
        kicker: `Inicio · ${brand.name}`,
        title: `Panel general de ${brand.name}`,
        description:
          'Resumen centralizado del estado estratégico, creativo y editorial de la marca activa a partir de una única fuente de datos.',
        actionsHtml: `<a href="#marcas" class="btn" data-route="marcas">Gestión de marcas</a>`
      })}

      <section class="hero-banner" aria-label="Marca activa">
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

      <h3 class="section-heading">Resumen operativo</h3>
      <section class="summary-metrics-grid" aria-label="Resumen de contenidos">
        ${metricsHtml}
      </section>

      <div class="grid-2" style="margin-top: 16px;">
        <section class="card" aria-label="Próximas publicaciones">
          <div class="card-header-row">
            <h3 class="card-title">Próximas publicaciones</h3>
            <a href="#calendario" class="badge" data-route="calendario">Ver calendario</a>
          </div>
          <p class="empty-state-note">
            Se mostrará automáticamente desde el Tablero de producción y el Calendario editorial en la siguiente fase.
          </p>
        </section>

        <section class="card" aria-label="Actividad reciente">
          <div class="card-header-row">
            <h3 class="card-title">Actividad reciente</h3>
            <a href="#tablero" class="badge" data-route="tablero">Ir al tablero</a>
          </div>
          <p class="empty-state-note">
            Sin movimientos registrados todavía para ${esc(brand.name)}.
          </p>
        </section>
      </div>

      <h3 class="section-heading">Accesos rápidos</h3>
      <section class="grid-3" aria-label="Accesos a módulos">
        ${moduleCards}
      </section>
    `;
  };
})(window);

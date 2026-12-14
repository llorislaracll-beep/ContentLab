(function (global) {
  const ContentLab = (global.ContentLab = global.ContentLab || {});
  ContentLab.views = ContentLab.views || {};

  ContentLab.views.calendario = function renderCalendarView(brand) {
    const esc = ContentLab.ui.escapeHtml;

    return `
      ${ContentLab.ui.renderViewHeader({
        kicker: `Calendario editorial · ${brand.name}`,
        title: 'Calendario editorial',
        description:
          'Pantalla base del módulo de planificación temporal por fecha, formato, plataforma y objetivo.'
      })}

      <section class="placeholder-panel">
        <div class="card-header-row">
          <div>
            <h3 class="card-title">Planificación de ${esc(brand.name)}</h3>
            <p class="card-text">
              En su fase correspondiente mostrará la vista mensual y semanal sincronizada en tiempo real con las piezas del Tablero de Producción.
            </p>
          </div>
          <span class="badge">Pendiente de desarrollo</span>
        </div>

        <ul class="checklist-list">
          <li class="checklist-item">
            <strong>Vistas temporales</strong>
            <span>Planificación mensual y semanal por marca activa.</span>
          </li>
          <li class="checklist-item">
            <strong>Filtros estratégicos</strong>
            <span>Filtrado por plataforma, formato, pilar y estado.</span>
          </li>
          <li class="checklist-item">
            <strong>Sincronización única</strong>
            <span>Cada pieza mantiene coherencia entre calendario y tablero.</span>
          </li>
        </ul>
      </section>
    `;
  };
})(window);

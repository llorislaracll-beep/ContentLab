(function (global) {
  const ContentLab = (global.ContentLab = global.ContentLab || {});
  ContentLab.views = ContentLab.views || {};

  ContentLab.views.calendario = function renderCalendarView(brand) {
    const esc = ContentLab.ui.escapeHtml;

    return `
      ${ContentLab.ui.renderViewHeader({
        kicker: `Creación y producción · ${brand.name}`,
        title: 'Calendario editorial',
        description:
          'Visualización y gestión de publicaciones planificadas, conectada a una única fuente de datos con el Tablero de producción.'
      })}

      <section class="placeholder-panel">
        <div class="card-header-row">
          <div>
            <h3 class="card-title">Planificación editorial de ${esc(brand.name)}</h3>
            <p class="card-text">
              Cualquier cambio de fecha u hora desde el Calendario o el Tablero actualizará la misma ficha de publicación.
            </p>
          </div>
          <span class="badge">Base v0.2</span>
        </div>

        <ul class="checklist-list">
          <li class="checklist-item">
            <strong>Vistas de planificación</strong>
            <span>Vista mensual, vista semanal y vista en formato lista.</span>
          </li>
          <li class="checklist-item">
            <strong>Identificación visual</strong>
            <span>Distinción clara de formatos, pilares de contenido y estado de producción.</span>
          </li>
          <li class="checklist-item">
            <strong>Filtros y programación</strong>
            <span>Filtrado rápido con fecha y hora vinculadas a cada ficha del tablero.</span>
          </li>
        </ul>
      </section>
    `;
  };
})(window);

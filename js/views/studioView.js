(function (global) {
  const ContentLab = (global.ContentLab = global.ContentLab || {});
  ContentLab.views = ContentLab.views || {};

  ContentLab.views.estudio = function renderStudioView(brand) {
    const esc = ContentLab.ui.escapeHtml;

    return `
      ${ContentLab.ui.renderViewHeader({
        kicker: `Estudio creativo con IA · ${brand.name}`,
        title: 'Estudio creativo con IA',
        description:
          'Pantalla base del módulo de generación creativa asistida, contextualizada con el perfil estratégico de la marca.'
      })}

      <section class="placeholder-panel">
        <div class="card-header-row">
          <div>
            <h3 class="card-title">Asistente creativo para ${esc(brand.name)}</h3>
            <p class="card-text">
              En una fase posterior integrará la conexión segura con IA usando la identidad, tono y documentación de la marca activa.
            </p>
          </div>
          <span class="badge">Pendiente de desarrollo</span>
        </div>

        <ul class="checklist-list">
          <li class="checklist-item">
            <strong>Formatos de salida</strong>
            <span>Propuestas, hooks, guiones, copies, carruseles y stories.</span>
          </li>
          <li class="checklist-item">
            <strong>Contexto automático</strong>
            <span>Lectura del perfil estratégico e ideas vinculadas.</span>
          </li>
          <li class="checklist-item">
            <strong>Envío a flujo</strong>
            <span>Conversión directa de resultados en piezas de producción.</span>
          </li>
        </ul>
      </section>
    `;
  };
})(window);

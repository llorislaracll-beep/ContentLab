(function (global) {
  const ContentLab = (global.ContentLab = global.ContentLab || {});
  ContentLab.views = ContentLab.views || {};

  ContentLab.views.perfil = function renderProfileView(brand) {
    const esc = ContentLab.ui.escapeHtml;
    const sections = ContentLab.data.profileSections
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
        kicker: `Perfil estratégico · ${brand.name}`,
        title: 'Perfil estratégico de marca',
        description:
          'Pantalla base del módulo de estrategia. Centralizará la identidad, posicionamiento, audiencia, pilares y documentación de la marca.'
      })}

      <section class="placeholder-panel">
        <div class="card-header-row">
          <div>
            <h3 class="card-title">Bloques previstos para ${esc(brand.name)}</h3>
            <p class="card-text">
              Estructura preparada para desarrollarse de forma progresiva y nutrir el futuro Estudio Creativo con IA.
            </p>
          </div>
          <span class="badge">Pendiente de desarrollo</span>
        </div>

        <ul class="checklist-list">
          ${sections}
        </ul>
      </section>
    `;
  };
})(window);

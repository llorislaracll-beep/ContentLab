(function (global) {
  const ContentLab = (global.ContentLab = global.ContentLab || {});

  const ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"></path><path d="M5 9.5V20h14V9.5"></path></svg>',
    compass:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"></polygon></svg>',
    bookmark:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12v17l-6-4-6 4V4z"></path></svg>',
    lightbulb:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"></path><path d="M10 21h4"></path><path d="M12 3a6 6 0 0 0-3.5 10.9c.7.5 1.1 1.3 1.2 2.1h4.6c.1-.8.5-1.6 1.2-2.1A6 6 0 0 0 12 3z"></path></svg>',
    calendar:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2"></rect><line x1="8" y1="2" x2="8" y2="6"></line><line x1="16" y1="2" x2="16" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>',
    columns:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="5" height="16" rx="1"></rect><rect x="10" y="4" width="5" height="12" rx="1"></rect><rect x="17" y="4" width="4" height="14" rx="1"></rect></svg>',
    chart:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="20" x2="20" y2="20"></line><rect x="6" y="12" width="3" height="8" rx="0.5"></rect><rect x="11" y="7" width="3" height="13" rx="0.5"></rect><rect x="16" y="10" width="3" height="10" rx="0.5"></rect></svg>',
    layers:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 3 3 8 12 13 21 8 12 3"></polygon><polyline points="3 12.5 12 17.5 21 12.5"></polyline><polyline points="3 17 12 22 21 17"></polyline></svg>'
  };

  function getRouteFromHash() {
    const raw = global.location.hash.replace(/^#\/?/, '').trim();
    return ContentLab.store.resolveRouteId(raw);
  }

  function navigateTo(routeId) {
    const target = ContentLab.store.resolveRouteId(routeId);
    if (global.location.hash !== `#${target}`) {
      global.location.hash = target;
    } else {
      ContentLab.store.setActiveRoute(target);
    }
  }

  function renderBrandSwitcher(state, activeBrand) {
    const esc = ContentLab.ui.escapeHtml;
    const container = document.getElementById('brand-switcher');
    if (!container) return;

    container.classList.toggle('is-open', state.isBrandMenuOpen);

    const optionsHtml = ContentLab.data.brands
      .map((brand) => {
        const isSelected = brand.id === activeBrand.id;
        return `
          <button
            type="button"
            class="brand-option ${isSelected ? 'is-active' : ''}"
            data-brand-option="${esc(brand.id)}"
            role="option"
            aria-selected="${isSelected ? 'true' : 'false'}"
          >
            <span class="brand-option-info">
              <span class="brand-avatar" style="background-color: ${esc(brand.color)}">${esc(brand.initials)}</span>
              <span class="brand-meta">
                <strong>${esc(brand.name)}</strong>
                <span>${esc(brand.sector)}</span>
              </span>
            </span>
            ${isSelected ? '<span class="brand-option-check" aria-hidden="true">✓</span>' : ''}
          </button>
        `;
      })
      .join('');

    container.innerHTML = `
      <button
        type="button"
        class="brand-switcher-trigger"
        aria-haspopup="listbox"
        aria-expanded="${state.isBrandMenuOpen ? 'true' : 'false'}"
        data-brand-trigger
      >
        <span class="brand-switcher-current">
          <span class="brand-avatar" style="background-color: ${esc(activeBrand.color)}">
            ${esc(activeBrand.initials)}
          </span>
          <span class="brand-meta">
            <strong>${esc(activeBrand.name)}</strong>
            <span>${esc(activeBrand.sector)}</span>
          </span>
        </span>
        <svg class="brand-chevron" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>

      <div class="brand-dropdown" role="listbox" aria-label="Seleccionar marca">
        ${optionsHtml}
        <div class="brand-dropdown-divider"></div>
        <a href="#marcas" class="brand-manage-link" data-route="marcas">
          ${ICONS.layers}
          <span>Gestión de marcas</span>
        </a>
      </div>
    `;
  }

  function renderSidebarNavigation(activeRoute) {
    const esc = ContentLab.ui.escapeHtml;
    const navEl = document.getElementById('sidebar-nav');
    if (!navEl) return;

    const groupsHtml = ContentLab.data.navGroups
      .map((group, groupIndex) => {
        const items = ContentLab.data.routes.filter((route) => route.group === group.id);
        if (!items.length) return '';

        const itemsHtml = items
          .map((route) => {
            const isActive = route.id === activeRoute;
            return `
              <li>
                <a
                  href="#${esc(route.id)}"
                  class="nav-link ${isActive ? 'is-active' : ''}"
                  data-route="${esc(route.id)}"
                  ${isActive ? 'aria-current="page"' : ''}
                >
                  ${ICONS[route.icon] || ''}
                  <span>${esc(route.label)}</span>
                </a>
              </li>
            `;
          })
          .join('');

        return `
          <span class="sidebar-section-label ${groupIndex > 0 ? 'nav-group-spacer' : ''}">
            ${esc(group.label)}
          </span>
          <ul class="nav-list">
            ${itemsHtml}
          </ul>
        `;
      })
      .join('');

    navEl.innerHTML = groupsHtml;
  }

  function renderTopbar(routeMeta, activeBrand) {
    const esc = ContentLab.ui.escapeHtml;
    const eyebrowEl = document.getElementById('topbar-eyebrow');
    const titleEl = document.getElementById('topbar-title');
    const pillEl = document.getElementById('topbar-brand-pill');

    if (eyebrowEl) {
      eyebrowEl.textContent = `Content Lab · ${activeBrand.name}`;
    }
    if (titleEl) {
      titleEl.textContent = routeMeta.label;
    }
    if (pillEl) {
      pillEl.innerHTML = `
        <span class="brand-dot" style="background-color: ${esc(activeBrand.color)}" aria-hidden="true"></span>
        <span>${esc(activeBrand.name)}</span>
      `;
    }
  }

  function renderSidebarDrawerState(state) {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const menuBtn = document.getElementById('mobile-menu-btn');

    if (sidebar) sidebar.classList.toggle('is-open', state.isMobileSidebarOpen);
    if (backdrop) backdrop.classList.toggle('is-open', state.isMobileSidebarOpen);
    if (menuBtn) menuBtn.setAttribute('aria-expanded', state.isMobileSidebarOpen ? 'true' : 'false');
  }

  function renderApp(state) {
    const activeBrand = ContentLab.store.getActiveBrand();
    const routeMeta = ContentLab.store.getRouteMeta(state.activeRoute);

    renderBrandSwitcher(state, activeBrand);
    renderSidebarNavigation(state.activeRoute);
    renderTopbar(routeMeta, activeBrand);
    renderSidebarDrawerState(state);

    const mainEl = document.getElementById('main-content');
    const renderer = ContentLab.views[state.activeRoute] || ContentLab.views.inicio;
    if (mainEl && typeof renderer === 'function') {
      mainEl.innerHTML = renderer(activeBrand);
    }

    document.title = `${routeMeta.label} · ${activeBrand.name} — Content Lab`;
  }

  function bindEvents() {
    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-brand-trigger]');
      if (trigger) {
        event.stopPropagation();
        ContentLab.store.toggleBrandMenu();
        return;
      }

      const brandOption = event.target.closest('[data-brand-option]');
      if (brandOption) {
        const brandId = brandOption.getAttribute('data-brand-option');
        ContentLab.store.setActiveBrand(brandId);
        return;
      }

      const brandSelectBtn = event.target.closest('[data-select-brand]');
      if (brandSelectBtn) {
        const brandId = brandSelectBtn.getAttribute('data-select-brand');
        ContentLab.store.setActiveBrand(brandId);
        return;
      }

      const routeLink = event.target.closest('[data-route]');
      if (routeLink) {
        event.preventDefault();
        const routeId = routeLink.getAttribute('data-route');
        navigateTo(routeId);
        return;
      }

      if (!event.target.closest('#brand-switcher') && ContentLab.store.getState().isBrandMenuOpen) {
        ContentLab.store.toggleBrandMenu(false);
      }
    });

    const menuBtn = document.getElementById('mobile-menu-btn');
    if (menuBtn) {
      menuBtn.addEventListener('click', () => ContentLab.store.toggleMobileSidebar());
    }

    const backdrop = document.getElementById('sidebar-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', () => ContentLab.store.toggleMobileSidebar(false));
    }

    global.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        const state = ContentLab.store.getState();
        if (state.isBrandMenuOpen) ContentLab.store.toggleBrandMenu(false);
        if (state.isMobileSidebarOpen) ContentLab.store.toggleMobileSidebar(false);
      }
    });

    global.addEventListener('hashchange', () => {
      ContentLab.store.setActiveRoute(getRouteFromHash());
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    ContentLab.store.subscribe(renderApp);
    bindEvents();

    const initialRoute = getRouteFromHash();
    if (!global.location.hash) {
      global.location.replace(`#${initialRoute}`);
    }
    ContentLab.store.setActiveRoute(initialRoute);
  });
})(window);

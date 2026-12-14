(function (global) {
  const ContentLab = (global.ContentLab = global.ContentLab || {});
  const STORAGE_BRAND_KEY = 'content_lab_active_brand';

  function readSavedBrandId() {
    try {
      return global.localStorage.getItem(STORAGE_BRAND_KEY);
    } catch (_) {
      return null;
    }
  }

  function persistBrandId(brandId) {
    try {
      global.localStorage.setItem(STORAGE_BRAND_KEY, brandId);
    } catch (_) {
      // Sin persistencia si el navegador restringe storage en file://
    }
  }

  const brands = ContentLab.data.brands;
  const savedBrandId = readSavedBrandId();
  const initialBrand = brands.some((b) => b.id === savedBrandId) ? savedBrandId : brands[0].id;

  const state = {
    activeBrandId: initialBrand,
    activeRoute: 'inicio',
    isBrandMenuOpen: false,
    isMobileSidebarOpen: false
  };

  const listeners = new Set();

  function notify() {
    listeners.forEach((listener) => listener(state));
  }

  ContentLab.store = {
    getState() {
      return state;
    },

    getActiveBrand() {
      return (
        ContentLab.data.brands.find((brand) => brand.id === state.activeBrandId) ||
        ContentLab.data.brands[0]
      );
    },

    getRouteMeta(routeId) {
      return (
        ContentLab.data.routes.find((route) => route.id === routeId) ||
        ContentLab.data.routes[0]
      );
    },

    setActiveBrand(brandId) {
      const exists = ContentLab.data.brands.some((brand) => brand.id === brandId);
      if (!exists || state.activeBrandId === brandId) {
        state.isBrandMenuOpen = false;
        notify();
        return;
      }
      state.activeBrandId = brandId;
      state.isBrandMenuOpen = false;
      persistBrandId(brandId);
      notify();
    },

    setActiveRoute(routeId) {
      const valid = ContentLab.data.routes.some((route) => route.id === routeId);
      const nextRoute = valid ? routeId : 'inicio';
      state.activeRoute = nextRoute;
      state.isBrandMenuOpen = false;
      state.isMobileSidebarOpen = false;
      notify();
    },

    toggleBrandMenu(force) {
      state.isBrandMenuOpen = typeof force === 'boolean' ? force : !state.isBrandMenuOpen;
      notify();
    },

    toggleMobileSidebar(force) {
      state.isMobileSidebarOpen =
        typeof force === 'boolean' ? force : !state.isMobileSidebarOpen;
      notify();
    },

    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }
  };

  ContentLab.ui = {
    escapeHtml(value) {
      return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },

    renderViewHeader({ kicker, title, description, actionsHtml = '' }) {
      const esc = ContentLab.ui.escapeHtml;
      return `
        <header class="view-header">
          <div class="view-header-copy">
            <span class="view-kicker">${esc(kicker)}</span>
            <h2 class="view-title">${esc(title)}</h2>
            <p class="view-description">${esc(description)}</p>
          </div>
          ${actionsHtml ? `<div>${actionsHtml}</div>` : ''}
        </header>
      `;
    }
  };
})(window);

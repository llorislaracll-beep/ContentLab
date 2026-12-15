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

  function createEmptyBrandWorkspace(brandId) {
    return {
      brandId,
      strategy: {},
      pillars: [],
      ideas: [],
      publications: [],
      analyticsReports: [],
      boardStatuses: ContentLab.data.boardStatuses.slice()
    };
  }

  const brands = ContentLab.data.brands;
  const savedBrandId = readSavedBrandId();
  const initialBrand = brands.some((b) => b.id === savedBrandId) ? savedBrandId : brands[0].id;

  const workspacesByBrand = {};
  brands.forEach((brand) => {
    workspacesByBrand[brand.id] = createEmptyBrandWorkspace(brand.id);
  });

  const state = {
    activeBrandId: initialBrand,
    activeRoute: 'inicio',
    isBrandMenuOpen: false,
    isMobileSidebarOpen: false,
    workspacesByBrand
  };

  const listeners = new Set();

  function notify() {
    listeners.forEach((listener) => listener(state));
  }

  const ROUTE_ALIASES = {
    perfil: 'estrategia'
  };

  function resolveRouteId(routeId) {
    const mapped = ROUTE_ALIASES[routeId] || routeId;
    const valid = ContentLab.data.routes.some((route) => route.id === mapped);
    return valid ? mapped : 'inicio';
  }

  function getBrandWorkspace(brandId) {
    const targetId = brandId || state.activeBrandId;
    if (!state.workspacesByBrand[targetId]) {
      state.workspacesByBrand[targetId] = createEmptyBrandWorkspace(targetId);
    }
    return state.workspacesByBrand[targetId];
  }

  function getBrandDashboardSummary(brandId) {
    const workspace = getBrandWorkspace(brandId);
    const pubs = workspace.publications;
    const countByStatus = (status) =>
      pubs.filter((item) => item.status === status).length;

    return {
      ideasCount: workspace.ideas.length,
      inDevelopmentCount: countByStatus('Guion en desarrollo'),
      pendingRecordingCount: countByStatus('Pendiente de grabar'),
      pendingEditingCount: countByStatus('En edición'),
      preparedCount: countByStatus('Preparado'),
      scheduledCount: countByStatus('Programado'),
      upcomingPublications: pubs
        .filter((item) => Boolean(item.scheduledAt) && item.status !== 'Publicado')
        .slice(0, 5),
      recentActivity: []
    };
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

    getBrandWorkspace,

    getBrandDashboardSummary,

    getRouteMeta(routeId) {
      const resolved = resolveRouteId(routeId);
      return (
        ContentLab.data.routes.find((route) => route.id === resolved) ||
        ContentLab.data.routes[0]
      );
    },

    resolveRouteId,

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
      const nextRoute = resolveRouteId(routeId);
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

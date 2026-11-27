/* ==========================================================================
   Multiforme — Catalogo Page Controller (Dynamic Filters)
   ========================================================================== */

(function () {
  'use strict';

  var MF = window.Multiforme;
  MF.renderSharedChrome('catalogo');

  var CATEGORIAS = ['Todas', 'Sala', 'Comedor', 'Dormitorio', 'Iluminación', 'Estudio'];
  var params = new URLSearchParams(window.location.search);
  var initialCat = params.get('categoria');

  var state = {
    productos: [],
    busqueda: '',
    categoria: CATEGORIAS.indexOf(initialCat) !== -1 ? initialCat : 'Todas',
    material: 'Todos',
    precioMax: 7000,
    maxCatalogPrice: 7000,
    soloStock: false,
    orden: 'destacados',
  };

  var tabsHost = document.getElementById('cat-tabs');
  var searchInput = document.getElementById('cat-search');
  var materialSelect = document.getElementById('filtro-material');
  var priceRange = document.getElementById('filtro-precio');
  var priceLabel = document.getElementById('filtro-precio-label');
  var sortSelect = document.getElementById('orden-catalogo');
  var stockCheckbox = document.getElementById('filtro-stock');
  var resetBtn = document.getElementById('btn-reset-filtros');
  var counterEl = document.getElementById('catalogo-counter');
  var gridHost = document.getElementById('catalogo-grid');

  function renderTabs() {
    if (!tabsHost) return;
    tabsHost.innerHTML = CATEGORIAS.map(function (cat) {
      var active = state.categoria === cat;
      return (
        '<button type="button" role="tab" aria-selected="' +
        String(active) +
        '" data-cat="' +
        MF.escapeHtml(cat) +
        '" class="category-tab' +
        (active ? ' is-active' : '') +
        '">' +
        MF.escapeHtml(cat) +
        '</button>'
      );
    }).join('');
  }

  function renderMaterialOptions() {
    if (!materialSelect) return;
    var mats = {};
    state.productos.forEach(function (p) {
      mats[p.material] = true;
    });
    var list = ['Todos'].concat(Object.keys(mats).sort());
    materialSelect.innerHTML = list
      .map(function (m) {
        return '<option value="' + MF.escapeHtml(m) + '">' + MF.escapeHtml(m) + '</option>';
      })
      .join('');
    materialSelect.value = state.material;
  }

  function applyFilters() {
    var query = state.busqueda.trim().toLowerCase();
    var filtered = state.productos.filter(function (p) {
      if (state.categoria !== 'Todas' && p.categoria !== state.categoria) return false;
      if (state.material !== 'Todos' && p.material !== state.material) return false;
      if (p.precio > state.precioMax) return false;
      if (state.soloStock && p.stock <= 0) return false;
      if (query) {
        var match =
          p.nombre.toLowerCase().indexOf(query) !== -1 ||
          p.sku.toLowerCase().indexOf(query) !== -1 ||
          p.material.toLowerCase().indexOf(query) !== -1 ||
          p.categoria.toLowerCase().indexOf(query) !== -1;
        if (!match) return false;
      }
      return true;
    });

    filtered.sort(function (a, b) {
      if (state.orden === 'precio_asc') return a.precio - b.precio;
      if (state.orden === 'precio_desc') return b.precio - a.precio;
      if (state.orden === 'nombre') return a.nombre.localeCompare(b.nombre, 'es');
      return Number(b.destacado) - Number(a.destacado);
    });

    if (counterEl) {
      counterEl.innerHTML =
        'Mostrando <strong>' + filtered.length + '</strong> de ' + state.productos.length + ' piezas';
    }

    var hayFiltros =
      state.busqueda !== '' ||
      state.categoria !== 'Todas' ||
      state.material !== 'Todos' ||
      state.precioMax < state.maxCatalogPrice ||
      state.soloStock;

    if (resetBtn) {
      resetBtn.style.display = hayFiltros ? 'inline-flex' : 'none';
    }

    if (!gridHost) return;

    if (filtered.length > 0) {
      gridHost.className = 'cards-grid';
      gridHost.style.marginTop = '3rem';
      gridHost.innerHTML = filtered
        .map(function (p, idx) {
          return MF.createProductCardHTML(p, idx, false);
        })
        .join('');
      MF.initRevealObserver();
    } else {
      gridHost.className = '';
      gridHost.style.marginTop = '0';
      gridHost.innerHTML =
        '<div class="empty-state">' +
        '  <h2 class="font-display" style="font-size:1.75rem;">Ninguna pieza coincide con estos criterios</h2>' +
        '  <p>Ajusta el rango de precio o limpia los filtros activos para explorar toda la colección residencial de Multiforme.</p>' +
        '  <button type="button" id="btn-empty-reset" class="btn-sweep btn-sweep--dark btn-sweep--md"><span>Mostrar todo el catálogo</span></button>' +
        '</div>';
      var emptyReset = document.getElementById('btn-empty-reset');
      if (emptyReset) emptyReset.addEventListener('click', resetAll);
    }
  }

  function resetAll() {
    state.busqueda = '';
    state.categoria = 'Todas';
    state.material = 'Todos';
    state.precioMax = state.maxCatalogPrice;
    state.soloStock = false;
    state.orden = 'destacados';

    if (searchInput) searchInput.value = '';
    if (materialSelect) materialSelect.value = 'Todos';
    if (priceRange) priceRange.value = String(state.maxCatalogPrice);
    if (priceLabel) priceLabel.textContent = MF.formatUSD(state.maxCatalogPrice);
    if (sortSelect) sortSelect.value = 'destacados';
    if (stockCheckbox) stockCheckbox.checked = false;

    renderTabs();
    applyFilters();
  }

  MF.loadProductos().then(function (productos) {
    state.productos = productos;
    var maxP = Math.max.apply(
      null,
      [7000].concat(
        productos.map(function (p) {
          return p.precio;
        })
      )
    );
    state.maxCatalogPrice = maxP;
    state.precioMax = maxP;

    if (priceRange) {
      priceRange.max = String(maxP);
      priceRange.value = String(maxP);
    }
    if (priceLabel) priceLabel.textContent = MF.formatUSD(maxP);

    renderTabs();
    renderMaterialOptions();
    applyFilters();
    MF.attachCardEvents(gridHost);
  });

  if (tabsHost) {
    tabsHost.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-cat]');
      if (!btn) return;
      state.categoria = btn.getAttribute('data-cat');
      renderTabs();
      applyFilters();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      state.busqueda = searchInput.value;
      applyFilters();
    });
  }

  if (materialSelect) {
    materialSelect.addEventListener('change', function () {
      state.material = materialSelect.value;
      applyFilters();
    });
  }

  if (priceRange) {
    priceRange.addEventListener('input', function () {
      state.precioMax = Number(priceRange.value);
      if (priceLabel) priceLabel.textContent = MF.formatUSD(state.precioMax);
      applyFilters();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', function () {
      state.orden = sortSelect.value;
      applyFilters();
    });
  }

  if (stockCheckbox) {
    stockCheckbox.addEventListener('change', function () {
      state.soloStock = stockCheckbox.checked;
      applyFilters();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', resetAll);
  }
})();

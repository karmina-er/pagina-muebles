/* ==========================================================================
   Multiforme — Producto Detail Page Controller
   ========================================================================== */

(function () {
  'use strict';

  var MF = window.Multiforme;
  MF.renderSharedChrome('producto');

  var params = new URLSearchParams(window.location.search);
  var requestedId = params.get('id');
  var host = document.getElementById('producto-host');

  MF.loadProductos().then(function (productos) {
    if (!host) return;
    var producto = requestedId
      ? productos.find(function (p) {
          return p.id === requestedId;
        })
      : productos[0];

    if (!producto) {
      host.innerHTML =
        '<div style="max-width:44rem; margin:4rem auto; text-align:center;">' +
        '  <h1 class="font-display" style="font-size:2.5rem;">Pieza no disponible</h1>' +
        '  <p style="margin:1rem 0 1.5rem; color:var(--text-secondary);">La referencia solicitada no forma parte del archivo actual o fue retirada del catálogo.</p>' +
        '  <a href="catalogo.html" class="btn-sweep btn-sweep--dark btn-sweep--md">' +
        '    <span>' +
        MF.ICONS.arrowLeft +
        '</span><span>Volver al catálogo</span>' +
        '  </a>' +
        '</div>';
      return;
    }

    document.title = producto.nombre + ' · Multiforme';

    var state = {
      acabado: (producto.acabados && producto.acabados[0]) || producto.material,
      cantidad: 1,
      vista: 'estudio',
    };

    var relacionados = productos
      .filter(function (p) {
        return p.id !== producto.id;
      })
      .sort(function (a, b) {
        return Number(b.categoria === producto.categoria) - Number(a.categoria === producto.categoria);
      })
      .slice(0, 3);

    function render() {
      var agotado = producto.stock <= 0;
      var fav = MF.isFavorite(producto.id);

      var visualHtml =
        state.vista === 'estudio'
          ? MF.createFloatingShowcaseHTML({
              src: producto.imagen,
              alt: producto.nombre,
            })
          : '<div class="blueprint-card">' +
            '  <div style="display:flex; justify-content:space-between; border-bottom:1px solid var(--border-strong); padding-bottom:1rem;">' +
            '    <span class="font-mono" style="font-size:0.75rem; color:var(--accent);">PLANO TÉCNICO · ' +
            MF.escapeHtml(producto.sku) +
            '</span>' +
            '    <span style="font-size:0.75rem; color:var(--text-muted);">Cotas en centímetros</span>' +
            '  </div>' +
            '  <div class="blueprint-box">' +
            '    <div class="font-mono tabular-nums" style="font-size:1.15rem; font-weight:500;">' +
            MF.escapeHtml(producto.dimensiones) +
            '</div>' +
            '    <div style="margin-top:0.35rem; font-size:0.75rem; color:var(--text-muted);">Ancho × Profundidad × Alto</div>' +
            '  </div>' +
            '  <div class="form-grid-3" style="border-top:1px solid var(--border-strong); padding-top:1rem; font-size:0.75rem;">' +
            '    <div><div style="color:var(--text-muted);">Peso neto</div><div class="font-mono tabular-nums">' +
            MF.escapeHtml(producto.peso) +
            '</div></div>' +
            '    <div><div style="color:var(--text-muted);">Taller de origen</div><div>' +
            MF.escapeHtml(producto.origen) +
            '</div></div>' +
            '    <div><div style="color:var(--text-muted);">Estructura</div><div>Ensamble macizo</div></div>' +
            '  </div>' +
            '</div>';

      var finishesHtml = (producto.acabados || [producto.material])
        .map(function (op) {
          var selected = op === state.acabado;
          return (
            '<button type="button" class="finish-btn' +
            (selected ? ' is-selected' : '') +
            '" data-finish="' +
            MF.escapeHtml(op) +
            '">' +
            MF.escapeHtml(op) +
            '</button>'
          );
        })
        .join('');

      host.innerHTML =
        '<nav aria-label="Ruta de navegación" class="breadcrumb">' +
        '  <a href="index.html">Inicio</a><span aria-hidden="true">/</span>' +
        '  <a href="catalogo.html">Catálogo</a><span aria-hidden="true">/</span>' +
        '  <a href="catalogo.html?categoria=' +
        encodeURIComponent(producto.categoria) +
        '">' +
        MF.escapeHtml(producto.categoria) +
        '</a><span aria-hidden="true">/</span>' +
        '  <span style="color:var(--text-primary); font-weight:500;">' +
        MF.escapeHtml(producto.nombre) +
        '</span>' +
        '</nav>' +
        '<div class="pdp-grid">' +
        '  <div class="pdp-sticky">' +
        visualHtml +
        '    <div style="display:flex; gap:0.5rem; margin-top:1.25rem;">' +
        '      <button type="button" data-vista="estudio" class="btn-ghost" style="' +
        (state.vista === 'estudio'
          ? 'background:var(--text-primary); color:var(--text-inverse); border-color:var(--text-primary);'
          : '') +
        '">Vista de estudio</button>' +
        '      <button type="button" data-vista="medidas" class="btn-ghost" style="' +
        (state.vista === 'medidas'
          ? 'background:var(--text-primary); color:var(--text-inverse); border-color:var(--text-primary);'
          : '') +
        '">Ficha de dimensiones</button>' +
        '    </div>' +
        '  </div>' +
        '  <div class="pdp-sticky">' +
        '    <div style="padding-bottom:1.5rem; border-bottom:1px solid var(--border-subtle);">' +
        '      <div style="font-size:0.75rem; color:var(--text-muted);">' +
        MF.escapeHtml(producto.categoria) +
        ' · <span class="font-mono">' +
        MF.escapeHtml(producto.sku) +
        '</span></div>' +
        '      <h1 class="font-display" style="margin-top:0.5rem; font-size:clamp(2.1rem,3.6vw,3.1rem); line-height:1.08;">' +
        MF.escapeHtml(producto.nombre) +
        '</h1>' +
        '      <div style="margin-top:0.75rem; display:flex; align-items:center; justify-content:space-between; gap:1rem;">' +
        '        <span class="font-mono tabular-nums" style="font-size:1.5rem; font-weight:500; color:var(--accent);">' +
        MF.escapeHtml(MF.formatUSD(producto.precio)) +
        '</span>' +
        '        <span style="display:inline-flex; align-items:center; gap:0.35rem; font-size:0.75rem; font-weight:500;">' +
        (agotado
          ? '<span style="color:var(--danger);">Agotado temporalmente</span>'
          : '<span style="color:var(--accent);">' +
            MF.ICONS.check +
            '</span><span class="tabular-nums">En existencia (' +
            producto.stock +
            (producto.stock === 1 ? ' unidad)' : ' unidades)') +
            '</span>') +
        '        </span>' +
        '      </div>' +
        '    </div>' +
        '    <p style="margin:1.5rem 0; color:var(--text-secondary); line-height:1.65;">' +
        MF.escapeHtml(producto.descripcion) +
        '</p>' +
        '    <div>' +
        '      <div style="font-size:0.75rem; font-weight:500;">Acabado seleccionado: <span style="color:var(--accent);">' +
        MF.escapeHtml(state.acabado) +
        '</span></div>' +
        '      <div class="finish-pills">' +
        finishesHtml +
        '</div>' +
        '    </div>' +
        '    <div style="margin-top:1.5rem; display:flex; flex-direction:column; gap:0.75rem;">' +
        '      <div style="display:flex; align-items:stretch; gap:0.75rem;">' +
        '        <div class="qty-stepper">' +
        '          <button type="button" id="pdp-minus" aria-label="Disminuir cantidad"' +
        (agotado || state.cantidad <= 1 ? ' disabled' : '') +
        '>' +
        MF.ICONS.minus +
        '</button>' +
        '          <span class="tabular-nums">' +
        state.cantidad +
        '</span>' +
        '          <button type="button" id="pdp-plus" aria-label="Aumentar cantidad"' +
        (agotado || state.cantidad >= producto.stock ? ' disabled' : '') +
        '>' +
        MF.ICONS.plus +
        '</button>' +
        '        </div>' +
        '        <button type="button" id="pdp-add" class="btn-sweep btn-sweep--dark btn-sweep--md" style="flex:1;"' +
        (agotado ? ' disabled' : '') +
        '>' +
        '          <span>' +
        (agotado ? 'Sin existencias' : 'Añadir a la colección') +
        '</span>' +
        '        </button>' +
        '      </div>' +
        '      <button type="button" id="pdp-fav" class="btn-ghost" style="width:100%; padding:0.7rem;">' +
        (fav ? MF.ICONS.heartFilled : MF.ICONS.heart) +
        '        <span>' +
        (fav ? 'Guardado en favoritos' : 'Guardar en favoritos') +
        '</span>' +
        '      </button>' +
        '    </div>' +
        '    <dl class="specs-dl">' +
        '      <div class="specs-row"><dt>Dimensiones</dt><dd class="font-mono tabular-nums">' +
        MF.escapeHtml(producto.dimensiones) +
        '</dd></div>' +
        '      <div class="specs-row"><dt>Materiales</dt><dd>' +
        MF.escapeHtml(producto.material) +
        '</dd></div>' +
        '      <div class="specs-row"><dt>Peso neto</dt><dd class="font-mono tabular-nums">' +
        MF.escapeHtml(producto.peso) +
        '</dd></div>' +
        '      <div class="specs-row"><dt>Origen</dt><dd>' +
        MF.escapeHtml(producto.origen) +
        '</dd></div>' +
        '    </dl>' +
        '  </div>' +
        '</div>' +
        '<div style="margin-top:5rem; padding-top:3.5rem; border-top:1px solid var(--border-subtle);">' +
        '  <h2 class="font-display" style="font-size:clamp(1.8rem,3vw,2.4rem); margin-bottom:2.25rem;">Piezas complementarias</h2>' +
        '  <div class="cards-grid" id="pdp-related-grid">' +
        relacionados
          .map(function (item, idx) {
            return MF.createProductCardHTML(item, idx, false);
          })
          .join('') +
        '  </div>' +
        '</div>';

      MF.initFloatingShowcases();
      MF.initRevealObserver();

      var relatedGrid = document.getElementById('pdp-related-grid');
      MF.attachCardEvents(relatedGrid);

      host.querySelectorAll('[data-vista]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.vista = btn.getAttribute('data-vista');
          render();
        });
      });

      host.querySelectorAll('[data-finish]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.acabado = btn.getAttribute('data-finish');
          render();
        });
      });

      var minusBtn = document.getElementById('pdp-minus');
      var plusBtn = document.getElementById('pdp-plus');
      var addBtn = document.getElementById('pdp-add');
      var favBtn = document.getElementById('pdp-fav');

      if (minusBtn) {
        minusBtn.addEventListener('click', function () {
          if (state.cantidad > 1) {
            state.cantidad -= 1;
            render();
          }
        });
      }
      if (plusBtn) {
        plusBtn.addEventListener('click', function () {
          if (state.cantidad < producto.stock) {
            state.cantidad += 1;
            render();
          }
        });
      }
      if (addBtn) {
        addBtn.addEventListener('click', function () {
          MF.addToCart(producto.id, state.acabado, state.cantidad);
        });
      }
      if (favBtn) {
        favBtn.addEventListener('click', function () {
          MF.toggleFavorite(producto.id);
          render();
        });
      }
    }

    render();
  });
})();

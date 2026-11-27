/* ==========================================================================
   Multiforme — Carrito & Favoritos Page Controller
   ========================================================================== */

(function () {
  'use strict';

  var MF = window.Multiforme;
  MF.renderSharedChrome('carrito');

  var params = new URLSearchParams(window.location.search);
  var state = {
    productos: [],
    tab: params.get('tab') === 'favoritos' ? 'favoritos' : 'carrito',
    codigo: '',
    descuentoActivo: false,
    mensajeCodigo: '',
    mostrarCheckout: false,
    pedidoConfirmado: null,
  };

  var host = document.getElementById('carrito-host');

  function getDetailedCart() {
    return MF.getCart()
      .map(function (item) {
        var prod = state.productos.find(function (p) {
          return p.id === item.productId;
        });
        if (!prod) return null;
        return { item: item, producto: prod };
      })
      .filter(Boolean);
  }

  function render() {
    if (!host) return;
    var itemsDetallados = getDetailedCart();
    var favoritosIds = MF.getFavorites();
    var productosFavoritos = state.productos.filter(function (p) {
      return favoritosIds.indexOf(p.id) !== -1;
    });

    var totalQty = itemsDetallados.reduce(function (s, x) {
      return s + x.item.cantidad;
    }, 0);
    var subtotal = itemsDetallados.reduce(function (s, x) {
      return s + x.producto.precio * x.item.cantidad;
    }, 0);
    var descuento = state.descuentoActivo ? Math.round(subtotal * 0.1) : 0;
    var envio = subtotal === 0 ? 0 : subtotal - descuento >= 4500 ? 0 : 180;
    var total = subtotal - descuento + envio;

    var headerHtml =
      '<div class="page-header">' +
      '  <div>' +
      '    <div class="eyebrow">Selección Personal</div>' +
      '    <h1 class="page-title">' +
      (state.tab === 'carrito' ? 'Bolsa de compras' : 'Piezas favoritas') +
      '</h1>' +
      '  </div>' +
      '  <div role="tablist" aria-label="Secciones personales" class="segmented-tabs">' +
      '    <button type="button" role="tab" aria-selected="' +
      String(state.tab === 'carrito') +
      '" data-switch-tab="carrito" class="segmented-tab' +
      (state.tab === 'carrito' ? ' is-active' : '') +
      '">' +
      MF.ICONS.bag +
      '      <span class="tabular-nums">Carrito (' +
      totalQty +
      ')</span>' +
      '    </button>' +
      '    <button type="button" role="tab" aria-selected="' +
      String(state.tab === 'favoritos') +
      '" data-switch-tab="favoritos" class="segmented-tab' +
      (state.tab === 'favoritos' ? ' is-active' : '') +
      '">' +
      MF.ICONS.heart +
      '      <span class="tabular-nums">Favoritos (' +
      productosFavoritos.length +
      ')</span>' +
      '    </button>' +
      '  </div>' +
      '</div>';

    var bodyHtml = '';

    if (state.pedidoConfirmado && state.tab === 'carrito') {
      var ord = state.pedidoConfirmado;
      bodyHtml =
        '<div class="surface-card" style="max-width:42rem; margin:2.5rem auto 0; border-color:var(--accent);">' +
        '  <div style="display:flex; gap:0.75rem; align-items:flex-start;">' +
        '    <span style="color:var(--accent); margin-top:2px;">' +
        MF.ICONS.check +
        '</span>' +
        '    <div>' +
        '      <div class="font-mono" style="font-size:0.75rem; color:var(--accent);">PEDIDO ' +
        MF.escapeHtml(ord.numero) +
        ' CONFIRMADO · ' +
        MF.escapeHtml(ord.fecha) +
        '</div>' +
        '      <h2 class="font-display" style="margin-top:0.35rem; font-size:2rem;">Gracias por tu elección, ' +
        MF.escapeHtml(ord.cliente) +
        '</h2>' +
        '      <p style="margin-top:0.4rem; font-size:0.875rem; color:var(--text-secondary);">Nuestro equipo de logística guante blanco coordinará la entrega en <strong>' +
        MF.escapeHtml(ord.direccion) +
        '</strong>. Hemos enviado el comprobante a ' +
        MF.escapeHtml(ord.email) +
        '.</p>' +
        '    </div>' +
        '  </div>' +
        '  <div style="margin:1.5rem 0; padding:1rem 0; border-top:1px solid var(--border-subtle); border-bottom:1px solid var(--border-subtle); display:flex; flex-direction:column; gap:0.65rem; font-size:0.875rem;">' +
        ord.items
          .map(function (it) {
            return (
              '<div style="display:flex; justify-content:space-between; gap:1rem;">' +
              '  <span><strong>' +
              MF.escapeHtml(it.nombre) +
              '</strong> <span style="font-size:0.75rem; color:var(--text-muted);">(' +
              MF.escapeHtml(it.acabado) +
              ' × ' +
              it.cantidad +
              ')</span></span>' +
              '  <span class="font-mono tabular-nums">' +
              MF.escapeHtml(MF.formatUSD(it.precioUnitario * it.cantidad)) +
              '</span>' +
              '</div>'
            );
          })
          .join('') +
        '  </div>' +
        '  <div style="display:flex; justify-content:space-between; font-weight:600; font-size:1rem; margin-bottom:1.5rem;">' +
        '    <span>Total abonado</span>' +
        '    <span class="font-mono tabular-nums" style="color:var(--accent);">' +
        MF.escapeHtml(MF.formatUSD(ord.total)) +
        '</span>' +
        '  </div>' +
        '  <a href="catalogo.html" class="btn-sweep btn-sweep--dark btn-sweep--md"><span>Seguir explorando el catálogo</span><span>' +
        MF.ICONS.arrowRight +
        '</span></a>' +
        '</div>';
    } else if (state.tab === 'carrito') {
      if (itemsDetallados.length === 0) {
        bodyHtml =
          '<div class="empty-state">' +
          '  <span style="color:var(--accent);">' +
          MF.ICONS.bag +
          '</span>' +
          '  <h2 class="font-display" style="font-size:2rem;">Tu bolsa de compras está vacía</h2>' +
          '  <p>Descubre sofás escultóricos, comedores en travertino y luminarias de alabastro en nuestro catálogo.</p>' +
          '  <a href="catalogo.html" class="btn-sweep btn-sweep--dark btn-sweep--md"><span>Explorar catálogo</span><span>' +
          MF.ICONS.arrowRight +
          '</span></a>' +
          '</div>';
      } else {
        var rowsHtml = itemsDetallados
          .map(function (entry) {
            var p = entry.producto;
            var item = entry.item;
            var detailUrl = 'producto.html?id=' + encodeURIComponent(p.id);
            return (
              '<div class="cart-row">' +
              '  <a href="' +
              detailUrl +
              '" class="cart-thumb"><img src="' +
              MF.escapeHtml(MF.normalizeImagePath(p.imagen)) +
              '" alt="' +
              MF.escapeHtml(p.nombre) +
              '" /></a>' +
              '  <div style="flex:1; min-width:0;">' +
              '    <div style="font-size:0.75rem; color:var(--text-muted);">' +
              MF.escapeHtml(p.sku + ' · ' + p.categoria) +
              '</div>' +
              '    <h3 class="font-display" style="font-size:1.5rem; margin:0.2rem 0;"><a href="' +
              detailUrl +
              '">' +
              MF.escapeHtml(p.nombre) +
              '</a></h3>' +
              '    <div style="font-size:0.75rem; color:var(--text-secondary);">Acabado: <strong>' +
              MF.escapeHtml(item.acabado) +
              '</strong></div>' +
              '  </div>' +
              '  <div style="display:flex; align-items:center; justify-content:space-between; gap:1rem; flex-shrink:0;">' +
              '    <div class="qty-stepper">' +
              '      <button type="button" data-qty-delta="-1" data-pid="' +
              MF.escapeHtml(p.id) +
              '" data-acabado="' +
              MF.escapeHtml(item.acabado) +
              '" aria-label="Disminuir cantidad">' +
              MF.ICONS.minus +
              '</button>' +
              '      <span class="tabular-nums">' +
              item.cantidad +
              '</span>' +
              '      <button type="button" data-qty-delta="1" data-pid="' +
              MF.escapeHtml(p.id) +
              '" data-acabado="' +
              MF.escapeHtml(item.acabado) +
              '" aria-label="Aumentar cantidad">' +
              MF.ICONS.plus +
              '</button>' +
              '    </div>' +
              '    <div class="font-mono tabular-nums" style="min-width:6.2rem; text-align:right; font-weight:600; font-size:0.875rem;">' +
              MF.escapeHtml(MF.formatUSD(p.precio * item.cantidad)) +
              '    </div>' +
              '    <button type="button" data-remove-pid="' +
              MF.escapeHtml(p.id) +
              '" data-acabado="' +
              MF.escapeHtml(item.acabado) +
              '" aria-label="Eliminar del carrito" style="background:transparent; border:0; color:var(--text-muted); cursor:pointer; padding:0.4rem;">' +
              MF.ICONS.trash +
              '</button>' +
              '  </div>' +
              '</div>'
            );
          })
          .join('');

        var checkoutHtml = !state.mostrarCheckout
          ? '<button type="button" id="btn-show-checkout" class="btn-sweep btn-sweep--dark btn-sweep--md" style="width:100%;"><span>Confirmar pedido</span></button>'
          : '<form id="checkout-form" novalidate style="padding-top:1rem; border-top:1px solid var(--border-subtle); display:flex; flex-direction:column; gap:0.75rem;">' +
            '  <div class="eyebrow">Datos de entrega</div>' +
            '  <div>' +
            '    <input type="text" id="co-cliente" class="input-control" placeholder="Nombre completo" aria-label="Nombre completo" />' +
            '    <div class="field-error" id="err-co-cliente" style="display:none;"></div>' +
            '  </div>' +
            '  <div>' +
            '    <input type="email" id="co-email" class="input-control" placeholder="Correo electrónico" aria-label="Correo electrónico" />' +
            '    <div class="field-error" id="err-co-email" style="display:none;"></div>' +
            '  </div>' +
            '  <div>' +
            '    <textarea rows="2" id="co-direccion" class="textarea-control" placeholder="Dirección completa de entrega" aria-label="Dirección de entrega"></textarea>' +
            '    <div class="field-error" id="err-co-direccion" style="display:none;"></div>' +
            '  </div>' +
            '  <div style="display:flex; gap:0.5rem;">' +
            '    <button type="button" id="btn-cancel-checkout" class="btn-ghost">Cancelar</button>' +
            '    <button type="submit" class="btn-sweep btn-sweep--dark btn-sweep--sm" style="flex:1; padding:0.7rem;"><span>Finalizar compra</span></button>' +
            '  </div>' +
            '</form>';

        bodyHtml =
          '<div class="cart-layout">' +
          '  <div class="cart-items">' +
          rowsHtml +
          '</div>' +
          '  <aside class="summary-card">' +
          '    <h2 class="font-display" style="font-size:1.5rem;">Resumen del pedido</h2>' +
          '    <form id="promo-form" style="display:flex; flex-direction:column; gap:0.45rem;">' +
          '      <label for="codigo-cortesia" style="font-size:0.75rem; color:var(--text-secondary);">Código de cortesía (prueba: MULTIFORME10)</label>' +
          '      <div style="display:flex; gap:0.5rem;">' +
          '        <input id="codigo-cortesia" type="text" value="' +
          MF.escapeHtml(state.codigo) +
          '" placeholder="MULTIFORME10" class="input-control font-mono" style="text-transform:uppercase; font-size:0.75rem;" />' +
          '        <button type="submit" class="btn-ghost" style="border-color:var(--accent);">Aplicar</button>' +
          '      </div>' +
          (state.mensajeCodigo
            ? '<p style="margin:0; font-size:0.75rem; color:var(--accent);">' +
              MF.escapeHtml(state.mensajeCodigo) +
              '</p>'
            : '') +
          '    </form>' +
          '    <div style="padding-top:0.85rem; border-top:1px solid var(--border-subtle); display:flex; flex-direction:column; gap:0.55rem; font-size:0.875rem;">' +
          '      <div style="display:flex; justify-content:space-between; color:var(--text-secondary);"><span>Subtotal</span><span class="font-mono tabular-nums">' +
          MF.escapeHtml(MF.formatUSD(subtotal)) +
          '</span></div>' +
          (descuento > 0
            ? '<div style="display:flex; justify-content:space-between; color:var(--accent);"><span>Cortesía (10%)</span><span class="font-mono tabular-nums">-' +
              MF.escapeHtml(MF.formatUSD(descuento)) +
              '</span></div>'
            : '') +
          '      <div style="display:flex; justify-content:space-between; color:var(--text-secondary);"><span>Entrega guante blanco</span><span class="font-mono tabular-nums">' +
          (envio === 0 ? 'Cortesía' : MF.escapeHtml(MF.formatUSD(envio))) +
          '</span></div>' +
          '      <div style="padding-top:0.75rem; border-top:1px solid var(--border-subtle); display:flex; justify-content:space-between; font-weight:600; font-size:1rem;"><span>Total estimado</span><span class="font-mono tabular-nums" style="color:var(--accent);">' +
          MF.escapeHtml(MF.formatUSD(total)) +
          '</span></div>' +
          '    </div>' +
          checkoutHtml +
          '  </aside>' +
          '</div>';
      }
    } else {
      if (productosFavoritos.length === 0) {
        bodyHtml =
          '<div class="empty-state">' +
          '  <span style="color:var(--accent);">' +
          MF.ICONS.heart +
          '</span>' +
          '  <h2 class="font-display" style="font-size:2rem;">Aún no has guardado piezas en favoritos</h2>' +
          '  <p>Marca cualquier pieza con el icono de corazón para conservar tu selección privada y comparar acabados.</p>' +
          '  <a href="catalogo.html" class="btn-sweep btn-sweep--dark btn-sweep--md"><span>Explorar catálogo</span><span>' +
          MF.ICONS.arrowRight +
          '</span></a>' +
          '</div>';
      } else {
        bodyHtml =
          '<div class="cards-grid" id="favoritos-grid" style="margin-top:3rem;">' +
          productosFavoritos
            .map(function (p, idx) {
              return MF.createProductCardHTML(p, idx, false);
            })
            .join('') +
          '</div>';
      }
    }

    host.innerHTML = headerHtml + bodyHtml;
    MF.initRevealObserver();

    var favGrid = document.getElementById('favoritos-grid');
    if (favGrid) {
      MF.attachCardEvents(favGrid, function () {
        render();
      });
    }

    host.querySelectorAll('[data-switch-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.tab = btn.getAttribute('data-switch-tab');
        var nextUrl = state.tab === 'favoritos' ? 'carrito.html?tab=favoritos' : 'carrito.html';
        try {
          window.history.replaceState({}, '', nextUrl);
        } catch (e) {
          // Ignore
        }
        render();
      });
    });

    host.querySelectorAll('[data-qty-delta]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-pid');
        var acab = btn.getAttribute('data-acabado');
        var delta = Number(btn.getAttribute('data-qty-delta'));
        var currentItem = MF.getCart().find(function (c) {
          return c.productId === pid && c.acabado === acab;
        });
        if (!currentItem) return;
        MF.updateCartQty(pid, acab, currentItem.cantidad + delta);
        render();
      });
    });

    host.querySelectorAll('[data-remove-pid]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        MF.removeFromCart(
          btn.getAttribute('data-remove-pid'),
          btn.getAttribute('data-acabado')
        );
        render();
      });
    });

    var promoForm = document.getElementById('promo-form');
    if (promoForm) {
      promoForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var input = document.getElementById('codigo-cortesia');
        state.codigo = input ? input.value : '';
        var clean = state.codigo.trim().toUpperCase();
        if (clean === 'MULTIFORME10') {
          state.descuentoActivo = true;
          state.mensajeCodigo = 'Cortesía del 10% aplicada correctamente.';
        } else {
          state.descuentoActivo = false;
          state.mensajeCodigo = 'Código no reconocido. Prueba con MULTIFORME10.';
        }
        render();
      });
    }

    var showCheckoutBtn = document.getElementById('btn-show-checkout');
    if (showCheckoutBtn) {
      showCheckoutBtn.addEventListener('click', function () {
        state.mostrarCheckout = true;
        render();
      });
    }

    var cancelCheckoutBtn = document.getElementById('btn-cancel-checkout');
    if (cancelCheckoutBtn) {
      cancelCheckoutBtn.addEventListener('click', function () {
        state.mostrarCheckout = false;
        render();
      });
    }

    var checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var cl = document.getElementById('co-cliente').value.trim();
        var em = document.getElementById('co-email').value.trim();
        var dir = document.getElementById('co-direccion').value.trim();

        var errCl = document.getElementById('err-co-cliente');
        var errEm = document.getElementById('err-co-email');
        var errDir = document.getElementById('err-co-direccion');

        var valid = true;
        if (cl.length < 3) {
          errCl.textContent = 'Ingresa tu nombre completo.';
          errCl.style.display = 'flex';
          valid = false;
        } else {
          errCl.style.display = 'none';
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
          errEm.textContent = 'Ingresa un correo válido.';
          errEm.style.display = 'flex';
          valid = false;
        } else {
          errEm.style.display = 'none';
        }
        if (dir.length < 10) {
          errDir.textContent = 'Ingresa la dirección completa de entrega.';
          errDir.style.display = 'flex';
          valid = false;
        } else {
          errDir.style.display = 'none';
        }

        if (!valid) return;

        var orden = MF.completeOrder({
          cliente: cl,
          email: em,
          direccion: dir,
          descuentoAplicado: state.descuentoActivo,
        });

        if (orden) {
          state.productos = MF.getProductosSync();
          state.pedidoConfirmado = orden;
          state.mostrarCheckout = false;
          state.descuentoActivo = false;
          state.codigo = '';
          render();
        }
      });
    }
  }

  MF.loadProductos().then(function (productos) {
    state.productos = productos;
    render();
  });
})();

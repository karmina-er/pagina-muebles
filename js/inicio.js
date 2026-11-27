/* ==========================================================================
   Multiforme — Inicio Page Controller
   ========================================================================== */

(function () {
  'use strict';

  var MF = window.Multiforme;
  MF.renderSharedChrome('inicio');

  MF.loadProductos().then(function (productos) {
    var heroHost = document.getElementById('hero-showcase-host');
    var gridHost = document.getElementById('featured-grid');
    var countLink = document.getElementById('explore-all-count');

    var heroPiece =
      productos.find(function (p) {
        return p.id === 'mf-01';
      }) || productos[0];

    if (heroHost && heroPiece) {
      heroHost.innerHTML = MF.createFloatingShowcaseHTML({
        src: heroPiece.imagen,
        alt: heroPiece.nombre + ' — Pieza insignia',
        href: 'producto.html?id=' + encodeURIComponent(heroPiece.id),
        subtitle: 'Pieza insignia · ' + heroPiece.material,
        title: heroPiece.nombre,
        price: MF.formatUSD(heroPiece.precio),
      });
      MF.initFloatingShowcases();
    }

    if (countLink) {
      countLink.textContent = 'Explorar las ' + productos.length + ' piezas';
    }

    if (gridHost) {
      var destacados = productos
        .filter(function (p) {
          return p.destacado;
        })
        .slice(0, 6);

      gridHost.innerHTML = destacados
        .map(function (p, idx) {
          return MF.createProductCardHTML(p, idx, true);
        })
        .join('');

      MF.attachCardEvents(gridHost);
    }

    MF.initRevealObserver();
  });
})();

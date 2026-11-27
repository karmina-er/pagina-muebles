/* ==========================================================================
   Multiforme — Shared Static Store, Theme, Chrome, Cards & Parallax Engine
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEYS = {
    productos: 'multiforme_productos_v3',
    carrito: 'multiforme_carrito_v1',
    favoritos: 'multiforme_favoritos_v1',
    theme: 'multiforme_theme',
  };

  var DEFAULT_PRODUCTOS = [
    {
      id: 'mf-01',
      sku: 'MF-SAL-01',
      nombre: 'Sofá Modular Valenza',
      categoria: 'Sala',
      material: 'Terciopelo Vino y Latón',
      acabados: ['Terciopelo Vino', 'Lino Marfil', 'Terciopelo Esmeralda'],
      precio: 4850,
      stock: 4,
      dimensiones: '268 × 104 × 76 cm',
      peso: '92 kg',
      origen: 'Milán, Italia',
      destacado: true,
      imagen: 'img/sofa_modular_valenza_1795138657480.jpg',
      descripcion:
        'Silueta curvilínea de perfil bajo tapizada en terciopelo de algodón italiano rojo vino, acanalado artesanalmente a mano sobre un zócalo continuo en latón cepillado.',
    },
    {
      id: 'mf-02',
      sku: 'MF-COM-02',
      nombre: 'Mesa de Comedor Aurelia',
      categoria: 'Comedor',
      material: 'Travertino y Nogal',
      acabados: ['Travertino Romano', 'Mármol Nero Marquina'],
      precio: 5400,
      stock: 3,
      dimensiones: '280 × 115 × 75 cm',
      peso: '165 kg',
      origen: 'Verona, Italia',
      destacado: true,
      imagen: 'img/mesa_comedor_aurelia_1795138656800.jpg',
      descripcion:
        'Sobre ovalado de piedra travertino romana apomazada sostenido por dos pedestales escultóricos de nogal europeo estriado con remates en latón antiguo.',
    },
    {
      id: 'mf-03',
      sku: 'MF-SAL-03',
      nombre: 'Butaca Borghese',
      categoria: 'Sala',
      material: 'Piel Cognac y Oro',
      acabados: ['Piel Cognac y Vino', 'Piel Espresso'],
      precio: 2650,
      stock: 6,
      dimensiones: '78 × 82 × 74 cm',
      peso: '28 kg',
      origen: 'Madrid, España',
      destacado: true,
      imagen: 'img/butaca_borghese_1795138658041.jpg',
      descripcion:
        'Estructura geométrica tubular bañada en oro satinado con respaldo flotante en piel de silla de montar y cojinería capitoné en terciopelo burdeos.',
    },
    {
      id: 'mf-04',
      sku: 'MF-COM-04',
      nombre: 'Aparador Palazzo',
      categoria: 'Comedor',
      material: 'Nogal Macizo y Latón',
      acabados: ['Nogal Ahumado', 'Roble Negro'],
      precio: 3980,
      stock: 2,
      dimensiones: '220 × 50 × 82 cm',
      peso: '110 kg',
      origen: 'Oporto, Portugal',
      destacado: true,
      imagen: 'img/aparador_palazzo_1795138656345.jpg',
      descripcion:
        'Credenza arquitectónica con cuatro puertas acanaladas en nogal europeo ahumado, cubierta embutida de travertino natural y tiradores lineales de latón macizo.',
    },
    {
      id: 'mf-05',
      sku: 'MF-ILU-05',
      nombre: 'Lámpara de Pie Solis',
      categoria: 'Iluminación',
      material: 'Alabastro y Latón',
      acabados: ['Alabastro Cálido', 'Cristal Opalino'],
      precio: 1890,
      stock: 7,
      dimensiones: '36 × 36 × 178 cm',
      peso: '22 kg',
      origen: 'Barcelona, España',
      destacado: true,
      imagen: 'img/lampara_pie_solis_1795138657171.jpg',
      descripcion:
        'Difusor esférico en alabastro español translúcido suspendido en un aro de latón bruñido sobre base cilíndrica de mármol Nero Marquina con detalle lacado en vino.',
    },
    {
      id: 'mf-06',
      sku: 'MF-DOR-06',
      nombre: 'Diván Medicea',
      categoria: 'Dormitorio',
      material: 'Bouclé y Latón',
      acabados: ['Bouclé Marfil y Vino', 'Terciopelo Burdeos'],
      precio: 3420,
      stock: 2,
      dimensiones: '195 × 88 × 72 cm',
      peso: '58 kg',
      origen: 'Milán, Italia',
      destacado: true,
      imagen: 'img/divan_medicea_1795138657341.jpg',
      descripcion:
        'Diván asimétrico de líneas orgánicas tapizado en tejido bouclé francés color marfil con vivo contrastante rojo vino y rulo cilíndrico en terciopelo de seda.',
    },
    {
      id: 'mf-07',
      sku: 'MF-EST-07',
      nombre: 'Consola Bellagio',
      categoria: 'Estudio',
      material: 'Mármol Nero y Laca Vino',
      acabados: ['Laca Burdeos Brillo', 'Laca Burdeos Mate'],
      precio: 3150,
      stock: 5,
      dimensiones: '160 × 42 × 84 cm',
      peso: '74 kg',
      origen: 'Florencia, Italia',
      destacado: false,
      imagen: 'img/consola_bellagio_1795138656611.jpg',
      descripcion:
        'Consola de recibidor o estudio con arcada estructural lacada en rojo vino profundo, fileteado de latón dorado y tablero superior de mármol Nero Marquina.',
    },
    {
      id: 'mf-08',
      sku: 'MF-DOR-08',
      nombre: 'Cama Imperial Verona',
      categoria: 'Dormitorio',
      material: 'Terciopelo Vino y Nogal',
      acabados: ['King Size — Burdeos', 'Queen Size — Burdeos'],
      precio: 6200,
      stock: 1,
      dimensiones: '224 × 230 × 142 cm',
      peso: '148 kg',
      origen: 'Ciudad de México',
      destacado: false,
      imagen: 'img/cama_imperial_verona_1795138657622.jpg',
      descripcion:
        'Cabecero monumental acanalado de piso a muro en terciopelo rojo vino enmarcado en latón cepillado, acompañado de plataforma flotante en nogal americano.',
    },
  ];

  var ICONS = {
    heart:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    heartFilled:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    bag: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    sun: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
    close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    arrowRight:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    arrowLeft:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>',
    arrowUpRight:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
    plus: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',
    minus: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/></svg>',
    lock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    trash: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
    alert: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>',
  };

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatUSD(amount) {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  }

  function normalizeImagePath(src) {
    if (!src) return 'img/sofa_modular_valenza_1795138657480.jpg';
    if (src.indexOf('/src/assets/images/') === 0) {
      return 'img/' + src.slice('/src/assets/images/'.length);
    }
    return src;
  }

  /* ---- Theme Management ---- */
  function getTheme() {
    try {
      return localStorage.getItem(STORAGE_KEYS.theme) === 'dark' ? 'dark' : 'light';
    } catch (e) {
      return 'light';
    }
  }

  function applyTheme(theme) {
    var root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch (e) {
      // Ignore storage error
    }
    var buttons = document.querySelectorAll('[data-theme-toggle]');
    buttons.forEach(function (btn) {
      btn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
      );
      var isFooter = btn.hasAttribute('data-theme-footer');
      if (theme === 'dark') {
        btn.innerHTML =
          ICONS.sun +
          '<span>' +
          (isFooter ? 'Cambiar a modo claro' : 'Modo claro') +
          '</span>';
      } else {
        btn.innerHTML =
          ICONS.moon +
          '<span>' +
          (isFooter ? 'Cambiar a modo oscuro' : 'Modo oscuro') +
          '</span>';
      }
    });
  }

  function toggleTheme() {
    applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
  }

  // Apply immediately before paint
  applyTheme(getTheme());

  /* ---- Toast Notification ---- */
  var toastTimer = null;
  function showToast(texto) {
    var el = document.getElementById('mf-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'mf-toast';
      el.className = 'toast-banner';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.innerHTML =
      '<span class="toast-icon">' +
      ICONS.check +
      '</span><span>' +
      escapeHtml(texto) +
      '</span><button type="button" class="toast-close" aria-label="Cerrar aviso">' +
      ICONS.close +
      '</button>';

    var closeBtn = el.querySelector('.toast-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        el.classList.remove('is-visible');
      });
    }

    requestAnimationFrame(function () {
      el.classList.add('is-visible');
    });

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-visible');
    }, 3200);
  }

  /* ---- Catalog Persistence ---- */
  function readSavedProductos() {
    try {
      var raw = localStorage.getItem(STORAGE_KEYS.productos);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed.map(function (p) {
            p.imagen = normalizeImagePath(p.imagen);
            return p;
          });
        }
      }
    } catch (e) {
      // Fallback
    }
    return null;
  }

  function saveProductos(list) {
    try {
      localStorage.setItem(STORAGE_KEYS.productos, JSON.stringify(list));
    } catch (e) {
      // Ignore storage error
    }
  }

  function loadProductos() {
    var saved = readSavedProductos();
    if (saved) {
      return Promise.resolve(saved);
    }
    return fetch('data/productos.json')
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        if (Array.isArray(data) && data.length > 0) {
          var normalized = data.map(function (p) {
            p.imagen = normalizeImagePath(p.imagen);
            return p;
          });
          saveProductos(normalized);
          return normalized;
        }
        saveProductos(DEFAULT_PRODUCTOS);
        return DEFAULT_PRODUCTOS.slice();
      })
      .catch(function () {
        saveProductos(DEFAULT_PRODUCTOS);
        return DEFAULT_PRODUCTOS.slice();
      });
  }

  function getProductosSync() {
    return readSavedProductos() || DEFAULT_PRODUCTOS.slice();
  }

  function addProduct(nuevo) {
    var current = getProductosSync();
    var created = Object.assign({}, nuevo, {
      id: 'mf-' + Date.now().toString(36),
      imagen: normalizeImagePath(nuevo.imagen),
    });
    var updated = [created].concat(current);
    saveProductos(updated);
    showToast(created.nombre + ' agregado al catálogo.');
    return updated;
  }

  function deleteProduct(id) {
    var current = getProductosSync();
    var target = current.find(function (p) {
      return p.id === id;
    });
    var updated = current.filter(function (p) {
      return p.id !== id;
    });
    saveProductos(updated);

    var nextCart = getCart().filter(function (c) {
      return c.productId !== id;
    });
    saveCart(nextCart);

    var nextFavs = getFavorites().filter(function (fid) {
      return fid !== id;
    });
    saveFavorites(nextFavs);
    syncHeaderBadges();

    if (target) showToast(target.nombre + ' eliminado del catálogo.');
    return updated;
  }

  /* ---- Cart & Favorites Persistence ---- */
  function getCart() {
    try {
      var raw = localStorage.getItem(STORAGE_KEYS.carrito);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(STORAGE_KEYS.carrito, JSON.stringify(cart));
    } catch (e) {
      // Ignore
    }
    syncHeaderBadges();
  }

  function getFavorites() {
    try {
      var raw = localStorage.getItem(STORAGE_KEYS.favoritos);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveFavorites(favs) {
    try {
      localStorage.setItem(STORAGE_KEYS.favoritos, JSON.stringify(favs));
    } catch (e) {
      // Ignore
    }
    syncHeaderBadges();
  }

  function isFavorite(id) {
    return getFavorites().indexOf(id) !== -1;
  }

  function toggleFavorite(id) {
    var list = getProductosSync();
    var prod = list.find(function (p) {
      return p.id === id;
    });
    var favs = getFavorites();
    var exists = favs.indexOf(id) !== -1;
    var next = exists
      ? favs.filter(function (fid) {
          return fid !== id;
        })
      : favs.concat([id]);
    saveFavorites(next);
    if (prod) {
      showToast(
        exists
          ? prod.nombre + ' eliminado de favoritos.'
          : prod.nombre + ' guardado en favoritos.'
      );
    }
    return !exists;
  }

  function addToCart(productId, acabado, cantidad) {
    var qty = typeof cantidad === 'number' && cantidad > 0 ? cantidad : 1;
    var list = getProductosSync();
    var prod = list.find(function (p) {
      return p.id === productId;
    });
    if (!prod || prod.stock <= 0) {
      showToast('Esta pieza está temporalmente agotada.');
      return false;
    }
    var finish = acabado || (prod.acabados && prod.acabados[0]) || prod.material;
    var cart = getCart();
    var idx = cart.findIndex(function (c) {
      return c.productId === productId && c.acabado === finish;
    });
    var existingQty = idx !== -1 ? cart[idx].cantidad : 0;
    if (existingQty + qty > prod.stock) {
      showToast('Stock máximo disponible: ' + prod.stock + ' unidades.');
      return false;
    }
    if (idx !== -1) {
      cart[idx].cantidad = existingQty + qty;
    } else {
      cart.push({ productId: productId, acabado: finish, cantidad: qty });
    }
    saveCart(cart);
    showToast(prod.nombre + ' (' + finish + ') añadido al carrito.');
    return true;
  }

  function updateCartQty(productId, acabado, cantidad) {
    var list = getProductosSync();
    var prod = list.find(function (p) {
      return p.id === productId;
    });
    if (!prod) return;
    var cart = getCart();
    if (cantidad <= 0) {
      cart = cart.filter(function (c) {
        return !(c.productId === productId && c.acabado === acabado);
      });
    } else {
      var clamped = Math.min(cantidad, prod.stock);
      if (cantidad > prod.stock) {
        showToast('Solo hay ' + prod.stock + ' unidades disponibles.');
      }
      cart = cart.map(function (c) {
        if (c.productId === productId && c.acabado === acabado) {
          return Object.assign({}, c, { cantidad: clamped });
        }
        return c;
      });
    }
    saveCart(cart);
  }

  function removeFromCart(productId, acabado) {
    var cart = getCart().filter(function (c) {
      return !(c.productId === productId && c.acabado === acabado);
    });
    saveCart(cart);
    showToast('Pieza retirada del carrito.');
  }

  function completeOrder(payload) {
    var list = getProductosSync();
    var cart = getCart();
    if (cart.length === 0) return null;

    var detailed = [];
    cart.forEach(function (item) {
      var prod = list.find(function (p) {
        return p.id === item.productId;
      });
      if (prod) detailed.push({ item: item, prod: prod });
    });
    if (detailed.length === 0) return null;

    var subtotal = detailed.reduce(function (s, d) {
      return s + d.prod.precio * d.item.cantidad;
    }, 0);
    var descuento = payload.descuentoAplicado ? Math.round(subtotal * 0.1) : 0;
    var envio = subtotal - descuento >= 4500 ? 0 : 180;
    var total = subtotal - descuento + envio;

    var updatedProducts = list.map(function (p) {
      var bought = detailed
        .filter(function (d) {
          return d.prod.id === p.id;
        })
        .reduce(function (s, d) {
          return s + d.item.cantidad;
        }, 0);
      if (!bought) return p;
      return Object.assign({}, p, { stock: Math.max(0, p.stock - bought) });
    });

    saveProductos(updatedProducts);
    saveCart([]);

    var num = 'MF-' + Math.floor(100000 + Math.random() * 900000);
    showToast('Pedido ' + num + ' confirmado con éxito.');
    return {
      numero: num,
      fecha: new Date().toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      cliente: payload.cliente,
      email: payload.email,
      direccion: payload.direccion,
      items: detailed.map(function (d) {
        return {
          nombre: d.prod.nombre,
          sku: d.prod.sku,
          acabado: d.item.acabado,
          cantidad: d.item.cantidad,
          precioUnitario: d.prod.precio,
        };
      }),
      subtotal: subtotal,
      descuento: descuento,
      envio: envio,
      total: total,
    };
  }

  function syncHeaderBadges() {
    var totalCart = getCart().reduce(function (sum, c) {
      return sum + c.cantidad;
    }, 0);
    var totalFavs = getFavorites().length;

    document.querySelectorAll('[data-cart-count]').forEach(function (el) {
      el.textContent = 'Carrito (' + totalCart + ')';
    });
    document.querySelectorAll('[data-fav-count]').forEach(function (el) {
      el.textContent = 'Favoritos (' + totalFavs + ')';
    });
  }

  /* ---- Shared Header & Footer Injection ---- */
  function renderSharedChrome(activePage) {
    var headerHost = document.getElementById('mf-header');
    var footerHost = document.getElementById('mf-footer');
    var totalCart = getCart().reduce(function (s, c) {
      return s + c.cantidad;
    }, 0);
    var totalFavs = getFavorites().length;
    var tabParam = new URLSearchParams(window.location.search).get('tab');
    var isFavActive = activePage === 'carrito' && tabParam === 'favoritos';
    var isCartActive = activePage === 'carrito' && !isFavActive;

    var links = [
      { label: 'Inicio', href: 'index.html', active: activePage === 'inicio' },
      {
        label: 'Catálogo',
        href: 'catalogo.html',
        active: activePage === 'catalogo' || activePage === 'producto',
      },
      { label: 'Favoritos', href: 'carrito.html?tab=favoritos', active: isFavActive },
      { label: 'Contacto', href: 'contacto.html', active: activePage === 'contacto' },
    ];

    if (headerHost) {
      var navLinksHtml = links
        .map(function (l) {
          return (
            '<a href="' +
            l.href +
            '" class="main-nav-link' +
            (l.active ? ' is-active' : '') +
            '">' +
            l.label +
            '</a>'
          );
        })
        .join('');

      var mobileLinksHtml = links
        .map(function (l) {
          return (
            '<a href="' +
            l.href +
            '" class="mobile-drawer-link' +
            (l.active ? ' is-active' : '') +
            '">' +
            l.label +
            '</a>'
          );
        })
        .join('');

      headerHost.innerHTML =
        '<div class="atelier-strip">' +
        '  <div class="container atelier-strip-inner">' +
        '    <span class="atelier-strip-tagline">Madrid · Milán · Ciudad de México — Ediciones arquitectónicas numeradas</span>' +
        '    <div class="atelier-strip-actions">' +
        '      <a href="carrito.html?tab=favoritos" class="strip-btn strip-btn--fav">' +
        ICONS.heart +
        '        <span class="tabular-nums" data-fav-count>Favoritos (' +
        totalFavs +
        ')</span>' +
        '      </a>' +
        '      <button type="button" class="strip-btn" data-theme-toggle></button>' +
        '    </div>' +
        '  </div>' +
        '</div>' +
        '<header class="site-header">' +
        '  <div class="container site-header-inner">' +
        '    <a href="index.html" class="brand-wordmark">Multiforme</a>' +
        '    <nav aria-label="Navegación principal" class="main-nav">' +
        navLinksHtml +
        '    </nav>' +
        '    <div class="header-actions">' +
        '      <a href="carrito.html" class="btn-sweep btn-sweep--dark btn-sweep--sm' +
        (isCartActive ? ' is-current' : '') +
        '">' +
        '        <span>' +
        ICONS.bag +
        '</span>' +
        '        <span class="tabular-nums" data-cart-count>Carrito (' +
        totalCart +
        ')</span>' +
        '      </a>' +
        '      <button type="button" class="menu-toggle-btn" id="mf-menu-toggle" aria-label="Abrir menú" aria-expanded="false">' +
        ICONS.menu +
        '      </button>' +
        '    </div>' +
        '  </div>' +
        '  <div class="mobile-drawer" id="mf-mobile-drawer">' +
        '    <div class="mobile-drawer-list">' +
        mobileLinksHtml +
        '    </div>' +
        '  </div>' +
        '</header>';

      var menuBtn = document.getElementById('mf-menu-toggle');
      var drawer = document.getElementById('mf-mobile-drawer');
      if (menuBtn && drawer) {
        menuBtn.addEventListener('click', function () {
          var open = drawer.classList.toggle('is-open');
          menuBtn.setAttribute('aria-expanded', String(open));
          menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
          menuBtn.innerHTML = open ? ICONS.close : ICONS.menu;
        });
      }
    }

    if (footerHost) {
      footerHost.innerHTML =
        '<footer class="site-footer">' +
        '  <div class="container footer-grid">' +
        '    <div>' +
        '      <div class="footer-brand">Multiforme</div>' +
        '      <p class="footer-copy">Casa de mobiliario arquitectónico contemporáneo. Cada pieza se concibe en series numeradas con maderas europeas certificadas, piedra natural apomazada, terciopelos italianos y herrajes en bronce cepillado.</p>' +
        '      <div style="margin-top: 1.25rem;">' +
        '        <button type="button" class="btn-ghost" data-theme-toggle data-theme-footer></button>' +
        '      </div>' +
        '    </div>' +
        '    <div>' +
        '      <h4 class="footer-heading">Colección</h4>' +
        '      <ul class="footer-list">' +
        '        <li><a href="catalogo.html">Catálogo completo</a></li>' +
        '        <li><a href="catalogo.html?categoria=Sala">Sala y estar</a></li>' +
        '        <li><a href="catalogo.html?categoria=Comedor">Comedor</a></li>' +
        '        <li><a href="catalogo.html?categoria=Dormitorio">Dormitorio</a></li>' +
        '        <li><a href="catalogo.html?categoria=Iluminaci%C3%B3n">Iluminación</a></li>' +
        '      </ul>' +
        '    </div>' +
        '    <div>' +
        '      <h4 class="footer-heading">Showroom y Atención</h4>' +
        '      <ul class="footer-list">' +
        '        <li><a href="contacto.html">Cita privada en showroom</a></li>' +
        '        <li><a href="carrito.html">Bolsa de compras</a></li>' +
        '        <li><a href="carrito.html?tab=favoritos">Lista de favoritos</a></li>' +
        '      </ul>' +
        '      <p class="footer-address">Calle de Ortega y Gasset 48, Madrid<br />concierge@multiforme.com</p>' +
        '    </div>' +
        '  </div>' +
        '  <div class="footer-admin-bar">' +
        '    <div class="container footer-admin-inner">' +
        '      <div class="footer-admin-text"><strong>Administración de catálogo</strong> · Acceso exclusivo para agregar o borrar productos de la colección.</div>' +
        '      <a href="admin.html" class="btn-admin-trigger">' +
        ICONS.lock +
        '        <span>Vista de administrador</span>' +
        ICONS.arrowRight +
        '      </a>' +
        '    </div>' +
        '  </div>' +
        '  <div class="container footer-legal">' +
        '    <span>© ' +
        new Date().getFullYear() +
        ' Multiforme Mobiliario de Autor. Todos los derechos reservados.</span>' +
        '    <span>Garantía estructural de 10 años en maderas y bronce cepillado</span>' +
        '  </div>' +
        '</footer>';
    }

    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.addEventListener('click', toggleTheme);
    });
    applyTheme(getTheme());
  }

  /* ---- Floating Showcase HTML + Cursor & Scroll Parallax ---- */
  function createFloatingShowcaseHTML(opts) {
    var clickable = Boolean(opts.href);
    var tagStart = clickable
      ? '<a href="' + escapeHtml(opts.href) + '" class="floating-showcase is-clickable" data-floating-showcase>'
      : '<div class="floating-showcase" data-floating-showcase>';
    var tagEnd = clickable ? '</a>' : '</div>';

    var plaqueHtml = '';
    if (opts.title || opts.price) {
      plaqueHtml =
        '<div class="floating-plaque">' +
        '  <div style="min-width:0;">' +
        (opts.subtitle
          ? '<div class="floating-plaque-sub">' + escapeHtml(opts.subtitle) + '</div>'
          : '') +
        (opts.title
          ? '<div class="floating-plaque-title">' + escapeHtml(opts.title) + '</div>'
          : '') +
        '  </div>' +
        (opts.price
          ? '  <div style="flex-shrink:0;">' +
            '    <div class="floating-plaque-price tabular-nums">' +
            escapeHtml(opts.price) +
            '</div>' +
            '    <div class="floating-plaque-cta">Explorar pieza →</div>' +
            '  </div>'
          : '') +
        '</div>';
    }

    return (
      tagStart +
      '  <div class="floating-showcase-glow" aria-hidden="true"></div>' +
      '  <div class="floating-parallax-plane" data-parallax-plane>' +
      '    <div class="animate-levitate">' +
      '      <div class="floating-showcase-frame">' +
      '        <img src="' +
      escapeHtml(normalizeImagePath(opts.src)) +
      '" alt="' +
      escapeHtml(opts.alt) +
      '" />' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="floating-floor-shadow animate-shadow-breathe" aria-hidden="true"></div>' +
      plaqueHtml +
      tagEnd
    );
  }

  function initFloatingShowcases() {
    var showcases = document.querySelectorAll('[data-floating-showcase]');
    if (!showcases.length) return;
    var prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    showcases.forEach(function (box) {
      var plane = box.querySelector('[data-parallax-plane]');
      if (!plane) return;

      var pointerX = 0;
      var pointerY = 0;
      var scrollY = 0;

      function applyTransform() {
        var rotX = (-pointerY * 7).toFixed(2);
        var rotY = (pointerX * 9).toFixed(2);
        var tx = (pointerX * 16).toFixed(2);
        plane.style.transform =
          'translate3d(' +
          tx +
          'px, ' +
          scrollY.toFixed(2) +
          'px, 0) rotateX(' +
          rotX +
          'deg) rotateY(' +
          rotY +
          'deg)';
      }

      box.addEventListener('pointermove', function (e) {
        var rect = box.getBoundingClientRect();
        pointerX = (e.clientX - rect.left) / rect.width - 0.5;
        pointerY = (e.clientY - rect.top) / rect.height - 0.5;
        requestAnimationFrame(applyTransform);
      });

      box.addEventListener('pointerleave', function () {
        pointerX = 0;
        pointerY = 0;
        requestAnimationFrame(applyTransform);
      });

      window.addEventListener(
        'scroll',
        function () {
          var rect = box.getBoundingClientRect();
          var vh = window.innerHeight || 800;
          var progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
          scrollY = 16 - progress * 36;
          requestAnimationFrame(applyTransform);
        },
        { passive: true }
      );
    });
  }

  /* ---- Gallery Product Card Builder ---- */
  function createProductCardHTML(producto, index, floating) {
    var fav = isFavorite(producto.id);
    var agotado = producto.stock <= 0;
    var delay = ((index || 0) % 4) * 0.85 + 's';
    var detailUrl = 'producto.html?id=' + encodeURIComponent(producto.id);
    var imgSrc = escapeHtml(normalizeImagePath(producto.imagen));

    var stockBadge = '';
    if (agotado) {
      stockBadge = '<span class="stock-tag--out">Agotado</span>';
    } else if (producto.stock <= 2) {
      stockBadge = '<span class="stock-tag--low">Últimas ' + producto.stock + '</span>';
    }

    return (
      '<article class="product-card reveal-item" style="transition-delay:' +
      Math.min((index || 0) * 50, 220) +
      'ms">' +
      '  <div class="product-card-stage">' +
      '    <a href="' +
      detailUrl +
      '" style="display:block;">' +
      '      <div class="' +
      (floating ? 'animate-levitate-subtle' : '') +
      '"' +
      (floating ? ' style="animation-delay:' + delay + '"' : '') +
      '>' +
      '        <div class="product-card-media-box">' +
      '          <img class="product-card-img-primary" src="' +
      imgSrc +
      '" alt="' +
      escapeHtml(producto.nombre + ' — ' + producto.material) +
      '" loading="lazy" />' +
      '          <img class="product-card-img-detail" src="' +
      imgSrc +
      '" alt="" aria-hidden="true" loading="lazy" />' +
      '          <div class="product-card-scrim"><span class="tabular-nums">' +
      escapeHtml(producto.dimensiones + ' · ' + producto.origen) +
      '</span></div>' +
      '        </div>' +
      '      </div>' +
      '      <div class="product-card-shadow' +
      (floating ? ' animate-shadow-breathe-subtle' : '') +
      '"' +
      (floating ? ' style="animation-delay:' + delay + '"' : '') +
      ' aria-hidden="true"></div>' +
      '    </a>' +
      '    <button type="button" class="product-fav-btn' +
      (fav ? ' is-active' : '') +
      '" data-fav-id="' +
      escapeHtml(producto.id) +
      '" aria-pressed="' +
      String(fav) +
      '" aria-label="' +
      escapeHtml(
        fav
          ? 'Quitar ' + producto.nombre + ' de favoritos'
          : 'Guardar ' + producto.nombre + ' en favoritos'
      ) +
      '">' +
      (fav ? ICONS.heartFilled : ICONS.heart) +
      '</button>' +
      '  </div>' +
      '  <div class="product-card-body">' +
      '    <div>' +
      '      <div class="product-card-meta">' +
      '        <div class="product-card-mat"><span>' +
      escapeHtml(producto.categoria) +
      '</span> · <span>' +
      escapeHtml(producto.material) +
      '</span></div>' +
      stockBadge +
      '      </div>' +
      '      <h3 class="product-card-title"><a href="' +
      detailUrl +
      '">' +
      escapeHtml(producto.nombre) +
      '</a></h3>' +
      '    </div>' +
      '    <div class="product-card-footer">' +
      '      <span class="product-card-price tabular-nums">' +
      escapeHtml(formatUSD(producto.precio)) +
      '</span>' +
      '      <div class="product-card-actions">' +
      '        <a href="' +
      detailUrl +
      '" class="link-subtle"><span>Ver pieza</span>' +
      ICONS.arrowUpRight +
      '</a>' +
      '        <button type="button" class="btn-sweep btn-sweep--dark btn-sweep--sm" data-add-cart="' +
      escapeHtml(producto.id) +
      '"' +
      (agotado ? ' disabled' : '') +
      '>' +
      '          <span>' +
      ICONS.plus +
      '</span>' +
      '          <span>' +
      (agotado ? 'Sin stock' : 'Añadir') +
      '</span>' +
      '        </button>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</article>'
    );
  }

  function attachCardEvents(container, onFavoriteChange) {
    if (!container || container.dataset.mfBound === '1') return;
    container.dataset.mfBound = '1';

    container.addEventListener('click', function (e) {
      var favBtn = e.target.closest('[data-fav-id]');
      if (favBtn) {
        var pid = favBtn.getAttribute('data-fav-id');
        var nextState = toggleFavorite(pid);
        favBtn.classList.toggle('is-active', nextState);
        favBtn.setAttribute('aria-pressed', String(nextState));
        favBtn.innerHTML = nextState ? ICONS.heartFilled : ICONS.heart;
        if (typeof onFavoriteChange === 'function') onFavoriteChange(pid, nextState);
        return;
      }

      var addBtn = e.target.closest('[data-add-cart]');
      if (addBtn) {
        var cid = addBtn.getAttribute('data-add-cart');
        addToCart(cid);
      }
    });
  }

  /* ---- Scroll Reveal Observer ---- */
  function initRevealObserver() {
    var items = document.querySelectorAll('.reveal-item:not(.is-visible)');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    items.forEach(function (el) {
      obs.observe(el);
    });
  }

  window.Multiforme = {
    ICONS: ICONS,
    DEFAULT_PRODUCTOS: DEFAULT_PRODUCTOS,
    escapeHtml: escapeHtml,
    formatUSD: formatUSD,
    normalizeImagePath: normalizeImagePath,
    getTheme: getTheme,
    toggleTheme: toggleTheme,
    applyTheme: applyTheme,
    showToast: showToast,
    loadProductos: loadProductos,
    getProductosSync: getProductosSync,
    addProduct: addProduct,
    deleteProduct: deleteProduct,
    getCart: getCart,
    addToCart: addToCart,
    updateCartQty: updateCartQty,
    removeFromCart: removeFromCart,
    completeOrder: completeOrder,
    getFavorites: getFavorites,
    toggleFavorite: toggleFavorite,
    isFavorite: isFavorite,
    renderSharedChrome: renderSharedChrome,
    createFloatingShowcaseHTML: createFloatingShowcaseHTML,
    initFloatingShowcases: initFloatingShowcases,
    createProductCardHTML: createProductCardHTML,
    attachCardEvents: attachCardEvents,
    initRevealObserver: initRevealObserver,
  };
})();

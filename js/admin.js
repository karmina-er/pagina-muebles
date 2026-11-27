/* ==========================================================================
   Multiforme — Exclusive Admin Console Controller (Login + Add/Delete Only)
   ========================================================================== */

(function () {
  'use strict';

  var MF = window.Multiforme;

  var GALERIA_ESTUDIO = [
    { label: 'Sofá Modular Valenza', path: 'img/sofa_modular_valenza_1795138657480.jpg' },
    { label: 'Mesa de Comedor Aurelia', path: 'img/mesa_comedor_aurelia_1795138656800.jpg' },
    { label: 'Butaca Borghese', path: 'img/butaca_borghese_1795138658041.jpg' },
    { label: 'Aparador Palazzo', path: 'img/aparador_palazzo_1795138656345.jpg' },
    { label: 'Lámpara de Pie Solis', path: 'img/lampara_pie_solis_1795138657171.jpg' },
    { label: 'Diván Medicea', path: 'img/divan_medicea_1795138657341.jpg' },
    { label: 'Consola Bellagio', path: 'img/consola_bellagio_1795138656611.jpg' },
    { label: 'Cama Imperial Verona', path: 'img/cama_imperial_verona_1795138657622.jpg' },
  ];

  var ICON_EYE =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>';
  var ICON_EYE_OFF =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/></svg>';
  var ICON_LOGOUT =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>';
  var ICON_ADD_PKG =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 16h6"/><path d="M19 13v6"/><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m7.5 4.27 9 5.15"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" x2="12" y1="22" y2="12"/></svg>';

  var state = {
    autenticado: false,
    productos: [],
    verPassword: false,
    loginError: '',
    confirmDeleteId: null,
    selectedImage: GALERIA_ESTUDIO[0].path,
  };

  var host = document.getElementById('admin-host');

  function renderLogin() {
    host.innerHTML =
      '<div class="admin-shell">' +
      '  <header class="admin-header">' +
      '    <div class="admin-header-inner">' +
      '      <div style="display:flex; align-items:center; gap:0.75rem;">' +
      '        <span class="brand-wordmark">Multiforme</span>' +
      '        <span class="admin-badge">Acceso Admin</span>' +
      '      </div>' +
      '      <a href="index.html" class="link-subtle">' +
      MF.ICONS.arrowLeft +
      '        <span>Volver a la tienda</span>' +
      '      </a>' +
      '    </div>' +
      '  </header>' +
      '  <section class="admin-login-wrap">' +
      '    <div class="surface-card page-enter" style="display:flex; flex-direction:column; gap:1.5rem;">' +
      '      <div style="padding-bottom:1.25rem; border-bottom:1px solid var(--border-subtle);">' +
      '        <div class="eyebrow" style="display:inline-flex; align-items:center; gap:0.45rem;">' +
      MF.ICONS.lock +
      '          <span>Zona Exclusiva de Administrador</span>' +
      '        </div>' +
      '        <h1 class="font-display" style="margin-top:0.5rem; font-size:2.15rem;">Iniciar sesión</h1>' +
      '        <p style="margin:0.4rem 0 0; font-size:0.875rem; color:var(--text-secondary);">Ingresa tus credenciales para agregar o eliminar piezas del catálogo.</p>' +
      '      </div>' +
      (state.loginError
        ? '<div role="alert" class="alert-danger">' +
          MF.ICONS.alert +
          '<span>' +
          MF.escapeHtml(state.loginError) +
          '</span></div>'
        : '') +
      '      <form id="admin-login-form" novalidate style="display:flex; flex-direction:column; gap:1rem;">' +
      '        <div>' +
      '          <label for="admin-user" class="field-label">Usuario</label>' +
      '          <input id="admin-user" type="text" autocomplete="username" placeholder="Usuario de administrador" class="input-control" />' +
      '        </div>' +
      '        <div>' +
      '          <label for="admin-password" class="field-label">Contraseña</label>' +
      '          <div style="position:relative;">' +
      '            <input id="admin-password" type="' +
      (state.verPassword ? 'text' : 'password') +
      '" autocomplete="current-password" placeholder="••••••••" class="input-control" style="padding-right:2.75rem;" />' +
      '            <button type="button" id="toggle-pass-btn" aria-label="' +
      (state.verPassword ? 'Ocultar contraseña' : 'Mostrar contraseña') +
      '" style="position:absolute; right:0.6rem; top:50%; transform:translateY(-50%); background:transparent; border:0; color:var(--text-muted); cursor:pointer; padding:0.35rem;">' +
      (state.verPassword ? ICON_EYE_OFF : ICON_EYE) +
      '            </button>' +
      '          </div>' +
      '        </div>' +
      '        <button type="submit" class="btn-sweep btn-sweep--dark btn-sweep--md" style="width:100%; margin-top:0.4rem;"><span>Ingresar al panel</span></button>' +
      '      </form>' +
      '    </div>' +
      '  </section>' +
      '  <footer style="padding:1.25rem; text-align:center; font-size:0.75rem; color:var(--text-muted);">Multiforme · Consola Exclusiva de Administración</footer>' +
      '</div>';

    var togglePassBtn = document.getElementById('toggle-pass-btn');
    var userEl = document.getElementById('admin-user');
    var passEl = document.getElementById('admin-password');
    var formEl = document.getElementById('admin-login-form');

    if (togglePassBtn && passEl) {
      togglePassBtn.addEventListener('click', function () {
        state.verPassword = !state.verPassword;
        passEl.type = state.verPassword ? 'text' : 'password';
        togglePassBtn.innerHTML = state.verPassword ? ICON_EYE_OFF : ICON_EYE;
        togglePassBtn.setAttribute(
          'aria-label',
          state.verPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'
        );
      });
    }

    if (formEl) {
      formEl.addEventListener('submit', function (e) {
        e.preventDefault();
        var u = userEl ? userEl.value.trim() : '';
        var p = passEl ? passEl.value : '';
        if (!u || !p) {
          state.loginError = 'Ingresa tu usuario y contraseña para continuar.';
          render();
          return;
        }
        if (u === 'admin' && p === '1234') {
          state.autenticado = true;
          state.loginError = '';
          render();
        } else {
          state.loginError = 'Usuario o contraseña incorrectos.';
          render();
        }
      });
    }
  }

  function renderWorkspace() {
    var rowsHtml =
      state.productos.length > 0
        ? state.productos
            .map(function (p) {
              var isDeleting = state.confirmDeleteId === p.id;
              return (
                '<div class="admin-row">' +
                '  <div style="display:flex; align-items:center; gap:1rem; min-width:0;">' +
                '    <img src="' +
                MF.escapeHtml(MF.normalizeImagePath(p.imagen)) +
                '" alt="' +
                MF.escapeHtml(p.nombre) +
                '" class="admin-thumb" />' +
                '    <div style="min-width:0;">' +
                '      <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">' +
                '        <span class="font-mono" style="font-size:0.6875rem; color:var(--accent);">' +
                MF.escapeHtml(p.sku) +
                '</span>' +
                '        <span style="font-size:0.75rem; color:var(--text-muted);">· ' +
                MF.escapeHtml(p.categoria) +
                '</span>' +
                '      </div>' +
                '      <div class="font-display" style="font-size:1.3rem; line-height:1.2;">' +
                MF.escapeHtml(p.nombre) +
                '</div>' +
                '      <div style="font-size:0.75rem; color:var(--text-secondary);">' +
                MF.escapeHtml(p.material) +
                ' · <span class="font-mono tabular-nums" style="color:var(--text-primary); font-weight:500;">' +
                MF.escapeHtml(MF.formatUSD(p.precio)) +
                '</span></div>' +
                '    </div>' +
                '  </div>' +
                '  <div style="display:flex; align-items:center; justify-content:flex-end; flex-shrink:0;">' +
                (!isDeleting
                  ? '<button type="button" class="btn-delete-item" data-ask-delete="' +
                    MF.escapeHtml(p.id) +
                    '">' +
                    MF.ICONS.trash +
                    '<span>Borrar producto</span></button>'
                  : '<div style="display:inline-flex; align-items:center; gap:0.5rem;">' +
                    '  <button type="button" class="btn-confirm-delete" data-confirm-delete="' +
                    MF.escapeHtml(p.id) +
                    '">Confirmar borrado</button>' +
                    '  <button type="button" class="link-subtle" id="cancel-delete-btn">Cancelar</button>' +
                    '</div>') +
                '  </div>' +
                '</div>'
              );
            })
            .join('')
        : '<div style="padding:4rem 1rem; text-align:center;">' +
          '  <p style="margin:0 0 1rem; font-size:0.875rem; color:var(--text-muted);">No hay productos en el catálogo.</p>' +
          '  <button type="button" id="btn-empty-add" class="btn-sweep btn-sweep--dark btn-sweep--md"><span>Agregar primer producto</span></button>' +
          '</div>';

    host.innerHTML =
      '<div class="admin-shell">' +
      '  <header class="admin-header">' +
      '    <div class="admin-header-inner">' +
      '      <div style="display:flex; align-items:center; gap:0.75rem;">' +
      '        <span class="brand-wordmark">Multiforme</span>' +
      '        <span class="admin-badge">Admin</span>' +
      '      </div>' +
      '      <div style="display:flex; align-items:center; gap:0.65rem;">' +
      '        <a href="index.html" class="btn-ghost">' +
      MF.ICONS.arrowLeft +
      '<span>Ir a la tienda</span></a>' +
      '        <button type="button" id="admin-logout-btn" class="btn-ghost">' +
      ICON_LOGOUT +
      '<span>Cerrar sesión</span></button>' +
      '      </div>' +
      '    </div>' +
      '  </header>' +
      '  <main class="admin-workspace page-enter">' +
      '    <div class="page-header">' +
      '      <div>' +
      '        <div class="eyebrow">Panel Exclusivo de Catálogo</div>' +
      '        <h1 class="page-title">Agregar y borrar productos</h1>' +
      '        <p style="margin:0.4rem 0 0; font-size:0.875rem; color:var(--text-secondary);">' +
      state.productos.length +
      (state.productos.length === 1 ? ' pieza publicada' : ' piezas publicadas') +
      ' en el catálogo.</p>' +
      '      </div>' +
      '      <button type="button" id="btn-open-add-modal" class="btn-sweep btn-sweep--dark btn-sweep--md">' +
      '        <span>' +
      ICON_ADD_PKG +
      '</span><span>Agregar producto</span>' +
      '      </button>' +
      '    </div>' +
      '    <div class="admin-list">' +
      rowsHtml +
      '</div>' +
      '  </main>' +
      '  <div class="modal-backdrop" id="admin-add-modal" role="dialog" aria-modal="true" aria-labelledby="admin-modal-title">' +
      '    <div class="modal-panel">' +
      '      <div style="display:flex; align-items:center; justify-content:space-between; padding-bottom:1rem; border-bottom:1px solid var(--border-subtle); margin-bottom:1.25rem;">' +
      '        <h2 id="admin-modal-title" class="font-display" style="font-size:1.85rem;">Agregar nuevo producto</h2>' +
      '        <button type="button" id="btn-close-modal" aria-label="Cerrar ventana" style="background:transparent; border:0; color:var(--text-muted); cursor:pointer; padding:0.35rem;">' +
      MF.ICONS.close +
      '</button>' +
      '      </div>' +
      '      <div id="admin-form-error" role="alert" class="alert-danger" style="display:none; margin-bottom:1rem;"></div>' +
      '      <form id="admin-add-form" style="display:flex; flex-direction:column; gap:1rem;">' +
      '        <div class="form-grid-2">' +
      '          <div><label class="field-label">Nombre de la pieza *</label><input type="text" id="add-nombre" placeholder="Ej. Sillón Esquinero Veneto" class="input-control" /></div>' +
      '          <div><label class="field-label">Código SKU *</label><input type="text" id="add-sku" class="input-control font-mono" style="text-transform:uppercase;" value="MF-NEW-' +
      String(state.productos.length + 1).padStart(2, '0') +
      '" /></div>' +
      '        </div>' +
      '        <div class="form-grid-3">' +
      '          <div><label class="field-label">Categoría</label><select id="add-categoria" class="select-control"><option value="Sala">Sala</option><option value="Comedor">Comedor</option><option value="Dormitorio">Dormitorio</option><option value="Iluminación">Iluminación</option><option value="Estudio">Estudio</option></select></div>' +
      '          <div><label class="field-label">Precio (USD) *</label><input type="number" min="1" id="add-precio" value="2800" class="input-control font-mono" /></div>' +
      '          <div><label class="field-label">Stock inicial *</label><input type="number" min="0" id="add-stock" value="3" class="input-control font-mono" /></div>' +
      '        </div>' +
      '        <div class="form-grid-2">' +
      '          <div><label class="field-label">Material principal *</label><input type="text" id="add-material" placeholder="Ej. Terciopelo Vino y Nogal" class="input-control" /></div>' +
      '          <div><label class="field-label">Acabados (separados por coma)</label><input type="text" id="add-acabados" value="Terciopelo Vino, Bronce Cepillado" class="input-control" /></div>' +
      '        </div>' +
      '        <div class="form-grid-3">' +
      '          <div><label class="field-label">Dimensiones</label><input type="text" id="add-dimensiones" value="180 × 90 × 76 cm" class="input-control font-mono" /></div>' +
      '          <div><label class="field-label">Peso neto</label><input type="text" id="add-peso" value="45 kg" class="input-control font-mono" /></div>' +
      '          <div><label class="field-label">Origen</label><input type="text" id="add-origen" value="Milán, Italia" class="input-control" /></div>' +
      '        </div>' +
      '        <div style="padding:1rem; background:var(--bg-cream); border:1px solid var(--border-subtle); border-radius:var(--radius-sm); display:flex; flex-direction:column; gap:0.75rem;">' +
      '          <div style="display:flex; flex-wrap:wrap; align-items:flex-end; justify-content:space-between; gap:0.75rem;">' +
      '            <div style="flex:1; min-width:12rem;">' +
      '              <label class="field-label">Fotografía de estudio (catálogo base)</label>' +
      '              <select id="add-imagen-select" class="select-control">' +
      GALERIA_ESTUDIO.map(function (g) {
        return '<option value="' + g.path + '">' + g.label + '</option>';
      }).join('') +
      '              </select>' +
      '            </div>' +
      '            <label class="btn-ghost" style="border-color:var(--accent);"><span>Subir foto propia</span><input type="file" accept="image/*" id="add-imagen-file" class="sr-only" /></label>' +
      '          </div>' +
      '          <div style="display:flex; align-items:center; gap:1rem;">' +
      '            <img id="add-imagen-preview" src="' +
      GALERIA_ESTUDIO[0].path +
      '" alt="Vista previa" style="width:6rem; height:4.5rem; object-fit:cover; border-radius:var(--radius-sm); border:1px solid var(--border-strong);" />' +
      '            <label class="checkbox-label"><input type="checkbox" id="add-destacado" /><span>Destacar pieza en página de inicio</span></label>' +
      '          </div>' +
      '        </div>' +
      '        <div><label class="field-label">Descripción curatorial *</label><textarea id="add-descripcion" rows="3" placeholder="Describe materiales, proporciones y acabados artesanales..." class="textarea-control"></textarea></div>' +
      '        <div style="padding-top:0.85rem; border-top:1px solid var(--border-subtle); display:flex; justify-content:flex-end; gap:0.75rem;">' +
      '          <button type="button" id="btn-cancel-modal" class="btn-ghost">Cancelar</button>' +
      '          <button type="submit" class="btn-sweep btn-sweep--dark btn-sweep--md"><span>Agregar al catálogo</span></button>' +
      '        </div>' +
      '      </form>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    var logoutBtn = document.getElementById('admin-logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        state.autenticado = false;
        state.confirmDeleteId = null;
        render();
      });
    }

    host.querySelectorAll('[data-ask-delete]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.confirmDeleteId = btn.getAttribute('data-ask-delete');
        render();
      });
    });

    host.querySelectorAll('[data-confirm-delete]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.productos = MF.deleteProduct(btn.getAttribute('data-confirm-delete'));
        state.confirmDeleteId = null;
        render();
      });
    });

    var cancelDelBtn = document.getElementById('cancel-delete-btn');
    if (cancelDelBtn) {
      cancelDelBtn.addEventListener('click', function () {
        state.confirmDeleteId = null;
        render();
      });
    }

    var modal = document.getElementById('admin-add-modal');
    function openModal() {
      state.selectedImage = GALERIA_ESTUDIO[0].path;
      if (modal) modal.classList.add('is-open');
    }
    function closeModal() {
      if (modal) modal.classList.remove('is-open');
    }

    var openBtn = document.getElementById('btn-open-add-modal');
    var emptyAddBtn = document.getElementById('btn-empty-add');
    var closeBtn = document.getElementById('btn-close-modal');
    var cancelBtn = document.getElementById('btn-cancel-modal');
    if (openBtn) openBtn.addEventListener('click', openModal);
    if (emptyAddBtn) emptyAddBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

    var imgSelect = document.getElementById('add-imagen-select');
    var imgFile = document.getElementById('add-imagen-file');
    var imgPreview = document.getElementById('add-imagen-preview');

    if (imgSelect) {
      imgSelect.addEventListener('change', function () {
        if (imgSelect.value) {
          state.selectedImage = imgSelect.value;
          if (imgPreview) imgPreview.src = state.selectedImage;
        }
      });
    }

    if (imgFile) {
      imgFile.addEventListener('change', function () {
        var file = imgFile.files && imgFile.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          if (typeof reader.result === 'string') {
            state.selectedImage = reader.result;
            if (imgPreview) imgPreview.src = reader.result;
          }
        };
        reader.readAsDataURL(file);
      });
    }

    var addForm = document.getElementById('admin-add-form');
    var formErr = document.getElementById('admin-form-error');
    if (addForm) {
      addForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var nombre = document.getElementById('add-nombre').value.trim();
        var sku = document.getElementById('add-sku').value.trim();
        var categoria = document.getElementById('add-categoria').value;
        var precio = Number(document.getElementById('add-precio').value);
        var stock = Number(document.getElementById('add-stock').value);
        var material = document.getElementById('add-material').value.trim();
        var acabadosRaw = document.getElementById('add-acabados').value;
        var dimensiones = document.getElementById('add-dimensiones').value.trim();
        var peso = document.getElementById('add-peso').value.trim();
        var origen = document.getElementById('add-origen').value.trim();
        var destacado = document.getElementById('add-destacado').checked;
        var descripcion = document.getElementById('add-descripcion').value.trim();

        var err = '';
        if (nombre.length < 3) err = 'El nombre de la pieza debe tener al menos 3 caracteres.';
        else if (sku.length < 3) err = 'Indica un código SKU válido.';
        else if (material.length < 3) err = 'Especifica el material principal.';
        else if (!isFinite(precio) || precio <= 0) err = 'El precio debe ser mayor que cero.';
        else if (!isFinite(stock) || stock < 0) err = 'El stock no puede ser negativo.';
        else if (descripcion.length < 10) err = 'Añade una breve descripción comercial (mínimo 10 caracteres).';

        if (err) {
          formErr.textContent = err;
          formErr.style.display = 'flex';
          return;
        }

        var acabados = acabadosRaw
          .split(',')
          .map(function (s) {
            return s.trim();
          })
          .filter(Boolean);

        state.productos = MF.addProduct({
          nombre: nombre,
          sku: sku.toUpperCase(),
          categoria: categoria,
          material: material,
          acabados: acabados.length ? acabados : [material],
          precio: Math.round(precio),
          stock: Math.floor(stock),
          dimensiones: dimensiones || 'Por confirmar',
          peso: peso || 'Por confirmar',
          origen: origen || 'Atelier Multiforme',
          imagen: state.selectedImage || GALERIA_ESTUDIO[0].path,
          descripcion: descripcion,
          destacado: destacado,
        });

        closeModal();
        render();
      });
    }
  }

  function render() {
    if (!host) return;
    if (!state.autenticado) renderLogin();
    else renderWorkspace();
  }

  MF.loadProductos().then(function (productos) {
    state.productos = productos;
    render();
  });
})();

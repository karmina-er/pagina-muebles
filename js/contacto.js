/* ==========================================================================
   Multiforme — Contacto Page Controller (Validated Contact Form)
   ========================================================================== */

(function () {
  'use strict';

  var MF = window.Multiforme;
  MF.renderSharedChrome('contacto');

  var form = document.getElementById('contacto-form');
  var successBox = document.getElementById('contacto-success');
  var countEl = document.getElementById('contacto-msg-count');

  var fields = {
    nombre: document.getElementById('contacto-nombre'),
    email: document.getElementById('contacto-email'),
    telefono: document.getElementById('contacto-telefono'),
    motivo: document.getElementById('contacto-motivo'),
    showroom: document.getElementById('contacto-showroom'),
    mensaje: document.getElementById('contacto-mensaje'),
    privacidad: document.getElementById('contacto-privacidad'),
  };

  var errorEls = {
    nombre: document.getElementById('err-nombre'),
    email: document.getElementById('err-email'),
    telefono: document.getElementById('err-telefono'),
    mensaje: document.getElementById('err-mensaje'),
    privacidad: document.getElementById('err-privacidad'),
  };

  var touched = {};

  function setError(key, msg) {
    var errEl = errorEls[key];
    var inputEl = fields[key];
    if (!errEl) return;
    if (msg) {
      errEl.innerHTML = MF.ICONS.alert + '<span>' + MF.escapeHtml(msg) + '</span>';
      errEl.style.display = 'flex';
      if (inputEl) {
        inputEl.classList.add('has-error');
        inputEl.setAttribute('aria-invalid', 'true');
      }
    } else {
      errEl.textContent = '';
      errEl.style.display = 'none';
      if (inputEl) {
        inputEl.classList.remove('has-error');
        inputEl.setAttribute('aria-invalid', 'false');
      }
    }
  }

  function validateField(key) {
    if (key === 'nombre') {
      var val = fields.nombre.value.trim();
      setError('nombre', val.length < 3 ? 'Ingresa tu nombre y apellido (mínimo 3 caracteres).' : '');
      return val.length >= 3;
    }
    if (key === 'email') {
      var emailVal = fields.email.value.trim();
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailVal);
      setError('email', ok ? '' : 'Introduce una dirección de correo electrónico válida.');
      return ok;
    }
    if (key === 'telefono') {
      var digits = fields.telefono.value.replace(/\D/g, '');
      var okTel = digits.length >= 8 && digits.length <= 15;
      setError('telefono', okTel ? '' : 'Ingresa un teléfono de contacto válido (8 a 15 dígitos).');
      return okTel;
    }
    if (key === 'mensaje') {
      var len = fields.mensaje.value.trim().length;
      setError(
        'mensaje',
        len < 20
          ? 'Describe tu proyecto o consulta (mínimo 20 caracteres; llevas ' + len + ').'
          : ''
      );
      return len >= 20;
    }
    if (key === 'privacidad') {
      var checked = fields.privacidad.checked;
      setError(
        'privacidad',
        checked ? '' : 'Debes aceptar la política de privacidad para enviar la solicitud.'
      );
      return checked;
    }
    return true;
  }

  ['nombre', 'email', 'telefono', 'mensaje', 'privacidad'].forEach(function (key) {
    var el = fields[key];
    if (!el) return;
    var evt = key === 'privacidad' ? 'change' : 'input';
    el.addEventListener(evt, function () {
      if (key === 'mensaje' && countEl) {
        countEl.textContent = fields.mensaje.value.trim().length + '/20 mín.';
      }
      if (touched[key] || key === 'privacidad') {
        validateField(key);
      }
    });
    el.addEventListener('blur', function () {
      touched[key] = true;
      validateField(key);
    });
  });

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var keys = ['nombre', 'email', 'telefono', 'mensaje', 'privacidad'];
      var allOk = true;
      keys.forEach(function (k) {
        touched[k] = true;
        if (!validateField(k)) allOk = false;
      });
      if (!allOk) return;

      var nombre = fields.nombre.value.trim();
      var email = fields.email.value.trim();
      var motivo = fields.motivo.value;
      var showroom = fields.showroom.value;

      form.style.display = 'none';
      if (successBox) {
        successBox.style.display = 'block';
        successBox.innerHTML =
          '<div style="display:flex; gap:0.75rem; align-items:flex-start;">' +
          '  <span style="color:var(--accent); margin-top:2px;">' +
          MF.ICONS.check +
          '</span>' +
          '  <div>' +
          '    <div class="font-mono" style="font-size:0.75rem; color:var(--accent);">SOLICITUD REGISTRADA</div>' +
          '    <h2 class="font-display" style="margin-top:0.35rem; font-size:2rem;">Hemos recibido tu consulta, ' +
          MF.escapeHtml(nombre) +
          '</h2>' +
          '    <p style="margin-top:0.5rem; font-size:0.875rem; color:var(--text-secondary); line-height:1.6;">Un asesor sénior del showroom <strong>' +
          MF.escapeHtml(showroom) +
          '</strong> responderá a <strong>' +
          MF.escapeHtml(email) +
          '</strong> en menos de 24 horas hábiles respecto a: <em>' +
          MF.escapeHtml(motivo) +
          '</em>.</p>' +
          '  </div>' +
          '</div>' +
          '<button type="button" id="contacto-reset" class="btn-sweep btn-sweep--dark btn-sweep--md" style="margin-top:1.5rem;"><span>Enviar otra consulta</span></button>';

        var resetBtn = document.getElementById('contacto-reset');
        if (resetBtn) {
          resetBtn.addEventListener('click', function () {
            form.reset();
            touched = {};
            if (countEl) countEl.textContent = '0/20 mín.';
            keys.forEach(function (k) {
              setError(k, '');
            });
            successBox.style.display = 'none';
            form.style.display = 'flex';
          });
        }
      }
      MF.showToast('Solicitud de asesoría enviada correctamente.');
    });
  }
})();

/* SmartAuditorIA V4.0 — Interactividad sobria y accesible (Lightbox, Filtros, Selectores) */
(function () {
  'use strict';

  function ensureLightbox() {
    var existing = document.getElementById('saLightbox');
    if (existing) return existing;
    var el = document.createElement('div');
    el.id = 'saLightbox';
    el.className = 'lightbox-backdrop';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-labelledby', 'saLightboxTitle');
    el.innerHTML =
      '<div class="lightbox-dialog">' +
      '  <div class="lightbox-header">' +
      '    <div><div class="lightbox-title" id="saLightboxTitle"></div><div id="saLightboxMeta" style="font-size:0.74rem;color:#626262;"></div></div>' +
      '    <button type="button" class="lightbox-close" id="saLightboxClose" aria-label="Cerrar vista ampliada">Cerrar (ESC)</button>' +
      '  </div>' +
      '  <div class="lightbox-media"><img id="saLightboxImg" src="" alt="" /></div>' +
      '  <div class="lightbox-caption"><span id="saLightboxDesc"></span><a id="saLightboxLink" href="#" target="_blank" rel="noopener" class="inline-ext" style="display:none;color:#9B1D1C;font-weight:700;text-decoration:none;">Abrir fuente externa <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg></a></div>' +
      '</div>';
    document.body.appendChild(el);

    function close() {
      el.classList.remove('open');
      document.body.style.overflow = '';
    }
    el.addEventListener('click', function (e) { if (e.target === el) close(); });
    document.getElementById('saLightboxClose').addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && el.classList.contains('open')) close();
    });
    return el;
  }

  window.openLightbox = function (src, title, meta, desc, extUrl) {
    var lb = ensureLightbox();
    document.getElementById('saLightboxImg').src = src;
    document.getElementById('saLightboxImg').alt = title || 'Evidencia visual';
    document.getElementById('saLightboxTitle').textContent = title || 'Evidencia visual';
    document.getElementById('saLightboxMeta').textContent = meta || '';
    document.getElementById('saLightboxDesc').textContent = desc || '';
    var link = document.getElementById('saLightboxLink');
    if (extUrl) {
      link.href = extUrl;
      link.style.display = 'inline';
    } else {
      link.style.display = 'none';
    }
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    document.getElementById('saLightboxClose').focus();
  };

  document.addEventListener('DOMContentLoaded', function () {
    // Bind automatic lightbox triggers via [data-lightbox-src]
    var triggers = document.querySelectorAll('[data-lightbox-src]');
    for (var i = 0; i < triggers.length; i++) {
      (function (node) {
        node.addEventListener('click', function (e) {
          if (e.target && e.target.tagName === 'A') return;
          window.openLightbox(
            node.getAttribute('data-lightbox-src'),
            node.getAttribute('data-lightbox-title'),
            node.getAttribute('data-lightbox-meta'),
            node.getAttribute('data-lightbox-desc'),
            node.getAttribute('data-lightbox-url')
          );
        });
        node.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            node.click();
          }
        });
      })(triggers[i]);
    }
  });
})();

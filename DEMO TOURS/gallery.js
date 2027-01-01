/* Rovana Trip - gallery lightbox.
   Turns the thumbnail strip on a trip page into a lightbox viewer instead of
   opening the raw image file in a new tab. */
(function () {
  'use strict';
  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }
  ready(function () {
    var gal = document.querySelector('.gal');
    if (!gal) return;
    var st = document.createElement('style');
    st.textContent =
      '.rt-lb{position:fixed;inset:0;z-index:10000;background:rgba(6,20,33,.92);display:flex;align-items:center;' +
      'justify-content:center;padding:10px;cursor:zoom-out;-webkit-overflow-scrolling:touch}' +
      '.rt-lb img{max-width:100%;max-height:100%;border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.5)}' +
      '.rt-lb button{position:absolute;top:10px;inset-inline-end:12px;background:rgba(255,255,255,.94);border:0;' +
      'border-radius:50%;width:42px;height:42px;font-size:24px;line-height:1;cursor:pointer;color:#0a2e4d;' +
      'font-family:Arial,sans-serif}';
    document.head.appendChild(st);

    function open(src, alt) {
      var d = document.createElement('div');
      d.className = 'rt-lb';
      d.setAttribute('role', 'dialog');
      d.setAttribute('aria-modal', 'true');
      var im = document.createElement('img');
      im.src = src;
      im.alt = alt || '';
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Close');
      b.innerHTML = '&times;';
      d.appendChild(im);
      d.appendChild(b);
      document.body.appendChild(d);
      document.body.style.overflow = 'hidden';
      function close() {
        d.remove();
        document.body.style.overflow = '';
        document.removeEventListener('keydown', key);
      }
      function key(e) { if (e.key === 'Escape') close(); }
      d.addEventListener('click', close);
      document.addEventListener('keydown', key);
    }

    Array.prototype.forEach.call(gal.querySelectorAll('a'), function (a) {
      a.removeAttribute('target');
      a.setAttribute('rel', 'noopener');
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var img = a.querySelector('img');
        open(a.getAttribute('href'), img ? img.alt : '');
      });
    });
  });
})();

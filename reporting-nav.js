/* Reporting & Analytics submenu: hidden by default, toggled by clicking
   "Reporting & Analytics", with a macOS-style spring collapse/expand.
   Wraps the existing renderNav(); all pages and buttons stay as they are. */
(function () {
  var open = false;
  function apply() {
    var section = document.querySelector('.misSection');
    if (!section) return;
    var subs = Array.prototype.slice.call(section.querySelectorAll('.raSub'));
    if (!subs.length) return;
    var head = section.querySelector('button:not(.raSub)');
    if (!head) return;
    var wrap = section.querySelector('.raSubWrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'raSubWrap';
      var inner = document.createElement('div');
      inner.className = 'raSubInner';
      subs[0].parentNode.insertBefore(wrap, subs[0]);
      wrap.appendChild(inner);
      subs.forEach(function (b) { inner.appendChild(b); });
    }
    if (!head.querySelector('.raChevron')) {
      var chev = document.createElement('span');
      chev.className = 'raChevron';
      chev.textContent = '\u203A';
      head.appendChild(chev);
    }
    var want = open ? 'true' : 'false';
    if (head.getAttribute('aria-expanded') !== want) head.setAttribute('aria-expanded', want);
    if (section.classList.contains('raOpen') !== open) section.classList.toggle('raOpen', open);
    if (wrap.classList.contains('raOpen') !== open) wrap.classList.toggle('raOpen', open);
    if (!head.dataset.raBound) {
      head.dataset.raBound = '1';
      head.addEventListener('click', function () {
        open = !open;
        setTimeout(apply, 0);
        setTimeout(apply, 60);
      }, true);
    }
  }
  function install() {
    if (typeof window.renderNav === 'function' && !window.renderNav.__raWrapped) {
      var prev = window.renderNav;
      var wrapped = function () { prev.apply(this, arguments); apply(); };
      wrapped.__raWrapped = true;
      window.renderNav = wrapped;
    }
    apply();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', install);
  } else {
    install();
  }
  new MutationObserver(function () { apply(); })
    .observe(document.documentElement, { childList: true, subtree: true });
})();

/* Reporting & Analytics submenu: hidden by default; clicking it only
   expands/collapses Dashboards/Reports/POS in the sidebar (macOS-style
   spring animation) and does not open the Reporting page. Submenu items
   keep their own handlers. Also: Dashboard shows only the large centred
   glassy NEX-ORA logo and name (no KPI cards or welcome text). */
(function () {
  var open = false;
  function apply() {
    var section = document.querySelector('.misSection');
    if (section) {
      var subs = Array.prototype.slice.call(section.querySelectorAll('.raSub'));
      var head = section.querySelector('button:not(.raSub)');
      if (subs.length && head) {
        if (head.hasAttribute('onclick')) head.removeAttribute('onclick');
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
          head.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            open = !open;
            apply();
          }, true);
        }
      }
    }
    splash();
  }
  function splash() {
    var title = document.getElementById('pageTitle');
    var app = document.getElementById('app');
    if (!title || !app || app.classList.contains('hidden')) return;
    var content = document.getElementById('content') || document.getElementById('page') ||
      document.querySelector('main > div:not(.topbar)');
    if (!content) return;
    var isDash = title.textContent.trim() === 'Dashboard';
    var el = document.getElementById('nexSplash');
    if (isDash) {
      if (!el) {
        el = document.createElement('div');
        el.id = 'nexSplash';
        var logo = document.querySelector('.loginCard .logoMark svg, .brand svg, .logoMark svg');
        el.innerHTML = '<div class="nexSplashCard glass">' +
          (logo ? logo.outerHTML : '') +
          '<div class="nexSplashName">NEX-ORA</div></div>';
        content.insertBefore(el, content.firstChild);
      }
      if (!content.classList.contains('dashboardSplash')) content.classList.add('dashboardSplash');
    } else {
      if (content.classList.contains('dashboardSplash')) content.classList.remove('dashboardSplash');
      if (el) el.remove();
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
    .observe(document.documentElement, { childList: true, subtree: true, characterData: true });
})();

/* Light/Dark toggle: always switches body.dark, persists the choice and
   marks the button so the current mode is visible. */
(function () {
  function sync() {
    var dark = document.body.classList.contains('dark');
    document.querySelectorAll('.sideFoot button').forEach(function (b) {
      if (b.textContent.indexOf('Light / Dark') >= 0) {
        b.setAttribute('aria-pressed', dark ? 'true' : 'false');
        b.title = dark ? 'Dark mode on - click for light' : 'Light mode on - click for dark';
      }
    });
  }
  window.toggleTheme = function () {
    var dark = document.body.classList.toggle('dark');
    try { localStorage.setItem('nexora_theme', dark ? 'dark' : 'light'); } catch (e) {}
    sync();
  };
  function init() {
    try {
      var saved = localStorage.getItem('nexora_theme');
      if (saved === 'dark') document.body.classList.add('dark');
      if (saved === 'light') document.body.classList.remove('dark');
    } catch (e) {}
    sync();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  new MutationObserver(sync).observe(document.documentElement, { childList: true, subtree: true });
})();

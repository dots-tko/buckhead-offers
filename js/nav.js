// TKO Suites site navigation: Locations dropdown and mobile menu.
(function () {
  // ---------- Desktop Locations dropdown ----------
  var locBtn = document.getElementById('loc-btn');
  var locPanel = document.getElementById('loc-panel');
  var closeTimer;
  function setLoc(open) {
    locPanel.classList.toggle('open', open);
    locBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (locBtn && locPanel) {
    var openedByHover = 0;
    locBtn.addEventListener('click', function () {
      // If hovering just opened it, a click keeps it open instead of closing it again.
      if (Date.now() - openedByHover < 600) { setLoc(true); return; }
      setLoc(locBtn.getAttribute('aria-expanded') !== 'true');
    });
    [locBtn, locPanel].forEach(function (el) {
      el.addEventListener('mouseenter', function () { clearTimeout(closeTimer); if (window.matchMedia('(hover: hover)').matches && locBtn.getAttribute('aria-expanded') !== 'true') { setLoc(true); openedByHover = Date.now(); } });
      el.addEventListener('mouseleave', function () { closeTimer = setTimeout(function () { setLoc(false); }, 200); });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setLoc(false); setMenu(false); } });
    document.addEventListener('click', function (e) { if (!locPanel.contains(e.target) && !locBtn.contains(e.target)) setLoc(false); });
  }

  // ---------- Mobile menu ----------
  var menu = document.getElementById('mobile-menu');
  var openBtn = document.getElementById('menu-open');
  var closeBtn = document.getElementById('menu-close');
  function setMenu(open) {
    if (!menu) return;
    menu.classList.toggle('open', open);
    openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) closeBtn.focus(); else openBtn.focus({ preventScroll: true });
  }
  if (openBtn) openBtn.addEventListener('click', function () { setMenu(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setMenu(false); });
  var acc = document.getElementById('mm-loc');
  if (acc) acc.addEventListener('click', function () {
    var open = acc.getAttribute('aria-expanded') !== 'true';
    acc.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.getElementById('mm-states').classList.toggle('open', open);
  });

})();

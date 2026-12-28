/* Lift buttons. Every button is still a plain link, so the page works without this file. */
(function () { 'use strict';
  var d = document, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var panel = d.querySelector('.ep-panel'), ind = d.getElementById('ind');
  if (!panel) return;
  var ORDER = ['G', '1', '2', '3', '4', '5', '6', '★'], busy = false;
  function all(q, r) { return [].slice.call((r || d).querySelectorAll(q)); }
  function here() { var n = d.getElementById('ind-n').textContent; return ORDER.indexOf(n) < 0 ? 'G' : n; }

  all('a,button', panel).forEach(function (b) { b.dataset.f = b.querySelector('b').textContent.trim(); });
  function screen(p) {
    var s = d.createElement('div'); s.className = 'scr'; s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<i>▲</i><span>G</span>'; p.insertBefore(s, p.firstChild);
  }

  /* the same panel, opened from the floor display on any floor */
  var dlg = d.createElement('dialog'); dlg.className = 'lift-dlg'; dlg.setAttribute('aria-label', 'Choose a floor');
  var copy = panel.cloneNode(true);
  copy.querySelector('[data-ep-replay]').removeAttribute('data-ep-replay');
  copy.querySelector('[data-f="G"] span').textContent = 'Ground';
  copy.querySelector('[data-f="G"]').removeAttribute('aria-label');
  screen(panel); screen(copy); dlg.appendChild(copy); d.body.appendChild(dlg);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  var ride = d.createElement('div'); ride.className = 'ride'; ride.setAttribute('aria-hidden', 'true');
  ride.innerHTML = '<u></u><u></u><div><b></b><small></small></div>'; d.body.appendChild(ride);
  var num = ride.querySelector('b'), lab = ride.querySelector('small');

  function arrive(target, floor) {
    var root = d.documentElement, was = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    if (floor === 'G') scrollTo(0, 0); else target.scrollIntoView();
    root.style.scrollBehavior = was;
    if (target.classList.contains('fl')) target.classList.add('open');
    history.pushState(null, '', floor === 'G' ? location.pathname + location.search : '#' + target.id);
    var h = floor === 'G' ? null : target.querySelector('h2,h3');
    if (h) { h.tabIndex = -1; h.style.outline = 'none'; h.focus({ preventScroll: true }); }
  }
  function go(floor, target, btn) {
    if (busy) return;
    var name = btn.querySelector('span').textContent, from = ORDER.indexOf(here()), to = ORDER.indexOf(floor);
    if (dlg.open) dlg.close();
    if (RM) return arrive(target, floor);
    busy = true; btn.classList.add('lit');
    num.textContent = ORDER[from]; lab.textContent = to < from ? 'Going down' : 'Going up';
    ride.classList.add('go'); void ride.offsetWidth; ride.classList.add('shut');
    var n = Math.abs(to - from), i = 0;
    setTimeout(function () {
      arrive(target, floor);
      (function tick() {
        if (i >= n) { num.textContent = floor; lab.textContent = floor === 'G' ? 'Ground' : name; return setTimeout(open, 330); }
        i++; num.textContent = ORDER[from + (to > from ? i : -i)]; setTimeout(tick, Math.min(110, 460 / n));
      })();
    }, 440);
    function open() {
      ride.classList.remove('shut');
      setTimeout(function () { ride.classList.remove('go'); btn.classList.remove('lit'); busy = false; }, 440);
    }
  }
  function press(e) {
    var b = e.target.closest('[data-f]');
    if (!b || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (b.hasAttribute('data-ep-replay')) return;         /* first screen: closes and reopens the doors */
    var f = b.dataset.f, t = f === 'G' ? d.getElementById('top') : d.querySelector(b.getAttribute('href'));
    if (!t) return;
    e.preventDefault(); go(f, t, b);
  }
  panel.addEventListener('click', press); copy.addEventListener('click', press);
  var up = d.querySelector('.ep .cta-row a[href="#work"]');
  if (up) up.addEventListener('click', function (e) { e.preventDefault(); go('1', d.getElementById('work'), panel.querySelector('[data-f="1"]')); });

  if (ind && dlg.showModal) {
    ind.setAttribute('role', 'button'); ind.setAttribute('aria-label', 'Open the lift buttons');
    ind.addEventListener('click', function (e) {
      e.preventDefault(); if (busy) return;
      var f = here();
      all('[data-f]', copy).forEach(function (b) { if (b.dataset.f === f) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      copy.querySelector('.scr span').textContent = f; dlg.showModal();
      var now = copy.querySelector('[data-f="' + f + '"]'); if (now) now.focus();
    });
    ind.addEventListener('keydown', function (e) { if (e.key === ' ') { e.preventDefault(); ind.click(); } });
  }
})();

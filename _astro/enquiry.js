/* Enquiry form. The form stays hidden without this file; WhatsApp and email always work. */
(function () { 'use strict';
  var ENDPOINT = 'https://hq.13.140.69.156.sslip.io/app/enquiry';
  var WHATSAPP = 'https://wa.me/6590030002?text=';
  var form = document.getElementById('enq');
  if (!form || !window.fetch) return;
  var started = Date.now(), busy = false;
  var el = form.elements, go = form.querySelector('.enq-go'), note = form.querySelector('.enq-note');
  var box = form.querySelector('fieldset');
  form.hidden = false;

  function service() { var r = form.querySelector('[name=service]:checked'); return r ? r.value : ''; }
  function contactOk(v) {
    var digits = v.replace(/\D/g, '').length;
    return (/^\+?[0-9 ()\-]+$/.test(v) && digits >= 7 && digits <= 15) ||
      /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;.]{2,}$/.test(v);
  }
  var CHECKS = [
    ['name', function () { return el.name.value.trim() ? '' : 'Please add your name.'; }],
    ['contact', function () { return contactOk(el.contact.value.trim()) ? '' : 'Add an email address or a WhatsApp number.'; }],
    ['service', function () { return service() ? '' : 'Pick one.'; }],
    ['message', function () { return el.message.value.trim() ? '' : 'Tell me a little about the job.'; }],
    ['consent', function () { return el.consent.checked ? '' : 'Please tick this so I can reply.'; }]
  ];
  function mark(key, text) {
    var target = key === 'service' ? box : el[key];
    document.getElementById('enq-' + key + '-e').textContent = text;
    if (text) target.setAttribute('aria-invalid', 'true'); else target.removeAttribute('aria-invalid');
  }
  /* an error clears as soon as that field is put right */
  function recheck(e) {
    CHECKS.forEach(function (c) {
      if (c[0] === e.target.name && document.getElementById('enq-' + c[0] + '-e').textContent && !c[1]()) mark(c[0], '');
    });
  }
  form.addEventListener('input', recheck);
  form.addEventListener('change', recheck);

  function failed(data) {
    var text = 'Hi Chrissy, I have a job for you: ' + data.service + '. ' + data.message + '\n\nFrom ' + data.name + ' (' + data.contact + ')';
    var p = document.createElement('p'), a = document.createElement('a');
    p.textContent = 'That didn\u2019t send. Message me on WhatsApp instead';
    a.className = 'btn btn-light'; a.target = '_blank'; a.rel = 'noopener';
    a.href = WHATSAPP + encodeURIComponent(text); a.textContent = 'Send it on WhatsApp';
    note.textContent = ''; note.appendChild(p); note.appendChild(a);
    a.focus();
  }
  function sent() {
    var p = document.createElement('p');
    p.textContent = 'Got it. Christine will reply to you herself.';
    form.classList.add('sent'); note.textContent = ''; note.appendChild(p);
    p.tabIndex = -1; p.style.outline = 'none'; p.focus({ preventScroll: true });
    form.scrollIntoView({ block: 'nearest' });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (busy) return;
    var first = null;
    CHECKS.forEach(function (c) {
      var text = c[1](); mark(c[0], text);
      if (text && !first) first = c[0] === 'service' ? box.querySelector('input') : el[c[0]];
    });
    if (first) { first.focus(); return; }
    var data = { name: el.name.value.trim(), contact: el.contact.value.trim(), service: service(),
      message: el.message.value.trim(), consent: true, website: el.enq_extra.value, form_ms: Date.now() - started };
    busy = true; go.disabled = true; go.textContent = 'Sending\u2026'; note.textContent = '';
    var stop = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (stop) stop.abort(); }, 12000);
    fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
      credentials: 'omit', signal: stop ? stop.signal : undefined })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (out) { if (!out || out.ok !== true) return Promise.reject(); sent(); })
      .catch(function () { failed(data); })
      .then(function () { clearTimeout(timer); busy = false; go.disabled = false; go.textContent = 'Send My Enquiry'; });
  });

  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
    document.documentElement.classList.toggle('enq-on', es[es.length - 1].isIntersecting);
  }, { rootMargin: '0px 0px -80px 0px' }).observe(form);
})();

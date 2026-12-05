(function () {
  'use strict';

  var form = document.getElementById('contact-form');
  if (!form) return;

  var isEn = document.documentElement.lang === 'en';
  var EMAIL = form.getAttribute('data-email') || 'unlockmxpro@gmail.com';
  var WA_NUMBER = (form.getAttribute('data-wa-number') || '').replace(/\D/g, '');
  if (!WA_NUMBER) {
    var floatEl = document.querySelector('.wa-float');
    var match = floatEl && floatEl.href && floatEl.href.match(/wa\.me\/\+?(\d+)/);
    WA_NUMBER = match ? match[1] : (isEn ? '14073194568' : '524661470586');
  }

  var COPY = isEn ? {
    greeting: 'Hi MA MSP, I would like a quote.',
    name: 'Name',
    email: 'Email',
    phone: 'Phone',
    org: 'Organization',
    visit: 'In-person review',
    yes: 'Yes',
    statusWa: 'WhatsApp opened with your message. If it did not, use “Send by email”.',
    statusEmail: 'Your email app should open. If not, write us at ' + EMAIL + '.',
    subjectPrefix: 'MA MSP quote'
  } : {
    greeting: 'Hola MA MSP, quiero una cotización.',
    name: 'Nombre',
    email: 'Email',
    phone: 'Teléfono',
    org: 'Tipo de organización',
    visit: 'Revisión en persona',
    yes: 'Sí',
    statusWa: 'Te abrimos WhatsApp con tu mensaje listo. Si no se abrió, usa “Enviar por correo”.',
    statusEmail: 'Se abrió tu correo. Si no, escríbenos a ' + EMAIL + '.',
    subjectPrefix: 'Cotización MA MSP'
  };

  function field(selector) {
    var el = form.querySelector(selector);
    if (!el) return '';
    if (el.type === 'checkbox') return el.checked ? COPY.yes : '';
    return String(el.value || '').trim();
  }

  function buildMessage() {
    var phone = field('#telefono, #phone');
    var org = field('#tipo, #org-type');
    var visit = field('#visita, #in-person');
    var lines = [
      COPY.greeting,
      COPY.name + ': ' + field('#nombre, #name'),
      COPY.email + ': ' + field('#email')
    ];
    if (phone) lines.push(COPY.phone + ': ' + phone);
    if (org) lines.push(COPY.org + ': ' + org);
    if (visit) lines.push(COPY.visit + ': ' + visit);
    lines.push('', field('#mensaje, #message'));
    return lines.join('\n');
  }

  function showStatus(text) {
    var el = document.getElementById('contact-status');
    if (!el) return;
    el.hidden = false;
    el.textContent = text;
  }

  function openUrl(url, newTab) {
    if (newTab) {
      var w = window.open(url, '_blank', 'noopener');
      if (!w) window.location.href = url;
    } else {
      window.location.href = url;
    }
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(buildMessage());
    openUrl(url, true);
    showStatus(COPY.statusWa);
  });

  var emailBtn = document.getElementById('contact-email');
  if (emailBtn) {
    emailBtn.addEventListener('click', function () {
      if (!form.reportValidity()) return;
      var org = field('#tipo, #org-type');
      var subject = COPY.subjectPrefix + (org ? ' — ' + org : '');
      var url = 'mailto:' + EMAIL
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(buildMessage());
      openUrl(url, false);
      showStatus(COPY.statusEmail);
    });
  }
})();

/* Vignesh Universe - Website Interactions */
(function () {
  'use strict';

  var nav = document.querySelector('.navbar');
  var menu = document.getElementById('navMenu');
  var toggle = document.getElementById('navToggle');
  var topBtn = document.getElementById('topBtn');

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function onScroll() {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
    if (topBtn) topBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (topBtn) {
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      var id = this.getAttribute('href');
      if (id === '#') return;
      var target = document.querySelector(id);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  document.querySelectorAll('.faq-btn').forEach(function (button) {
    button.addEventListener('click', function () {
      var expanded = this.getAttribute('aria-expanded') === 'true';
      var panel = document.getElementById(this.getAttribute('aria-controls'));
      document.querySelectorAll('.faq-btn').forEach(function (item) {
        item.setAttribute('aria-expanded', 'false');
        var itemPanel = document.getElementById(item.getAttribute('aria-controls'));
        if (itemPanel) itemPanel.classList.remove('open');
      });
      if (!expanded && panel) {
        this.setAttribute('aria-expanded', 'true');
        panel.classList.add('open');
      }
    });
  });

  /*
   * Enquiry Forms Open WhatsApp. No Form Data Is Sent To Google Sheets,
   * Google Forms, Email APIs, Or This Website's Backend.
   */
  function connectWhatsAppForm(form) {
    if (!form) return;
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;

      var rows = [];
      var pageTitle = document.title.replace(/\s*[|–-]\s*Vignesh Universe.*$/i, '').trim();
      rows.push('Website Enquiry - ' + (pageTitle || 'Vignesh Universe'));

      Array.prototype.forEach.call(form.elements, function (field) {
        if (!field.name && !field.id) return;
        if (['submit', 'button', 'reset'].indexOf((field.type || '').toLowerCase()) !== -1) return;
        if (field.type === 'checkbox' && !field.checked) return;
        if (field.type === 'radio' && !field.checked) return;
        var value = (field.value || '').trim();
        if (!value) return;
        var label = field.getAttribute('data-label') ||
          (field.labels && field.labels.length ? field.labels[0].textContent.trim() : '') ||
          field.getAttribute('placeholder') || field.name || field.id;
        rows.push(label + ': ' + value);
      });

      var status = document.getElementById('formStatus') ||
        document.getElementById('serviceFormStatus');
      var message = rows.join('\n');
      var whatsappUrl = 'https://wa.me/917448357381?text=' + encodeURIComponent(message);
      if (status) {
        status.textContent = 'WhatsApp Is Opening. Please Review Your Message And Press Send.';
        status.className = 'form-status success';
      }
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }

  connectWhatsAppForm(document.getElementById('contactForm'));
  connectWhatsAppForm(document.getElementById('serviceForm'));

  var adminLink = document.getElementById('adminLoginLink');
  if (adminLink && window.ADMIN_PANEL_URL) adminLink.href = window.ADMIN_PANEL_URL;

  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

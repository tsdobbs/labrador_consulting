/* This page written to still work with JavaScript disabled. */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  /* Mobile navigation toggle */
  var nav = document.getElementById('site-nav');
  var toggle = nav ? nav.querySelector('.nav-toggle') : null;

  if (nav && toggle) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    /* Close menu after choosing a destination, and on escape / resize up */
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 736 && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* Reveal sections as they scroll into view */
  var revealables = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealables.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 }
    );

    revealables.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealables.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* Contact form — AJAX submission with Formspree to avoid a redirect.
     Without JS the form POSTs normally and Formspree shows 
     its own confirmation page. */
  var contactForm = document.querySelector('.contact-form');
  var formStatus = document.getElementById('form-status');

  if (contactForm && formStatus && 'fetch' in window) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var button = contactForm.querySelector('button[type="submit"]');
      var buttonLabel = button ? button.textContent : '';

      if (button) {
        button.disabled = true;
        button.textContent = 'Sending\u2026';
      }
      formStatus.hidden = true;
      formStatus.className = 'form-status';
      formStatus.textContent = '';

      fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { Accept: 'application/json' }
      })
        .then(function (response) {
          return response.json().catch(function () {
            return null;
          }).then(function (data) {
            if (!response.ok) {
              var messages = ((data && data.errors) || [])
                .map(function (err) { return err.message; })
                .filter(Boolean);
              var error = new Error(
                messages.join(' ') ||
                  'Sorry, something went wrong. Please try again later.'
              );
              error.isFormError = true;
              throw error;
            }
            contactForm.reset();
            formStatus.className = 'form-status is-success';
            formStatus.textContent =
              'Thanks \u2014 your message has been sent. We\u2019ll be in touch soon.';
          });
        })
        .catch(function (error) {
          formStatus.className = 'form-status is-error';
          formStatus.textContent = error.isFormError
            ? error.message
            : 'Sorry, we couldn\u2019t reach the server. Please check your connection and try again.';
        })
        .then(function () {
          formStatus.hidden = false;
          if (button) {
            button.disabled = false;
            button.textContent = buttonLabel;
          }
        });
    });
  }

  /* Keep the footer year current */
  var year = document.getElementById('year');
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();

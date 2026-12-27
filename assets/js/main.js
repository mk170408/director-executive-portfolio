/**
 * Director Portfolio — Core Interactive Scripts
 * Handles navigation, dropdowns, scroll reveals, gallery filters/lightbox,
 * back-to-top control, and contact form validation.
 */

(function () {
  'use strict';

  const header = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const backToTop = document.getElementById('backToTop');

  /* ------------------------------------------------------------------------
     1. Sticky Header & Back-to-Top Visibility
     ------------------------------------------------------------------------ */
  function handleScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 24);
    }
    if (backToTop) {
      backToTop.classList.toggle('is-visible', scrollY > 360);
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer & Dropdowns
     ------------------------------------------------------------------------ */
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu when clicking a non-dropdown link on mobile
    navMenu.querySelectorAll('.dropdown-link, .nav-item:not(.has-dropdown) .nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth <= 860) {
          navMenu.classList.remove('is-open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // Toggle dropdowns on mobile tap
    navMenu.querySelectorAll('.has-dropdown > .nav-link').forEach(function (trigger) {
      trigger.addEventListener('click', function (e) {
        if (window.innerWidth <= 860) {
          const parent = trigger.parentElement;
          if (!parent.classList.contains('is-dropdown-open')) {
            e.preventDefault();
            navMenu.querySelectorAll('.has-dropdown').forEach(function (item) {
              if (item !== parent) item.classList.remove('is-dropdown-open');
            });
            parent.classList.add('is-dropdown-open');
          }
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Subtle Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0) {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
      );
      revealElements.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      revealElements.forEach(function (el) {
        el.classList.add('is-revealed');
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Gallery Category Filtering & Lightbox Modal
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryCards = document.querySelectorAll('.gallery-card');

  if (filterButtons.length > 0 && galleryCards.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = btn.getAttribute('data-filter');
        filterButtons.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');

        galleryCards.forEach(function (card) {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.style.display = '';
            card.classList.add('is-revealed');
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxClose = document.getElementById('lightboxClose');

  if (lightbox && galleryCards.length > 0) {
    galleryCards.forEach(function (card) {
      card.addEventListener('click', function () {
        const img = card.querySelector('img');
        if (!img) return;
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxTitle.textContent = card.getAttribute('data-title') || '';
        lightboxDesc.textContent = card.getAttribute('data-desc') || '';
        lightbox.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
        closeLightbox();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Contact Form Validation
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('directorContactForm');
  if (contactForm) {
    const fields = {
      fullName: {
        input: document.getElementById('fullName'),
        error: document.getElementById('fullNameError'),
        validate: function (val) { return val.trim().length >= 2; }
      },
      emailAddress: {
        input: document.getElementById('emailAddress'),
        error: document.getElementById('emailAddressError'),
        validate: function (val) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()); }
      },
      organization: {
        input: document.getElementById('organization'),
        error: document.getElementById('organizationError'),
        validate: function (val) { return val.trim().length >= 2; }
      },
      inquiryType: {
        input: document.getElementById('inquiryType'),
        error: document.getElementById('inquiryTypeError'),
        validate: function (val) { return val.trim() !== ''; }
      },
      messageBody: {
        input: document.getElementById('messageBody'),
        error: document.getElementById('messageBodyError'),
        validate: function (val) { return val.trim().length >= 15; }
      }
    };

    const formStatus = document.getElementById('formStatus');

    function validateField(key) {
      const field = fields[key];
      if (!field || !field.input) return true;
      const isValid = field.validate(field.input.value);
      field.input.classList.toggle('is-invalid', !isValid);
      if (field.error) {
        field.error.classList.toggle('is-visible', !isValid);
      }
      return isValid;
    }

    Object.keys(fields).forEach(function (key) {
      const input = fields[key].input;
      if (input) {
        input.addEventListener('blur', function () { validateField(key); });
        input.addEventListener('input', function () {
          if (input.classList.contains('is-invalid')) {
            validateField(key);
          }
        });
      }
    });

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      let allValid = true;
      Object.keys(fields).forEach(function (key) {
        if (!validateField(key)) {
          allValid = false;
        }
      });

      if (!allValid) {
        if (formStatus) {
          formStatus.className = 'form-status';
          formStatus.textContent = '';
        }
        return;
      }

      if (formStatus) {
        formStatus.className = 'form-status is-success';
        formStatus.textContent = 'Thank you. Your inquiry has been validated and recorded for demonstration purposes. In a live deployment, this dispatches directly to the Office of the Director.';
      }
      contactForm.reset();
    });
  }
})();

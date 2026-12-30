(() => {
  'use strict';

  // Cette classe permet de masquer le menu mobile uniquement si JavaScript est disponible.
  document.documentElement.classList.add('js');

  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.main-nav');

  const closeMenu = () => {
    if (!menuButton || !navigation) return;
    navigation.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Ouvrir le menu');
  };

  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      navigation.classList.toggle('is-open', !isOpen);
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Ouvrir le menu' : 'Fermer le menu');
    });

    navigation.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
        closeMenu();
        menuButton.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (!navigation.classList.contains('is-open')) return;
      if (!navigation.contains(event.target) && !menuButton.contains(event.target)) {
        closeMenu();
      }
    });
  }

  // Filtres des projets : chaque carte reste dans le DOM, seul son affichage change.
  const filterButtons = document.querySelectorAll('[data-project-filter]');
  const projectCards = document.querySelectorAll('[data-project-category]');
  const filterStatus = document.querySelector('[data-filter-status]');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedFilter = button.dataset.projectFilter;
      let visibleProjects = 0;

      filterButtons.forEach((item) => {
        const isSelected = item === button;
        item.classList.toggle('is-active', isSelected);
        item.setAttribute('aria-pressed', String(isSelected));
      });

      projectCards.forEach((card) => {
        const categories = (card.dataset.projectCategory || '').split(' ');
        const isVisible = selectedFilter === 'all' || categories.includes(selectedFilter);
        card.hidden = !isVisible;
        if (isVisible) visibleProjects += 1;
      });

      if (filterStatus) {
        filterStatus.textContent = `${visibleProjects} projet${visibleProjects > 1 ? 's' : ''} affiché${visibleProjects > 1 ? 's' : ''}.`;
      }
    });
  });

  // Validation accessible du formulaire de contact, sans envoi réseau (démo front-end).
  const contactForms = document.querySelectorAll('[data-contact-form]');

  const getErrorMessage = (field) => {
    const value = field.value.trim();

    if (field.name === 'name') {
      if (!value) return 'Indiquez votre nom.';
      if (value.length < 2) return 'Votre nom doit contenir au moins 2 caractères.';
    }

    if (field.name === 'email') {
      if (!value) return 'Indiquez votre adresse e-mail.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        return 'Indiquez une adresse e-mail valide, par exemple nom@exemple.com.';
      }
    }

    if (field.name === 'message') {
      if (!value) return 'Écrivez votre message.';
      if (value.length < 20) return 'Votre message doit contenir au moins 20 caractères.';
    }

    return '';
  };

  contactForms.forEach((form) => {
    const fields = Array.from(form.querySelectorAll('input[data-validate], textarea[data-validate]'));
    const status = form.querySelector('[data-form-status]');

    const validateField = (field) => {
      const errorMessage = getErrorMessage(field);
      const errorElement = form.querySelector(`[data-error-for="${field.name}"]`);

      field.setAttribute('aria-invalid', String(Boolean(errorMessage)));
      if (errorElement) errorElement.textContent = errorMessage;
      return !errorMessage;
    };

    fields.forEach((field) => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') validateField(field);
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const validationResults = fields.map(validateField);
      const firstInvalidField = fields[validationResults.indexOf(false)];

      if (firstInvalidField) {
        if (status) {
          status.textContent = 'Veuillez corriger les champs indiqués avant l’envoi.';
          status.className = 'form-status is-error';
        }
        firstInvalidField.focus();
        return;
      }

      if (status) {
        status.textContent = 'Merci ! Votre message est validé. Cette démo n’envoie aucun e-mail.';
        status.className = 'form-status is-success';
      }
      form.reset();
      fields.forEach((field) => {
        field.setAttribute('aria-invalid', 'false');
        const errorElement = form.querySelector(`[data-error-for="${field.name}"]`);
        if (errorElement) errorElement.textContent = '';
      });
    });
  });

  // Bouton de retour en haut, masqué tant qu’il n’est pas utile.
  const backToTop = document.querySelector('[data-back-to-top]');
  if (backToTop) {
    const updateBackToTop = () => {
      backToTop.hidden = window.scrollY < 500;
    };

    updateBackToTop();
    window.addEventListener('scroll', updateBackToTop, { passive: true });
    backToTop.addEventListener('click', () => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
})();

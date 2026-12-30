(() => {
  'use strict';

  // Menu des exports mobiles : le bouton conserve un état ARIA cohérent.
  document.querySelectorAll('.wf-menu-btn').forEach((button) => {
    const navigation = document.getElementById(button.getAttribute('aria-controls'));
    if (!navigation) return;

    const setOpen = (open) => {
      navigation.hidden = !open;
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
      button.textContent = open ? 'Fermer' : 'Menu';
    };

    setOpen(button.getAttribute('aria-expanded') === 'true');
    button.addEventListener('click', () => {
      setOpen(button.getAttribute('aria-expanded') !== 'true');
    });
    navigation.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        button.focus();
      }
    });
  });

  // Validation locale des quatre formulaires de maquette. Aucun envoi réseau.
  const errorFor = (field) => {
    const ids = (field.getAttribute('aria-describedby') || '').split(/\s+/);
    return ids.map((id) => document.getElementById(id))
      .find((element) => element && element.classList.contains('wf-error-hint'));
  };

  const messageFor = (field) => {
    const value = field.value.trim();
    if (field.type === 'email') {
      if (!value) return 'Indiquez votre adresse e-mail.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        return 'Indiquez une adresse e-mail valide, par exemple nom@exemple.com.';
      }
      return '';
    }
    if (field.tagName === 'TEXTAREA') {
      if (!value) return 'Écrivez votre message.';
      if (value.length < 20) return 'Votre message doit contenir au moins 20 caractères.';
      return '';
    }
    if (!value) return 'Indiquez votre nom.';
    if (value.length < 2) return 'Votre nom doit contenir au moins 2 caractères.';
    return '';
  };

  document.querySelectorAll('form.wf-form').forEach((form) => {
    const fields = Array.from(form.querySelectorAll('input[required], textarea[required]'));
    if (!fields.length) return;

    const submit = form.querySelector('button[type="submit"]');
    const confirmation = form.querySelector('.wf-confirm-box');
    if (submit) {
      submit.disabled = false;
      submit.removeAttribute('aria-label');
      submit.removeAttribute('aria-describedby');
    }
    if (confirmation) {
      confirmation.hidden = true;
      confirmation.setAttribute('role', 'status');
      confirmation.setAttribute('aria-live', 'polite');
      confirmation.textContent = '';
      confirmation.classList.remove('is-error', 'is-success');
    }

    const validate = (field) => {
      const message = messageFor(field);
      const error = errorFor(field);
      field.setAttribute('aria-invalid', String(Boolean(message)));
      if (error) {
        error.textContent = message;
        error.hidden = !message;
        error.classList.toggle('is-error', Boolean(message));
      }
      return !message;
    };

    fields.forEach((field) => {
      const error = errorFor(field);
      if (error) {
        error.hidden = true;
        error.textContent = '';
        error.classList.remove('is-error');
      }
      field.setAttribute('aria-invalid', 'false');
      field.addEventListener('blur', () => validate(field));
      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') validate(field);
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const results = fields.map(validate);
      const firstInvalid = fields[results.indexOf(false)];
      if (firstInvalid) {
        if (confirmation) {
          confirmation.hidden = false;
          confirmation.className = 'wf-confirm-box is-error';
          confirmation.textContent = 'Veuillez corriger les champs indiqués avant l’envoi.';
        }
        firstInvalid.focus();
        return;
      }

      if (confirmation) {
        confirmation.hidden = false;
        confirmation.className = 'wf-confirm-box is-success';
        confirmation.textContent = 'Merci ! Votre message est validé. Cette démo n’envoie aucun e-mail.';
      }
      form.reset();
      fields.forEach((field) => {
        field.setAttribute('aria-invalid', 'false');
        const error = errorFor(field);
        if (error) {
          error.textContent = '';
          error.hidden = true;
          error.classList.remove('is-error');
        }
      });
    });
  });

  // Les maquettes reprennent aussi les trois interactions du site final qui
  // étaient absentes des anciens exports : année, filtres et retour en haut.
  document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  document.querySelectorAll('[data-project-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.projectFilter;
      let count = 0;
      document.querySelectorAll('[data-project-filter]').forEach((candidate) => {
        const active = candidate === button;
        candidate.classList.toggle('is-active', active);
        candidate.setAttribute('aria-pressed', String(active));
      });
      document.querySelectorAll('[data-project-category]').forEach((card) => {
        const categories = (card.dataset.projectCategory || '').split(/\s+/);
        const show = filter === 'all' || categories.includes(filter);
        card.hidden = !show;
        if (show) count += 1;
      });
      const status = document.querySelector('[data-filter-status]');
      if (status) status.textContent = `${count} projet${count > 1 ? 's' : ''} affiché${count > 1 ? 's' : ''}.`;
    });
  });

  const backToTop = document.querySelector('[data-back-to-top]');
  if (backToTop) {
    const updateBackToTop = () => { backToTop.hidden = window.scrollY < 400; };
    window.addEventListener('scroll', updateBackToTop, { passive: true });
    updateBackToTop();
    backToTop.addEventListener('click', () => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }
})();

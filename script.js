(function () {
  'use strict';

  const form = document.getElementById('rsvpForm');
  const fullNameInput = document.getElementById('fullName');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');
  const departmentSelect = document.getElementById('department');
  const attendanceRadios = Array.from(form.querySelectorAll('input[name="attendance"]'));
  const notesInput = document.getElementById('notes');
  const notesCounter = document.getElementById('notesCounter');

  const successBanner = document.getElementById('successBanner');
  const successHeadline = document.getElementById('successHeadline');
  const successSummary = document.getElementById('successSummary');
  const closeSuccessBtn = document.getElementById('closeSuccessBtn');

  const NAME_PATTERN = /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ\s.'-]{1,79}$/;
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const PHONE_PATTERN = /^\+?[0-9\s\-().]+$/;

  const touchedFields = new Set();

  function setFieldError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    input.setCustomValidity(message || '');

    if (message) {
      input.classList.add('is-invalid');
      input.classList.remove('is-valid');
      input.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.textContent = message;
      return false;
    }

    input.classList.remove('is-invalid');
    input.removeAttribute('aria-invalid');
    if (errorEl) errorEl.textContent = '';

    if (input.value.trim().length > 0) {
      input.classList.add('is-valid');
    } else {
      input.classList.remove('is-valid');
    }
    return true;
  }

  const validators = {
    fullName() {
      fullNameInput.setCustomValidity('');
      const value = fullNameInput.value.trim();

      if (fullNameInput.validity.valueMissing || !value) {
        return setFieldError(fullNameInput, 'fullNameError', 'Please enter your full name.');
      }
      if (fullNameInput.validity.tooShort || value.length < 2) {
        return setFieldError(fullNameInput, 'fullNameError', 'Full name must be at least 2 characters.');
      }
      if (!NAME_PATTERN.test(value)) {
        return setFieldError(fullNameInput, 'fullNameError', 'Use letters, spaces, hyphens, or apostrophes only.');
      }
      return setFieldError(fullNameInput, 'fullNameError', '');
    },

    email() {
      emailInput.setCustomValidity('');
      const value = emailInput.value.trim();

      if (emailInput.validity.valueMissing || !value) {
        return setFieldError(emailInput, 'emailError', 'Please enter your college email.');
      }
      if (emailInput.validity.typeMismatch || !EMAIL_PATTERN.test(value)) {
        return setFieldError(emailInput, 'emailError', 'Enter a valid email address (e.g., you@college.edu).');
      }
      return setFieldError(emailInput, 'emailError', '');
    },

    phone() {
      phoneInput.setCustomValidity('');
      const value = phoneInput.value.trim();
      const digits = value.replace(/\D/g, '');

      if (phoneInput.validity.valueMissing || !value) {
        return setFieldError(phoneInput, 'phoneError', 'Please enter your phone number.');
      }
      if (phoneInput.validity.patternMismatch || !PHONE_PATTERN.test(value)) {
        return setFieldError(phoneInput, 'phoneError', 'Use digits and standard symbols (+, -, spaces, parentheses) only.');
      }
      if (digits.length < 7 || digits.length > 15) {
        return setFieldError(phoneInput, 'phoneError', 'Phone number must contain between 7 and 15 digits.');
      }
      return setFieldError(phoneInput, 'phoneError', '');
    },

    department() {
      departmentSelect.setCustomValidity('');
      if (departmentSelect.validity.valueMissing || !departmentSelect.value) {
        return setFieldError(departmentSelect, 'departmentError', 'Please select your department.');
      }
      return setFieldError(departmentSelect, 'departmentError', '');
    },

    attendance() {
      const selected = form.querySelector('input[name="attendance"]:checked');
      const errorEl = document.getElementById('attendanceError');

      if (!selected) {
        if (errorEl) errorEl.textContent = 'Please let us know if you can attend.';
        return false;
      }
      if (errorEl) errorEl.textContent = '';
      return true;
    }
  };

  function updateNotesCounter() {
    notesCounter.textContent = `${notesInput.value.length} / 250`;
  }

  const fieldBindings = [
    { input: fullNameInput, key: 'fullName', event: 'input' },
    { input: emailInput, key: 'email', event: 'input' },
    { input: phoneInput, key: 'phone', event: 'input' },
    { input: departmentSelect, key: 'department', event: 'change' }
  ];

  fieldBindings.forEach(({ input, key, event }) => {
    input.addEventListener('blur', () => {
      touchedFields.add(key);
      validators[key]();
    });

    input.addEventListener(event, () => {
      if (touchedFields.has(key) || input.classList.contains('is-invalid')) {
        validators[key]();
      }
    });
  });

  attendanceRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      validators.attendance();
    });
  });

  notesInput.addEventListener('input', updateNotesCounter);

  function collectRsvpData() {
    const attendance = form.querySelector('input[name="attendance"]:checked');
    const sessions = Array.from(form.querySelectorAll('input[name="sessions"]:checked'))
      .map((cb) => cb.value);

    return {
      fullName: fullNameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      department: departmentSelect.value,
      attendance: attendance ? attendance.value : '',
      sessions: sessions.length ? sessions.join(', ') : 'None selected',
      notes: notesInput.value.trim() || 'None'
    };
  }

  function renderSuccessBanner(data) {
    successHeadline.textContent = `Thanks, ${data.fullName}. Your RSVP (${data.attendance}) has been recorded.`;
    successSummary.replaceChildren();

    const rows = [
      ['Email', data.email],
      ['Phone', data.phone],
      ['Department', data.department],
      ['Status', data.attendance],
      ['Sessions', data.sessions],
      ['Notes', data.notes]
    ];

    rows.forEach(([label, val]) => {
      const item = document.createElement('div');
      item.className = 'success-summary-item';

      const dt = document.createElement('dt');
      dt.textContent = label;

      const dd = document.createElement('dd');
      dd.textContent = val;

      item.append(dt, dd);
      successSummary.appendChild(item);
    });

    successBanner.hidden = false;
    successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function clearValidationUI() {
    touchedFields.clear();
    form.querySelectorAll('input, select, textarea').forEach((ctrl) => {
      ctrl.setCustomValidity('');
      ctrl.classList.remove('is-invalid', 'is-valid');
      ctrl.removeAttribute('aria-invalid');
    });
    form.querySelectorAll('.field-error').forEach((el) => {
      el.textContent = '';
    });
    updateNotesCounter();
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const orderedFields = [
      { key: 'fullName', el: fullNameInput },
      { key: 'email', el: emailInput },
      { key: 'phone', el: phoneInput },
      { key: 'department', el: departmentSelect },
      { key: 'attendance', el: attendanceRadios[0] }
    ];

    let firstInvalid = null;
    let isValid = true;

    orderedFields.forEach(({ key, el }) => {
      touchedFields.add(key);
      if (!validators[key]()) {
        isValid = false;
        if (!firstInvalid) firstInvalid = el;
      }
    });

    if (!isValid) {
      successBanner.hidden = true;
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const rsvpData = collectRsvpData();
    form.reset();
    clearValidationUI();
    renderSuccessBanner(rsvpData);
  });

  form.addEventListener('reset', () => {
    window.setTimeout(clearValidationUI, 0);
  });

  document.getElementById('resetBtn').addEventListener('click', () => {
    successBanner.hidden = true;
  });

  closeSuccessBtn.addEventListener('click', () => {
    successBanner.hidden = true;
  });

  updateNotesCounter();
})();

/* ==========================================================================
   Web Forms – Working with User Data
   HTML5 Constraint Validation + Custom Vanilla JS Validation & Interactions
   ========================================================================== */

(function () {
  'use strict';

  const form = document.getElementById('registrationForm');
  const fullNameInput = document.getElementById('fullName');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');
  const passwordInput = document.getElementById('password');
  const togglePasswordBtn = document.getElementById('togglePassword');
  const strengthBar = document.getElementById('strengthBar');

  const dobInput = document.getElementById('dob');
  const ageInput = document.getElementById('age');
  const countrySelect = document.getElementById('country');
  const websiteInput = document.getElementById('website');
  const contactTimeInput = document.getElementById('contactTime');
  const profileColorInput = document.getElementById('profileColor');
  const colorHexValue = document.getElementById('colorHexValue');
  const aboutMeInput = document.getElementById('aboutMe');
  const aboutCounter = document.getElementById('aboutCounter');
  const termsInput = document.getElementById('terms');
  const termsLabel = termsInput.closest('.terms-label');

  // Preview & Progress UI
  const previewInitials = document.getElementById('previewInitials');
  const previewName = document.getElementById('previewName');
  const previewEmail = document.getElementById('previewEmail');
  const previewCountry = document.getElementById('previewCountry');
  const previewTime = document.getElementById('previewTime');
  const previewColorCode = document.getElementById('previewColorCode');
  const previewInterests = document.getElementById('previewInterests');

  const progressCount = document.getElementById('progressCount');
  const progressBar = document.getElementById('progressBar');
  const progressFill = document.getElementById('progressFill');
  const formStatusPill = document.getElementById('formStatusPill');

  // Success Banner
  const successBanner = document.getElementById('successBanner');
  const successHeadline = document.getElementById('successHeadline');
  const successSummary = document.getElementById('successSummary');
  const closeSuccessBtn = document.getElementById('closeSuccessBtn');

  const DEFAULT_COLOR = '#3B5BDB';
  const touchedFields = new Set();

  // Set Date of Birth max to today's local date
  function setMaxDobToToday() {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    dobInput.max = `${yyyy}-${mm}-${dd}`;
  }

  // Format 24h time string ("HH:MM") into readable 12h label
  function formatTimeLabel(timeStr) {
    if (!timeStr || !timeStr.includes(':')) return 'Not set';
    const [rawH, rawM] = timeStr.split(':').map(Number);
    if (Number.isNaN(rawH) || Number.isNaN(rawM)) return 'Not set';
    const period = rawH >= 12 ? 'PM' : 'AM';
    const hour12 = rawH % 12 || 12;
    return `${hour12}:${String(rawM).padStart(2, '0')} ${period}`;
  }

  // Extract up to 2 initials from full name
  function getInitials(name) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'YN';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  // Compute password strength score (0-4)
  function evaluatePasswordStrength(pw) {
    if (!pw) return { width: '0%', color: 'transparent' };
    let score = 0;
    if (pw.length >= 8) score += 1;
    if (pw.length >= 12) score += 1;
    if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;
    if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) score += 1;

    if (pw.length < 8) {
      return { width: '25%', color: '#dc2626' };
    }
    if (score <= 2) {
      return { width: '55%', color: '#d97706' };
    }
    if (score === 3) {
      return { width: '80%', color: '#2563eb' };
    }
    return { width: '100%', color: '#0d9488' };
  }

  function updatePasswordStrength() {
    const { width, color } = evaluatePasswordStrength(passwordInput.value);
    strengthBar.style.width = width;
    strengthBar.style.backgroundColor = color;
  }

  // Show or clear field validation UI
  function setFieldError(input, errorId, message, showValidState = true) {
    const errorEl = document.getElementById(errorId);
    input.setCustomValidity(message || '');

    if (message) {
      input.classList.add('is-invalid');
      input.classList.remove('is-valid');
      input.setAttribute('aria-invalid', 'true');
      if (input === termsInput && termsLabel) {
        termsLabel.classList.add('is-invalid');
      }
      if (errorEl) errorEl.textContent = message;
      return false;
    }

    input.classList.remove('is-invalid');
    input.removeAttribute('aria-invalid');
    if (input === termsInput && termsLabel) {
      termsLabel.classList.remove('is-invalid');
    }
    if (errorEl) errorEl.textContent = '';

    const hasValue = input.type === 'checkbox'
      ? input.checked
      : input.value.trim().length > 0;

    if (showValidState && hasValue) {
      input.classList.add('is-valid');
    } else {
      input.classList.remove('is-valid');
    }
    return true;
  }

  // Individual field validators (HTML5 Constraint Validation API + Custom JS Rules)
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
      if (!/^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ\s.'-]{1,79}$/.test(value)) {
        return setFieldError(fullNameInput, 'fullNameError', 'Use letters, spaces, hyphens, or apostrophes only.');
      }
      return setFieldError(fullNameInput, 'fullNameError', '');
    },

    email() {
      emailInput.setCustomValidity('');
      const value = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

      if (emailInput.validity.valueMissing || !value) {
        return setFieldError(emailInput, 'emailError', 'Please enter your email address.');
      }
      if (emailInput.validity.typeMismatch || !emailRegex.test(value)) {
        return setFieldError(emailInput, 'emailError', 'Enter a valid email address (e.g., name@domain.com).');
      }
      return setFieldError(emailInput, 'emailError', '');
    },

    phone() {
      phoneInput.setCustomValidity('');
      const value = phoneInput.value.trim();
      const digitsOnly = value.replace(/\D/g, '');

      if (phoneInput.validity.valueMissing || !value) {
        return setFieldError(phoneInput, 'phoneError', 'Please enter your phone number.');
      }
      if (phoneInput.validity.patternMismatch || !/^\+?[0-9\s\-().]+$/.test(value)) {
        return setFieldError(phoneInput, 'phoneError', 'Use digits and standard symbols (+, -, spaces, parentheses) only.');
      }
      if (digitsOnly.length < 7 || digitsOnly.length > 15) {
        return setFieldError(phoneInput, 'phoneError', 'Phone number must contain between 7 and 15 digits.');
      }
      return setFieldError(phoneInput, 'phoneError', '');
    },

    password() {
      passwordInput.setCustomValidity('');
      const value = passwordInput.value;

      if (passwordInput.validity.valueMissing || !value) {
        return setFieldError(passwordInput, 'passwordError', 'Please create a password.');
      }
      if (passwordInput.validity.tooShort || value.length < 8) {
        return setFieldError(passwordInput, 'passwordError', 'Password must be at least 8 characters long.');
      }
      return setFieldError(passwordInput, 'passwordError', '');
    },

    dob() {
      dobInput.setCustomValidity('');
      if (dobInput.validity.badInput) {
        return setFieldError(dobInput, 'dobError', 'Please enter a valid date.');
      }
      if (!dobInput.value) {
        return setFieldError(dobInput, 'dobError', '', false);
      }
      if (dobInput.validity.rangeUnderflow) {
        return setFieldError(dobInput, 'dobError', 'Date of birth cannot be earlier than 1900.');
      }
      if (dobInput.validity.rangeOverflow) {
        return setFieldError(dobInput, 'dobError', 'Date of birth cannot be in the future.');
      }
      return setFieldError(dobInput, 'dobError', '');
    },

    age() {
      ageInput.setCustomValidity('');
      const raw = ageInput.value.trim();

      if (ageInput.validity.badInput) {
        return setFieldError(ageInput, 'ageError', 'Please enter a valid whole number.');
      }
      if (!raw) {
        return setFieldError(ageInput, 'ageError', '', false);
      }

      const num = Number(raw);
      if (!Number.isInteger(num)) {
        return setFieldError(ageInput, 'ageError', 'Age must be a whole number.');
      }
      if (ageInput.validity.rangeUnderflow || num < 13) {
        return setFieldError(ageInput, 'ageError', 'You must be at least 13 years old.');
      }
      if (ageInput.validity.rangeOverflow || num > 120) {
        return setFieldError(ageInput, 'ageError', 'Please enter an age of 120 or below.');
      }
      return setFieldError(ageInput, 'ageError', '');
    },

    website() {
      websiteInput.setCustomValidity('');
      const value = websiteInput.value.trim();

      if (!value) {
        return setFieldError(websiteInput, 'websiteError', '', false);
      }
      if (websiteInput.validity.typeMismatch) {
        return setFieldError(websiteInput, 'websiteError', 'Enter a valid URL starting with https:// or http://.');
      }
      try {
        const parsed = new URL(value);
        if (!['http:', 'https:'].includes(parsed.protocol) || !parsed.hostname.includes('.')) {
          return setFieldError(websiteInput, 'websiteError', 'Include a valid domain (e.g., https://example.com).');
        }
      } catch {
        return setFieldError(websiteInput, 'websiteError', 'Enter a valid URL starting with https:// or http://.');
      }
      return setFieldError(websiteInput, 'websiteError', '');
    },

    terms() {
      termsInput.setCustomValidity('');
      if (termsInput.validity.valueMissing || !termsInput.checked) {
        return setFieldError(termsInput, 'termsError', 'You must agree to the Terms and Conditions before submitting.', false);
      }
      return setFieldError(termsInput, 'termsError', '', false);
    }
  };

  // Check if all 5 required fields pass validation silently for progress bar
  function updateProgressAndPreview() {
    // Live profile preview
    const nameVal = fullNameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const countryVal = countrySelect.value;
    const timeVal = contactTimeInput.value;
    const colorVal = (profileColorInput.value || DEFAULT_COLOR).toUpperCase();

    previewInitials.textContent = getInitials(nameVal);
    previewName.textContent = nameVal || 'Your Name';
    previewEmail.textContent = emailVal || 'you@example.com';
    previewCountry.textContent = countryVal || 'Not selected';
    previewTime.textContent = formatTimeLabel(timeVal);

    document.documentElement.style.setProperty('--user-accent', colorVal);
    colorHexValue.textContent = colorVal;
    previewColorCode.textContent = colorVal;

    // Interests tags in preview
    const checkedInterests = Array.from(form.querySelectorAll('input[name="interests"]:checked'))
      .map((cb) => cb.value);

    previewInterests.replaceChildren();
    if (checkedInterests.length === 0) {
      const emptyTag = document.createElement('span');
      emptyTag.className = 'preview-tag-empty';
      emptyTag.textContent = 'No interests selected yet';
      previewInterests.appendChild(emptyTag);
    } else {
      checkedInterests.forEach((interest) => {
        const tag = document.createElement('span');
        tag.className = 'preview-tag';
        tag.textContent = interest;
        previewInterests.appendChild(tag);
      });
    }

    // About me char counter
    aboutCounter.textContent = `${aboutMeInput.value.length} / 300`;

    // Required completion count (5 required fields)
    const checks = [
      fullNameInput.value.trim().length >= 2 && /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ\s.'-]{1,79}$/.test(fullNameInput.value.trim()),
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailInput.value.trim()),
      /^\+?[0-9\s\-().]+$/.test(phoneInput.value.trim()) &&
        phoneInput.value.trim().replace(/\D/g, '').length >= 7 &&
        phoneInput.value.trim().replace(/\D/g, '').length <= 15,
      passwordInput.value.length >= 8,
      termsInput.checked
    ];

    const completed = checks.filter(Boolean).length;
    const total = checks.length;
    const pct = Math.round((completed / total) * 100);

    progressCount.textContent = `${completed} / ${total}`;
    progressBar.setAttribute('aria-valuenow', String(completed));
    progressFill.style.width = `${pct}%`;

    if (completed === total) {
      formStatusPill.textContent = 'Ready to submit';
      formStatusPill.classList.add('is-valid');
      formStatusPill.classList.remove('is-error');
    } else if (form.querySelector('.is-invalid')) {
      formStatusPill.textContent = 'Needs attention';
      formStatusPill.classList.add('is-error');
      formStatusPill.classList.remove('is-valid');
    } else {
      formStatusPill.textContent = 'In progress';
      formStatusPill.classList.remove('is-valid', 'is-error');
    }
  }

  // Prevent blur-induced layout shifts from swallowing the first click
  togglePasswordBtn.addEventListener('mousedown', (e) => {
    e.preventDefault();
  });

  // Toggle password visibility
  togglePasswordBtn.addEventListener('click', () => {
    const isHidden = passwordInput.type === 'password';
    passwordInput.type = isHidden ? 'text' : 'password';
    togglePasswordBtn.setAttribute('aria-pressed', String(isHidden));
    togglePasswordBtn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');

    const eyeIcon = togglePasswordBtn.querySelector('.icon-eye');
    const eyeOffIcon = togglePasswordBtn.querySelector('.icon-eye-off');
    if (eyeIcon && eyeOffIcon) {
      eyeIcon.toggleAttribute('hidden', isHidden);
      eyeOffIcon.toggleAttribute('hidden', !isHidden);
    }
  });

  // Attach blur & live validation listeners
  const fieldBindings = [
    { input: fullNameInput, key: 'fullName', event: 'input' },
    { input: emailInput, key: 'email', event: 'input' },
    { input: phoneInput, key: 'phone', event: 'input' },
    { input: passwordInput, key: 'password', event: 'input' },
    { input: dobInput, key: 'dob', event: 'change' },
    { input: ageInput, key: 'age', event: 'input' },
    { input: websiteInput, key: 'website', event: 'input' },
    { input: termsInput, key: 'terms', event: 'change' }
  ];

  fieldBindings.forEach(({ input, key, event }) => {
    input.addEventListener('blur', () => {
      touchedFields.add(key);
      validators[key]();
      updateProgressAndPreview();
    });

    input.addEventListener(event, () => {
      if (key === 'password') updatePasswordStrength();
      if (touchedFields.has(key) || input.classList.contains('is-invalid') || key === 'terms') {
        validators[key]();
      }
      updateProgressAndPreview();
    });
  });

  // Live preview listeners for non-error fields
  [countrySelect, contactTimeInput, profileColorInput, aboutMeInput].forEach((el) => {
    el.addEventListener('input', updateProgressAndPreview);
    el.addEventListener('change', updateProgressAndPreview);
  });

  form.querySelectorAll('input[name="interests"], input[name="gender"]').forEach((el) => {
    el.addEventListener('change', updateProgressAndPreview);
  });

  // Capture form snapshot before clearing on valid submission
  function collectSubmittedData() {
    const selectedGender = form.querySelector('input[name="gender"]:checked');
    const selectedInterests = Array.from(form.querySelectorAll('input[name="interests"]:checked'))
      .map((cb) => cb.value);

    return {
      fullName: fullNameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      dob: dobInput.value || 'Not provided',
      age: ageInput.value.trim() || 'Not provided',
      gender: selectedGender ? selectedGender.value : 'Not specified',
      country: countrySelect.value || 'Not selected',
      interests: selectedInterests.length ? selectedInterests.join(', ') : 'None selected',
      website: websiteInput.value.trim() || 'Not provided',
      profileColor: (profileColorInput.value || DEFAULT_COLOR).toUpperCase(),
      contactTime: formatTimeLabel(contactTimeInput.value)
    };
  }

  function renderSuccessBanner(data) {
    successHeadline.textContent = `Welcome, ${data.fullName}! Your registration has been validated and cleared for your next entry.`;
    successSummary.replaceChildren();

    const summaryRows = [
      ['Email', data.email],
      ['Phone', data.phone],
      ['Country', data.country],
      ['Age / DOB', `${data.age} (${data.dob})`],
      ['Gender', data.gender],
      ['Preferred Time', data.contactTime],
      ['Interests', data.interests],
      ['Profile Color', data.profileColor]
    ];

    summaryRows.forEach(([label, val]) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'success-summary-item';

      const dt = document.createElement('dt');
      dt.textContent = label;

      const dd = document.createElement('dd');
      dd.textContent = val;

      wrapper.append(dt, dd);
      successSummary.appendChild(wrapper);
    });

    successBanner.hidden = false;
    successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function clearValidationUI() {
    touchedFields.clear();

    const allControls = form.querySelectorAll('input, select, textarea');
    allControls.forEach((ctrl) => {
      ctrl.setCustomValidity('');
      ctrl.classList.remove('is-invalid', 'is-valid');
      ctrl.removeAttribute('aria-invalid');
    });

    if (termsLabel) termsLabel.classList.remove('is-invalid');

    form.querySelectorAll('.field-error').forEach((el) => {
      el.textContent = '';
    });

    // Reset password visibility back to masked
    passwordInput.type = 'password';
    togglePasswordBtn.setAttribute('aria-pressed', 'false');
    togglePasswordBtn.setAttribute('aria-label', 'Show password');
    const eyeIcon = togglePasswordBtn.querySelector('.icon-eye');
    const eyeOffIcon = togglePasswordBtn.querySelector('.icon-eye-off');
    if (eyeIcon && eyeOffIcon) {
      eyeIcon.removeAttribute('hidden');
      eyeOffIcon.setAttribute('hidden', '');
    }

    updatePasswordStrength();
    formStatusPill.textContent = 'Ready';
    formStatusPill.classList.remove('is-valid', 'is-error');
  }

  // Form Submission
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const orderedFields = [
      { key: 'fullName', el: fullNameInput },
      { key: 'email', el: emailInput },
      { key: 'phone', el: phoneInput },
      { key: 'password', el: passwordInput },
      { key: 'dob', el: dobInput },
      { key: 'age', el: ageInput },
      { key: 'website', el: websiteInput },
      { key: 'terms', el: termsInput }
    ];

    let firstInvalidElement = null;
    let isFormValid = true;

    orderedFields.forEach(({ key, el }) => {
      touchedFields.add(key);
      const valid = validators[key]();
      if (!valid) {
        isFormValid = false;
        if (!firstInvalidElement) firstInvalidElement = el;
      }
    });

    updateProgressAndPreview();

    if (!isFormValid) {
      successBanner.hidden = true;
      formStatusPill.textContent = 'Needs attention';
      formStatusPill.classList.add('is-error');
      formStatusPill.classList.remove('is-valid');
      if (firstInvalidElement) {
        firstInvalidElement.focus();
      }
      return;
    }

    // Valid submission: capture summary, show success banner, and clear form
    const submittedData = collectSubmittedData();
    form.reset();
    clearValidationUI();
    updateProgressAndPreview();
    renderSuccessBanner(submittedData);
  });

  // Reset Button Handler
  form.addEventListener('reset', () => {
    window.setTimeout(() => {
      clearValidationUI();
      updateProgressAndPreview();
    }, 0);
  });

  // Clicking the reset button explicitly also dismisses any prior success banner
  document.getElementById('resetBtn').addEventListener('click', () => {
    successBanner.hidden = true;
  });

  closeSuccessBtn.addEventListener('click', () => {
    successBanner.hidden = true;
  });

  // Initialize on page load
  setMaxDobToToday();
  updatePasswordStrength();
  updateProgressAndPreview();
})();

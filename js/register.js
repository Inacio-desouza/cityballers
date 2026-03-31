/* ============================================
   CITY BALLERS — Registration Form Validation
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('register-form');
  if (!form) return;

  const dobInput = form.querySelector('#player-dob');
  const ageDisplay = form.querySelector('#player-age');

  /* --- Auto-calculate age from DOB --- */
  if (dobInput && ageDisplay) {
    dobInput.addEventListener('change', () => {
      const age = calculateAge(dobInput.value);
      ageDisplay.textContent = age !== null ? `${age} years old` : '';
    });
  }

  /* --- Form submission --- */
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    if (validateForm()) {
      const data = collectFormData();
      console.log('Registration submitted:', data);
      form.style.display = 'none';
      document.querySelector('.success-message').classList.add('visible');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  /**
   * Calculate age from a date string.
   * @param {string} dateStr - YYYY-MM-DD format
   * @returns {number|null}
   */
  function calculateAge(dateStr) {
    if (!dateStr) return null;
    const dob = new Date(dateStr);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
      age--;
    }
    return age;
  }

  /**
   * Validate all form fields. Returns true if valid.
   */
  function validateForm() {
    let valid = true;

    /* Player name */
    if (!getVal('player-name')) {
      showError('player-name', 'Player name is required.');
      valid = false;
    }

    /* DOB */
    const dob = getVal('player-dob');
    if (!dob) {
      showError('player-dob', 'Date of birth is required.');
      valid = false;
    } else {
      const age = calculateAge(dob);
      if (age === null || age < 0) {
        showError('player-dob', 'Please enter a valid date of birth.');
        valid = false;
      } else if (age >= 18) {
        showError('player-dob', 'Player must be under 18 years old.');
        valid = false;
      }
    }

    /* Gender */
    if (!getVal('player-gender')) {
      showError('player-gender', 'Please select a gender.');
      valid = false;
    }

    /* Parent name */
    if (!getVal('parent-name')) {
      showError('parent-name', 'Parent/guardian name is required.');
      valid = false;
    }

    /* Parent email */
    const email = getVal('parent-email');
    if (!email) {
      showError('parent-email', 'Email address is required.');
      valid = false;
    } else if (!isValidEmail(email)) {
      showError('parent-email', 'Please enter a valid email address.');
      valid = false;
    }

    /* Parent phone */
    const phone = getVal('parent-phone');
    if (!phone) {
      showError('parent-phone', 'Phone number is required.');
      valid = false;
    } else if (!isValidPhone(phone)) {
      showError('parent-phone', 'Please enter a valid phone number (e.g., 555-123-4567).');
      valid = false;
    }

    /* Emergency contact name */
    if (!getVal('emergency-name')) {
      showError('emergency-name', 'Emergency contact name is required.');
      valid = false;
    }

    /* Emergency phone */
    const ePhone = getVal('emergency-phone');
    if (!ePhone) {
      showError('emergency-phone', 'Emergency contact phone is required.');
      valid = false;
    } else if (!isValidPhone(ePhone)) {
      showError('emergency-phone', 'Please enter a valid phone number.');
      valid = false;
    }

    /* Emergency relationship */
    if (!getVal('emergency-relationship')) {
      showError('emergency-relationship', 'Relationship is required.');
      valid = false;
    }

    /* Session type */
    if (!getRadioVal('session-type')) {
      showError('session-type-group', 'Please select a session type.');
      valid = false;
    }

    /* Skill level */
    if (!getVal('skill-level')) {
      showError('skill-level', 'Please select a skill level.');
      valid = false;
    }

    /* Waiver */
    const waiver = form.querySelector('#waiver-agree');
    if (!waiver.checked) {
      showError('waiver-group', 'You must agree to the waiver to register.');
      valid = false;
    }

    /* Scroll to first error */
    if (!valid) {
      const firstError = form.querySelector('.error');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstError.focus();
      }
    }

    return valid;
  }

  /**
   * Collect all form data into an object.
   */
  function collectFormData() {
    return {
      player: {
        name: getVal('player-name'),
        dob: getVal('player-dob'),
        age: calculateAge(getVal('player-dob')),
        gender: getVal('player-gender'),
      },
      parent: {
        name: getVal('parent-name'),
        email: getVal('parent-email'),
        phone: getVal('parent-phone'),
      },
      emergency: {
        name: getVal('emergency-name'),
        phone: getVal('emergency-phone'),
        relationship: getVal('emergency-relationship'),
      },
      medical: getVal('medical-info') || 'None provided',
      sessionType: getRadioVal('session-type'),
      skillLevel: getVal('skill-level'),
      waiverAgreed: true,
      submittedAt: new Date().toISOString(),
    };
  }

  /* --- Helpers --- */

  function getVal(id) {
    const el = form.querySelector(`#${id}`);
    return el ? el.value.trim() : '';
  }

  function getRadioVal(name) {
    const checked = form.querySelector(`input[name="${name}"]:checked`);
    return checked ? checked.value : '';
  }

  function showError(id, msg) {
    const el = form.querySelector(`#${id}`);
    if (el) el.classList.add('error');
    const errorEl = form.querySelector(`#${id}-error`);
    if (errorEl) {
      errorEl.textContent = msg;
      errorEl.classList.add('visible');
    }
  }

  function clearErrors() {
    form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
    form.querySelectorAll('.error-msg').forEach(el => {
      el.classList.remove('visible');
      el.textContent = '';
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isValidPhone(phone) {
    const digits = phone.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 15;
  }
});

$(document).ready(function () {
  // Smooth fade-in animation on page load
  $('.fade-in-target').addClass('is-visible');

  const MAX_BIO_LENGTH = 500;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Helper: Show inline error
  function setFieldError($group, errorSelector, message) {
    $group.addClass('has-error');
    $(errorSelector).text(message);
  }

  // Helper: Clear inline error
  function clearFieldError($group, errorSelector) {
    $group.removeClass('has-error');
    $(errorSelector).text('');
  }

  // Bio character counter
  function updateBioCounter() {
    const length = $('#bio').val().length;
    const $counter = $('#bioCounter');
    $counter.text(`${length} / ${MAX_BIO_LENGTH} characters`);

    $counter.removeClass('near-limit at-limit');
    if (length >= MAX_BIO_LENGTH) {
      $counter.addClass('at-limit');
    } else if (length >= MAX_BIO_LENGTH * 0.85) {
      $counter.addClass('near-limit');
    }
  }

  $('#bio').on('input', function () {
    updateBioCounter();
  });

  // Individual field validators
  function validateFullName() {
    const val = $.trim($('#full_name').val());
    const $group = $('#full_name').closest('.form-group');
    if (!val) {
      setFieldError($group, '#error_full_name', 'Please enter your full name.');
      return false;
    }
    if (val.length < 2) {
      setFieldError($group, '#error_full_name', 'Full name must be at least 2 characters.');
      return false;
    }
    clearFieldError($group, '#error_full_name');
    return true;
  }

  function validateEmail() {
    const val = $.trim($('#email').val());
    const $group = $('#email').closest('.form-group');
    if (!val) {
      setFieldError($group, '#error_email', 'Please enter your email address.');
      return false;
    }
    if (!emailRegex.test(val)) {
      setFieldError($group, '#error_email', 'Please enter a valid email address (e.g., name@domain.com).');
      return false;
    }
    clearFieldError($group, '#error_email');
    return true;
  }

  function validatePhone() {
    const raw = $.trim($('#phone').val());
    const digitsOnly = raw.replace(/\D/g, '');
    const $group = $('#phone').closest('.form-group');
    if (!raw) {
      setFieldError($group, '#error_phone', 'Please enter your 10-digit phone number.');
      return false;
    }
    if (digitsOnly.length !== 10) {
      setFieldError($group, '#error_phone', 'Phone number must contain exactly 10 digits.');
      return false;
    }
    clearFieldError($group, '#error_phone');
    return true;
  }

  function validateDob() {
    const val = $('#dob').val();
    const $group = $('#dob').closest('.form-group');
    if (!val) {
      setFieldError($group, '#error_dob', 'Please select your date of birth.');
      return false;
    }
    const selectedDate = new Date(val);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate > today) {
      setFieldError($group, '#error_dob', 'Date of birth cannot be in the future.');
      return false;
    }
    clearFieldError($group, '#error_dob');
    return true;
  }

  function validateGender() {
    const $checked = $('input[name="gender"]:checked');
    const $group = $('#gender_group').closest('.form-group');
    if ($checked.length === 0) {
      setFieldError($group, '#error_gender', 'Please select your gender.');
      return false;
    }
    clearFieldError($group, '#error_gender');
    return true;
  }

  function validateCourse() {
    const val = $('#course').val();
    const $group = $('#course').closest('.form-group');
    if (!val) {
      setFieldError($group, '#error_course', 'Please select a course or program.');
      return false;
    }
    clearFieldError($group, '#error_course');
    return true;
  }

  function validateBatch() {
    const val = $('#batch').val();
    const $group = $('#batch').closest('.form-group');
    if (!val) {
      setFieldError($group, '#error_batch', 'Please select your preferred batch/schedule.');
      return false;
    }
    clearFieldError($group, '#error_batch');
    return true;
  }

  function validateSkills() {
    const $checked = $('input[name="skills[]"]:checked');
    const $group = $('#skills_group').closest('.form-group');
    if ($checked.length === 0) {
      setFieldError($group, '#error_skills', 'Please select at least one skill or interest.');
      return false;
    }
    clearFieldError($group, '#error_skills');
    return true;
  }

  function validateAddress() {
    const val = $.trim($('#address').val());
    const $group = $('#address').closest('.form-group');
    if (!val) {
      setFieldError($group, '#error_address', 'Please enter your full address.');
      return false;
    }
    if (val.length < 5) {
      setFieldError($group, '#error_address', 'Please provide a more complete address.');
      return false;
    }
    clearFieldError($group, '#error_address');
    return true;
  }

  function validateBio() {
    const val = $.trim($('#bio').val());
    const $group = $('#bio').closest('.form-group');
    if (!val) {
      setFieldError($group, '#error_bio', 'Please write a short bio or statement of purpose.');
      return false;
    }
    if (val.length < 10) {
      setFieldError($group, '#error_bio', 'Please write at least 10 characters.');
      return false;
    }
    clearFieldError($group, '#error_bio');
    return true;
  }

  function validateTerms() {
    const isChecked = $('#terms').is(':checked');
    const $group = $('#terms').closest('.form-group');
    if (!isChecked) {
      setFieldError($group, '#error_terms', 'You must accept the Terms & Conditions to proceed.');
      return false;
    }
    clearFieldError($group, '#error_terms');
    return true;
  }

  // Real-time validation & auto-clear as user types or changes inputs
  $('#full_name').on('input blur', validateFullName);
  $('#email').on('input blur', validateEmail);
  $('#phone').on('input blur', validatePhone);
  $('#dob').on('change blur', validateDob);
  $('input[name="gender"]').on('change', validateGender);
  $('#course').on('change blur', validateCourse);
  $('#batch').on('change blur', validateBatch);
  $('input[name="skills[]"]').on('change', validateSkills);
  $('#address').on('input blur', validateAddress);
  $('#bio').on('input blur', validateBio);
  $('#terms').on('change', validateTerms);

  // Reset button clears all errors and resets counter
  $('#resetBtn').on('click', function () {
    $('.form-group').removeClass('has-error');
    $('.error-message').text('');
    setTimeout(updateBioCounter, 0);
  });

  // Form submission handler
  $('#registrationForm').on('submit', function (e) {
    const checks = [
      validateFullName(),
      validateEmail(),
      validatePhone(),
      validateDob(),
      validateGender(),
      validateCourse(),
      validateBatch(),
      validateSkills(),
      validateAddress(),
      validateBio(),
      validateTerms()
    ];

    const isValid = checks.every(Boolean);

    if (!isValid) {
      e.preventDefault();
      const $firstError = $('.form-group.has-error').first();
      if ($firstError.length) {
        $('html, body').animate(
          { scrollTop: $firstError.offset().top - 24 },
          350
        );
      }
      return false;
    }

    // Visual feedback while submitting to submit.php
    const $submitBtn = $('#submitBtn');
    $submitBtn.prop('disabled', true);
    $submitBtn.find('.btn-text').text('Submitting...');
  });
});

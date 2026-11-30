/**
 * Question 10: Registration Form Validation
 * Demonstrates client-side jQuery validation, regex testing, dynamic error messaging, and DOM manipulation.
 */

$(document).ready(function () {
  initRegistrationValidation();
});

function initRegistrationValidation() {
  const $form = $('#registrationForm');
  const $nameInput = $('#fullName');
  const $emailInput = $('#email');
  const $passwordInput = $('#password');
  const $confirmInput = $('#confirmPassword');
  const $successBanner = $('#successBanner');
  const $usersList = $('#registeredUsersList');
  const $userCount = $('#userCount');

  // Maintain in-memory set of registered lowercase emails
  const registeredEmails = new Set();
  $('.user-item').each(function () {
    const email = $(this).attr('data-email');
    if (email) registeredEmails.add(email.toLowerCase().trim());
  });

  // Helper function to set invalid state on field
  function setFieldError($input, $errorElement, errorMessage) {
    // Dynamic red border applied via .css()
    $input.css({
      'border-color': '#ef4444',
      'box-shadow': '0 0 0 3px rgba(239, 68, 68, 0.15)'
    });
    $errorElement.text(errorMessage).stop(true, true).slideDown(200);
    return false;
  }

  // Helper function to clear field error
  function clearFieldError($input, $errorElement) {
    $input.css({
      'border-color': '#10b981',
      'box-shadow': '0 0 0 3px rgba(16, 185, 129, 0.15)'
    });
    $errorElement.stop(true, true).slideUp(200);
    return true;
  }

  // Real-time validation on input events
  $nameInput.on('input', function () {
    const val = $(this).val().trim();
    if (!val) {
      setFieldError($(this), $('#nameError'), 'Full Name is required and cannot be empty.');
    } else {
      clearFieldError($(this), $('#nameError'));
    }
  });

  $emailInput.on('input', function () {
    validateEmailField();
  });

  $passwordInput.on('input', function () {
    const val = $(this).val();
    if (val.length < 8) {
      setFieldError($(this), $('#passwordError'), `Password must be at least 8 characters (currently ${val.length}).`);
    } else {
      clearFieldError($(this), $('#passwordError'));
    }

    if ($confirmInput.val()) {
      validateConfirmPasswordField();
    }
  });

  $confirmInput.on('input', function () {
    validateConfirmPasswordField();
  });

  function validateEmailField() {
    const email = $emailInput.val().trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      return setFieldError($emailInput, $('#emailError'), 'Email address is required.');
    }
    if (!emailRegex.test(email)) {
      return setFieldError($emailInput, $('#emailError'), 'Please enter a valid email format (e.g., name@domain.com).');
    }
    if (registeredEmails.has(email)) {
      return setFieldError($emailInput, $('#emailError'), `Email "${email}" is already registered! Please use another.`);
    }

    return clearFieldError($emailInput, $('#emailError'));
  }

  function validateConfirmPasswordField() {
    const pass = $passwordInput.val();
    const confirm = $confirmInput.val();

    if (!confirm) {
      return setFieldError($confirmInput, $('#confirmError'), 'Please confirm your password.');
    }
    if (confirm !== pass) {
      return setFieldError($confirmInput, $('#confirmError'), 'Passwords do not match.');
    }

    return clearFieldError($confirmInput, $('#confirmError'));
  }

  // Form submission handler
  $form.on('submit', function (e) {
    e.preventDefault();

    const isNameValid = $nameInput.val().trim() !== '';
    if (!isNameValid) {
      setFieldError($nameInput, $('#nameError'), 'Full Name is required and cannot be empty.');
    }

    const isEmailValid = validateEmailField();

    const isPassValid = $passwordInput.val().length >= 8;
    if (!isPassValid) {
      setFieldError($passwordInput, $('#passwordError'), 'Password must be at least 8 characters long.');
    }

    const isConfirmValid = validateConfirmPasswordField();

    // If all fields are valid
    if (isNameValid && isEmailValid && isPassValid && isConfirmValid) {
      const name = $nameInput.val().trim();
      const email = $emailInput.val().trim();

      // Add to registered set
      registeredEmails.add(email.toLowerCase());

      // Show success notification banner
      $successBanner
        .html(`🎉 <strong>Registration Successful!</strong> Welcome, ${name}. Your account (${email}) has been created.`)
        .stop(true, true)
        .fadeIn(300);

      // Dynamically append new user to the list
      const newUserHtml = `
        <div class="user-item newly-added" data-email="${email}">
          <div class="user-info">
            <h4>${name} (You)</h4>
            <p>${email}</p>
          </div>
          <span style="font-size: 0.75rem; color: #10b981; font-weight: 700;">Just Registered</span>
        </div>
      `;
      const $newUser = $(newUserHtml);
      $usersList.prepend($newUser);
      $newUser.hide().fadeIn(400);

      // Update counter
      $userCount.text(registeredEmails.size);

      // Reset form
      $form[0].reset();
      $form.find('.form-input').css({
        'border-color': '',
        'box-shadow': ''
      });

      // Auto fade banner after 5 seconds
      setTimeout(function () {
        $successBanner.fadeOut(400);
      }, 5000);
    } else {
      $successBanner.hide();
    }
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initRegistrationValidation };
}

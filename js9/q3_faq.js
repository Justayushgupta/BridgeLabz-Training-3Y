/**
 * Question 3: Interactive FAQ Section
 * Demonstrates jQuery slide animations, hover effects, dblclick, and focus/blur parent traversal.
 */

$(document).ready(function () {
  initFAQ();
});

function initFAQ() {
  const $questions = $('.faq-question');
  const $faqItems = $('.faq-item');
  const $inputs = $('.faq-input');

  // 1. Hover Event: Change question text and background color on mouseenter/mouseleave
  $questions.hover(
    function () {
      // Hover In
      $(this).css({
        'color': '#4361ee',
        'background-color': '#f8faff'
      });
    },
    function () {
      // Hover Out
      $(this).css({
        'color': '',
        'background-color': ''
      });
    }
  );

  // 2. Click Event: Toggle visibility of the answer using slideToggle
  $questions.on('click', function () {
    const $item = $(this).closest('.faq-item');
    const $answer = $item.find('.faq-answer');

    // Toggle active indicator and slide the answer
    $item.toggleClass('active');
    $answer.stop(true, true).slideToggle(300);
  });

  // 3. Double-Click Event: Collapse all answers across the entire FAQ section
  $questions.on('dblclick', function (e) {
    e.preventDefault();
    collapseAllFAQs();
  });

  // 4. Focus Event: When an answer input receives focus, highlight the parent FAQ item
  $inputs.on('focus', function () {
    $(this).closest('.faq-item').addClass('is-focused');
  });

  // 5. Blur Event: When focus leaves the input, remove the parent highlight
  $inputs.on('blur', function () {
    $(this).closest('.faq-item').removeClass('is-focused');
  });

  // 6. Action Buttons
  $('#btnExpandAll').on('click', function () {
    $faqItems.addClass('active');
    $('.faq-answer').stop(true, true).slideDown(300);
  });

  $('#btnCollapseAll').on('click', function () {
    collapseAllFAQs();
  });

  function collapseAllFAQs() {
    $faqItems.removeClass('active');
    $('.faq-answer').stop(true, true).slideUp(300);
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initFAQ };
}

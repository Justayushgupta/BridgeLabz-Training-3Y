/**
 * Question 9: Multi-jQuery Support Widget
 * Demonstrates the use of jQuery.noConflict(true) to coordinate two distinct jQuery versions simultaneously.
 */

(function () {
  // Check if both jQuery instances are defined in browser
  var v1 = typeof $jqV1 !== 'undefined' ? $jqV1 : (typeof jQuery !== 'undefined' ? jQuery : null);
  var v2 = typeof $jqV2 !== 'undefined' ? $jqV2 : (typeof jQuery !== 'undefined' ? jQuery : null);

  if (v1 && v2) {
    initMultiJQuery(v1, v2);
  }
})();

function initMultiJQuery($v1, $v2) {
  // Display verified runtime versions
  $v1(function () {
    $v1('#v1Label').text('v' + $v1.fn.jquery);
    $v1('#v1Badge').text('jQuery v' + $v1.fn.jquery);
  });

  $v2(function () {
    $v2('#v2Label').text('v' + $v2.fn.jquery);
    $v2('#v2Badge').text('jQuery v' + $v2.fn.jquery);
  });

  // ==========================================
  // JQUERY VERSION 1: CAROUSEL & HIGHLIGHTER
  // ==========================================
  $v1(function () {
    var $slides = $v1('.v1-slide');
    var currentSlide = 0;
    var totalSlides = $slides.length;

    function showSlide(index) {
      $slides.eq(currentSlide).removeClass('active').fadeOut(250, function () {
        $slides.eq(index).addClass('active').fadeIn(250);
      });
      currentSlide = index;
    }

    $v1('#btnV1Next').on('click', function () {
      var next = (currentSlide + 1) % totalSlides;
      showSlide(next);
    });

    $v1('#btnV1Prev').on('click', function () {
      var prev = (currentSlide - 1 + totalSlides) % totalSlides;
      showSlide(prev);
    });

    // Active widget highlighting handled by jQuery v1
    $v1('#btnV1ToggleHighlight').on('click', function () {
      var $target = $v1('#v1HighlightBox');
      $target.toggleClass('active-v1');
      if ($target.hasClass('active-v1')) {
        $target.text('Active Highlight applied by jQuery ' + $v1.fn.jquery + '!');
      } else {
        $target.text('Widget Active Highlight Target Area');
      }
    });
  });

  // ==========================================
  // JQUERY VERSION 2: MODAL POPUP & TOOLTIP
  // ==========================================
  $v2(function () {
    var $overlay = $v2('#modalOverlay');
    var $tooltip = $v2('#tooltipEl');

    // Modal popup animations
    $v2('#btnOpenModal').on('click', function () {
      $overlay.css('display', 'flex').hide().fadeIn(300);
    });

    $v2('#btnCloseModal').on('click', function () {
      $overlay.fadeOut(250);
    });

    // Close when clicking outside card
    $overlay.on('click', function (e) {
      if (e.target === this) {
        $overlay.fadeOut(250);
      }
    });

    // Tooltip hover animations
    $v2('#btnTooltipDemo').hover(
      function () {
        $tooltip.text('Tooltip rendered by jQuery ' + $v2.fn.jquery).stop(true, true).fadeIn(200);
      },
      function () {
        $tooltip.stop(true, true).fadeOut(200);
      }
    );
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initMultiJQuery };
}

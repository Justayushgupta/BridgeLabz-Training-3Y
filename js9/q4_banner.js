/**
 * Question 4: Special Offer Banner
 * Demonstrates jQuery hide/show, slideUp/slideDown, fadeIn/fadeOut, and 5-second auto-rotation.
 */

$(document).ready(function () {
  initBanner();
});

function initBanner() {
  const $wrapper = $('#bannerWrapper');
  const $slides = $('.banner-slide');
  const $dots = $('.dot');
  const totalSlides = $slides.length;
  let currentIndex = 0;
  let autoRotateInterval = null;
  let isAutoRotateActive = true;

  // 1. Function to switch slide using fadeIn and fadeOut
  function goToSlide(targetIndex) {
    if (targetIndex === currentIndex) return;

    const $currentSlide = $slides.eq(currentIndex);
    const $targetSlide = $slides.eq(targetIndex);

    // Fade out active slide and fade in target slide
    $currentSlide.removeClass('active').stop(true, true).fadeOut(400, function () {
      $targetSlide.addClass('active').stop(true, true).fadeIn(400);
    });

    // Update dot indicators
    $dots.removeClass('active').eq(targetIndex).addClass('active');
    currentIndex = targetIndex;
  }

  function nextSlide() {
    const next = (currentIndex + 1) % totalSlides;
    goToSlide(next);
  }

  function prevSlide() {
    const prev = (currentIndex - 1 + totalSlides) % totalSlides;
    goToSlide(prev);
  }

  // 2. Auto-rotate every 5 seconds (5000ms)
  function startAutoRotate() {
    stopAutoRotate();
    autoRotateInterval = setInterval(nextSlide, 5000);
    isAutoRotateActive = true;
    $('#autoRotateStatus')
      .text('● Auto-rotate: Active (5s)')
      .css('color', '#059669');
    $('#btnToggleAutoRotate').text('Pause Auto-Rotate');
  }

  function stopAutoRotate() {
    if (autoRotateInterval) {
      clearInterval(autoRotateInterval);
      autoRotateInterval = null;
    }
    isAutoRotateActive = false;
    $('#autoRotateStatus')
      .text('○ Auto-rotate: Paused')
      .css('color', '#dc2626');
    $('#btnToggleAutoRotate').text('Resume Auto-Rotate');
  }

  // Start rotation on page load
  startAutoRotate();

  // Pause on hover over banner
  $wrapper.hover(
    function () { if (isAutoRotateActive) stopAutoRotate(); },
    function () { startAutoRotate(); }
  );

  // 3. Carousel Arrow Buttons & Dots
  $('#btnCarouselNext, #btnNextSlide').on('click', function () {
    nextSlide();
  });

  $('#btnCarouselPrev, #btnPrevSlide').on('click', function () {
    prevSlide();
  });

  $dots.on('click', function () {
    const slideIdx = parseInt($(this).attr('data-slide'), 10);
    goToSlide(slideIdx);
  });

  $('#btnToggleAutoRotate').on('click', function () {
    if (isAutoRotateActive) {
      stopAutoRotate();
    } else {
      startAutoRotate();
    }
  });

  // 4. Hide / Show Buttons
  $('#btnHideBanner').on('click', function () {
    $wrapper.hide(400);
  });

  $('#btnShowBanner').on('click', function () {
    $wrapper.show(400);
  });

  $('#btnToggleHideShow').on('click', function () {
    $wrapper.toggle(400);
  });

  // 5. Slide Up / Down Buttons
  $('#btnSlideUp').on('click', function () {
    $wrapper.slideUp(500);
  });

  $('#btnSlideDown').on('click', function () {
    $wrapper.slideDown(500);
  });

  $('#btnSlideToggle').on('click', function () {
    $wrapper.slideToggle(500);
  });

  // 6. Fade In / Fade Out Buttons for entire banner
  $('#btnFadeOut').on('click', function () {
    $wrapper.fadeOut(500);
  });

  $('#btnFadeIn').on('click', function () {
    $wrapper.fadeIn(500);
  });

  $('#btnFadeToggle').on('click', function () {
    $wrapper.fadeToggle(500);
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initBanner };
}

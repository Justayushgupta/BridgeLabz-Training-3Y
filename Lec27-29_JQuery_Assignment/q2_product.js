/**
 * Question 2: Product Highlight Feature
 * Demonstrates jQuery DOM manipulation, event handling, attribute selectors, and animations.
 */

// Initialize when DOM is ready
$(document).ready(function () {
  initProductHighlights();
});

function initProductHighlights() {
  const $cards = $('.product-card');
  const $alertBox = $('#statusAlert');

  // 1. Attribute Selector: Apply dynamic visual indicators to products with data-discount="true"
  $('[data-discount="true"]').each(function () {
    $(this).attr('title', 'Special Promotional Discount Applied!');
  });

  // 2. Click Event: Toggle highlight background on product card
  $cards.on('click', function (e) {
    // If click originated from the favorite button, ignore card selection
    if ($(e.target).closest('.favorite-btn').length > 0) {
      return;
    }

    const $card = $(this);
    const stock = parseInt($card.attr('data-stock'), 10);
    const productName = $card.attr('data-name');

    // Check if product is out of stock (data-stock="0")
    if (stock === 0) {
      showAlert(`Notice: "${productName}" is currently OUT OF STOCK and cannot be purchased!`, 'error');
    } else {
      showAlert(`Selected product: "${productName}" (In Stock: ${stock} units).`, 'info');
    }

    // Toggle highlight class on the clicked card
    $card.toggleClass('highlighted');
    updateSelectedCount();
  });

  // 3. Hover Event: Reveal additional product details smoothly
  $cards.hover(
    function () {
      // Mouse enter: slide down product details
      $(this).find('.product-details').stop(true, true).slideDown(200);
    },
    function () {
      // Mouse leave: slide up product details
      $(this).find('.product-details').stop(true, true).slideUp(200);
    }
  );

  // 4. Favorite Icon Click: Toggle .selected class
  $('.favorite-btn').on('click', function (e) {
    e.stopPropagation(); // Prevent bubbling up to the card click handler
    const $btn = $(this);
    $btn.toggleClass('selected');

    const productName = $btn.closest('.product-card').attr('data-name');
    if ($btn.hasClass('selected')) {
      showAlert(`Added "${productName}" to your wishlist! ❤️`, 'info');
    } else {
      showAlert(`Removed "${productName}" from your wishlist.`, 'info');
    }
  });

  // 5. Button: Highlight all discounted items using attribute selector [data-discount="true"]
  $('#btnHighlightDiscounts').on('click', function () {
    const $discounted = $('.product-card[data-discount="true"]');
    $discounted.addClass('highlighted');
    showAlert(`Highlighted all ${$discounted.length} discounted products!`, 'info');
    updateSelectedCount();
  });

  // 6. Button: Clear all highlights
  $('#btnClearHighlights').on('click', function () {
    $('.product-card').removeClass('highlighted');
    showAlert('Cleared all product card highlights.', 'info');
    updateSelectedCount();
  });

  // Helper: Display status notification
  function showAlert(message, type) {
    $alertBox
      .removeClass('error info')
      .addClass(type)
      .text(message)
      .stop(true, true)
      .fadeIn(250);

    // Auto fadeout after 4 seconds
    clearTimeout($alertBox.data('timer'));
    const timer = setTimeout(function () {
      $alertBox.fadeOut(300);
    }, 4000);
    $alertBox.data('timer', timer);
  }

  // Helper: Update selected card counter
  function updateSelectedCount() {
    const count = $('.product-card.highlighted').length;
    $('#selectedCountDisplay').text(`Selected: ${count}`);
  }
}

// Export for Node.js unit tests if applicable
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initProductHighlights };
}

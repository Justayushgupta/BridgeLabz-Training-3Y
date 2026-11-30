/**
 * Question 1: Real-Time Live Search (jQuery AJAX)
 * Demonstrates live querying with query params, loading indicators, and empty state handling.
 */

// Fallback sample data if json-server is not running locally
const localFallbackProducts = [
  { id: 1, name: "Sony WH-1000XM5 Wireless Headphones", price: 349.99, category: "Audio", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80" },
  { id: 2, name: "Apple MacBook Pro 14 M3", price: 1599.00, category: "Laptops", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&q=80" },
  { id: 3, name: "Logitech MX Master 3S Wireless Mouse", price: 99.99, category: "Accessories", image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=300&q=80" },
  { id: 4, name: "Keychron Q1 Pro Mechanical Keyboard", price: 199.50, category: "Accessories", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&q=80" },
  { id: 5, name: "Dell UltraSharp 27 4K Monitor", price: 529.00, category: "Monitors", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&q=80" },
  { id: 6, name: "Samsung Galaxy Watch 6 Classic", price: 299.99, category: "Wearables", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=80" }
];

if (typeof $ !== 'undefined' && typeof document !== 'undefined') {
  $(document).ready(function () {
    initLiveSearch();
  });
}

function initLiveSearch() {
  const API_URL = 'http://localhost:3001/products';
  const $searchInput = $('#productSearchInput');
  const $spinner = $('#searchSpinner');
  const $grid = $('#productsGrid');
  const $noResults = $('#noResults');
  const $resultsCount = $('#resultsCount');

  let debounceTimer = null;

  // Initial load
  fetchProducts('');

  // Keyup / input event listener
  $searchInput.on('input', function () {
    const query = $(this).val().trim();

    // Show loading indicator instantly
    $spinner.stop(true, true).fadeIn(150);

    // Debounce to optimize API requests
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(function () {
      fetchProducts(query);
    }, 250);
  });

  function fetchProducts(query) {
    const url = query ? `${API_URL}?q=${encodeURIComponent(query)}` : API_URL;

    // Use jQuery AJAX to send GET request
    $.ajax({
      url: url,
      type: 'GET',
      dataType: 'json',
      timeout: 1500, // Quick timeout to fallback if server not running
      success: function (data) {
        renderProducts(data);
      },
      error: function () {
        // Fallback to local filter if standalone browser file
        const filtered = localFallbackProducts.filter(p =>
          !query || p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase())
        );
        renderProducts(filtered);
      },
      complete: function () {
        $spinner.stop(true, true).fadeOut(200);
      }
    });
  }

  function renderProducts(products) {
    $grid.empty();

    if (!products || products.length === 0) {
      $noResults.show();
      $resultsCount.text('No results found');
      return;
    }

    $noResults.hide();
    $resultsCount.text(`Found ${products.length} product(s)`);

    products.forEach(product => {
      const cardHtml = `
        <div class="product-card">
          <img src="${product.image}" alt="${product.name}" class="product-img" onerror="this.src='https://via.placeholder.com/300x180?text=Product+Image'">
          <div class="product-info">
            <span class="product-category">${product.category || 'Product'}</span>
            <h3 class="product-name">${product.name}</h3>
            <div class="product-price">$${parseFloat(product.price).toFixed(2)}</div>
          </div>
        </div>
      `;
      $grid.append(cardHtml);
    });
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initLiveSearch, localFallbackProducts };
}
